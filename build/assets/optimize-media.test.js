'use strict';

/* eslint-disable security/detect-non-literal-fs-filename -- Test files are confined to temporary media fixtures. */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { runCommand } = require('../lib/run-command');
const { optimizeMedia } = require('./optimize-media');

function fixture(t) {
	const parent = fs.mkdtempSync(path.join(os.tmpdir(), 'docs release media '));
	t.after(() => fs.rmSync(parent, { recursive: true, force: true }));
	const notes = path.join(parent, 'release-notes');
	const folder = path.join(notes, 'images', '1_114');
	fs.mkdirSync(folder, { recursive: true });
	return { notes, folder };
}

test('converts only the selected media and updates release references, preserving CRLF', t => {
	try {
		runCommand('ffmpeg', ['-version'], { stdio: 'pipe' });
	} catch (error) {
		if (error.cause?.code !== 'ENOENT') throw error;
		t.skip('FFmpeg is not installed');
		return;
	}
	const { notes, folder } = fixture(t);
	const article = path.join(notes, 'v1_114.md');
	const png = path.join(folder, 'screen [1].png');
	const gif = path.join(folder, 'demo.gif');
	const existingVideo = path.join(folder, 'demo-other.mp4');
	const ffmpeg = (...args) => runCommand('ffmpeg', ['-nostdin', '-hide_banner', '-loglevel', 'error', ...args], { stdio: 'pipe' });
	ffmpeg('-f', 'lavfi', '-i', 'color=s=16x16:r=5:d=1', '-frames:v', '1', png);
	ffmpeg('-f', 'lavfi', '-i', 'color=s=17x19:r=5:d=1,format=rgb24', gif);
	ffmpeg('-f', 'lavfi', '-i', 'color=s=16x16:r=5:d=1', '-c:v', 'mpeg4', existingVideo);
	fs.writeFileSync(article, [
		'MetaSocialImage: "1_114/screen [1].png"', '![Screenshot](images/1_114/screen%20%5B1%5D.png)',
		'![Screenshot](images/1_113/screen%20%5B1%5D.png)', '![Screenshot showing A & "B".](images/1_114/demo.gif "Preview")', ''
	].join('\r\n'));

	optimizeMedia('images', folder);
	optimizeMedia('videos', folder);
	assert.deepEqual(fs.readdirSync(folder).sort(), ['demo-other.mp4', 'demo.mp4', 'screen [1].webp']);
	const inspect = file => runCommand('ffprobe', [
		'-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=codec_name,width,height,pix_fmt', '-of', 'json', path.join(folder, file)
	], { stdio: 'pipe' });
	assert.equal(JSON.parse(inspect('screen [1].webp')).streams[0].codec_name, 'webp');
	assert.equal(JSON.parse(inspect('demo-other.mp4')).streams[0].codec_name, 'h264');
	assert.deepEqual(JSON.parse(inspect('demo.mp4')).streams[0], { codec_name: 'h264', width: 18, height: 20, pix_fmt: 'yuv420p' });
	assert.equal(fs.readFileSync(article, 'utf8'), [
		'MetaSocialImage: "1_114/screen [1].webp"', '![Screenshot](images/1_114/screen%20%5B1%5D.webp)',
		'![Screenshot](images/1_113/screen%20%5B1%5D.png)',
		'<video src="images/1_114/demo.mp4" title="Video showing A &amp; &quot;B&quot;." autoplay loop controls muted></video>', ''
	].join('\r\n'));
});

test('keeps the original source and references if conversion fails or the destination already exists', t => {
	const { notes, folder } = fixture(t);
	const article = path.join(notes, 'v1_114.md');
	const references = '![Screenshot](images/1_114/collision.png)\n![Screenshot](images/1_114/invalid.png)\n';
	fs.writeFileSync(article, references);
	fs.writeFileSync(path.join(folder, 'collision.png'), 'original');
	fs.writeFileSync(path.join(folder, 'collision.webp'), 'existing destination');
	fs.writeFileSync(path.join(folder, 'invalid.png'), 'not an image');
	const run = (_command, args) => {
		if (args.includes('-encoders')) return ' V....D libwebp';
		fs.writeFileSync(args.at(-1), 'partial conversion');
		throw new Error('invalid image');
	};
	assert.throws(() => optimizeMedia('images', folder, run), /collision.webp already exists[\s\S]*invalid image/);
	assert.equal(fs.readFileSync(article, 'utf8'), references);
	assert.deepEqual(fs.readdirSync(folder).sort(), ['collision.png', 'collision.webp', 'invalid.png']);
	assert.equal(fs.readFileSync(path.join(folder, 'collision.webp'), 'utf8'), 'existing destination');
});

test('reports unsupported GIF references without deleting the source', t => {
	const { notes, folder } = fixture(t);
	fs.writeFileSync(path.join(notes, 'v1_114.md'), '<img src="images/1_114/demo.gif">');
	fs.writeFileSync(path.join(folder, 'demo.gif'), 'original');
	const run = (_command, args) => {
		assert.ok(args.includes('-encoders'));
		return ' V....D libx264';
	};
	assert.throws(() => optimizeMedia('videos', folder, run), /Unsupported GIF reference/);
	assert.deepEqual(fs.readdirSync(folder), ['demo.gif']);
});
