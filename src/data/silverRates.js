export const silverRatesData = {
  isDemo: true,
  demoNotice:
    'DEMO RATES FOR DISPLAY ONLY — Representative sample rates are shown below until live counter feeds are connected. Call +91 6366 333 444 or message on WhatsApp for today’s exact SriStar Silver branch payout rate.',
  lastUpdatedLabel: 'Indicative Demo Schedule (Updated for UI Preview)',
  currency: 'INR',
  baseFineRatePerGram: 98.5,
  grades: [
    {
      id: '999',
      code: '999 Fine Silver',
      purityPercent: 99.9,
      label: 'Bullion Bars & Pure Coins',
      perGram: 98.5,
      perTenGrams: 985,
      perKg: 98500,
      changePercent: '+0.45%',
      isPositive: true,
    },
    {
      id: '925',
      code: '925 Sterling Silver',
      purityPercent: 92.5,
      label: 'Hallmarked Jewellery & Giftware',
      perGram: 91.1,
      perTenGrams: 911,
      perKg: 91100,
      changePercent: '+0.40%',
      isPositive: true,
    },
    {
      id: '800',
      code: '800 Traditional Silver',
      purityPercent: 80.0,
      label: 'Ancestral Ornaments & Payal',
      perGram: 78.8,
      perTenGrams: 788,
      perKg: 78800,
      changePercent: '+0.35%',
      isPositive: true,
    },
    {
      id: '700',
      code: '700 Utensil / Pooja Grade',
      purityPercent: 70.0,
      label: 'Pooja Articles & Vintage Utensils',
      perGram: 68.95,
      perTenGrams: 689.5,
      perKg: 68950,
      changePercent: '+0.30%',
      isPositive: true,
    },
  ],
  cityBenchmarks: [
    { city: 'Bengaluru', state: 'Karnataka', rate999PerGram: 98.5, rate925PerGram: 91.1, rate999PerKg: 98500 },
    { city: 'Chennai', state: 'Tamil Nadu', rate999PerGram: 99.0, rate925PerGram: 91.6, rate999PerKg: 99000 },
    { city: 'Hyderabad', state: 'Telangana', rate999PerGram: 98.8, rate925PerGram: 91.4, rate999PerKg: 98800 },
    { city: 'Mangalore', state: 'Karnataka', rate999PerGram: 98.5, rate925PerGram: 91.1, rate999PerKg: 98500 },
    { city: 'Hubli', state: 'Karnataka', rate999PerGram: 98.5, rate925PerGram: 91.1, rate999PerKg: 98500 },
    { city: 'Shivamogga', state: 'Karnataka', rate999PerGram: 98.5, rate925PerGram: 91.1, rate999PerKg: 98500 },
  ],
  weightHistoryDemo: [
    { day: 'Mon', ratePerKg: 96800 },
    { day: 'Tue', ratePerKg: 97200 },
    { day: 'Wed', ratePerKg: 97050 },
    { day: 'Thu', ratePerKg: 97900 },
    { day: 'Fri', ratePerKg: 98150 },
    { day: 'Sat', ratePerKg: 98500 },
  ],
};

export function formatInr(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
}
