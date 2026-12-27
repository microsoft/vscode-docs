'use strict';

/* eslint-disable security/detect-non-literal-fs-filename -- Release paths are derived from the checkout and validated release number. */

const fs = require('node:fs');
const path = require('node:path');
const { runCli, runCommand } = require('../lib/run-command');
const { ROOT, localDate, releaseVersion, socialImageNode, validateReleaseDate } = require('./release-tools');

const usage = `Usage: node build/release/docs-release-part2.js <version> <nextReleaseDate>

Optimizes the current release's media and creates the next Insiders release
notes and social image. Requires FFmpeg for media conversion.

Arguments:
  version         The current full version (e.g. 1.114.0)
  nextReleaseDate The next release date in YYYY-MM-DD format (e.g. 2026-05-07)`;

function prepareInsidersRelease(args, { root = ROOT, run = runCommand } = {}) {
	if (args[0] === '-h' || args[0] === '--help') {
		console.log(usage);
		return;
	}
	if (args.length !== 2) {
		throw new Error(`Expected 2 arguments, got ${args.length}.\n${usage}`);
	}
	const [version, nextReleaseDate] = args;
	const minor = releaseVersion(version);
	validateReleaseDate('nextReleaseDate', nextReleaseDate);
	const next = minor + 1;
	const lastUpdated = localDate();
	const folder = path.join('release-notes', 'images', `1_${minor}`);
	const nextNotes = path.join(root, 'release-notes', `v1_${next}.md`);
	const options = { cwd: root };

	console.log(`=== VS Code Insiders release preparation: ${version} -> 1.${next}.0 (${nextReleaseDate}) ===`);
	if (fs.existsSync(nextNotes)) {
		throw new Error(`${nextNotes} already exists.`);
	}
	const imageNode = socialImageNode(root, { run });
	if (fs.existsSync(path.join(root, folder))) {
		console.log('--- Step 1: Optimize images ---');
		run(process.execPath, ['build/assets/optimize-media.js', 'images', folder], options);
		console.log('--- Step 2: Optimize videos ---');
		run(process.execPath, ['build/assets/optimize-media.js', 'videos', folder], options);
	} else {
		console.log(`Skipping media optimization: Folder not found (${folder}).`);
	}
	console.log('--- Step 3: Create Insiders release notes ---');
	run(process.execPath, ['build/release/create-release-notes.js', '--insiders', String(next), nextReleaseDate, `1.${next}.0`, lastUpdated], options);
	console.log('--- Step 4: Generate social media image ---');
	run(imageNode, ['build/assets/generate-social-image.js', `1.${next}`], options);
	console.log('=== Release preparation (Part 2) complete ===');
}

if (require.main === module) {
	runCli(() => prepareInsidersRelease(process.argv.slice(2)));
}

module.exports = { prepareInsidersRelease };
