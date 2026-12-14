'use strict';

/* eslint-disable security/detect-non-literal-fs-filename -- Test files are confined to temporary release fixtures. */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { runCommand } = require('../lib/run-command');
const { keybindingFiles } = require('./cleanup-keybindings');
const { prepareStableRelease } = require('./docs-release-part1');

const args = ['1.114.0', '2026-04-02', 'a'.repeat(40)];
const scripts = ['update-vscode-version.js', 'append-keybindings.js', 'generate-social-image.js', 'update-dates.js'];
const isolatedStateFlags = [
	'--user-data-dir',
	'--extensions-dir',
	'--shared-data-dir',
	'--agent-plugins-dir',
	'--agents-user-data-dir',
	'--agents-extensions-dir',
];

function fixture(t, content, { failAt, missingExport } = {}) {
	const root = fs.mkdtempSync(path.join(os.tmpdir(), 'docs release part1 '));
	t.after(() => fs.rmSync(root, { recursive: true, force: true }));
	const notes = path.join(root, 'release-notes', 'v1_114.md');
	const keybindings = path.join(root, 'build', 'keybindings');
	fs.mkdirSync(path.dirname(notes), { recursive: true });
	fs.mkdirSync(keybindings, { recursive: true });
	if (content !== undefined) {
		fs.writeFileSync(notes, content);
	}
	const steps = [];
	let exportRoot;
	const cmd = path.join(root, 'Insiders install', 'bin', 'code-insiders.cmd');
	const stateDirs = [];
	function run(command, argv, options) {
		if (command === 'where.exe') {
			if (process.platform === 'win32') return `${cmd}\r\n`;
			throw Object.assign(new Error('Windows CLI not found'), { exitCode: 1 });
		}
		if (command !== process.execPath) {
			const agents = argv.includes('--agents');
			const output = argv.at(-1);
			exportRoot = path.dirname(output);
			steps.push(agents ? 'agents export' : 'editor export');
			assert.equal(argv.includes('--transient'), false);
			assert.ok(argv.includes('--disable-extensions'));
			for (const flag of isolatedStateFlags) {
				const index = argv.indexOf(flag);
				assert.notEqual(index, -1, `Expected ${flag} in export args`);
				const dir = argv[index + 1];
				assert.ok(path.isAbsolute(dir), `Expected absolute path for ${flag}`);
				assert.ok(dir.startsWith(`${exportRoot}${path.sep}`), `Expected ${flag} inside export root`);
				stateDirs.push(dir);
			}
			assert.equal(options.cwd, root);
			if (process.platform === 'win32') {
				assert.equal(command, path.join(root, 'Insiders install', 'Code - Insiders.exe'));
				assert.equal(options.env.ELECTRON_RUN_AS_NODE, undefined);
			}
			fs.mkdirSync(output);
			const binding = { key: 'ctrl+a', command: agents ? 'agents.test' : 'editor.test' };
			for (const file of keybindingFiles.filter(name => !(agents && name === missingExport))) {
				fs.writeFileSync(path.join(output, file), `[\n${JSON.stringify(binding)}\n]\n`);
			}
			return;
		}
		const step = argv[0] === '-e' ? 'sharp probe' : path.basename(argv[0]);
		steps.push(step);
		if (step === failAt) {
			throw new Error(`${step} failed`);
		}
		if (step === 'append-keybindings.js') {
			runCommand(command, [path.join(__dirname, step), ...argv.slice(1)], { stdio: 'pipe' });
		}
	}
	return { root, notes, keybindings, steps, run, stateDirs, exportRoot: () => exportRoot };
}

test('preserves existing Stable notes and publishes cleaned keybindings from both exports', t => {
	const content = '---\r\nProductEdition: Stable\r\n---\r\n# Edited release notes\r\n';
	const f = fixture(t, content);
	prepareStableRelease(args, f);
	assert.equal(fs.readFileSync(f.notes, 'utf8'), content);
	assert.deepEqual(f.steps, ['sharp probe', scripts[0], 'editor export', 'agents export', ...scripts.slice(1)]);
	assert.equal(new Set(f.stateDirs).size, isolatedStateFlags.length * 2);
	assert.equal(fs.existsSync(f.exportRoot()), false);
	for (const file of keybindingFiles) {
		const bindings = JSON.parse(fs.readFileSync(path.join(f.keybindings, file), 'utf8'));
		assert.deepEqual(bindings.map(binding => binding.command), ['editor.test', 'agents.test']);
	}
});

test('still delegates to the generator for Insiders notes and stops on a generator failure', t => {
	const f = fixture(t, '---\nProductEdition: Insiders\n---\n', { failAt: 'create-release-notes.js' });
	assert.throws(() => prepareStableRelease(args, f), /create-release-notes.js failed/);
	assert.deepEqual(f.steps, ['sharp probe', 'create-release-notes.js']);
});

test('does not replace existing keybindings or proceed after an incomplete export', t => {
	const file = keybindingFiles[0];
	const f = fixture(t, undefined, { missingExport: file });
	const current = path.join(f.keybindings, file);
	fs.writeFileSync(current, 'existing keybindings');
	assert.throws(() => prepareStableRelease(args, f), /did not export doc\.keybindings/);
	assert.equal(fs.readFileSync(current, 'utf8'), 'existing keybindings');
	assert.equal(fs.existsSync(f.exportRoot()), false);
	assert.deepEqual(f.steps, ['sharp probe', 'create-release-notes.js', scripts[0], 'editor export', 'agents export']);
});

test('updates date metadata in CRLF files without changing their line endings', t => {
	const f = fixture(t, '---\r\nProductEdition: Stable\r\nDate: 2026-04-01\r\n---\r\n_Release date: April 1, 2026_\r\n');
	const script = path.join(f.root, 'build', 'release', 'update-dates.js');
	fs.mkdirSync(path.dirname(script), { recursive: true });
	fs.copyFileSync(path.join(__dirname, 'update-dates.js'), script);
	const article = path.join(f.root, 'docs', 'setup', 'setup.md');
	fs.mkdirSync(path.dirname(article), { recursive: true });
	fs.writeFileSync(article, '---\r\nDateApproved: 4/1/2026\r\n---\r\n# Setup\r\n');
	const env = { ...process.env, NODE_PATH: path.resolve(__dirname, '..', '..', 'node_modules') };
	runCommand(process.execPath, [script, '1.114', '2026-04-02'], { stdio: 'pipe', env });
	assert.equal(fs.readFileSync(article, 'utf8'), '---\r\nDateApproved: 4/2/2026\r\n---\r\n# Setup\r\n');
	assert.equal(fs.readFileSync(f.notes, 'utf8'), '---\r\nProductEdition: Stable\r\nDate: 2026-04-02\r\n---\r\n_Release date: April 2, 2026_\r\n');
});
