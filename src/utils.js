export const clamp = (n, min, max) => Math.min(max, Math.max(min, Number(n) || 0));
export function formatTime(value) {
  const n = Math.max(0, Math.floor(value || 0));
  return n >= 3600
    ? `${Math.floor(n / 3600)}:${String(Math.floor(n / 60) % 60).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`
    : `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
}
export function safeURL(value) {
  if (!value) return '';
  const url = new URL(value, document.baseURI);
  if (!['http:', 'https:', 'blob:', 'file:'].includes(url.protocol))
    throw new TypeError('Unsupported media URL protocol');
  return url.href;
}
export function element(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}
export function parseThumbnails(text, base) {
  const time = (s) => s.split(':').reduce((n, p) => n * 60 + Number(p), 0);
  return text
    .replace(/\r/g, '')
    .split(/\n\s*\n/)
    .flatMap((block) => {
      const lines = block.split('\n');
      const i = lines.findIndex((line) => line.includes(' --> '));
      if (i < 0 || !lines[i + 1]) return [];
      const [start, end] = lines[i].split(' --> ').map((s) => time(s.trim().split(/\s/)[0]));
      const [path, fragment] = lines[i + 1].trim().split('#xywh=');
      return Number.isFinite(start + end)
        ? [{ start, end, src: new URL(path, base).href, xywh: fragment?.split(',').map(Number) }]
        : [];
    });
}
