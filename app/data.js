// HomeLedger seed data — the Marlow household, November 2026.
// Every figure is real data the site renders; nothing is a placeholder.
export const MONTH = { year: 2026, month: 11, label: 'November 2026', daysInMonth: 30, dayToday: 26 };

export const HOUSEHOLD = {
  name: 'The Marlow Household',
  members: 'Maya & Daniel Marlow + 2 kids',
  income: [
    { source: 'Maya — product designer salary', amount: 2900 },
    { source: 'Daniel — logistics coordinator salary', amount: 1950 },
  ],
};

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', budget: 1450, color: '#1e3a5f' },
  { id: 'groceries', name: 'Groceries', budget: 620, color: '#2f7d5b' },
  { id: 'transport', name: 'Transport', budget: 310, color: '#7c5cbf' },
  { id: 'utilities', name: 'Utilities', budget: 235, color: '#0e7490' },
  { id: 'dining', name: 'Dining Out', budget: 180, color: '#d97706' },
  { id: 'entertainment', name: 'Entertainment', budget: 120, color: '#db2777' },
  { id: 'health', name: 'Health', budget: 150, color: '#dc2626' },
  { id: 'clothing', name: 'Clothing', budget: 90, color: '#9333ea' },
  { id: 'kids', name: 'Kids & School', budget: 210, color: '#0891b2' },
  { id: 'subscriptions', name: 'Subscriptions', budget: 68, color: '#64748b' },
  { id: 'pets', name: 'Pets', budget: 45, color: '#b45309' },
  { id: 'household', name: 'Household', budget: 110, color: '#4d7c0f' },
  { id: 'savings', name: 'Savings', budget: 800, color: '#15803d' },
];

// 37 real transactions, 1–26 November 2026. Amounts sum per category to the
// totals the dashboard shows; the store recomputes them, never hard-codes.
export const TRANSACTIONS = [
  { date: '2026-11-01', merchant: 'Maple Court Apartments — rent', category: 'housing', amount: 1450.0 },
  { date: '2026-11-01', merchant: 'Auto-transfer to savings', category: 'savings', amount: 800.0 },
  { date: '2026-11-02', merchant: 'Metro transit card top-up', category: 'transport', amount: 52.0 },
  { date: '2026-11-02', merchant: 'Netflix', category: 'subscriptions', amount: 15.49 },
  { date: '2026-11-03', merchant: 'Whole Foods Market', category: 'groceries', amount: 84.2 },
  { date: '2026-11-03', merchant: 'School lunch account — Emma', category: 'kids', amount: 38.0 },
  { date: '2026-11-04', merchant: 'Shell — fuel', category: 'transport', amount: 38.5 },
  { date: '2026-11-05', merchant: 'FiberNet internet', category: 'utilities', amount: 59.0 },
  { date: '2026-11-05', merchant: 'Spotify Family', category: 'subscriptions', amount: 11.99 },
  { date: '2026-11-06', merchant: 'Luigi’s Trattoria — dinner', category: 'dining', amount: 32.5 },
  { date: '2026-11-07', merchant: 'Whole Foods Market', category: 'groceries', amount: 112.45 },
  { date: '2026-11-07', merchant: 'PetCo — dog food', category: 'pets', amount: 28.5 },
  { date: '2026-11-08', merchant: 'Riverside Cinema — 4 tickets', category: 'entertainment', amount: 27.0 },
  { date: '2026-11-08', merchant: 'Cloud storage 200 GB', category: 'subscriptions', amount: 9.99 },
  { date: '2026-11-09', merchant: 'Corner Bistro — lunch', category: 'dining', amount: 28.75 },
  { date: '2026-11-09', merchant: 'Ace Hardware — light bulbs', category: 'household', amount: 34.2 },
  { date: '2026-11-10', merchant: 'City Pharmacy', category: 'health', amount: 24.6 },
  { date: '2026-11-10', merchant: 'Bookshop — school books', category: 'kids', amount: 52.4 },
  { date: '2026-11-11', merchant: 'Shell — fuel', category: 'transport', amount: 42.0 },
  { date: '2026-11-12', merchant: 'Whole Foods Market', category: 'groceries', amount: 96.3 },
  { date: '2026-11-12', merchant: 'City Power — electricity', category: 'utilities', amount: 128.4 },
  { date: '2026-11-12', merchant: 'IronWorks Gym', category: 'subscriptions', amount: 29.0 },
  { date: '2026-11-13', merchant: 'Old Navy — kids jackets', category: 'clothing', amount: 46.0 },
  { date: '2026-11-14', merchant: 'Sushi Yama — takeaway', category: 'dining', amount: 41.2 },
  { date: '2026-11-15', merchant: 'City Water Utility', category: 'utilities', amount: 46.8 },
  { date: '2026-11-15', merchant: 'Strike Bowl — family night', category: 'entertainment', amount: 34.0 },
  { date: '2026-11-16', merchant: 'Whole Foods Market', category: 'groceries', amount: 78.9 },
  { date: '2026-11-16', merchant: 'Youth Soccer Club — fees', category: 'kids', amount: 65.0 },
  { date: '2026-11-17', merchant: 'BrightSmile Dental — checkup', category: 'health', amount: 85.0 },
  { date: '2026-11-18', merchant: 'Shell — fuel', category: 'transport', amount: 36.75 },
  { date: '2026-11-19', merchant: 'Taco Verde — dinner', category: 'dining', amount: 36.9 },
  { date: '2026-11-19', merchant: 'CleanMart — supplies', category: 'household', amount: 22.8 },
  { date: '2026-11-21', merchant: 'Whole Foods Market', category: 'groceries', amount: 104.15 },
  { date: '2026-11-21', merchant: 'GameStop — board game', category: 'entertainment', amount: 22.5 },
  { date: '2026-11-22', merchant: 'Downtown parking', category: 'transport', amount: 18.0 },
  { date: '2026-11-23', merchant: 'Noodle House — lunch', category: 'dining', amount: 24.6 },
  { date: '2026-11-25', merchant: 'Whole Foods Market', category: 'groceries', amount: 61.4 },
];

