export function assetUrl(filename) {
  const clean = String(filename || '').replace(/^\/+/, '');
  if (typeof window !== 'undefined' && window.location.protocol === 'file:') {
    return `./assets/${clean}`;
  }
  return `/assets/${clean}`;
}
