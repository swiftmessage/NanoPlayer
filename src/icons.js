const paths = {
  play: 'M9 5 20 12 9 19Z',
  pause: 'M8 5v14M16 5v14',
  volume: 'M11 5 6 9H3v6h3l5 4ZM15 8q5 4 0 8M18 5q8 7 0 14',
  mute: 'M11 5 6 9H3v6h3l5 4ZM16 9l6 6m0-6-6 6',
  settings: 'M4 7h16M4 17h16M9 4v6M15 14v6',
  fullscreen: 'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5',
  pip: 'M3 4h18v16H3ZM12 11h7v7h-7Z',
  theater: 'M3 6h18v12H3Z',
  restart: 'M4 10a8 8 0 1 1 1 8M4 4v6h6',
  back: 'M11 6 3 12l8 6ZM21 6l-8 6 8 6Z',
  next: 'm3 6 8 6-8 6Zm10 0 8 6-8 6Z',
  captions: 'M3 5h18v14H3ZM10 9H7v6h3m8-6h-3v6h3',
};
export function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(svg.namespaceURI, 'path');
  path.setAttribute('d', paths[name] || paths.play);
  svg.append(path);
  return svg;
}
