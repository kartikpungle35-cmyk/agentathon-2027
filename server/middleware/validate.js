export const ALLOWED_DOMAINS = [
  'Healthcare',
  'Education',
  'Agriculture',
  'Finance',
  'Smart Cities',
  'Environment',
  'Open Innovation'
];

export const ALLOWED_TEAM_STATUSES = [
  'registered',
  'submitted',
  'shortlisted',
  'finalist',
  'winner',
  'rejected'
];

export function isNonEmptyString(val, min = 1) {
  return typeof val === 'string' && val.trim().length >= min;
}

export function isValidEmail(val) {
  if (typeof val !== 'string') return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}

export function isOptionalValidUrl(val) {
  if (!val || typeof val !== 'string' || !val.trim()) return true;
  try {
    const parsed = new URL(val.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function sanitizeMembers(members) {
  if (!Array.isArray(members)) return [];
  return members
    .map((m) => ({
      fullName: typeof m?.fullName === 'string' ? m.fullName.trim() : '',
      email: typeof m?.email === 'string' ? m.email.trim().toLowerCase() : '',
      role: typeof m?.role === 'string' && m.role.trim() ? m.role.trim() : 'Builder'
    }))
    .filter((m) => m.fullName || m.email);
}
