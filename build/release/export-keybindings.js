'use strict';

/* eslint-disable security/detect-non-literal-fs-filename -- Reads and writes validated keybinding export paths. */

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { cleanupKeybindings, keybindingFiles } = require('./cleanup-keybindings');

const isolatedStateDirs = [
	['--user-data-dir', 'data'],
	['--extensions-dir', 'extensions'],
	['--shared-data-dir', 'shared'],
	['--agent-plugins-dir', 'agent-plugins'],
	['--agents-user-data-dir', 'agents-data'],
	['--agents-extensions-dir', 'agents-extensions'],
];

function insidersLauncher(run, cwd) {
	const wsl = Boolean(process.env.WSL_DISTRO_NAME);
	const capture = (command, args) => run(command, args, { cwd, stdio: 'pipe' }).trim();
	const buildArgs = (flags, stateRoot, output, joinPath = path.join) => [
		...flags,
		...isolatedStateDirs.flatMap(([flag, dir]) => [flag, joinPath(stateRoot, dir)]),
		'--export-default-keybindings', output,
	];
	const launchNative = (flags, stateRoot, output) => run('code-insiders',
		['--wait', ...buildArgs(flags, stateRoot, output)], { cwd, timeout: 120_000 });
	if (process.platform !== 'win32' && !wsl) {
		return launchNative;
	}

	let launcher;
	try {
		launcher = capture('where.exe', ['code-insiders.cmd']).split(/\r?\n/)[0];
	} catch (error) {
		if (wsl && (error.cause?.code === 'ENOENT' || error.exitCode === 1)) {
			return launchNative;
		}
		throw new Error(`Put the VS Code Insiders CLI (code-insiders.cmd) on PATH.\n${error.message}`, { cause: error });
	}

	// Launch the app directly so completion follows the export process, not the CLI's editor wait marker.
	// Direct launch bypasses cli.ts (--transient), so isolate all transient state directories explicitly.
	const executable = path.win32.resolve(launcher, '..', '..', 'Code - Insiders.exe');
	const executablePath = wsl ? capture('wslpath', ['-u', executable]) : executable;
	const env = { ...process.env };
	delete env.ELECTRON_RUN_AS_NODE;
	delete env.VSCODE_DEV;
	return (flags, stateRoot, output) => {
		const [winStateRoot, winOutput] = wsl ? [stateRoot, output].map(file => capture('wslpath', ['-w', file])) : [stateRoot, output];
		run(executablePath, buildArgs(flags, winStateRoot, winOutput, path.win32.join), {
			cwd, env, stdio: 'pipe', timeout: 120_000
		});
	};
}

function exportKeybindings(root, run) {
	const keybindings = path.join(root, 'build', 'keybindings');
	const launch = insidersLauncher(run, root);
	const exportRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'docs-keybindings-'));
	try {
		const editor = path.join(exportRoot, 'editor');
		const agents = path.join(exportRoot, 'agents');
		const exportFor = (target, ...windowFlags) => {
			// Don't reuse state directories while the previous export's instance may still be shutting down.
			const stateRoot = `${target}-state`;
			fs.mkdirSync(stateRoot, { recursive: true });
			launch(['--disable-extensions', ...windowFlags], stateRoot, target);
			for (const file of keybindingFiles) {
				if (!fs.existsSync(path.join(target, file))) {
					throw new Error(`VS Code Insiders did not export ${file} to ${target}. Use a current Insiders build with keybinding export support.`);
				}
			}
		};
		exportFor(editor);
		exportFor(agents, '--agents');
		run(process.execPath, ['build/release/append-keybindings.js', editor, agents], { cwd: root });
		const cleaned = keybindingFiles.map(file => [file, cleanupKeybindings(fs.readFileSync(path.join(editor, file), 'utf8'))]);
		for (const [file, content] of cleaned) {
			fs.writeFileSync(path.join(keybindings, file), content, 'utf8');
		}
	} finally {
		fs.rmSync(exportRoot, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
	}
}

module.exports = { exportKeybindings };
