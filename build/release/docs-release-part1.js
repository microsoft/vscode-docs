'use strict';

/* eslint-disable security/detect-non-literal-fs-filename -- The release note path is derived from the validated release number. */

const fs = require('node:fs');
const path = require('node:path');
const { runCli, runCommand } = require('../lib/run-command');
const { exportKeybindings } = require('./export-keybindings');
const { ROOT, releaseVersion, socialImageNode, validateReleaseDate } = require('./release-tools');

const usage = `Usage: node build/release/docs-release-part1.js <version> <releaseDate> <commitHash>

Prepares Stable release notes, updates templates, exports and cleans up default
keybindings, renders the release social image, and updates documentation dates.

Arguments:
  version     The full version (e.g. 1.114.0)
  releaseDate The release date in YYYY-MM-DD format (e.g. 2026-04-02)
  commitHash  The 40-character hash from https://builds.code.visualstudio.com/builds/stable`;

function prepareStableRelease(args, { root = ROOT, run = runCommand } = {}) {
	if (args[0] === '-h' || args[0] === '--help') {
		console.log(usage);
		return;
	}
	if (args.length !== 3) {
		throw new Error(`Expected 3 arguments, got ${args.length}.\n${usage}`);
	}
	const [version, releaseDate, commitHash] = args;
	const minor = releaseVersion(version);
	validateReleaseDate('releaseDate', releaseDate);
	if (!/^[0-9a-f]{40}$/i.test(commitHash)) {
		throw new Error('commitHash must be a 40-character hex string.');
	}
	const notes = path.join(root, 'release-notes', `v1_${minor}.md`);
	const node = (script, ...argv) => run(process.execPath, [`build/release/${script}`, ...argv], { cwd: root });

	console.log(`=== VS Code Stable release preparation: ${version} (${releaseDate}) ===`);
	const imageNode = socialImageNode(root, { run });
	console.log('--- Step 1: Create release notes ---');
	if (fs.existsSync(notes) && /^ProductEdition:[ \t]*Stable[ \t]*\r?$/m.test(fs.readFileSync(notes, 'utf8'))) {
		console.log(`Skipping: Stable release notes already exist (${notes}).`);
	} else {
		node('create-release-notes.js', String(minor), releaseDate, version);
	}
	console.log('--- Step 2: Update VS Code version ---');
	node('update-vscode-version.js', commitHash, version);
	console.log('--- Step 3: Export and clean up default keybindings ---');
	exportKeybindings(root, run);
	console.log('--- Step 4: Generate social media image ---');
	run(imageNode, ['build/assets/generate-social-image.js', `1.${minor}`], { cwd: root });
	console.log('--- Step 5: Update date metadata ---');
	node('update-dates.js', `1.${minor}`, releaseDate);
	console.log('=== Release preparation (Part 1) complete ===');
}

if (require.main === module) {
	runCli(() => prepareStableRelease(process.argv.slice(2)));
}

module.exports = { prepareStableRelease };
