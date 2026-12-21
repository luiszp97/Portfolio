// Summarises the shape of a JSON value (keys and types only, never values).
export function shape(v, depth = 0) {
  if (Array.isArray(v)) return v.length ? [`len:${v.length}`, shape(v[0], depth + 1)] : [];
  if (v && typeof v === 'object') {
    if (depth > 2) return '{…}';
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x, depth + 1)]));
  }
  return typeof v;
}
