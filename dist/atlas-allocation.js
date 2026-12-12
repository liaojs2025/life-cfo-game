import { ASSET_KEYS } from './atlas-scenarios.js';

const holdings = ASSET_KEYS.filter(k => k !== 'cash');

// The draft is a validated 100-point allocation. Only an explicit edit of
// cash may redistribute the rest of the portfolio.
export function adjustAllocation(draft, key, requested) {
  if (!ASSET_KEYS.includes(key) || !Number.isFinite(requested)) return draft;
  const value = Math.min(100, Math.max(0, Math.round(requested)));
  if (key !== 'cash') {
    const available = draft.cash + draft[key];
    const amount = Math.min(value, available);
    return { ...draft, cash: available - amount, [key]: amount };
  }
  const next = { ...draft, cash: value };
  const total = 100 - draft.cash;
  const denominator = total || holdings.length;
  let remaining = 100 - value;
  const fractions = holdings.map(k => {
    const numerator = (100 - value) * (total ? draft[k] : 1);
    next[k] = Math.floor(numerator / denominator);
    remaining -= next[k];
    return { k, remainder: numerator % denominator };
  });
  fractions.sort((a, b) => b.remainder - a.remainder);
  for (let i = 0; i < remaining; i++) next[fractions[i].k]++;
  return next;
}
