export const CATEGORIES = [
  { name: 'Food', color: '#f2936b' },
  { name: 'Transport', color: '#6ba8f2' },
  { name: 'Entertainment', color: '#a58bf2' },
  { name: 'Movies', color: '#f27bb0' },
  { name: 'Office', color: '#4fc8d6' },
  { name: 'Health', color: '#5ed0a0' },
  { name: 'Shopping', color: '#f2c14e' },
  { name: 'Utilities', color: '#8fd16b' },
  { name: 'Others', color: '#8c97a9' },
];
export const CATEGORY_NAMES = CATEGORIES.map((c) => c.name);
export const colorOf = (name) => CATEGORIES.find((c) => c.name === name)?.color || '#8c97a9';

export const inr = (n) => {
  const v = Number(n) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR',
    minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2,
  }).format(v);
};
export const inrShort = (n) =>
  '₹' + new Intl.NumberFormat('en-IN', { notation: 'compact', maximumFractionDigits: 1 }).format(Number(n) || 0);

// YYYY-MM-DD for the date as entered (dates are stored at UTC midnight)
export const dayKey = (d) => new Date(d).toISOString().slice(0, 10);
export const todayKey = () => new Date().toLocaleDateString('en-CA');

export const dayLabel = (key) => {
  const t = todayKey();
  const y = new Date(new Date(t + 'T00:00:00').getTime() - 864e5).toLocaleDateString('en-CA');
  if (key === t) return 'Today';
  if (key === y) return 'Yesterday';
  const d = new Date(key + 'T00:00:00');
  return d.toLocaleDateString('en-IN', {
    weekday: 'short', day: 'numeric', month: 'short',
    ...(d.getFullYear() !== new Date().getFullYear() && { year: 'numeric' }),
  });
};
