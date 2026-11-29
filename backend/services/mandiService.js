import { mandiData } from '../data/mandiData.js';

// Returns { status, record?, available? }. Replace body with a real API call later.
export function findPrice(crop, location) {
  if (!crop) return { status: 'unknown_crop' };
  const forCrop = mandiData.filter((m) => m.crop === crop);
  if (!forCrop.length) return { status: 'unknown_crop' };
  if (!location) return { status: 'ok', record: forCrop[0], assumedMarket: true };
  const record = forCrop.find((m) => m.city === location);
  if (!record) return { status: 'no_market', available: forCrop.map((m) => m.city) };
  return { status: 'ok', record };
}
