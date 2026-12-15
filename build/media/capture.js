'use strict';

const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { createInterface } = require('node:readline/promises');
const { isWithinRoot } = require('../lib/repository-paths');
const { locate, runSteps, validateStoryboard } = require('./storyboard');
const {WORKSPACE_SETTINGS, SAMPLE_WORKSPACE_SETTINGS, acquireCaptureProfile, prepareSampleSettings,
  replyToReadiness, snapshotWorkspace, waitForReadiness, snapshotSampleFiles, approvedWorkspaceChanges,
  replyToCaptureCancellation, captureCancellationCheck} = require('./capture-preparation');
const {assertStableHighlights, collectHighlightRectangles, renderHighlights} = require('./capture-highlights');
const {ProcedureFailure, failureDetails} = require('./replay-errors');
const {prepareGitDemo, verifyGitDemo} = require('./capture-git');

const PREPARED_SESSION_READINESS_TIMEOUT = 15 * 60 * 1000;
const WINDOW_SWITCH_TIMEOUT = 3 * 60 * 1000;
const APPLICATION_CLOSE_TIMEOUT = 30 * 1000;
const SURFACE_PATHS = {
  editor: '/vs/code/electron-browser/workbench/workbench.html',
  agents: '/vs/sessions/electron-browser/sessions.html'
};

/* eslint-disable security/detect-non-literal-fs-filename -- The runner owns a newly created private run directory. */

function validatePng(bytes, width, height) {
  if (!Buffer.isBuffer(bytes) || bytes.length < 33 ||
      !bytes.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex')) ||
      bytes.readUInt32BE(8) !== 13 || bytes.subarray(12, 16).toString('ascii') !== 'IHDR') {
    throw new Error('Capture did not produce a PNG with an IHDR header.');
  }
  if (bytes.readUInt32BE(16) !== width || bytes.readUInt32BE(20) !== height) {
    throw new Error(`Capture must be exactly ${width}x${height} pixels; received ${bytes.readUInt32BE(16)}x${bytes.readUInt32BE(20)}.`);
  }
}

function checkVisibleText(text, denied) {
  const normalized = text.toLowerCase();
  for (const value of denied) {
    if (normalized.includes(value.toLowerCase())) {
      throw new ProcedureFailure('privacy', 'denied-text', 'Privacy check failed: visible text matches a denied value. Retained private artifacts must not be approved.');
    }
  }
}

function launchEnvironment(runtime) {
  const environment = {};
  for (const key of ['PATH', 'Path', 'SystemRoot', 'SYSTEMROOT', 'WINDIR', 'windir', 'ComSpec', 'COMSPEC']) {
    if (typeof Reflect.get(process.env, key) === 'string') {
      Reflect.set(environment, key, Reflect.get(process.env, key));
    }
  }
  return {
    ...environment,
    USERPROFILE: path.join(runtime, 'home'),
    HOME: path.join(runtime, 'home'),
    APPDATA: path.join(runtime, 'appdata'),
    LOCALAPPDATA: path.join(runtime, 'localappdata'),
    TEMP: path.join(runtime, 'temp'),
    TMP: path.join(runtime, 'temp'),
    COPILOT_HOME: path.join(runtime, 'copilot')
  };
}

async function confirmWorkspaceReady(workspace) {
  const terminal = createInterface({input: process.stdin, output: process.stdout});
  const controller = new AbortController();
  let expired = false;
  const timer = setTimeout(() => {
    expired = true;
    controller.abort();
  }, 120000);
  terminal.on('SIGINT', () => controller.abort());
  terminal.on('close', () => controller.abort());
  try {
    const answer = await terminal.question(
      `\nCapture folder: ${workspace}\n` +
      'Review the selected workspace and handle any Workspace Trust prompt yourself.\n' +
      'Do not run the sample program. Keep the capture window visible.\n' +
      'Within two minutes, type READY after preparation, or anything else to cancel: ',
      {signal: controller.signal}
    );
    return answer.trim().toLowerCase() === 'ready';
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error(expired ? 'Workspace preparation timed out.' : 'Workspace preparation was cancelled.', {cause: error});
    }
    throw error;
  } finally {
    clearTimeout(timer);
    terminal.close();
  }
}

