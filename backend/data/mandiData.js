// FICTIONAL SAMPLE DATA for the prototype. Replace with a real source (e.g. Agmarknet) later.
const DATE = '2026-11-30';
const r = (crop, city, state, minPrice, maxPrice, modalPrice) => ({
  crop, market: `${city} Market`, city, state, minPrice, maxPrice, modalPrice,
  unit: 'quintal', date: DATE, isDemo: true, sourceType: 'sample'
});
export const mandiData = [
  r('onion', 'Pune', 'Maharashtra', 1800, 2600, 2200),
  r('onion', 'Nashik', 'Maharashtra', 1700, 2500, 2100),
  r('onion', 'Indore', 'Madhya Pradesh', 1600, 2400, 2000),
  r('tomato', 'Pune', 'Maharashtra', 1200, 2200, 1700),
  r('tomato', 'Ludhiana', 'Punjab', 1000, 2000, 1500),
  r('wheat', 'Indore', 'Madhya Pradesh', 2300, 2700, 2500),
  r('wheat', 'Ludhiana', 'Punjab', 2350, 2650, 2500),
  r('wheat', 'Pune', 'Maharashtra', 2400, 2800, 2600),
  r('rice', 'Ludhiana', 'Punjab', 3100, 3900, 3500),
  r('rice', 'Kolkata', 'West Bengal', 3000, 3800, 3400),
  r('potato', 'Agra', 'Uttar Pradesh', 900, 1500, 1200),
  r('potato', 'Pune', 'Maharashtra', 1400, 2000, 1700),
  r('cotton', 'Ahmedabad', 'Gujarat', 6500, 7400, 7000),
  r('cotton', 'Nagpur', 'Maharashtra', 6400, 7300, 6900)
];
