'use strict';

/* eslint-disable security/detect-non-literal-fs-filename -- Test writes and reads are confined to the temporary fixture. */

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

function runRelease(t, { wsl = true, nodeStatus = 0, windowsNodeStatus = 0 } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'vscode-docs-release-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'build', 'release'), { recursive: true });
  fs.mkdirSync(path.join(root, 'release-notes', 'images', '1_114'), { recursive: true });
  fs.copyFileSync(path.join(__dirname, 'docs-release-part2.sh'), path.join(root, 'build', 'release', 'docs-release-part2.sh'));
  const result = spawnSync(process.env.BASH || 'bash', [
    '-c', `
      record() { printf '%s\\n' "$*" >> calls.log; }
      node() {
        if [[ "$1" == -e ]]; then
          record 'probe node'
          if [[ "$NODE_STATUS" != 0 ]]; then echo 'VipsOperation: class "text" not found' >&2; fi
          return "$NODE_STATUS"
        fi
        record "node \${1##*/}"
      }
      node.exe() {
        if [[ "$1" == -e ]]; then
          record 'probe node.exe'
          if [[ "$WINDOWS_NODE_STATUS" != 0 ]]; then echo 'Missing native sharp' >&2; fi
          return "$WINDOWS_NODE_STATUS"
        fi
        record "node.exe $1 $2"
      }
      bash() { record "\${1##*/}"; }
      source "$0" "$@"
    `,
    './build/release/docs-release-part2.sh', '1.114.0', '2026-05-07'
  ], {
    cwd: root,
    env: { ...process.env, WSL_DISTRO_NAME: wsl ? 'Ubuntu' : '', NODE_STATUS: String(nodeStatus), WINDOWS_NODE_STATUS: String(windowsNodeStatus) },
    encoding: 'utf8'
  });
  assert.ifError(result.error);
  return { ...result, calls: fs.readFileSync(path.join(root, 'calls.log'), 'utf8').trim().split('\n') };
}

const releaseSteps = ['optimize-images.sh', 'optimize-videos.sh', 'node create-release-notes.js'];

test('uses the current Node runtime for Step 4 when it can render text', t => {
  const result = runRelease(t);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(result.calls, ['probe node', ...releaseSteps, 'node generate-social-image.js']);
});

test('uses Windows Node only for Step 4 when WSL cannot render text', t => {
  const result = runRelease(t, { nodeStatus: 1 });
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(result.calls, ['probe node', 'probe node.exe', ...releaseSteps, 'node.exe build/assets/generate-social-image.js 1.115']);
  assert.match(result.stdout, /Using Windows Node\.js for Step 4/);
});

test('fails before changing release files when neither WSL nor Windows Node can render text', t => {
  const result = runRelease(t, { nodeStatus: 1, windowsNodeStatus: 1 });
  assert.equal(result.status, 1);
  assert.deepEqual(result.calls, ['probe node', 'probe node.exe']);
  assert.match(result.stderr, /class "text" not found/);
  assert.match(result.stderr, /Missing native sharp/);
  assert.match(result.stderr, /npm ci/);
});

test('does not try Windows Node outside WSL', t => {
  const result = runRelease(t, { wsl: false, nodeStatus: 1 });
  assert.equal(result.status, 1);
  assert.deepEqual(result.calls, ['probe node']);
});