async function selectBrowserCapture(application, driver, storyboard) {
  const expected = new URL(storyboard.video.browserUrl);
  const sharing = driver.locator('.browser-share-toggle[aria-label="Stop Sharing with Agent"]:visible');
  const address = driver.locator('.browser-url-display:visible');
  const checkSharing = async () => {
    if (await sharing.count() !== 1 || !await sharing.isEnabled() || await address.count() !== 1) {
      throw new Error('Keep exactly one browser tab visible and explicitly shared with the agent. The runner never grants sharing permissions.');
    }
    const text = (await address.innerText()).trim();
    if (!URL.canParse(text)) throw new Error('Cannot verify the shared browser address.');
    const displayed = new URL(text);
    if (displayed.origin !== expected.origin || displayed.pathname !== expected.pathname || displayed.username || displayed.password) {
      throw new Error('The shared browser tab is not the approved local page.');
    }
    const nativeIds = await application.evaluate(({webContents}, address) => {
      const expected = new URL(address);
      return webContents.getAllWebContents().filter(contents => {
        const value = contents.getURL();
        if (!URL.canParse(value)) return false;
        const current = new URL(value);
        return current.origin === expected.origin && current.pathname === expected.pathname && !current.username && !current.password;
      }).map(contents => contents.id);
    }, expected.href);
    if (nativeIds.length !== 1) throw new Error('Close duplicate preview tabs, including unshared originals, before capture; the approved native browser view must be unique.');
    return nativeIds[0];
  };
  const nativeContentsId = await checkSharing();
  const candidates = [];
  for (const candidate of application.context().pages()) {
    if (candidate !== driver && !candidate.isClosed() && candidate.url() === expected.href &&
        await candidate.evaluate(() => document.visibilityState) === 'visible') candidates.push(candidate);
  }
  if (candidates.length !== 1) throw new Error('Expected exactly one visible, owned browser page at the approved URL; no other surface will be substituted.');
  const browser = candidates[0];
  browser.setDefaultTimeout(15000);
  await browser.waitForFunction(() => document.readyState === 'complete' && document.fonts.status === 'loaded');
  const readViewport = async () => {
    for (let attempt = 0; ; attempt++) {
      try {
        return await browser.evaluate(() => ({
          cssWidth: innerWidth, cssHeight: innerHeight,
          devicePixelRatio, visibility: document.visibilityState
        }));
      } catch (error) {
        if (attempt >= 2 || !/Execution context was destroyed/.test(error.message)) throw error;
        await browser.waitForLoadState('domcontentloaded');
      }
    }
  };
  const viewport = await readViewport();
  if (!Number.isFinite(viewport.cssWidth) || !Number.isFinite(viewport.cssHeight) ||
      viewport.cssWidth <= 0 || viewport.cssHeight <= 0 ||
      !Number.isFinite(viewport.devicePixelRatio) || viewport.devicePixelRatio <= 0 ||
      viewport.visibility !== 'visible') {
    throw new Error('Cannot verify a visible browser viewport.');
  }
  const check = async () => {
    if (await checkSharing() !== nativeContentsId) throw new Error('The approved native browser view changed.');
    const current = new URL(browser.url());
    const size = await readViewport();
    if (current.origin !== expected.origin || current.pathname !== expected.pathname || current.username || current.password ||
        size.visibility !== 'visible' || size.cssWidth !== viewport.cssWidth || size.cssHeight !== viewport.cssHeight ||
        size.devicePixelRatio !== viewport.devicePixelRatio) {
      throw new Error('The browser camera left its approved page, became hidden, or changed native dimensions.');
    }
  };
  return {
    page: browser,
    evidence: {url: expected.href, ...viewport, nativeContentsId, sharedWithAgent: true},
    check,
    capture: async () => {
      await check();
      const result = await application.evaluate(async ({webContents}, id) => {
        const contents = webContents.fromId(id);
        if (!contents || contents.isDestroyed()) throw new Error('The approved browser view is unavailable.');
        const image = await contents.capturePage();
        const factors = image.getScaleFactors();
        if (image.isEmpty() || !factors.length || factors.some(factor => !Number.isFinite(factor) || factor <= 0)) {
          throw new Error('Native browser capture returned no valid image representation.');
        }
        const scaleFactor = Math.max(...factors);
        return {png: image.toPNG({scaleFactor}).toString('base64'), scaleFactor};
      }, nativeContentsId);
      return {bytes: Buffer.from(result.png, 'base64'), scaleFactor: result.scaleFactor};
    }
  };
}

async function verifyBaseline(window, page, profile) {
  await page.waitForFunction(profile => {
    const expectedRatio = profile.deviceScaleFactor * Math.pow(1.2, profile.zoomLevel);
    return Math.abs(innerWidth * devicePixelRatio - profile.width * profile.deviceScaleFactor) <= 1 &&
      Math.abs(innerHeight * devicePixelRatio - profile.height * profile.deviceScaleFactor) <= 1 &&
      Math.abs(devicePixelRatio - expectedRatio) < 0.001 && document.visibilityState === 'visible' &&
      document.querySelector('.monaco-workbench')?.classList.contains('vscode-theme-defaults-themes-dark_modern-json');
  }, profile);
  const windowState = await window.evaluate(browserWindow => ({
    contentSize: browserWindow.getContentSize(),
    zoomLevel: browserWindow.webContents.getZoomLevel(),
    zoomFactor: browserWindow.webContents.getZoomFactor()
  }));
  const viewport = await page.evaluate(() => ({
    width: innerWidth, height: innerHeight, devicePixelRatio,
    visibility: document.visibilityState,
    darkModern: document.querySelector('.monaco-workbench')?.classList.contains('vscode-theme-defaults-themes-dark_modern-json')
  }));
  const expectedZoomFactor = Math.pow(1.2, profile.zoomLevel);
  const expectedRatio = profile.deviceScaleFactor * expectedZoomFactor;
  if (windowState.contentSize[0] !== profile.width || windowState.contentSize[1] !== profile.height ||
      Math.abs(windowState.zoomLevel - profile.zoomLevel) >= 0.001 ||
      Math.abs(windowState.zoomFactor - expectedZoomFactor) >= 0.001 ||
      Math.abs(viewport.width * viewport.devicePixelRatio - profile.width) > 1 ||
      Math.abs(viewport.height * viewport.devicePixelRatio - profile.height) > 1 ||
      Math.abs(viewport.devicePixelRatio - expectedRatio) >= 0.001 ||
      viewport.visibility !== 'visible' || !viewport.darkModern) {
    throw new Error('The rendered viewport, scale, zoom, visibility, or theme does not match the approved baseline.');
  }
  return {window: windowState, viewport};
}

// Follows a window newly opened for the surface, or the current window after it reloads into that surface,
// once exactly one candidate shows the step's target. Other existing windows are never substituted.
async function followWindow(application, previous, known, step, storyboard, options = {}) {
  const expected = Reflect.get(SURFACE_PATHS, step.surface);
  const timeout = options.timeout ?? WINDOW_SWITCH_TIMEOUT;
  const deadline = Date.now() + timeout;
  const matches = candidate => {
    if (candidate.isClosed() || !URL.canParse(candidate.url())) return false;
    return new URL(candidate.url()).pathname.endsWith(expected);
  };
  let next;
  while (!next) {
    if (options.signal?.aborted) throw new Error('The window switch was stopped.');
    options.check?.();
    const ready = [];
    for (const candidate of application.windows()) {
      if ((candidate === previous || !known.has(candidate)) && matches(candidate) &&
          await locate(candidate, storyboard.targets, step.target).isVisible().catch(() => false)) {
        ready.push(candidate);
      }
    }
    if (ready.length > 1) throw new Error(`More than one ${step.surface} window shows the switch target; no window was chosen.`);
    next = ready[0];
    if (!next) {
      if (Date.now() >= deadline) throw new Error(`No ${step.surface} window showed the switch target within ${timeout / 1000} seconds.`);
      await new Promise(resolve => setTimeout(resolve, options.pollMs ?? 250));
    }
  }
  next.setDefaultTimeout(15000);
  const window = await application.browserWindow(next);
  await window.evaluate((browserWindow, size) => browserWindow.setContentSize(size.width, size.height), storyboard.profile);
  const baseline = await verifyBaseline(window, next, storyboard.profile);
  return {page: next, evidence: {surface: step.surface, file: step.file, sameWindow: next === previous, ...baseline}};
}

