'use strict';

/* eslint-disable security/detect-non-literal-fs-filename -- Paths resolve fixed repository assets under build/assets/social. */

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const { renderText, measureText, cropTextToPng } = require('./text');
const { safeArea, place } = require('./layout');
const newReleaseTemplate = require('./templates/new-release-1920x1080');

const ROOT = __dirname;
const TEMPLATES = new Map([
	['new-release-1920x1080', newReleaseTemplate],
]);

const resolveAsset = (p) => (path.isAbsolute(p) ? p : path.join(ROOT, p));

function loadTemplate(template) {
	if (template && typeof template === 'object') {
		return template;
	}
	const found = TEMPLATES.get(template);
	if (!found) {
		throw new Error(`Template "${template}" not found. Available: ${[...TEMPLATES.keys()].join(', ')}`);
	}
	return found;
}

function assertFile(file, label) {
	if (!fs.existsSync(file)) {
		throw new Error(`${label} not found: ${path.relative(ROOT, file)}`);
	}
}

function withFile(font) {
	const file = resolveAsset(font.file);
	assertFile(file, 'Font file');
	return { ...font, file };
}

async function renderBackground({ width, height, background }) {
	if (/^#([0-9a-f]{3,8})$/i.test(background)) {
		return sharp({ create: { width, height, channels: 4, background } }).png().toBuffer();
	}
	const file = resolveAsset(background);
	assertFile(file, 'Background');
	return sharp(file).resize(width, height, { fit: 'cover', position: 'centre' }).png().toBuffer();
}

async function renderLogo(logo) {
	const file = resolveAsset(logo.file);
	assertFile(file, 'Logo');
	const meta = await sharp(file).metadata();
	const options = meta.format === 'svg' ? { density: Math.min(2400, 72 * (logo.width / meta.width) * 2) } : {};
	const { data, info } = await sharp(file, options)
		.resize({ width: Math.round(logo.width) })
		.png()
		.toBuffer({ resolveWithObject: true });
	return { image: data, width: info.width, height: info.height };
}

const trackingPx = (size, percent) => (size * (percent || 0)) / 100;

async function renderTag(tag) {
	const size = tag.font.size;
	const text = await renderText({
		text: tag.text,
		font: withFile(tag.font),
		size,
		color: tag.color,
		lineHeightPx: tag.lineHeight,
		letterSpacingPx: trackingPx(size, tag.letterSpacing),
	});
	const pad = { x: 0, y: 0, ...tag.padding };
	const fixed = tag.size || {};
	const sw = tag.stroke && tag.stroke.width ? tag.stroke.width : 0;
	const width = Math.round(fixed.width || text.width + pad.x * 2);
	const height = Math.round(fixed.height || text.blockHeight + pad.y * 2);
	const r = tag.radius === 'pill' ? (height - sw) / 2 : Math.max(0, (tag.radius || 0) - sw / 2);

	const box = Buffer.from(
		`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">` +
		`<rect x="${sw / 2}" y="${sw / 2}" width="${width - sw}" height="${height - sw}" rx="${r}" ry="${r}" ` +
		`fill="${tag.fill || 'none'}"${sw ? ` stroke="${tag.stroke.color}" stroke-width="${sw}"` : ''}/></svg>`
	);

	return {
		width,
		height,
		box,
		text,
		textX: (width - text.width) / 2,
		textY: (height - text.blockHeight) / 2,
	};
}

function lineHeightAt(lineHeight, size, base) {
	if (lineHeight == null) {
		return Math.round(size * 1.2);
	}
	if (typeof lineHeight === 'number') {
		return lineHeight * (size / base);
	}
	const pts = Object.entries(lineHeight)
		.map(([s, lh]) => [Number(s), Number(lh)])
		.sort((a, b) => a[0] - b[0]);
	if (pts.length === 1) {
		return pts[0][1] * (size / pts[0][0]);
	}
	let i = pts.findIndex(([s]) => s >= size);
	if (i <= 0) {
		i = i === 0 ? 1 : pts.length - 1;
	}
	// eslint-disable-next-line security/detect-object-injection -- Bounded numeric index into reference points array
	const [s0, l0] = pts[i - 1];
	// eslint-disable-next-line security/detect-object-injection -- Bounded numeric index into reference points array
	const [s1, l1] = pts[i];
	return l0 + ((size - s0) * (l1 - l0)) / (s1 - s0);
}