export const BILLS = [
  { name: 'Rent — Maple Court Apartments', amount: 1450.0, due: '2026-11-01', paid: true, autopay: true },
  { name: 'Netflix', amount: 15.49, due: '2026-11-02', paid: true, autopay: true },
  { name: 'FiberNet internet', amount: 59.0, due: '2026-11-05', paid: true, autopay: true },
  { name: 'City Power — electricity', amount: 128.4, due: '2026-11-12', paid: true, autopay: false },
  { name: 'IronWorks Gym', amount: 29.0, due: '2026-11-12', paid: true, autopay: true },
  { name: 'City Water Utility', amount: 46.8, due: '2026-11-15', paid: true, autopay: false },
  { name: 'Home insurance', amount: 96.0, due: '2026-11-20', paid: true, autopay: true },
  { name: 'Car insurance', amount: 112.0, due: '2026-11-22', paid: true, autopay: true },
  { name: 'Mobile — 2 lines', amount: 74.0, due: '2026-11-25', paid: true, autopay: true },
  { name: 'Credit card — statement balance', amount: 412.3, due: '2026-11-28', paid: false, autopay: false },
  { name: 'FiberNet internet — December', amount: 59.0, due: '2026-12-05', paid: false, autopay: true },
];

export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', target: 6000, saved: 4320, note: '6 months of essentials' },
  { id: 'trip', name: 'Family trip to the coast', target: 1800, saved: 1100, note: 'Spring break, 4 nights' },
  { id: 'car', name: 'New car down payment', target: 4500, saved: 1500, note: 'Replace the 2012 sedan' },
  { id: 'gifts', name: 'Holiday gifts', target: 600, saved: 530, note: 'Gifts for family & teachers' },
];

// Monthly spending (excluding savings transfers), June–November 2026.
export const MONTHLY_TREND = [
  { month: 'Jun', spent: 3420 },
  { month: 'Jul', spent: 3510 },
  { month: 'Aug', spent: 3380 },
  { month: 'Sep', spent: 3620 },
  { month: 'Oct', spent: 3550 },
  { month: 'Nov', spent: 3119.27 },
];
