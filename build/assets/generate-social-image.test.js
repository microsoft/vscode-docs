'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const sharp = require('sharp');

const {
	generateReleaseSocialImage,
	getDefaultOutputPath,
	normalizeVersion,
} = require('./generate-social-image');

test('normalizes version strings and resolves default release-highlights.webp path', () => {
	assert.deepEqual(normalizeVersion('1.147'), { displayVersion: '1.147', folderName: '1_147' });
	assert.deepEqual(normalizeVersion('v1.147'), { displayVersion: '1.147', folderName: '1_147' });
	assert.deepEqual(normalizeVersion('V1.147.0'), { displayVersion: '1.147', folderName: '1_147' });
	assert.deepEqual(normalizeVersion('1.147.2'), { displayVersion: '1.147.2', folderName: '1_147' });
	assert.throws(() => normalizeVersion('invalid'), /Invalid version/);

	assert.equal(
		getDefaultOutputPath('1.147', '/repo'),
		path.join('/repo', 'release-notes', 'images', '1_147', 'release-highlights.webp')
	);
});

test('generates 1920x1080 WebP release social image with NEW RELEASE tag and v-prefixed version', async (t) => {
	const root = fs.mkdtempSync(path.join(os.tmpdir(), 'vscode-docs-release-social-'));
	t.after(() => fs.rmSync(root, { recursive: true, force: true }));

	const result = await generateReleaseSocialImage('1.150', { repoRoot: root });
	const expectedPath = path.join(root, 'release-notes', 'images', '1_150', 'release-highlights.webp');

	assert.equal(result.outputPath, expectedPath);
	// eslint-disable-next-line security/detect-non-literal-fs-filename -- Path is inside test temporary directory.
	assert.equal(fs.existsSync(expectedPath), true);
	assert.equal(result.layout.tag.text, 'NEW RELEASE');
	assert.equal(result.layout.tag.width, 330);
	assert.equal(result.layout.header.copy, 'v1.150');
	assert.equal(result.layout.header.shrunk, false);
	assert.equal(result.layout.header.size, 190);

	// Read into a Buffer so libvips does not keep an open file handle on Windows.
	// eslint-disable-next-line security/detect-non-literal-fs-filename -- Path is inside test temporary directory.
	const meta = await sharp(fs.readFileSync(expectedPath)).metadata();
	assert.equal(meta.format, 'webp');
	assert.equal(meta.width, 1920);
	assert.equal(meta.height, 1080);
});