function headerText(header, description) {
	const desc = String(description).replace(/\r/g, '').trim();
	if (!desc) {
		throw new Error('Header text is empty.');
	}
	const first = header.firstLine;
	let rest = first && desc.split('\n')[0].trim() === first
		? desc.split('\n').slice(1).join('\n').trim()
		: desc;
	if (!rest) {
		throw new Error('Header text is empty.');
	}
	const pre = header.secondLinePrefix;
	if (pre) {
		rest = rest.toLowerCase().startsWith(pre.toLowerCase())
			? pre + rest.slice(pre.length)
			: pre + rest;
	}
	if (!first) {
		return { text: rest, description: rest };
	}
	return { text: `${first.replace(/ /g, '\u00A0')}\n${rest}`, description: rest };
}

async function renderHeader(header, description) {
	const { text, description: copy } = headerText(header, description);
	const font = withFile(header.font);
	const base = header.font.size;
	const box = { lines: 3, ...header.box };
	const min = header.minSize || base;

	const measure = (size) =>
		measureText({
			text,
			font,
			size,
			color: header.color,
			lineHeightPx: Math.round(lineHeightAt(header.lineHeight, size, base)),
			letterSpacingPx: trackingPx(size, header.letterSpacing),
			align: 'left',
			maxWidth: box.width,
		});

	const full = await measure(base);
	const containerHeight = full.capHeight + (box.lines - 1) * full.lineHeightPx;
	const fits = (r) => r.blockHeight <= containerHeight && r.width <= box.width + 1;
	if (fits(full)) {
		const cropped = await cropTextToPng(full);
		return { ...cropped, shrunk: false, containerHeight, copy };
	}

	const atMin = await measure(min);
	if (!fits(atMin)) {
		const problem =
			atMin.width > box.width + 1
				? `a word is ${atMin.width}px wide at ${min}px (container width ${box.width}px)`
				: `it needs ${atMin.lines} lines even at the minimum size of ${min}px`;
		throw new Error(
			`Header is too long: ${problem}.\n  "${text.replace(/\u00A0/g, ' ').replace(/\n/g, ' / ')}"\n  Shorten it.`
		);
	}

	let lo = min;
	let hi = base - 1;
	let best = atMin;
	while (lo < hi) {
		const mid = Math.floor((lo + hi + 1) / 2);
		const r = await measure(mid);
		if (fits(r)) {
			best = r;
			lo = mid;
		} else {
			hi = mid - 1;
		}
	}
	const cropped = await cropTextToPng(best);
	return { ...cropped, shrunk: true, containerHeight, copy };
}

function resolveTag(template, choice) {
	const rules = template.tag;
	if (!rules) {
		return null;
	}
	if (!rules.variants) {
		if (choice) {
			throw new Error(`The ${template.name} template has a fixed tag ("${rules.text}"), so a tag can't be chosen.`);
		}
		return { key: null, isDefault: true, rules };
	}
	const variants = new Map(Object.entries(rules.variants));
	const keys = [...variants.keys()];
	const label = (v) => (typeof v === 'string' ? v : v.text);
	const norm = (str) => String(str).trim().toLowerCase().replace(/[\s_-]+/g, '');
	const defaultKey = rules.default || keys[0];
	const key = choice == null || choice === ''
		? defaultKey
		: keys.find((k) => norm(k) === norm(choice) || norm(label(variants.get(k))) === norm(choice));
	if (!key) {
		throw new Error(`Unknown tag "${choice}". Use one of: ${keys.join(', ')}.`);
	}
	const rawVariant = variants.get(key);
	const v = typeof rawVariant === 'string' ? { text: rawVariant } : rawVariant;
	const size = v.width ? { ...rules.size, width: v.width } : rules.size;
	return { key, isDefault: key === defaultKey, rules: { ...rules, text: v.text, size } };
}

