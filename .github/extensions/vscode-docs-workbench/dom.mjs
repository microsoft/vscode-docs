export const iconPaths = {
  archive: ['M3 3h18v5H3z', 'M5 8v13h14V8', 'M10 12h4'],
  board: ['M3 4h18v16H3z', 'M9 4v16', 'M15 4v16', 'M5 8h2', 'M11 8h2', 'M17 8h2'],
  book: ['M4 4h6a3 3 0 0 1 3 3v14a4 4 0 0 0-4-3H4z', 'M13 7a3 3 0 0 1 3-3h4v14h-3a4 4 0 0 0-4 3'],
  pull: ['M6 6v12', 'M18 18v-8a4 4 0 0 0-4-4h-1', 'm15 3-3 3 3 3', 'M8 4a2 2 0 1 0-4 0 2 2 0 0 0 4 0', 'M8 20a2 2 0 1 0-4 0 2 2 0 0 0 4 0', 'M20 20a2 2 0 1 0-4 0 2 2 0 0 0 4 0'],
  release: ['M20 13 13 20a2 2 0 0 1-3 0l-7-7V4h9l8 6a2 2 0 0 1 0 3Z', 'M7 8h.01'],
  issue: ['M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0', 'M12 7v6', 'M12 17h.01'],
  media: ['M4 4h16v16H4z', 'm4 16 5-5 4 4 3-3 4 4', 'M8 8h.01'],
  search: ['M18 10a8 8 0 1 0-16 0 8 8 0 0 0 16 0', 'm16 16 5 5'],
  refresh: ['M20 7a9 9 0 1 0 1 9', 'M20 2v6h-6'],
  plus: ['M12 5v14', 'M5 12h14'],
  filter: ['M4 6h16', 'M7 12h10', 'M10 18h4'],
  arrow: ['M5 12h14', 'm14 7 5 5-5 5'],
  back: ['M19 12H5', 'm10 7-5 5 5 5'],
  close: ['m6 6 12 12', 'M18 6 6 18'],
  external: ['M14 3h7v7', 'm10 14 11-11', 'M10 3H3v18h18v-7'],
  check: ['m5 12 4 4L19 6'],
  chat: ['M3 3h18v13H9l-6 5Z', 'M7 7h10', 'M7 11h7'],
  undo: ['m8 3-5 5 5 5', 'M3 8h10a7 7 0 0 1 0 14'],
  error: ['M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0', 'm8 8 8 8', 'm16 8-8 8'],
  warning: ['M12 2 23 21H1Z', 'M12 8v5', 'M12 17h.01'],
  unverified: ['M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0', 'M9 8a3 3 0 0 1 6 0c0 2-3 2-3 5', 'M12 17h.01'],
  clock: ['M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0', 'M12 6v6l4 2'],
  more: ['M5 12h.01', 'M12 12h.01', 'M19 12h.01'],
  layers: ['m12 3 10 5-10 5L2 8Z', 'm2 12 10 5 10-5', 'm2 16 10 5 10-5']
};

export function node(tag, content, className) {
  const element = document.createElement(tag);
  if (content !== undefined) element.textContent = content;
  if (className) element.className = className;
  return element;
}

export function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.7');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'icon');
  for (const data of iconPaths[name]) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', data);
    svg.append(path);
  }
  return svg;
}
