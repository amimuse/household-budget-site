// HomeLedger sample data: one fictional two-adult household, November 2026.
// Every figure on the site is computed from these lists, so the totals,
// the budget bars and the charts always agree with each other.

export const HOUSEHOLD = {
  name: 'The Chen household',
  members: ['Mei Chen', 'Alex Chen'],
  month: 'November 2026',
  currency: '¥',
};

export const CATEGORIES = [
  { id: 'rent', label: 'Rent & Housing', color: '#2f6b4f', icon: '⌂' },
  { id: 'food', label: 'Food & Groceries', color: '#c2703d', icon: '◍' },
  { id: 'transport', label: 'Transport', color: '#3d7ea6', icon: '➜' },
  { id: 'utilities', label: 'Utilities', color: '#7a6bb5', icon: '⚡' },
  { id: 'education', label: 'Education', color: '#b5546e', icon: '✎' },
  { id: 'entertainment', label: 'Entertainment', color: '#4f9d8a', icon: '♪' },
  { id: 'health', label: 'Health', color: '#a67c52', icon: '+' },
  { id: 'shopping', label: 'Shopping', color: '#5b7a3a', icon: '▣' },
];

export const DEFAULT_BUDGETS = {
  rent: 5000,
  food: 3500,
  transport: 1200,
  utilities: 800,
  education: 2000,
  entertainment: 1000,
  health: 800,
  shopping: 1500,
};

export const INCOME = [
  { id: 'inc1', date: '2026-11-05', source: 'Salary — Mei', amount: 15000, note: 'Monthly salary, paid on the 5th' },
  { id: 'inc2', date: '2026-11-12', source: 'Freelance design — Alex', amount: 2800, note: 'Logo project, second instalment' },
];

export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', category: 'rent', note: 'Monthly rent', amount: 5000 },
  { id: 't02', date: '2026-11-02', category: 'food', note: 'Weekly groceries — market', amount: 420 },
  { id: 't03', date: '2026-11-03', category: 'transport', note: 'Metro card top-up', amount: 180 },
  { id: 't04', date: '2026-11-04', category: 'utilities', note: 'Electricity bill', amount: 320 },
  { id: 't05', date: '2026-11-05', category: 'food', note: 'Supermarket — weekly shop', amount: 512 },
  { id: 't06', date: '2026-11-06', category: 'education', note: 'Online Mandarin course', amount: 1200 },
  { id: 't07', date: '2026-11-07', category: 'entertainment', note: 'Cinema — two tickets', amount: 199 },
  { id: 't08', date: '2026-11-08', category: 'food', note: 'Lunch with friends', amount: 296 },
  { id: 't09', date: '2026-11-09', category: 'transport', note: 'Ride-hailing, rainy day', amount: 96 },
  { id: 't10', date: '2026-11-10', category: 'shopping', note: 'Winter coat', amount: 680 },
  { id: 't11', date: '2026-11-11', category: 'food', note: 'Groceries — vegetables & fruit', amount: 380 },
  { id: 't12', date: '2026-11-12', category: 'utilities', note: 'Water bill', amount: 98 },
  { id: 't13', date: '2026-11-13', category: 'health', note: 'Pharmacy — cold medicine', amount: 180 },
  { id: 't14', date: '2026-11-14', category: 'food', note: 'Bakery & breakfast supplies', amount: 248 },
  { id: 't15', date: '2026-11-15', category: 'transport', note: 'High-speed rail — weekend trip', amount: 240 },
  { id: 't16', date: '2026-11-16', category: 'education', note: 'Textbooks & stationery', amount: 450 },
  { id: 't17', date: '2026-11-17', category: 'food', note: 'Supermarket — weekly shop', amount: 365 },
  { id: 't18', date: '2026-11-18', category: 'entertainment', note: 'Streaming subscription', amount: 120 },
  { id: 't19', date: '2026-11-19', category: 'shopping', note: 'Kitchenware — new wok', amount: 420 },
  { id: 't20', date: '2026-11-20', category: 'food', note: 'Hotpot dinner out', amount: 410 },
  { id: 't21', date: '2026-11-21', category: 'transport', note: 'Fuel — shared car', amount: 150 },
  { id: 't22', date: '2026-11-22', category: 'health', note: 'Dental check-up', amount: 320 },
  { id: 't23', date: '2026-11-23', category: 'food', note: 'Groceries — weekly shop', amount: 178 },
  { id: 't24', date: '2026-11-24', category: 'utilities', note: 'Gas bill', amount: 145 },
  { id: 't25', date: '2026-11-25', category: 'entertainment', note: 'Board game night supplies', amount: 260 },
  { id: 't26', date: '2026-11-26', category: 'shopping', note: 'Shoes — running pair', amount: 240 },
  { id: 't27', date: '2026-11-26', category: 'transport', note: 'Metro card top-up', amount: 85 },
];

export const BILLS = [
  { id: 'b1', name: 'Rent', amount: 5000, due: '2026-11-01', paid: true, recurring: 'Monthly' },
  { id: 'b2', name: 'Electricity', amount: 320, due: '2026-11-04', paid: true, recurring: 'Monthly' },
  { id: 'b3', name: 'Water', amount: 98, due: '2026-11-12', paid: true, recurring: 'Monthly' },
  { id: 'b4', name: 'Internet', amount: 199, due: '2026-11-28', paid: false, recurring: 'Monthly' },
  { id: 'b5', name: 'Mobile phone × 2', amount: 129, due: '2026-11-30', paid: false, recurring: 'Monthly' },
  { id: 'b6', name: 'Gym membership', amount: 199, due: '2026-12-01', paid: false, recurring: 'Monthly' },
  { id: 'b7', name: 'Home insurance', amount: 450, due: '2026-11-15', paid: true, recurring: 'Quarterly' },
];

export const GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 30000, saved: 18400, note: 'Six months of essentials, kept in a separate account.' },
  { id: 'g2', name: 'Japan trip — spring', target: 12000, saved: 7600, note: 'Flights and hotels for two, cherry-blossom week.' },
  { id: 'g3', name: 'New laptop', target: 8000, saved: 5200, note: 'Replacing the 2019 laptop before it gives up.' },
];

export const MONTHLY_HISTORY = [
  { month: 'Jun', income: 17200, spent: 12400 },
  { month: 'Jul', income: 17800, spent: 13100 },
  { month: 'Aug', income: 17500, spent: 12800 },
  { month: 'Sep', income: 18200, spent: 13600 },
  { month: 'Oct', income: 17900, spent: 12900 },
  { month: 'Nov', income: 17800, spent: 13192 },
];

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, label: id, color: '#888888', icon: '•' };
}
