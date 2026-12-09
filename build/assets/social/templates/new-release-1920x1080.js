'use strict';

// Template: New Release, 1920 x 1080
//
// Uses the shared rules in _shared-1920x1080.js. Only the differences are here.
// Per render you pass the version number, which goes under "VS Code":
// "1.147", "v1.147", and "V1.147" all come out as "v1.147".

const shared = require('./_shared-1920x1080');

module.exports = {
	...shared,
	name: 'new-release-1920x1080',

	canvas: { ...shared.canvas, background: 'assets/new-release/background.png' },

	header: {
		...shared.header,
		secondLinePrefix: 'v',
	},

	tag: {
		...shared.tag,
		text: 'NEW RELEASE',
		size: { ...shared.tag.size, width: 330 },
		color: '#FFFFFF',
		stroke: { ...shared.tag.stroke, color: '#FFFFFF' },
	},

	logo: { ...shared.logo, file: 'assets/new-release/logo.svg' },
};
