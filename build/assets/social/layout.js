'use strict';

// Anchor math: place a box of a given size inside the safe area.
//
// Anchors: 'top-left', 'top', 'top-right', 'left', 'center', 'right',
//          'bottom-left', 'bottom', 'bottom-right'

function normalizeMargin(margin) {
	if (typeof margin === 'number') {
		return { top: margin, right: margin, bottom: margin, left: margin };
	}
	return { top: 0, right: 0, bottom: 0, left: 0, ...margin };
}

function safeArea(template) {
	const { width, height } = template.canvas;
	const m = normalizeMargin(template.margin);
	return {
		left: m.left,
		top: m.top,
		right: width - m.right,
		bottom: height - m.bottom,
		width: width - m.left - m.right,
		height: height - m.top - m.bottom,
	};
}

function parseAnchor(anchor = 'top-left') {
	const parts = String(anchor).toLowerCase().split(/[-\s]+/);
	return {
		v: parts.includes('top') ? 'top' : parts.includes('bottom') ? 'bottom' : 'center',
		h: parts.includes('left') ? 'left' : parts.includes('right') ? 'right' : 'center',
	};
}

function place(area, width, height, anchor, offset = {}) {
	const { v, h } = parseAnchor(anchor);
	const x = h === 'left'
		? area.left
		: h === 'right'
			? area.right - width
			: area.left + (area.width - width) / 2;
	const y = v === 'top'
		? area.top
		: v === 'bottom'
			? area.bottom - height
			: area.top + (area.height - height) / 2;
	return { x: x + (offset.x || 0), y: y + (offset.y || 0) };
}

module.exports = { safeArea, place, parseAnchor, normalizeMargin };
