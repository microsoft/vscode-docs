'use strict';

/* eslint-disable security/detect-non-literal-fs-filename -- Test files are confined to temporary release fixtures. */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { prepareInsidersRelease } = require('./docs-release-part2');

const args = ['1.114.0', '2026-05-07'];

function fixture(t, { wsl = false, nativeError, windowsError, media = true, failAt } = {}) {
	const root = fs.mkdtempSync(path.join(os.tmpdir(), 'docs release part2 '));
	const previous = process.env.WSL_DISTRO_NAME;
	if (wsl) {
		process.env.WSL_DISTRO_NAME = 'Ubuntu';
	} else {
		delete process.env.WSL_DISTRO_NAME;
	}
	t.after(() => {
		if (previous === undefined) {
			delete process.env.WSL_DISTRO_NAME;
		} else {
			process.env.WSL_DISTRO_NAME = previous;
		}
		fs.rmSync(root, { recursive: true, force: true });
	});
	fs.mkdirSync(path.join(root, 'release-notes'));
	if (media) {
		fs.mkdirSync(path.join(root, 'release-notes', 'images', '1_114'), { recursive: true });
	}
	const calls = [];
	const run = (command, argv, options) => {
		assert.equal(options.cwd, root);
		const step = argv[0] === '-e' ? 'probe' : argv[0].endsWith('optimize-media.js') ? argv[1] : path.basename(argv[0]);
		calls.push({ command, argv, step });
		const error = step === 'probe' && (command === process.execPath ? nativeError : windowsError);
		if (error || step === failAt) {
			throw new Error(error || `${step} failed`);
		}
	};
	return { root, run, calls, steps: () => calls.map(call => call.step) };
}

test('optimizes the requested media folder before generating the next Insiders notes and image', t => {
	const f = fixture(t);
	prepareInsidersRelease(args, f);
	assert.deepEqual(f.steps(), ['probe', 'images', 'videos', 'create-release-notes.js', 'generate-social-image.js']);
	const [, images, videos, notes, social] = f.calls;
	assert.equal(images.argv[2], path.join('release-notes', 'images', '1_114'));
	assert.equal(videos.argv[2], images.argv[2]);
	assert.deepEqual(notes.argv.slice(1, -1), ['--insiders', '115', '2026-05-07', '1.115.0']);
	assert.match(notes.argv.at(-1), /^\d{4}-\d{2}-\d{2}$/);
	assert.equal(social.command, process.execPath);
	assert.equal(social.argv[1], '1.115');
});

test('uses Windows Node only for the image when WSL Node cannot render and there is no media folder', t => {
	const f = fixture(t, { wsl: true, nativeError: 'VipsOperation: class "text" not found', media: false });
	prepareInsidersRelease(args, f);
	assert.deepEqual(f.steps(), ['probe', 'probe', 'create-release-notes.js', 'generate-social-image.js']);
	assert.deepEqual(f.calls.map(call => call.command), [process.execPath, 'node.exe', process.execPath, 'node.exe']);
});

test('fails before changing release files when neither WSL nor Windows Node can render', t => {
	const f = fixture(t, { wsl: true, nativeError: 'VipsOperation: class "text" not found', windowsError: 'Missing native sharp' });
	assert.throws(() => prepareInsidersRelease(args, f), /class "text" not found[\s\S]*Missing native sharp[\s\S]*npm ci/);
	assert.deepEqual(f.steps(), ['probe', 'probe']);
});

test('does not try the Windows Node executable outside WSL', t => {
	const f = fixture(t, { nativeError: 'Missing native sharp' });
	assert.throws(() => prepareInsidersRelease(args, f), /Missing native sharp/);
	assert.deepEqual(f.calls.map(call => call.command), [process.execPath]);
});

test('fails before creating notes if media optimization fails', t => {
	const f = fixture(t, { failAt: 'videos' });
	assert.throws(() => prepareInsidersRelease(args, f), /videos failed/);
	assert.deepEqual(f.steps(), ['probe', 'images', 'videos']);
});

test('does not optimize media if the next release notes already exist or the date is invalid', t => {
	const f = fixture(t);
	assert.throws(() => prepareInsidersRelease(['1.114.0', '2026-02-30'], f), /valid date/);
	fs.writeFileSync(path.join(f.root, 'release-notes', 'v1_115.md'), 'existing release notes');
	assert.throws(() => prepareInsidersRelease(args, f), /already exists/);
	assert.deepEqual(f.calls, []);
});
