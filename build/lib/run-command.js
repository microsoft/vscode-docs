'use strict';

const { spawnSync } = require('node:child_process');

function runCommand(command, args, options) {
	const result = spawnSync(command, args, { stdio: 'inherit', windowsHide: true, encoding: 'utf8', ...options });
	if (result.error || result.status !== 0) {
		const output = result.stderr?.trim() || result.stdout?.trim();
		const reason = result.error?.message || (result.signal ? `signal ${result.signal}` : `exit ${result.status}`);
		const error = new Error(`${command} failed (${reason})${output ? `:\n${output}` : '.'}`, { cause: result.error });
		error.exitCode = result.status ?? 1;
		throw error;
	}
	return result.stdout;
}

function runCli(main) {
	try {
		main();
	} catch (error) {
		console.error(`Error: ${error.message}`);
		process.exitCode = error.exitCode ?? 1;
	}
}

module.exports = { runCli, runCommand };
