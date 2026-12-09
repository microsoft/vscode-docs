'use strict';

/* eslint-disable security/detect-non-literal-fs-filename -- The optimizer reads and writes the requested media folder and its documentation references. */

const fs = require('node:fs');
const path = require('node:path');
const { globSync } = require('glob');
const { runCli, runCommand } = require('../lib/run-command');

const usage = `Usage: node build/assets/optimize-media.js <images|videos> <media-folder>

images  Converts PNG to WebP and updates references.
videos  Optimizes MP4 in place and converts GIF images to MP4 video tags.

Original PNG and GIF files are removed after successful conversion and reference updates.`;

function getEncoder(mode, run) {
	let encoders = '';
	try {
		encoders = run('ffmpeg', ['-hide_banner', '-encoders'], { stdio: 'pipe' });
	} catch (error) {
		if (mode === 'videos' || error.cause?.code !== 'ENOENT') {
			throw error;
		}
	}
	const required = mode === 'images' ? 'libwebp' : 'libx264';
	if (encoders.split(/\r?\n/).some(line => line.trim().split(/\s+/).at(1) === required)) {
		return 'ffmpeg';
	}
	if (mode === 'videos') {
		throw new Error('FFmpeg with the libx264 encoder is required to optimize videos.');
	}
	try {
		run('cwebp', ['-version'], { stdio: 'pipe' });
	} catch (error) {
		throw new Error(`Install FFmpeg with the libwebp encoder or install cwebp.\n${error.message}`, { cause: error });
	}
	console.log('FFmpeg has no WebP encoder; using cwebp.');
	return 'cwebp';
}

function markdownRoot(folder) {
	for (let dir = folder; dir !== path.dirname(dir); dir = path.dirname(dir)) {
		if (path.basename(dir) === 'images') {
			return path.dirname(dir);
		}
	}
	return folder;
}

const urlPath = file => file.split(path.sep).join('/');
const escapePattern = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const escapeAttribute = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function referencePaths(root, markdown, source) {
	const relative = urlPath(path.relative(path.dirname(markdown), source));
	const fromRoot = urlPath(path.relative(root, source));
	const owner = path.basename(root);
	const paths = [relative];
	if (!relative.startsWith('../')) {
		paths.push(`./${relative}`);
	}
	if (owner === 'release-notes' && fromRoot.startsWith('images/')) {
		const asset = fromRoot.slice('images/'.length);
		const published = `/assets/updates/${asset}`;
		paths.push(published, `https://code.visualstudio.com${published}`);
	} else if (['docs', 'api', 'blogs', 'learn', 'remote'].includes(owner)) {
		const published = `/assets/${owner}/${fromRoot.replace('images/', '')}`;
		paths.push(published, `https://code.visualstudio.com${published}`, `/${owner}/${fromRoot}`);
	}
	return new Set(paths.flatMap(value => [value, value.split('/').map(segment => encodeURIComponent(segment)).join('/')]));
}

function replaceReferences(content, root, markdown, source, extension) {
	const references = referencePaths(root, markdown, source);
	const alternatives = [...references].sort((a, b) => b.length - a.length).map(escapePattern).join('|');
	// eslint-disable-next-line security/detect-non-literal-regexp -- The path alternatives are escaped literals.
	const reference = new RegExp(`(^|[\\s"'(<:=])(${alternatives})(?=$|[\\s"')>?#])`, 'gm');
	const replaceExtension = url => `${url.slice(0, url.lastIndexOf('.'))}${extension}`;
	if (extension === '.webp') {
		let updated = content.replace(reference, (_, prefix, url) => prefix + replaceExtension(url));
		const fromRoot = urlPath(path.relative(root, source));
		if (path.basename(root) === 'release-notes' && fromRoot.startsWith('images/')) {
			const socialImage = escapePattern(fromRoot.slice('images/'.length));
			// eslint-disable-next-line security/detect-non-literal-regexp -- The asset path is escaped before interpolation.
			updated = updated.replace(new RegExp(`^(MetaSocialImage:[ \\t]*[\"']?)(${socialImage})(?=[\"' \\t\\r]*$)`, 'm'),
				(_, prefix, url) => prefix + replaceExtension(url));
		}
		return updated;
	}

	const updated = content.replace(/!\[([^\]\r\n]*)\]\(([^)\r\n]*)\)/g,
		(match, alt, target) => {
			const url = target.trim().replace(/[ \t]+(?:"[^"\r\n]*"|'[^'\r\n]*')$/, '').replace(/^<([^>]+)>$/, '$1');
			if (!references.has(url)) {
				return match;
			}
			const title = alt.trim().replace(/^(?:Screenshot|Video)\s+(?:showing|of)\s+/i, '').replace(/\.$/, '') ||
				path.basename(source, '.gif') + '.mp4';
			return `<video src="${escapeAttribute(replaceExtension(url))}" title="Video showing ${escapeAttribute(title)}." autoplay loop controls muted></video>`;
		});
	if (reference.test(updated)) {
		throw new Error(`Unsupported GIF reference in ${markdown}. Update it to Markdown image syntax before converting ${path.basename(source)}.`);
	}
	return updated;
}