// A quit confirmation, such as for an agent session still in progress, would otherwise block cleanup indefinitely.
// After the timeout, terminate only the runner's own application process tree and wait for it to exit. On Windows,
// Playwright launches Electron through a shell, so the application's main process ID comes from Electron itself.
async function closeApplication(application, applicationProcessId, dependencies = {}) {
  const timeoutMs = dependencies.closeTimeoutMs ?? APPLICATION_CLOSE_TIMEOUT;
  const closing = application.close();
  const settle = async milliseconds => {
    let timer;
    try {
      return await Promise.race([closing.then(() => true), new Promise(resolve => { timer = setTimeout(() => resolve(false), milliseconds); })]);
    } finally {
      clearTimeout(timer);
    }
  };
  if (await settle(timeoutMs)) return false;
  const alive = dependencies.isProcessAlive || isProcessAlive;
  (dependencies.killProcessTree || killProcessTree)(applicationProcessId);
  application.process().kill();
  if (!await settle(timeoutMs)) throw new Error('The application did not exit after its process tree was terminated.');
  // The shell wrapper can exit before Electron, so cleanup proceeds only once the application's main process is gone.
  const deadline = Date.now() + timeoutMs;
  while (alive(applicationProcessId)) {
    if (Date.now() >= deadline) throw new Error('The application main process was still running after its process tree was terminated.');
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  return true;
}

function isProcessAlive(processId) {
  try {
    process.kill(processId, 0);
    return true;
  } catch (error) {
    return error.code === 'EPERM';
  }
}

function killProcessTree(processId) {
  if (!Number.isInteger(processId) || processId <= 0 || processId === process.pid) {
    throw new Error('Refusing to terminate an unverified application process.');
  }
  try {
    if (process.platform === 'win32') {
      execFileSync('taskkill', ['/PID', String(processId), '/T', '/F'], {windowsHide: true, stdio: 'ignore'});
    } else {
      process.kill(processId, 'SIGKILL');
    }
  } catch (error) {
    // Only an already exited process is a successful termination; otherwise keep the profile lock and runtime.
    if (isProcessAlive(processId)) throw error;
  }
}

async function captureEditor(options, dependencies = {}) {
  const repository = fs.realpathSync(path.resolve(__dirname, '..', '..'));
  const storyboardBytes = fs.readFileSync(options.storyboard);
  const storyboard = validateStoryboard(JSON.parse(storyboardBytes.toString('utf8')));
  const storyboardHash = crypto.createHash('sha256').update(storyboardBytes).digest('hex');
  const sample = storyboard.workspace?.environment === 'sample';
  const preparedSession = storyboard.capture.mode === 'prepared-session';
  const liveAI = storyboard.ai === 'live-approved';
  const gitDemo = storyboard.capture.mode === 'git-demo';
  const singleRun = liveAI || gitDemo;
  if (gitDemo) {
    if (options.gitDemo !== storyboardHash || Boolean(options.video) === Boolean(options.rehearse) ||
        options.replay || !options.waitForReady) {
      throw new Error('Git demo requires --git-demo <approved-storyboard-sha256>, either --video or --rehearse, and --wait-for-ready, without replay.');
    }
  } else if (options.gitDemo !== undefined) {
    throw new Error('Git demo approval requires a git-demo storyboard.');
  }
  if (options.rehearse && (!gitDemo || options.ffmpeg || options.validationFfmpeg)) {
    throw new Error('Rehearsal requires a Git demo, without recording or encoder options.');
  }
  if (liveAI) {
    if (options.liveAI !== storyboardHash || !options.video || options.replay || (!options.waitForReady && !options.reuseReadiness)) {
      throw new Error('Live-AI recording requires --live-ai <approved-storyboard-sha256>, --video, and --wait-for-ready (or --reuse-readiness on a prepared profile), and cannot run as replay.');
    }
  } else if (options.liveAI !== undefined) {
    throw new Error('Live-AI approval requires a live-AI storyboard.');
  }
  if (!!options.preparedSession !== preparedSession) {
    throw new Error('Prepared-session screenshots require both a reviewed prepared-session storyboard and explicit capture opt-in.');
  }
  if (preparedSession && (options.replay || options.video)) {
    throw new Error('Prepared-session screenshots cannot run as replay or video.');
  }
  if (sample && !options.replay && !preparedSession && !liveAI) {
    throw new Error('The persistent sample environment is for instruction replay only unless explicitly approved for prepared-session screenshots.');
  }
  const article = fs.realpathSync(path.resolve(repository, ...storyboard.article.split('/')));
  if (!isWithinRoot(repository, article) || !fs.statSync(article).isFile()) {
    throw new Error('Storyboard article must be an existing file inside the repository.');
  }
  if (options.video && !storyboard.video) {
    throw new Error('This storyboard does not define video reset and recording steps.');
  }
  const needsPreparation = Boolean(storyboard.workspace || storyboard.fixture?.openFolder || gitDemo || options.replay);
  if (options.reuseReadiness && (!storyboard.workspace || preparedSession || gitDemo)) {
    throw new Error('Reusing profile readiness requires an existing-workspace capture (not prepared-session or git-demo).');
  }
  if (needsPreparation && !options.waitForReady && !options.reuseReadiness && !dependencies.confirmReady && (!process.stdin.isTTY || !process.stdout.isTTY)) {
    throw new Error('Folder capture requires an interactive terminal, or --wait-for-ready for an explicit chat readiness response.');
  }
  if (options.workspace && options.workspaceRoot) {
    throw new Error('Supply either --workspace or --workspace-root, not both.');
  }
  if (storyboard.workspace && options.workspaceRoot !== undefined) {
    if (!storyboard.workspace.name) {
      throw new Error('Resolving --workspace-root requires workspace.name in the storyboard.');
    }
    if (typeof options.workspaceRoot !== 'string' || !path.isAbsolute(options.workspaceRoot)) {
      throw new Error('Existing-workspace capture requires an absolute --workspace-root path.');
    }
  }
  if (storyboard.workspace && (((!options.workspaceRoot && (typeof options.workspace !== 'string' || !path.isAbsolute(options.workspace))) ||
      typeof options.captureProfile !== 'string' || !path.isAbsolute(options.captureProfile)))) {
    throw new Error('Existing-workspace capture requires absolute --workspace (or --workspace-root with workspace.name) and --capture-profile paths.');
  }
  if (!storyboard.workspace && (options.workspace || options.workspaceRoot || options.captureProfile)) {
    throw new Error('Workspace and profile options require an existing-workspace storyboard.');
  }
  if (options.waitForReady && !needsPreparation) {
    throw new Error('Readiness confirmation requires a folder or existing-workspace storyboard.');
  }
  if (process.platform !== storyboard.profile.platform && !dependencies.launch) {
    throw new Error('This capture pilot requires Windows.');
  }
  if (!path.isAbsolute(options.executable) || !/^[a-f0-9]{40}$/i.test(options.revision)) {
    throw new Error('Supply an absolute installed VS Code executable path and its full build revision.');
  }
  if (options.video && (typeof options.ffmpeg !== 'string' || !path.isAbsolute(options.ffmpeg))) {
    throw new Error('Video capture requires an absolute --ffmpeg encoder path.');
  }
  if (options.validationFfmpeg !== undefined && (!singleRun || !options.video || !path.isAbsolute(options.validationFfmpeg))) {
    throw new Error('An explicit --validation-ffmpeg path is supported only for single-run videos.');
  }
  if (singleRun && options.video && storyboard.video.maxDurationSeconds > 30 && !options.validationFfmpeg) {
    throw new Error('Long single-run takes require a full --validation-ffmpeg path before product launch.');
  }
  const executable = fs.realpathSync(options.executable);
  const encoder = options.video ? fs.realpathSync(options.ffmpeg) : undefined;
  const validationEncoder = options.validationFfmpeg ? fs.realpathSync(options.validationFfmpeg) : encoder;
  if (singleRun && options.video && storyboard.video.maxDurationSeconds > 30) {
    (dependencies.assertLongVideoDecoder || require('./capture-video').assertLongVideoDecoder)(validationEncoder);
  }
  const output = fs.realpathSync(options.output);
  if (!fs.statSync(output).isDirectory() || isWithinRoot(repository, output) || isWithinRoot(output, repository)) {
    throw new Error('Capture output must be an existing private directory outside the repository and its ancestors.');
  }
  const launch = dependencies.launch || (launchOptions => require('playwright-core')._electron.launch(launchOptions));
  let existingWorkspace;
  if (storyboard.workspace) {
    if (options.workspaceRoot) {
      const workspaceRoot = fs.realpathSync(options.workspaceRoot);
      if (!fs.statSync(workspaceRoot).isDirectory()) {
        throw new Error('Capture --workspace-root must be an existing directory.');
      }
      const candidate = path.join(workspaceRoot, storyboard.workspace.name);
      const info = fs.lstatSync(candidate);
      const resolved = fs.realpathSync(candidate);
      if (info.isSymbolicLink() || !info.isDirectory() || !isWithinRoot(workspaceRoot, resolved) ||
          path.dirname(resolved) !== workspaceRoot) {
        throw new Error('Resolved workspace must be a direct non-link directory inside --workspace-root.');
      }
      existingWorkspace = resolved;
    } else {
      existingWorkspace = fs.realpathSync(options.workspace);
    }
  }
  if (existingWorkspace && (!fs.statSync(existingWorkspace).isDirectory() ||
      isWithinRoot(existingWorkspace, output) || isWithinRoot(output, existingWorkspace))) {
    throw new Error('Capture output must be separate from the existing workspace.');
  }
  const runDirectory = fs.mkdtempSync(path.join(output, `${storyboard.id}-`));
  const runtime = path.join(runDirectory, 'runtime');
  const environment = launchEnvironment(runtime);
  const workspace = existingWorkspace || path.join(runtime, gitDemo ? (storyboard.gitDemo.folderName || 'git-practice') : 'workspace');
  const fixture = gitDemo
    ? (storyboard.gitDemo.entry ? path.join(workspace, storyboard.gitDemo.entry) : undefined)
    : path.join(workspace, storyboard.workspace?.entry || storyboard.fixture.file);
  const manifest = {
    schemaVersion: 1,
    storyboard: { id: storyboard.id, article: storyboard.article, file: 'storyboard.json',
      sha256: storyboardHash },
    articleHash: crypto.createHash('sha256').update(fs.readFileSync(article)).digest('hex'),
    sourceRevision: execFileSync('git', ['rev-parse', 'HEAD'], {cwd: repository, encoding: 'utf8'}).trim(),
    runnerSha256: crypto.createHash('sha256').update(fs.readFileSync(__filename)).digest('hex'),
    storyboardRunnerSha256: crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname, 'storyboard.js'))).digest('hex'),
    storyboardSchemaSha256: crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname, '..', 'schemas', 'storyboard.schema.json'))).digest('hex'),
    preparationRunnerSha256: crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname, 'capture-preparation.js'))).digest('hex'),
    execution: storyboard.execution,
    createdAt: new Date().toISOString(),
    status: 'failed',
    profile: storyboard.profile,
    ai: storyboard.ai,
    approval: 'human-visual-review-required',
    ...(preparedSession || singleRun ? {mode: storyboard.capture.mode, surface: storyboard.capture.surface} : {}),
    ...(gitDemo ? {gitDemo: {approvedStoryboardSha256: storyboardHash, check: 'pending',
      runnerSha256: crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname, 'capture-git.js'))).digest('hex')}} : {}),
    privacy: { textScan: 'not-run', pixelReview: options.replay || options.rehearse ? 'not-captured' : 'required' },
    ...(options.rehearse ? {purpose: 'git-demo-rehearsal', approval: 'not-a-media-candidate'} : {}),
    ...(options.replay ? {purpose: 'procedure-replay', approval: 'not-a-media-candidate'} : {})
  };
  let application;
  let captureProfile;
  let workspaceSnapshot;
  let failure;
  let closed = true;
  let manifestPersisted = false;
  let stage = 'preparation';
  let checkCancellation = () => {};
  try {
    fs.writeFileSync(path.join(runDirectory, manifest.storyboard.file), storyboardBytes, {flag: 'wx', mode: 0o600});
    if (storyboard.workspace) {
      workspaceSnapshot = snapshotWorkspace(workspace, storyboard.workspace.entry, sample ? 'sample' : 'isolated');
      if (liveAI) workspaceSnapshot = snapshotSampleFiles(workspace, storyboard.workspace.excludedDirectories);
      manifest.workspace = {path: workspace, entry: storyboard.workspace.entry, files: workspaceSnapshot, check: 'pending'};
      captureProfile = acquireCaptureProfile(options.captureProfile, workspace, storyboard.channel, runDirectory, sample ? 'sample' : 'isolated');
      manifest.captureProfile = {path: captureProfile.root, retained: true, lockRetained: true};
      if (liveAI) {
        manifest.liveAI = {
          ...storyboard.liveAI, approvedStoryboardSha256: storyboardHash,
          workspace, captureProfile: captureProfile.root, revision: options.revision,
          allowedChanges: storyboard.workspace.allowedChanges,
          excludedDirectories: storyboard.workspace.excludedDirectories || []
        };
      }
      // Workspace Trust uses application-shared storage under the home directory, not only user-data.
      environment.HOME = path.join(captureProfile.root, 'home');
      environment.USERPROFILE = environment.HOME;
      if (sample) {
        environment.APPDATA = path.join(captureProfile.root, 'appdata');
        environment.LOCALAPPDATA = path.join(captureProfile.root, 'localappdata');
        environment.COPILOT_HOME = path.join(captureProfile.root, 'copilot');
        manifest.environment = 'persistent-sample';
      }
    }
    const userData = captureProfile?.userData || path.join(runtime, 'profile');
    const extensions = path.join(sample ? captureProfile.root : runtime, 'extensions');
    for (const directory of new Set([
      userData, extensions, workspace,
      environment.HOME, environment.APPDATA, environment.LOCALAPPDATA, environment.TEMP, environment.COPILOT_HOME
    ])) {
      fs.mkdirSync(directory, { recursive: true });
    }
    const userDirectory = path.join(userData, 'User');
    fs.mkdirSync(userDirectory, {recursive: true});
    if (gitDemo) {
      prepareGitDemo(runtime, environment);
      for (const item of storyboard.gitDemo.seedFiles || []) {
        fs.writeFileSync(path.join(workspace, item.file), item.content, 'utf8');
      }
    }
    const settings = {
      'workbench.colorTheme': storyboard.profile.theme,
      'window.zoomLevel': storyboard.profile.zoomLevel,
      'workbench.startupEditor': 'none',
      'workbench.tips.enabled': false,
      'workbench.secondarySideBar.defaultVisibility': 'hidden',
      'breadcrumbs.enabled': false,
      'chat.disableAIFeatures': !sample,
      'telemetry.telemetryLevel': 'off',
      'update.mode': 'none',
      'extensions.autoUpdate': false,
      'extensions.autoCheckUpdates': false,
      ...(storyboard.workspace ? sample ? SAMPLE_WORKSPACE_SETTINGS : WORKSPACE_SETTINGS : {}),
      ...(gitDemo ? {...WORKSPACE_SETTINGS, 'git.enabled': true, 'git.autofetch': false,
        'git.openRepositoryInParentFolders': 'never', 'files.eol': '\n'} : {})
    };
    const settingsFile = path.join(userDirectory, 'settings.json');
    if (sample) {
      manifest.settings = prepareSampleSettings(settingsFile, settings);
    } else {
      manifest.settings = settings;
      fs.writeFileSync(settingsFile, JSON.stringify(settings, null, 2));
    }
    if (storyboard.fixture) fs.writeFileSync(fixture, storyboard.fixture.content);
    stage = 'launch';
    application = await launch({
      executablePath: executable,
      args: [
        '--new-window', ...(!sample ? ['--disable-extensions', '--use-inmemory-secretstorage'] : []),
        '--skip-welcome', '--skip-release-notes', '--disable-updates', '--disable-telemetry',
        '--force-device-scale-factor=1', '--locale=en',
        '--user-data-dir', userData,
        '--extensions-dir', extensions,
        ...(preparedSession || singleRun ? [...(storyboard.capture.surface === 'agents' ? ['--agents'] : []), workspace, ...(singleRun && fixture && storyboard.capture.surface !== 'agents' && !storyboard.video?.browserUrl ? ['--goto', fixture] : [])] :
          [...(storyboard.workspace || storyboard.fixture?.openFolder ? [workspace, '--goto'] : []), fixture])
      ],
      env: environment,
      cwd: workspace,
      timeout: 60000,
      offline: !sample,
      acceptDownloads: false
    });
    closed = false;
    manifest.processId = application.process().pid;
    const identity = await application.evaluate(({app}) => ({
      appPath: app.getAppPath(), version: app.getVersion(), processId: process.pid
    }));
    manifest.applicationProcessId = identity.processId;
    const configuration = JSON.parse(fs.readFileSync(path.join(identity.appPath, 'product.json'), 'utf8'));
    const product = {revision: configuration.commit, quality: configuration.quality, version: identity.version};
    const quality = storyboard.channel === 'insiders' ? 'insider' : 'stable';
    manifest.product = product;
    if (product.revision !== options.revision || product.quality !== quality) {
      throw new ProcedureFailure('prerequisite', 'build-mismatch', `Running product does not match the requested ${storyboard.channel} build.`);
    }
    stage = 'window';
    const page = await application.firstWindow();
    page.setDefaultTimeout(15000);
    await page.locator('.monaco-workbench').waitFor({state: 'visible'});
    if (preparedSession || singleRun) {
      const expected = Reflect.get(SURFACE_PATHS, storyboard.capture.surface);
      if (!new URL(page.url()).pathname.endsWith(expected)) {
        throw new ProcedureFailure('prerequisite', 'window-mismatch', 'The launched window does not match the reviewed capture surface.');
      }
    }
    const window = await application.browserWindow(page);
    await window.evaluate((browserWindow, size) => browserWindow.setContentSize(size.width, size.height), storyboard.profile);
    if (needsPreparation) {
      if (options.reuseReadiness && captureProfile?.readinessConfirmedAt) {
        stage = 'baseline';
        manifest.workspacePreparation = {
          status: 'confirmed',
          confirmedAt: captureProfile.readinessConfirmedAt,
          reusedFromProfile: true
        };
      } else {
        if (options.reuseReadiness && !options.waitForReady && !dependencies.confirmReady && (!process.stdin.isTTY || !process.stdout.isTTY)) {
          throw new ProcedureFailure('prerequisite', 'readiness-required', 'Capture profile has no prior confirmed readiness; confirm Workspace Trust with --wait-for-ready first.');
        }
        stage = 'readiness';
        manifest.workspacePreparation = {status: 'awaiting-human'};
        const ready = options.waitForReady ? await (dependencies.waitForReadiness || waitForReadiness)(runDirectory, workspace,
          preparedSession || liveAI ? PREPARED_SESSION_READINESS_TIMEOUT : undefined) :
          await (dependencies.confirmReady || confirmWorkspaceReady)(workspace);
        if (ready !== true) {
          manifest.workspacePreparation.status = 'cancelled';
          throw new ProcedureFailure('prerequisite', 'readiness-denied', 'Workspace preparation was cancelled. No candidate was saved.');
        }
        stage = 'baseline';
        const confirmedAt = new Date().toISOString();
        captureProfile?.recordReadinessConfirmed?.(confirmedAt);
        manifest.workspacePreparation = {status: 'confirmed', confirmedAt};
        if (singleRun) checkCancellation = captureCancellationCheck(runDirectory);
      }
    }
    const baseline = await verifyBaseline(window, page, storyboard.profile);
    manifest.window = baseline.window;
    manifest.viewport = baseline.viewport;
    const browserCapture = storyboard.video?.browserUrl ?
      await (dependencies.selectBrowserCapture || selectBrowserCapture)(application, page, storyboard) : undefined;
    const surfaces = browserCapture ? {browser: browserCapture.page} : {};
    if (browserCapture) manifest.browserCapture = browserCapture.evidence;
    let activePage = page;
    const followsWindows = Boolean(storyboard.video?.steps.some(step => step.kind === 'switch-window'));
    const scanPage = async observed => {
      const visibility = await observed.evaluate(() => document.visibilityState);
      if (visibility !== 'visible') {
        throw new ProcedureFailure('environment', 'window-not-visible', 'Attended capture requires a visible page throughout the run.');
      }
      const visibleText = await observed.locator('body').innerText();
      const title = await observed.title();
      try {
        checkVisibleText(`${title}\n${visibleText}`, [
          ...storyboard.privacy.denyText, os.homedir(), path.basename(os.homedir()),
          process.env.USERPROFILE || os.homedir(), os.userInfo().username
        ]);
      } catch (error) {
        manifest.privacy.textScan = 'failed';
        throw error;
      }
    };
    const checkPrivacy = async () => {
      checkCancellation();
      if (browserCapture) await browserCapture.check();
      for (const observed of browserCapture ? [activePage, browserCapture.page] : [activePage]) {
        for (let attempt = 0; ; attempt++) {
          try {
            await scanPage(observed);
            break;
          } catch (error) {
            // A reloading window or browser page replaces its document mid-scan; scan the new document rather than skipping it.
            if (!(followsWindows || browserCapture) || attempt >= 2 || !/Execution context was destroyed/.test(error.message)) throw error;
            await observed.waitForLoadState('domcontentloaded');
          }
        }
      }
    };
    stage = 'steps';
    if (gitDemo) {
      const expectedInitial = (storyboard.gitDemo.seedFiles || []).map(item => item.file).sort();
      if (JSON.stringify(fs.readdirSync(workspace).sort()) !== JSON.stringify(expectedInitial)) {
        throw new Error(expectedInitial.length
          ? 'Git demo must start with only its approved generated starter files. No actions were recorded.'
          : 'Git demo must start with an empty generated workspace. No actions were recorded.');
      }
    }
    manifest.steps = await runSteps(page, storyboard, storyboard.steps, checkPrivacy, 'steps', Date.now(), surfaces);
    await checkPrivacy();
    manifest.privacy.textScan = 'passed';
    if (options.rehearse) {
      const rehearse = dependencies.recordVideo || require('./capture-video').recordStoryboardVideo;
      manifest.rehearsal = await rehearse(page, application, storyboard, runDirectory, undefined, checkPrivacy, {rehearsal: true});
    }
    if (!options.replay && !options.rehearse) {
      const highlightRectangles = storyboard.capture.highlights ? await collectHighlightRectangles(page, storyboard) : undefined;
      await checkPrivacy();
      const encoded = browserCapture ? undefined : await window.evaluate(async browserWindow =>
        (await browserWindow.capturePage()).toPNG().toString('base64'));
      const browserImage = browserCapture ? await browserCapture.capture() : undefined;
      const bytes = browserImage ? browserImage.bytes : Buffer.from(encoded, 'base64');
      if (browserImage && (!Buffer.isBuffer(bytes) || bytes.length < 24)) throw new Error('Native browser capture did not produce image data.');
      const imageProfile = browserImage ? {...storyboard.profile, width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20)} : storyboard.profile;
      const minBrowserWidth = storyboard.video?.browserCamera === 'window' ? 640 : 1280;
      const minBrowserHeight = storyboard.video?.browserCamera === 'window' ? 480 : 720;
      if (browserImage && (imageProfile.width < minBrowserWidth || imageProfile.height < minBrowserHeight ||
          imageProfile.width > storyboard.profile.width || imageProfile.height > storyboard.profile.height)) {
        throw new Error(`Native browser pixels must fit between ${minBrowserWidth}x${minBrowserHeight} and the capture window; received ${imageProfile.width}x${imageProfile.height}. No resizing was applied.`);
      }
      validatePng(bytes, imageProfile.width, imageProfile.height);
      if (browserImage) Object.assign(manifest.browserCapture,
        {width: imageProfile.width, height: imageProfile.height, nativeScaleFactor: browserImage.scaleFactor});
      const file = path.join(runDirectory, storyboard.capture.file);
      fs.writeFileSync(file, bytes, {flag: 'wx'});
      manifest.asset = {
        file: storyboard.capture.file, alt: storyboard.capture.alt,
        method: browserCapture ? 'electron-browser-content' : 'electron-window-content',
        sha256: crypto.createHash('sha256').update(bytes).digest('hex'), bytes: bytes.length
      };
      if (highlightRectangles) {
        assertStableHighlights(highlightRectangles, await collectHighlightRectangles(page, storyboard));
        const strokeWidth = storyboard.capture.highlights.strokeWidth ?? 2;
        const result = await application.evaluate(renderHighlights, {
          png: encoded, width: storyboard.profile.width, height: storyboard.profile.height,
          rectangles: highlightRectangles, strokeWidth
        });
        const highlighted = Buffer.from(result.png, 'base64');
        validatePng(highlighted, storyboard.profile.width, storyboard.profile.height);
        const name = `${path.basename(storyboard.capture.file, '.png')}-highlighted.png`;
        fs.writeFileSync(path.join(runDirectory, name), highlighted, {flag: 'wx'});
        manifest.highlighted = {
          file: name, alt: storyboard.capture.alt, method: 'pixel-rectangles',
          sourceFile: manifest.asset.file, sourceSha256: manifest.asset.sha256,
          runnerSha256: crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname, 'capture-highlights.js'))).digest('hex'),
          sha256: crypto.createHash('sha256').update(highlighted).digest('hex'), bytes: highlighted.length,
          color: '#FF0000', strokeWidth, rectangles: highlightRectangles,
          verification: result.verification, humanVisualReviewRequired: true
        };
      }
      if (options.video) {
        manifest.video = {
          file: storyboard.video.file, status: 'recording',
          runnerSha256: crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname, 'capture-video.js'))).digest('hex'),
          validationRunnerSha256: crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname, 'video-validation.js'))).digest('hex'),
          encoderSha256: crypto.createHash('sha256').update(fs.readFileSync(encoder)).digest('hex'),
          ...(options.validationFfmpeg ? {validationEncoderSha256: crypto.createHash('sha256').update(fs.readFileSync(validationEncoder)).digest('hex')} : {})
        };
        const record = dependencies.recordVideo || require('./capture-video').recordStoryboardVideo;
        const knownWindows = followsWindows ? new Set(application.windows()) : undefined;
        const switchWindow = async (step, signal) => {
          const result = await (dependencies.followWindow || followWindow)(application, activePage, knownWindows, step, storyboard,
            {signal, check: checkCancellation});
          knownWindows.add(result.page);
          // Windows that opened during this switch are not new for a later switch.
          for (const opened of application.windows()) knownWindows.add(opened);
          activePage = result.page;
          (manifest.windowSwitches ||= []).push(result.evidence);
          return result.page;
        };
        Object.assign(manifest.video, await record(page, application, storyboard, runDirectory, validationEncoder, checkPrivacy,
          {surfaces, videoProfile: imageProfile, ...(followsWindows ? {switchWindow} : {})}));
      }
    }
    checkCancellation();
    manifest.status = options.replay || options.rehearse ? 'passed' : 'candidate';
  } catch (error) {
    failure = error;
    if (error.steps) {
      if (error.failure.phase === 'steps') manifest.steps = error.steps;
      else manifest.failedSteps = {phase: error.failure.phase, steps: error.steps};
    }
    const category = ['preparation', 'readiness'].includes(stage) ? 'prerequisite' : 'environment';
    manifest.failures = [failureDetails(error, category, `${stage}-failed`)];
    manifest.error = options.replay ? `${manifest.failures[0].category}: ${manifest.failures[0].code}` : error.message;
    if (manifest.workspacePreparation?.status === 'awaiting-human') {
      manifest.workspacePreparation.status = 'failed';
    }
  } finally {
    try {
      if (application) {
        const terminated = await closeApplication(application, manifest.applicationProcessId, dependencies);
        if (terminated) manifest.closeMethod = 'terminated-after-timeout';
        closed = true;
      }
    } catch (error) {
      failure = failure ? new AggregateError([failure, error], 'Capture and process cleanup failed.') : error;
      (manifest.failures ||= []).push({category: 'cleanup', code: 'process-close-failed'});
      manifest.cleanupError = options.replay ? 'process-close-failed' : error.message;
    }
    if (gitDemo && closed && !failure) {
      try {
        manifest.gitDemo.result = (dependencies.verifyGitDemo || verifyGitDemo)(workspace, storyboard.gitDemo, environment);
        manifest.gitDemo.check = 'passed';
      } catch (error) {
        failure = error;
        manifest.gitDemo.check = 'failed';
        (manifest.failures ||= []).push({category: 'environment', code: 'git-demo-outcome-failed'});
      }
    }
    try {
      if (closed) {
        fs.rmSync(runtime, {recursive: true, force: true, maxRetries: 10, retryDelay: 250});
      } else {
        manifest.runtimeRetained = true;
      }
    } catch (error) {
      failure = failure ? new AggregateError([failure, error], 'Capture and directory cleanup failed.') : error;
      (manifest.failures ||= []).push({category: 'cleanup', code: 'directory-cleanup-failed'});
      manifest.cleanupError = options.replay ? 'directory-cleanup-failed' : error.message;
    }
    if (captureProfile && closed) {
      try {
        captureProfile.release();
        manifest.captureProfile.lockRetained = false;
      } catch (error) {
        failure = failure ? new AggregateError([failure, error], 'Capture and profile unlock failed.') : error;
        (manifest.failures ||= []).push({category: 'cleanup', code: 'profile-unlock-failed'});
        manifest.cleanupError = options.replay ? 'profile-unlock-failed' : error.message;
      }
    }
    if (workspaceSnapshot) {
      try {
        if (liveAI) {
          manifest.workspace.after = snapshotSampleFiles(workspace, storyboard.workspace.excludedDirectories);
          manifest.workspace.changes = approvedWorkspaceChanges(workspaceSnapshot, manifest.workspace.after, storyboard.workspace.allowedChanges);
          manifest.workspace.check = 'within-approved-scope';
        } else if (JSON.stringify(snapshotWorkspace(workspace, storyboard.workspace.entry, sample ? 'sample' : 'isolated')) !== JSON.stringify(workspaceSnapshot)) {
          throw new Error('The workspace entry or configuration files changed during capture. No changes were rolled back.');
        } else {
          manifest.workspace.check = 'unchanged';
        }
      } catch (error) {
        failure = failure ? new AggregateError([failure, error], `${failure.message}; ${error.message}`) : error;
        if (manifest.workspace) manifest.workspace.check = 'failed';
        (manifest.failures ||= []).push({category: 'environment', code: 'workspace-changed'});
        manifest.workspaceError = options.replay ? 'workspace-changed' : error.message;
      }
    }
    try {
      checkCancellation();
    } catch (error) {
      failure = failure ? new AggregateError([failure, error], 'Capture failed or was cancelled.') : error;
      (manifest.failures ||= []).push({category: 'environment', code: 'capture-cancelled'});
    }
    if (failure) {
      manifest.status = 'failed';
      manifest.error ||= options.replay ? 'Replay did not complete successfully.' : failure.message;
      if (manifest.video) {
        manifest.video.status = 'failed';
      }
      if (manifest.liveAI) manifest.liveAI.submittedWorkMayContinue = true;
    }
    try {
      fs.writeFileSync(path.join(runDirectory, 'capture.json'), JSON.stringify(manifest, null, 2));
      manifestPersisted = true;
    } catch (error) {
      failure = failure ? new AggregateError([failure, error], 'Capture and manifest persistence failed.') : error;
      (manifest.failures ||= []).push({category: 'environment', code: 'capture-manifest-write-failed'});
      manifest.status = 'failed';
      manifest.error ||= 'Capture manifest could not be saved.';
      if (manifest.video) manifest.video.status = 'failed';
    }
  }
  if (failure) {
    const message = manifestPersisted ?
      `Capture failed; inspect ${path.join(runDirectory, 'capture.json')}: ${options.replay ? manifest.error : failure.message}` :
      'Capture failed; the private capture manifest could not be saved. Private runtime state may remain.';
    const error = new Error(message, {cause: failure});
    error.capture = {directory: runDirectory, manifest, manifestPersisted};
    throw error;
  }
  return { directory: runDirectory, manifest };
}

