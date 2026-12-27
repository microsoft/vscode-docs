'use strict';

const path = require('node:path');
const { runCommand } = require('../lib/run-command');

const ROOT = path.resolve(__dirname, '..', '..');
const SOCIAL_PROBE = `require('sharp')({ text: { text: 'VS Code' } }).webp().toBuffer().catch(error => {
	console.error(error);
	process.exitCode = 1;
});`;

function releaseVersion(version) {
	const match = /^1\.(0|[1-9]\d*)\.\d+$/.exec(version);
	if (!match || !Number.isSafeInteger(Number(match[1]) + 1)) {
		throw new Error('version must be in the format 1.Y.Z (e.g. 1.114.0).');
	}
	return Number(match[1]);
}

function validateReleaseDate(name, value) {
	const date = new Date(value);
	if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(date.getTime()) ||
		date.toISOString().slice(0, 10) !== value) {
		throw new Error(`${name} must be a valid date in YYYY-MM-DD format.`);
	}
}

function localDate() {
	const now = new Date();
	return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function socialImageNode(root, { run = runCommand, isWsl = Boolean(process.env.WSL_DISTRO_NAME) } = {}) {
	const probe = node => run(node, ['-e', SOCIAL_PROBE], { cwd: root, stdio: 'pipe' });
	let runtimeError;
	try {
		probe(process.execPath);
		return process.execPath;
	} catch (error) {
		runtimeError = error.message;
	}

	if (isWsl) {
		try {
			probe('node.exe');
			console.log('Using Windows Node.js because WSL Node.js cannot render the release social image.');
			return 'node.exe';
		} catch (error) {
			runtimeError += `\nWindows Node.js: ${error.message}`;
		}
	}
	throw new Error(`Cannot render the release social image with sharp.\n${runtimeError}\nUse Node.js 20.19 or later and run npm ci in a checkout with dependencies installed for your OS.`);
}

module.exports = { ROOT, localDate, releaseVersion, socialImageNode, validateReleaseDate };
