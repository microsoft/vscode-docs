'use strict';

// Shared rules for 1920 x 1080 social templates.
// Units follow Figma: px for sizes and line height, % for letter spacing.
// File paths are relative to build/assets/social.

module.exports = {
	canvas: {
		width: 1920,
		height: 1080,
	},

	margin: 80,

	header: {
		firstLine: 'VS Code',
		font: {
			file: 'assets/fonts/Inter-SemiBold.otf',
			family: 'Inter',
			weight: 600,
			size: 190,
		},
		color: '#D5DFED',
		letterSpacing: -2,
		lineHeight: { 190: 210, 136: 155 },
		box: { lines: 3, width: 1760 },
		shrunkAlign: 'top',
		minSize: 100,
		offset: { x: 0, y: 0 },
	},

	tag: {
		anchor: 'bottom-left',
		offset: { x: 0, y: 0 },
		size: { height: 70 },
		font: {
			file: 'assets/fonts/DejaVuSansMono.ttf',
			family: 'DejaVu Sans Mono',
			weight: 400,
			size: 42,
		},
		letterSpacing: 3,
		color: '#D5DFED',
		stroke: { width: 1.5, color: '#D5DFED' },
		fill: null,
		radius: 5,
	},

	logo: {
		width: 100,
		anchor: 'bottom-right',
		offset: { x: 6, y: 13 },
	},

	output: { format: 'webp', quality: 82 },
};