function optimizeMedia(mode, folder, run = runCommand) {
	folder = path.resolve(folder);
	const images = mode === 'images';
	const extensions = images ? ['.png'] : ['.mp4', '.gif'];
	const files = fs.readdirSync(folder, { withFileTypes: true })
		.filter(file => file.isFile() && !file.name.startsWith('.') && extensions.includes(path.extname(file.name)))
		.map(file => file.name).sort();
	if (!files.length) {
		console.log(`No ${extensions.join(' or ')} files found in ${folder}`);
		return;
	}
	const encoder = getEncoder(mode, run);
	const root = markdownRoot(folder);
	const markdown = new Map();
	if (files.some(file => !file.endsWith('.mp4'))) {
		for (const file of globSync('**/*.md', { cwd: root, absolute: true, nodir: true })) {
			markdown.set(file, fs.readFileSync(file, 'utf8'));
		}
	}
	const scratch = fs.mkdtempSync(path.join(folder, '.optimize-'));
	const failures = [];
	try {
		for (const name of files) {
			const input = path.join(folder, name);
			const inputExtension = path.extname(name);
			const outputExtension = images ? '.webp' : '.mp4';
			const output = path.join(folder, path.basename(name, inputExtension) + outputExtension);
			const temporary = path.join(scratch, `output${outputExtension}`);
			try {
				if (input !== output && fs.existsSync(output)) {
					throw new Error(`${path.basename(output)} already exists.`);
				}
				const updates = [];
				if (input !== output) {
					for (const [file, content] of markdown) {
						const updated = replaceReferences(content, root, file, input, outputExtension);
						if (updated !== content) {
							updates.push([file, updated]);
						}
					}
				}
				console.log(`Processing: ${name}`);
				if (encoder === 'cwebp') {
					run(encoder, ['-quiet', input, '-o', temporary]);
				} else {
					const opts = images ? ['-c:v', 'libwebp'] : ['-c:v', 'libx264', '-crf', '25', '-vf', 'pad=ceil(iw/2)*2:ceil(ih/2)*2'];
					if (inputExtension === '.gif') {
						opts.push('-pix_fmt', 'yuv420p');
					}
					run(encoder, ['-nostdin', '-hide_banner', '-loglevel', 'error', '-i', input, ...opts, '-y', temporary]);
				}
				fs.renameSync(temporary, output);
				for (const [file, content] of updates) {
					fs.writeFileSync(file, content);
					markdown.set(file, content);
					console.log(`  Updated references in ${file}`);
				}
				if (input !== output) {
					fs.unlinkSync(input);
				}
				console.log(`  Saved ${path.basename(output)}`);
			} catch (error) {
				failures.push(`${name}: ${error.message}`);
				fs.rmSync(temporary, { force: true });
			}
		}
	} finally {
		fs.rmSync(scratch, { recursive: true, force: true });
	}
	if (failures.length) {
		throw new Error(`Failed to process ${failures.length} file(s):\n${failures.join('\n')}`);
	}
}

function main(args) {
	if (args.includes('--help') || args.includes('-h')) {
		console.log(usage);
		return;
	}
	const [mode, folder] = args;
	if (args.length !== 2 || (mode !== 'images' && mode !== 'videos')) {
		throw new Error(usage);
	}
	optimizeMedia(mode, folder);
}

if (require.main === module) {
	runCli(() => main(process.argv.slice(2)));
}

module.exports = { optimizeMedia };
