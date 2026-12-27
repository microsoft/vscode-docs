#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const { renderAsset } = require('./social/render');

const REPO_ROOT = path.resolve(__dirname, '../..');

function normalizeVersion(rawVersion) {
	const cleaned = String(rawVersion || '').trim().replace(/^v/i, '');
	const parts = cleaned.split('.');
	if ((parts.length !== 2 && parts.length !== 3) || parts.some((p) => !/^\d+$/.test(p))) {
		throw new Error(`Invalid version "${rawVersion}". Expected format like "1.147" or "1.147.0".`);
	}
	const [major, minor, patch] = parts;
	const displayVersion = patch && patch !== '0' ? `${major}.${minor}.${patch}` : `${major}.${minor}`;
	const folderName = `${major}_${minor}`;
	return { displayVersion, folderName };
}

function getDefaultOutputPath(version, repoRoot = REPO_ROOT) {
	const { folderName } = normalizeVersion(version);
	return path.join(repoRoot, 'release-notes', 'images', folderName, 'release-highlights.webp');
}

async function generateReleaseSocialImage(version, options = {}) {
	const { displayVersion } = normalizeVersion(version);
	const outputPath = options.outputPath
		? path.resolve(options.outputPath)
		: getDefaultOutputPath(version, options.repoRoot);

	const { buffer, layout } = await renderAsset({
		template: 'new-release-1920x1080',
		header: displayVersion,
		output: options.output,
	});

	// eslint-disable-next-line security/detect-non-literal-fs-filename -- Output path is derived from validated version or explicit --out CLI flag.
	await fs.promises.mkdir(path.dirname(outputPath), { recursive: true });
	// eslint-disable-next-line security/detect-non-literal-fs-filename -- Output path is derived from validated version or explicit --out CLI flag.
	await fs.promises.writeFile(outputPath, buffer);

	return { outputPath, displayVersion, layout };
}

function parseArgs(argv) {
	const opts = { version: null, out: null, help: false };
	for (let i = 0; i < argv.length; i++) {
		// eslint-disable-next-line security/detect-object-injection -- Bounded numeric index over CLI argv
		const arg = argv[i];
		if (arg === '-h' || arg === '--help') {
			opts.help = true;
		} else if (arg === '--out' || arg === '-o') {
			i++;
			// eslint-disable-next-line security/detect-object-injection -- Bounded numeric index over CLI argv
			opts.out = argv[i];
		} else if (!opts.version) {
			opts.version = arg;
		}
	}
	return opts;
}

async function main() {
	const opts = parseArgs(process.argv.slice(2));
	if (opts.help || !opts.version) {
		console.log('Usage: node build/assets/generate-social-image.js <version> [--out <path>]');
		console.log('Example: node build/assets/generate-social-image.js 1.147');
		process.exit(opts.help ? 0 : 1);
	}

	const { outputPath, layout } = await generateReleaseSocialImage(opts.version, { outputPath: opts.out });
	console.log(`Generated ${outputPath} (${layout.header.copy})`);
}

if (require.main === module) {
	main().catch((err) => {
		console.error(err.message);
		process.exit(1);
	});
}

module.exports = {
	generateReleaseSocialImage,
	getDefaultOutputPath,
	normalizeVersion,
};
