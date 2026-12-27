'use strict';

// Text rendering with stable typographic metrics.
//
// sharp renders text through Pango and crops the result to the visible ink, so
// "Hello" and "hello" come back at different heights. Each block is rendered
// between two invisible "H" lines to pin the top to a known cap height and the
// bottom to a known baseline.

const sharp = require('sharp');

const DPI = 72; // at 72 dpi, 1pt = 1px
const STRUT = '<span fgalpha="1">H</span>';

const capHeightCache = new Map();
const checkedFonts = new Map();

function escapeMarkup(str) {
	return String(str)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;');
}

function spanAttrs({ font, color, lineHeightPx, letterSpacing }) {
	const attrs = [
		`font_weight="${font.weight || 400}"`,
		font.italic ? 'font_style="italic"' : '',
		color ? `foreground="${color}"` : '',
		lineHeightPx ? `line_height="${Math.round(lineHeightPx * 1024)}"` : '',
		letterSpacing ? `letter_spacing="${Math.round(letterSpacing * 1024)}"` : '',
	];
	return attrs.filter(Boolean).join(' ');
}

async function rasterize({ markup, font, size, width, align }) {
	return sharp({
		text: {
			text: markup,
			font: `${font.family} ${size}`,
			fontfile: font.file,
			dpi: DPI,
			rgba: true,
			wrap: 'word',
			align: align === 'center' ? 'centre' : align || 'left',
			...(width ? { width: Math.round(width) } : {}),
		},
	})
		.raw()
		.toBuffer({ resolveWithObject: true });
}

const same = (a, b) =>
	a.info.width === b.info.width &&
	a.info.height === b.info.height &&
	a.data.equals(b.data);

function checkFont(font) {
	const key = `${font.file}|${font.family}|${font.weight}|${font.italic}`;
	if (!checkedFonts.has(key)) {
		const checkPromise = (async () => {
			const sample = `<span ${spanAttrs({ font })}>Hamburgefonstiv 0123</span>`;
			const render = (family) => rasterize({ markup: sample, font: { ...font, family }, size: 40 });
			const [realMono, realSerif, mono, serif] = await Promise.all([
				render(`${font.family}, monospace`),
				render(`${font.family}, serif`),
				render('NoSuchFont-x9q, monospace'),
				render('NoSuchFont-x9q, serif'),
			]);
			if (same(realMono, mono) && same(realSerif, serif)) {
				const message =
					`Font "${font.family}" (weight ${font.weight}) wasn't found in ${font.file}, so a system font would be used instead.\n` +
					'Check that "family" is the font\'s exact family name and "weight" matches the file.';
				if (!same(mono, serif)) {
					throw new Error(message);
				}
				console.warn(`Could not verify font "${font.family}" on this machine (no distinct fallback fonts installed).`);
			}
		})().catch((error) => {
			checkedFonts.delete(key);
			throw error;
		});
		checkedFonts.set(key, checkPromise);
	}
	return checkedFonts.get(key);
}

function capHeight(font, size) {
	const key = `${font.file}|${font.family}|${font.weight}|${font.italic}|${size}`;
	if (!capHeightCache.has(key)) {
		const promise = rasterize({ markup: `<span ${spanAttrs({ font })}>H</span>`, font, size })
			.then(({ info }) => info.height)
			.catch((error) => {
				capHeightCache.delete(key);
				throw error;
			});
		capHeightCache.set(key, promise);
	}
	return capHeightCache.get(key);
}

async function measureText({ text, font, size, color, lineHeightPx, letterSpacingPx = 0, align = 'left', maxWidth }) {
	if (!text || !String(text).trim()) {
		throw new Error('Text is empty.');
	}
	await checkFont(font);

	const lh = Math.round(lineHeightPx || size * 1.2);
	const cap = await capHeight(font, size);
	const attrs = spanAttrs({ font, color, lineHeightPx: lh, letterSpacing: letterSpacingPx });
	const body = escapeMarkup(String(text).trim());
	const markup = `<span ${attrs}>${STRUT}\n${body}\n${STRUT}</span>`;

	const { data, info } = await rasterize({ markup, font, size, width: maxWidth, align });

	const lines = Math.round((info.height - cap) / lh) - 1;
	const firstCapTop = lh;

	let minX = Infinity;
	let minY = Infinity;
	let maxX = -1;
	let maxY = -1;
	for (let y = 0; y < info.height; y++) {
		const row = y * info.width * 4;
		for (let x = 0; x < info.width; x++) {
			const alphaIndex = row + x * 4 + 3;
			// eslint-disable-next-line security/detect-object-injection -- Numeric pixel buffer index
			if (data[alphaIndex] > 0) {
				if (x < minX) minX = x;
				if (x > maxX) maxX = x;
				if (y < minY) minY = y;
				if (y > maxY) maxY = y;
			}
		}
	}
	if (maxX < 0) {
		throw new Error(`Nothing visible was rendered for "${text}".`);
	}

	const inkWidth = maxX - minX + 1;
	const inkHeight = maxY - minY + 1;

	return {
		raw: { data, info, minX, minY, inkWidth, inkHeight },
		lines,
		size,
		lineHeightPx: lh,
		capHeight: cap,
		width: inkWidth,
		blockHeight: cap + (lines - 1) * lh,
		imageOffset: { x: 0, y: minY - firstCapTop },
		imageSize: { width: inkWidth, height: inkHeight },
	};
}

async function cropTextToPng(measured) {
	const { data, info, minX, minY, inkWidth, inkHeight } = measured.raw;
	const image = await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
		.extract({ left: minX, top: minY, width: inkWidth, height: inkHeight })
		.png()
		.toBuffer();

	const { raw: _raw, ...metrics } = measured;
	return { ...metrics, image };
}

async function renderText(options) {
	const measured = await measureText(options);
	return cropTextToPng(measured);
}

module.exports = { renderText, measureText, cropTextToPng, checkFont, capHeight };