async function main(args = process.argv.slice(2)) {
  if (args.length === 1 && args[0] === '--help') {
    console.log('Usage: node build/media/capture.js --executable <Code.exe> --revision <build-commit> --output <private-directory> [--storyboard <file>] [--video --ffmpeg <encoder.exe>]');
    console.log('Existing workspace: --workspace <folder> (or --workspace-root <root-folder> with workspace.name) --capture-profile <dedicated-directory> [--wait-for-ready]');
    console.log('Prepared-session screenshots: add --prepared-session for a reviewed observation-only sample storyboard.');
    console.log('Live-AI videos: --live-ai <approved-storyboard-sha256> --video --wait-for-ready. Approve AI use and the exact script separately before launch.');
    console.log('Git demo: --git-demo <approved-storyboard-sha256> --video --wait-for-ready. Approve one synthetic first commit; no AI, remotes, or personal profile.');
    console.log('Git demo rehearsal: replace --video and encoder options with --rehearse. Executes once in a fresh disposable folder, without saving pixels.');
    console.log('For live-AI takes longer than 30 seconds, also supply --validation-ffmpeg <approved-full-ffmpeg.exe>.');
    console.log('Relay an explicit human decision: --confirm-ready <run-directory> --token <token>, or --cancel-ready <run-directory> --token <token>');
    console.log('Cancel an active live-AI capture: --cancel-capture <run-directory> --token <readiness-token>. Submitted AI work might need separate cancellation.');
    return;
  }
  if (['--confirm-ready', '--cancel-ready', '--cancel-capture'].includes(args[0])) {
    if (args.length !== 4 || args[2] !== '--token') {
      throw new Error('Readiness responses require a run directory and --token.');
    }
    if (args[0] === '--cancel-capture') {
      replyToCaptureCancellation(args[1], args[3]);
      console.log('Capture cancellation requested. Check the final capture manifest; submitted AI work might need separate cancellation.');
    } else {
      replyToReadiness(args[1], args[3], args[0] === '--confirm-ready');
      console.log('Human readiness response recorded. This does not approve any media asset.');
    }
    return;
  }
  const options = new Map();
  for (let index = 0; index < args.length; index++) {
    const option = args.at(index);
    const value = ['--video', '--rehearse', '--wait-for-ready', '--reuse-readiness', '--prepared-session'].includes(option) ? true : args.at(++index);
    if (!['--executable', '--revision', '--output', '--storyboard', '--video', '--rehearse', '--ffmpeg', '--validation-ffmpeg', '--workspace', '--workspace-root', '--capture-profile', '--wait-for-ready', '--reuse-readiness', '--prepared-session', '--live-ai', '--git-demo'].includes(option) ||
        options.has(option) || !value || (typeof value === 'string' && value.startsWith('--'))) {
      throw new Error('Supply each capture option once with a value; use --help for usage.');
    }
    options.set(option, value);
  }
  if (!options.has('--executable') || !options.has('--revision') || !options.has('--output')) {
    throw new Error('Capture requires --executable, --revision, and --output.');
  }
  if (options.has('--video') !== options.has('--ffmpeg')) {
    throw new Error('Video capture requires both --video and --ffmpeg <encoder.exe>.');
  }
  const result = await captureEditor({
    executable: options.get('--executable'),
    revision: options.get('--revision'),
    output: options.get('--output'),
    video: options.has('--video'),
    rehearse: options.has('--rehearse'),
    ffmpeg: options.get('--ffmpeg'),
    validationFfmpeg: options.get('--validation-ffmpeg'),
    workspace: options.get('--workspace'),
    workspaceRoot: options.get('--workspace-root'),
    captureProfile: options.get('--capture-profile'),
    waitForReady: options.has('--wait-for-ready'),
    reuseReadiness: options.has('--reuse-readiness'),
    preparedSession: options.has('--prepared-session'),
    liveAI: options.get('--live-ai'),
    gitDemo: options.get('--git-demo'),
    storyboard: options.get('--storyboard') || path.join(__dirname, 'storyboards', 'editor-find.json')
  });
  console.log(JSON.stringify(result, null, 2));
}

if (require.main === module) {
  main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = { captureEditor, checkVisibleText, followWindow, main, selectBrowserCapture, validatePng, validateStoryboard };