function encode(pipeline, output = {}) {
	const format = String(output.format || 'webp').toLowerCase();
	if (format === 'jpg' || format === 'jpeg') {
		return { pipeline: pipeline.jpeg({ quality: output.quality || 90, mozjpeg: true }), ext: 'jpg' };
	}
	if (format === 'png') {
		return { pipeline: pipeline.png({ compressionLevel: 9 }), ext: 'png' };
	}
	return { pipeline: pipeline.webp({ quality: output.quality || 82 }), ext: 'webp' };
}

async function renderAsset({ template: templateRef = 'new-release-1920x1080', header, tag: tagChoice, output }) {
	const template = loadTemplate(templateRef);
	const tagPick = resolveTag(template, tagChoice);
	const { width: W, height: H } = template.canvas;
	const area = safeArea(template);
	const layers = [];
	const layout = {};

	const add = (name, input, x, y, w, h) => {
		const left = Math.round(x);
		const top = Math.round(y);
		if (left < 0 || top < 0 || left + w > W || top + h > H) {
			throw new Error(`The ${name} falls outside the ${W}x${H} canvas (at ${left},${top}, ${w}x${h}). Check its anchor, offset and size.`);
		}
		layers.push({ input, left, top });
	};

	const [background, logo, tag, head] = await Promise.all([
		renderBackground(template.canvas),
		template.logo ? renderLogo(template.logo) : null,
		tagPick ? renderTag(tagPick.rules) : null,
		header != null ? renderHeader(template.header, header) : null,
	]);

	if (logo) {
		const p = place(area, logo.width, logo.height, template.logo.anchor, template.logo.offset);
		add('logo', logo.image, p.x, p.y, logo.width, logo.height);
		layout.logo = { x: Math.round(p.x), y: Math.round(p.y), width: logo.width, height: logo.height };
	}

	if (tag) {
		const p = place(area, tag.width, tag.height, tagPick.rules.anchor, tagPick.rules.offset);
		add('tag', tag.box, p.x, p.y, tag.width, tag.height);
		const t = tag.text;
		add(
			'tag text',
			t.image,
			p.x + tag.textX + t.imageOffset.x,
			p.y + tag.textY + t.imageOffset.y,
			t.imageSize.width,
			t.imageSize.height
		);
		layout.tag = {
			key: tagPick.key,
			text: tagPick.rules.text,
			isDefault: tagPick.isDefault,
			x: Math.round(p.x),
			y: Math.round(p.y),
			width: tag.width,
			height: tag.height,
		};
	}

	if (head) {
		const off = { x: 0, y: 0, ...template.header.offset };
		const box = {
			x: area.left + off.x,
			y: area.top + off.y,
			width: template.header.box.width,
			height: head.containerHeight,
		};
		const bottomLine = box.y + box.height;
		const x = box.x;
		const alignBottom = template.header.shrunkAlign === 'bottom';
		const y = head.shrunk && alignBottom ? bottomLine - head.blockHeight : box.y;
		add(
			'header',
			head.image,
			x + head.imageOffset.x,
			y + head.imageOffset.y,
			head.imageSize.width,
			head.imageSize.height
		);
		layout.header = {
			copy: head.copy,
			x: Math.round(x),
			y: Math.round(y),
			width: head.width,
			height: head.blockHeight,
			size: head.size,
			lineHeight: head.lineHeightPx,
			lines: head.lines,
			shrunk: head.shrunk,
			container: { x: Math.round(box.x), y: Math.round(box.y), width: box.width, height: Math.round(box.height) },
			baselines: Array.from({ length: head.lines }, (_, i) => Math.round(y + head.capHeight + i * head.lineHeightPx)),
		};
	}

	const composited = sharp(background)
		.composite(layers)
		.flatten({ background: '#000000' });
	const { pipeline, ext } = encode(composited, output || template.output);
	const buffer = await pipeline.toBuffer();

	return { buffer, ext, layout, template: template.name };
}

module.exports = { renderAsset, loadTemplate, resolveTag };
