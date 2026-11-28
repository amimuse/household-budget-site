// HomeLedger 家計本 — sample data for one fictional two-adult household.
// June–November 2026, six months of real-feeling transactions. Every figure
// on the site is computed from these lists, so the dashboard, the budget
// bars, the 50/30/20 split and the charts always agree with each other.
// Monthly totals match MONTHLY_HISTORY exactly (checked by script after
// every edit — see the sums in the footer comment of this file).

export const HOUSEHOLD = {
  name: 'The Chen household',
  members: [
    { name: 'Mei Chen', role: 'Product designer', payday: '5th', salary: 15000 },
    { name: 'Alex Chen', role: 'Freelance designer', payday: '12th', salary: 2800 },
  ],
  month: 'November 2026',
  currency: '¥',
};

export const MONTHS = [
  { id: '2026-06', label: 'Jun 2026', short: 'Jun' },
  { id: '2026-07', label: 'Jul 2026', short: 'Jul' },
  { id: '2026-08', label: 'Aug 2026', short: 'Aug' },
  { id: '2026-09', label: 'Sep 2026', short: 'Sep' },
  { id: '2026-10', label: 'Oct 2026', short: 'Oct' },
  { id: '2026-11', label: 'Nov 2026', short: 'Nov' },
];

export const CATEGORIES = [
  { id: 'rent', label: 'Rent & Housing', color: '#1f2a44', icon: '⌂' },
  { id: 'food', label: 'Food & Groceries', color: '#c2402a', icon: '◍' },
  { id: 'transport', label: 'Transport', color: '#2f6b8f', icon: '➜' },
  { id: 'utilities', label: 'Utilities', color: '#7a6bb5', icon: '⚡' },
  { id: 'education', label: 'Education', color: '#b5546e', icon: '✎' },
  { id: 'entertainment', label: 'Entertainment', color: '#4f9d8a', icon: '♪' },
  { id: 'health', label: 'Health', color: '#a67c52', icon: '+' },
  { id: 'shopping', label: 'Shopping', color: '#d9a441', icon: '▣' },
];

// 50/30/20 rule: needs are the must-pays, wants are the nice-to-haves,
// savings is whatever income is left after spending.
export const NEEDS = ['rent', 'food', 'transport', 'utilities', 'health'];
export const WANTS = ['entertainment', 'shopping', 'education'];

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

// Income per month, by person. Salary lands on the 5th, freelance on the 12th.
export const INCOME_BY_MONTH = {
  '2026-06': [
    { id: 'inc-06-1', date: '2026-06-05', source: 'Salary — Mei Chen', who: 'Mei', amount: 15000, note: 'Product designer, monthly salary' },
    { id: 'inc-06-2', date: '2026-06-12', source: 'Freelance design — Alex Chen', who: 'Alex', amount: 2200, note: 'Poster project, first instalment' },
  ],
  '2026-07': [
    { id: 'inc-07-1', date: '2026-07-05', source: 'Salary — Mei Chen', who: 'Mei', amount: 15000, note: 'Product designer, monthly salary' },
    { id: 'inc-07-2', date: '2026-07-12', source: 'Freelance design — Alex Chen', who: 'Alex', amount: 2800, note: 'Brand refresh, second instalment' },
  ],
  '2026-08': [
    { id: 'inc-08-1', date: '2026-08-05', source: 'Salary — Mei Chen', who: 'Mei', amount: 15000, note: 'Product designer, monthly salary' },
    { id: 'inc-08-2', date: '2026-08-12', source: 'Freelance design — Alex Chen', who: 'Alex', amount: 2500, note: 'Packaging project' },
  ],
  '2026-09': [
    { id: 'inc-09-1', date: '2026-09-05', source: 'Salary — Mei Chen', who: 'Mei', amount: 15400, note: 'Product designer, monthly salary + review raise' },
    { id: 'inc-09-2', date: '2026-09-12', source: 'Freelance design — Alex Chen', who: 'Alex', amount: 2800, note: 'App icons, two milestones' },
  ],
  '2026-10': [
    { id: 'inc-10-1', date: '2026-10-05', source: 'Salary — Mei Chen', who: 'Mei', amount: 15200, note: 'Product designer, monthly salary' },
    { id: 'inc-10-2', date: '2026-10-12', source: 'Freelance design — Alex Chen', who: 'Alex', amount: 2700, note: 'Illustration series' },
  ],
  '2026-11': [
    { id: 'inc-11-1', date: '2026-11-05', source: 'Salary — Mei Chen', who: 'Mei', amount: 15000, note: 'Product designer, monthly salary' },
    { id: 'inc-11-2', date: '2026-11-12', source: 'Freelance design — Alex Chen', who: 'Alex', amount: 2800, note: 'Logo project, second instalment' },
  ],
};

export const INCOME = INCOME_BY_MONTH['2026-11'];

// Transactions per month. `who` is Mei, Alex or Joint (shared household spend).
export const TRANSACTIONS_BY_MONTH = {
  '2026-06': [
    { id: 't06-01', date: '2026-06-01', category: 'rent', who: 'Joint', note: 'Monthly rent', amount: 5000 },
    { id: 't06-02', date: '2026-06-02', category: 'food', who: 'Mei', note: 'Hema supermarket — weekly shop', amount: 380 },
    { id: 't06-03', date: '2026-06-03', category: 'transport', who: 'Mei', note: 'Metro card top-up', amount: 180 },
    { id: 't06-04', date: '2026-06-04', category: 'utilities', who: 'Joint', note: 'State Grid electricity', amount: 310 },
    { id: 't06-05', date: '2026-06-06', category: 'food', who: 'Joint', note: 'Wet market — vegetables & fruit', amount: 460 },
    { id: 't06-06', date: '2026-06-08', category: 'education', who: 'Mei', note: 'Design course — Figma masterclass', amount: 900 },
    { id: 't06-07', date: '2026-06-09', category: 'food', who: 'Alex', note: 'Lunch with client', amount: 210 },
    { id: 't06-08', date: '2026-06-10', category: 'shopping', who: 'Alex', note: 'Running shoes', amount: 420 },
    { id: 't06-09', date: '2026-06-12', category: 'utilities', who: 'Joint', note: 'Water bill', amount: 92 },
    { id: 't06-10', date: '2026-06-14', category: 'food', who: 'Joint', note: 'Dragon Boat Festival dinner out', amount: 486 },
    { id: 't06-11', date: '2026-06-15', category: 'transport', who: 'Alex', note: 'Fuel — shared car', amount: 150 },
    { id: 't06-12', date: '2026-06-17', category: 'entertainment', who: 'Joint', note: 'Cinema — two tickets', amount: 180 },
    { id: 't06-13', date: '2026-06-19', category: 'health', who: 'Mei', note: 'Pharmacy — vitamins', amount: 160 },
    { id: 't06-14', date: '2026-06-21', category: 'food', who: 'Mei', note: 'Bakery & breakfast supplies', amount: 340 },
    { id: 't06-15', date: '2026-06-23', category: 'shopping', who: 'Mei', note: 'Summer clothes — Uniqlo', amount: 452 },
    { id: 't06-16', date: '2026-06-25', category: 'education', who: 'Alex', note: 'Textbooks & stationery', amount: 220 },
    { id: 't06-17', date: '2026-06-26', category: 'transport', who: 'Joint', note: 'High-speed rail — weekend trip', amount: 220 },
    { id: 't06-18', date: '2026-06-27', category: 'food', who: 'Joint', note: 'Hotpot dinner out', amount: 380 },
    { id: 't06-19', date: '2026-06-28', category: 'entertainment', who: 'Alex', note: 'Streaming subscription', amount: 120 },
    { id: 't06-20', date: '2026-06-29', category: 'health', who: 'Alex', note: 'Dental check-up', amount: 300 },
    { id: 't06-21', date: '2026-06-30', category: 'utilities', who: 'Joint', note: 'Gas bill', amount: 130 },
    { id: 't06-22', date: '2026-06-30', category: 'shopping', who: 'Joint', note: 'Kitchenware — new wok', amount: 380 },
    { id: 't06-23', date: '2026-06-30', category: 'food', who: 'Mei', note: 'Groceries — weekly shop', amount: 450 },
    { id: 't06-24', date: '2026-06-30', category: 'shopping', who: 'Mei', note: 'Autumn jacket — early sale', amount: 480 },
  ],
  '2026-07': [
    { id: 't07-01', date: '2026-07-01', category: 'rent', who: 'Joint', note: 'Monthly rent', amount: 5000 },
    { id: 't07-02', date: '2026-07-02', category: 'food', who: 'Mei', note: 'Hema supermarket — weekly shop', amount: 420 },
    { id: 't07-03', date: '2026-07-03', category: 'transport', who: 'Mei', note: 'Metro card top-up', amount: 180 },
    { id: 't07-04', date: '2026-07-05', category: 'utilities', who: 'Joint', note: 'State Grid electricity', amount: 340 },
    { id: 't07-05', date: '2026-07-06', category: 'food', who: 'Joint', note: 'Meituan grocery delivery', amount: 512 },
    { id: 't07-06', date: '2026-07-08', category: 'education', who: 'Mei', note: 'Online Mandarin course', amount: 1100 },
    { id: 't07-07', date: '2026-07-10', category: 'entertainment', who: 'Joint', note: 'Concert tickets — two', amount: 560 },
    { id: 't07-08', date: '2026-07-11', category: 'food', who: 'Alex', note: 'Lunch with friends', amount: 296 },
    { id: 't07-09', date: '2026-07-12', category: 'utilities', who: 'Joint', note: 'Water bill', amount: 98 },
    { id: 't07-10', date: '2026-07-14', category: 'shopping', who: 'Mei', note: 'Winter coat — early sale', amount: 680 },
    { id: 't07-11', date: '2026-07-15', category: 'transport', who: 'Alex', note: 'Ride-hailing, rainy day', amount: 96 },
    { id: 't07-12', date: '2026-07-17', category: 'food', who: 'Mei', note: 'Supermarket — weekly shop', amount: 380 },
    { id: 't07-13', date: '2026-07-19', category: 'health', who: 'Mei', note: 'Pharmacy — cold medicine', amount: 180 },
    { id: 't07-14', date: '2026-07-21', category: 'food', who: 'Joint', note: 'Hotpot dinner out', amount: 410 },
    { id: 't07-15', date: '2026-07-22', category: 'transport', who: 'Joint', note: 'High-speed rail — weekend trip', amount: 240 },
    { id: 't07-16', date: '2026-07-24', category: 'education', who: 'Alex', note: 'Textbooks & stationery', amount: 450 },
    { id: 't07-17', date: '2026-07-25', category: 'entertainment', who: 'Alex', note: 'Board game night supplies', amount: 260 },
    { id: 't07-18', date: '2026-07-26', category: 'shopping', who: 'Joint', note: 'Kitchenware — new wok', amount: 420 },
    { id: 't07-19', date: '2026-07-27', category: 'food', who: 'Mei', note: 'Bakery & breakfast supplies', amount: 248 },
    { id: 't07-20', date: '2026-07-28', category: 'utilities', who: 'Joint', note: 'Gas bill', amount: 145 },
    { id: 't07-21', date: '2026-07-29', category: 'health', who: 'Alex', note: 'Dental check-up', amount: 320 },
    { id: 't07-22', date: '2026-07-30', category: 'food', who: 'Joint', note: 'Groceries — weekly shop', amount: 440 },
    { id: 't07-23', date: '2026-07-31', category: 'shopping', who: 'Alex', note: 'Shoes — running pair', amount: 240 },
    { id: 't07-24', date: '2026-07-31', category: 'transport', who: 'Mei', note: 'Metro card top-up', amount: 85 },
  ],
  '2026-08': [
    { id: 't08-01', date: '2026-08-01', category: 'rent', who: 'Joint', note: 'Monthly rent', amount: 5000 },
    { id: 't08-02', date: '2026-08-02', category: 'food', who: 'Mei', note: 'Hema supermarket — weekly shop', amount: 400 },
    { id: 't08-03', date: '2026-08-03', category: 'transport', who: 'Mei', note: 'Metro card top-up', amount: 180 },
    { id: 't08-04', date: '2026-08-04', category: 'utilities', who: 'Joint', note: 'State Grid electricity', amount: 325 },
    { id: 't08-05', date: '2026-08-06', category: 'food', who: 'Joint', note: 'Wet market — vegetables & fruit', amount: 440 },
    { id: 't08-06', date: '2026-08-07', category: 'education', who: 'Mei', note: 'Design books — JD.com', amount: 320 },
    { id: 't08-07', date: '2026-08-09', category: 'entertainment', who: 'Joint', note: 'Cinema — two tickets', amount: 199 },
    { id: 't08-08', date: '2026-08-11', category: 'food', who: 'Alex', note: 'Lunch with client', amount: 230 },
    { id: 't08-09', date: '2026-08-12', category: 'utilities', who: 'Joint', note: 'Water bill', amount: 95 },
    { id: 't08-10', date: '2026-08-14', category: 'shopping', who: 'Mei', note: 'Home textiles — Taobao', amount: 510 },
    { id: 't08-11', date: '2026-08-15', category: 'transport', who: 'Alex', note: 'Fuel — shared car', amount: 160 },
    { id: 't08-12', date: '2026-08-17', category: 'food', who: 'Mei', note: 'Supermarket — weekly shop', amount: 390 },
    { id: 't08-13', date: '2026-08-19', category: 'health', who: 'Mei', note: 'Pharmacy — vitamins', amount: 170 },
    { id: 't08-14', date: '2026-08-21', category: 'food', who: 'Joint', note: 'Hotpot dinner out', amount: 390 },
    { id: 't08-15', date: '2026-08-23', category: 'transport', who: 'Joint', note: 'High-speed rail — weekend trip', amount: 230 },
    { id: 't08-16', date: '2026-08-25', category: 'education', who: 'Alex', note: 'Online course — motion design', amount: 980 },
    { id: 't08-17', date: '2026-08-26', category: 'entertainment', who: 'Alex', note: 'Streaming subscription', amount: 120 },
    { id: 't08-18', date: '2026-08-27', category: 'food', who: 'Mei', note: 'Bakery & breakfast supplies', amount: 210 },
    { id: 't08-19', date: '2026-08-28', category: 'utilities', who: 'Joint', note: 'Gas bill', amount: 138 },
    { id: 't08-20', date: '2026-08-29', category: 'shopping', who: 'Joint', note: 'Small appliances — rice cooker', amount: 460 },
    { id: 't08-21', date: '2026-08-30', category: 'food', who: 'Joint', note: 'Groceries — weekly shop', amount: 366 },
    { id: 't08-24', date: '2026-08-30', category: 'education', who: 'Mei', note: 'Design conference ticket', amount: 680 },
    { id: 't08-25', date: '2026-08-31', category: 'food', who: 'Joint', note: 'Family dinner — parents visiting', amount: 520 },
    { id: 't08-22', date: '2026-08-31', category: 'transport', who: 'Mei', note: 'Metro card top-up', amount: 88 },
    { id: 't08-23', date: '2026-08-31', category: 'health', who: 'Alex', note: 'Gym — monthly pass', amount: 199 },
  ],
  '2026-09': [
    { id: 't09-01', date: '2026-09-01', category: 'rent', who: 'Joint', note: 'Monthly rent', amount: 5000 },
    { id: 't09-02', date: '2026-09-02', category: 'food', who: 'Mei', note: 'Hema supermarket — weekly shop', amount: 430 },
    { id: 't09-03', date: '2026-09-03', category: 'transport', who: 'Mei', note: 'Metro card top-up', amount: 180 },
    { id: 't09-04', date: '2026-09-04', category: 'utilities', who: 'Joint', note: 'State Grid electricity', amount: 330 },
    { id: 't09-05', date: '2026-09-06', category: 'food', who: 'Joint', note: 'Meituan grocery delivery', amount: 520 },
    { id: 't09-06', date: '2026-09-07', category: 'education', who: 'Mei', note: 'Online Mandarin course', amount: 1200 },
    { id: 't09-07', date: '2026-09-09', category: 'entertainment', who: 'Joint', note: 'Mid-Autumn dinner out', amount: 520 },
    { id: 't09-08', date: '2026-09-11', category: 'food', who: 'Alex', note: 'Lunch with friends', amount: 310 },
    { id: 't09-09', date: '2026-09-12', category: 'utilities', who: 'Joint', note: 'Water bill', amount: 100 },
    { id: 't09-10', date: '2026-09-14', category: 'shopping', who: 'Mei', note: 'Autumn clothes — Uniqlo', amount: 720 },
    { id: 't09-11', date: '2026-09-15', category: 'transport', who: 'Alex', note: 'Ride-hailing, rainy day', amount: 110 },
    { id: 't09-12', date: '2026-09-17', category: 'food', who: 'Mei', note: 'Supermarket — weekly shop', amount: 400 },
    { id: 't09-13', date: '2026-09-19', category: 'health', who: 'Mei', note: 'Pharmacy — cold medicine', amount: 190 },
    { id: 't09-14', date: '2026-09-21', category: 'food', who: 'Joint', note: 'Hotpot dinner out', amount: 420 },
    { id: 't09-15', date: '2026-09-22', category: 'transport', who: 'Joint', note: 'High-speed rail — weekend trip', amount: 250 },
    { id: 't09-16', date: '2026-09-24', category: 'education', who: 'Alex', note: 'Textbooks & stationery', amount: 480 },
    { id: 't09-17', date: '2026-09-25', category: 'entertainment', who: 'Alex', note: 'Board game night supplies', amount: 280 },
    { id: 't09-18', date: '2026-09-26', category: 'shopping', who: 'Joint', note: 'Kitchenware — new wok', amount: 430 },
    { id: 't09-19', date: '2026-09-27', category: 'food', who: 'Mei', note: 'Bakery & breakfast supplies', amount: 260 },
    { id: 't09-20', date: '2026-09-28', category: 'utilities', who: 'Joint', note: 'Gas bill', amount: 150 },
    { id: 't09-21', date: '2026-09-29', category: 'health', who: 'Alex', note: 'Dental check-up', amount: 330 },
    { id: 't09-22', date: '2026-09-30', category: 'food', who: 'Joint', note: 'Groceries — weekly shop', amount: 420 },
    { id: 't09-25', date: '2026-09-30', category: 'shopping', who: 'Joint', note: 'Mid-Autumn gifts — mooncakes', amount: 230 },
    { id: 't09-23', date: '2026-09-30', category: 'shopping', who: 'Alex', note: 'Shoes — running pair', amount: 250 },
    { id: 't09-24', date: '2026-09-30', category: 'transport', who: 'Mei', note: 'Metro card top-up', amount: 90 },
  ],
  '2026-10': [
    { id: 't10-01', date: '2026-10-01', category: 'rent', who: 'Joint', note: 'Monthly rent', amount: 5000 },
    { id: 't10-02', date: '2026-10-02', category: 'food', who: 'Mei', note: 'Hema supermarket — weekly shop', amount: 410 },
    { id: 't10-03', date: '2026-10-03', category: 'transport', who: 'Mei', note: 'Metro card top-up', amount: 180 },
    { id: 't10-04', date: '2026-10-04', category: 'utilities', who: 'Joint', note: 'State Grid electricity', amount: 315 },
    { id: 't10-05', date: '2026-10-06', category: 'food', who: 'Joint', note: 'Wet market — vegetables & fruit', amount: 450 },
    { id: 't10-06', date: '2026-10-07', category: 'education', who: 'Mei', note: 'Design course — typography', amount: 950 },
    { id: 't10-07', date: '2026-10-09', category: 'entertainment', who: 'Joint', note: 'Cinema — two tickets', amount: 199 },
    { id: 't10-08', date: '2026-10-11', category: 'food', who: 'Alex', note: 'Lunch with client', amount: 280 },
    { id: 't10-09', date: '2026-10-12', category: 'utilities', who: 'Joint', note: 'Water bill', amount: 96 },
    { id: 't10-10', date: '2026-10-14', category: 'shopping', who: 'Mei', note: 'Home textiles — Taobao', amount: 480 },
    { id: 't10-11', date: '2026-10-15', category: 'transport', who: 'Alex', note: 'Fuel — shared car', amount: 155 },
    { id: 't10-12', date: '2026-10-17', category: 'food', who: 'Mei', note: 'Supermarket — weekly shop', amount: 370 },
    { id: 't10-13', date: '2026-10-19', category: 'health', who: 'Mei', note: 'Pharmacy — vitamins', amount: 165 },
    { id: 't10-14', date: '2026-10-21', category: 'food', who: 'Joint', note: 'Hotpot dinner out', amount: 400 },
    { id: 't10-15', date: '2026-10-22', category: 'transport', who: 'Joint', note: 'High-speed rail — weekend trip', amount: 235 },
    { id: 't10-16', date: '2026-10-24', category: 'education', who: 'Alex', note: 'Textbooks & stationery', amount: 430 },
    { id: 't10-17', date: '2026-10-25', category: 'entertainment', who: 'Alex', note: 'Streaming subscription', amount: 120 },
    { id: 't10-18', date: '2026-10-26', category: 'shopping', who: 'Joint', note: 'Small appliances — kettle', amount: 260 },
    { id: 't10-19', date: '2026-10-27', category: 'food', who: 'Mei', note: 'Bakery & breakfast supplies', amount: 240 },
    { id: 't10-20', date: '2026-10-28', category: 'utilities', who: 'Joint', note: 'Gas bill', amount: 142 },
    { id: 't10-21', date: '2026-10-29', category: 'health', who: 'Alex', note: 'Gym — monthly pass', amount: 199 },
    { id: 't10-22', date: '2026-10-30', category: 'food', who: 'Joint', note: 'Groceries — weekly shop', amount: 382 },
    { id: 't10-25', date: '2026-10-31', category: 'shopping', who: 'Mei', note: 'Winter coat — early sale', amount: 690 },
    { id: 't10-26', date: '2026-10-31', category: 'entertainment', who: 'Joint', note: 'National Day trip — tickets', amount: 420 },
    { id: 't10-23', date: '2026-10-31', category: 'shopping', who: 'Alex', note: 'Shoes — running pair', amount: 245 },
    { id: 't10-24', date: '2026-10-31', category: 'transport', who: 'Mei', note: 'Metro card top-up', amount: 87 },
  ],
  '2026-11': [
    { id: 't01', date: '2026-11-01', category: 'rent', who: 'Joint', note: 'Monthly rent', amount: 5000 },
    { id: 't02', date: '2026-11-02', category: 'food', who: 'Mei', note: 'Weekly groceries — Hema market', amount: 420 },
    { id: 't03', date: '2026-11-03', category: 'transport', who: 'Mei', note: 'Metro card top-up', amount: 180 },
    { id: 't04', date: '2026-11-04', category: 'utilities', who: 'Joint', note: 'State Grid electricity', amount: 320 },
    { id: 't05', date: '2026-11-05', category: 'food', who: 'Mei', note: 'Supermarket — weekly shop', amount: 512 },
    { id: 't06', date: '2026-11-06', category: 'education', who: 'Mei', note: 'Online Mandarin course', amount: 1200 },
    { id: 't07', date: '2026-11-07', category: 'entertainment', who: 'Joint', note: 'Cinema — two tickets', amount: 199 },
    { id: 't08', date: '2026-11-08', category: 'food', who: 'Alex', note: 'Lunch with friends', amount: 296 },
    { id: 't09', date: '2026-11-09', category: 'transport', who: 'Alex', note: 'Ride-hailing, rainy day', amount: 96 },
    { id: 't10', date: '2026-11-10', category: 'shopping', who: 'Mei', note: 'Winter coat', amount: 680 },
    { id: 't11', date: '2026-11-11', category: 'food', who: 'Mei', note: 'Groceries — vegetables & fruit', amount: 380 },
    { id: 't12', date: '2026-11-12', category: 'utilities', who: 'Joint', note: 'Water bill', amount: 98 },
    { id: 't13', date: '2026-11-13', category: 'health', who: 'Mei', note: 'Pharmacy — cold medicine', amount: 180 },
    { id: 't14', date: '2026-11-14', category: 'food', who: 'Mei', note: 'Bakery & breakfast supplies', amount: 248 },
    { id: 't15', date: '2026-11-15', category: 'transport', who: 'Joint', note: 'High-speed rail — weekend trip', amount: 240 },
    { id: 't16', date: '2026-11-16', category: 'education', who: 'Alex', note: 'Textbooks & stationery', amount: 450 },
    { id: 't17', date: '2026-11-17', category: 'food', who: 'Mei', note: 'Supermarket — weekly shop', amount: 365 },
    { id: 't18', date: '2026-11-18', category: 'entertainment', who: 'Alex', note: 'Streaming subscription', amount: 120 },
    { id: 't19', date: '2026-11-19', category: 'shopping', who: 'Joint', note: 'Kitchenware — new wok', amount: 420 },
    { id: 't20', date: '2026-11-20', category: 'food', who: 'Alex', note: 'Hotpot dinner out', amount: 410 },
    { id: 't21', date: '2026-11-21', category: 'transport', who: 'Joint', note: 'Fuel — shared car', amount: 150 },
    { id: 't22', date: '2026-11-22', category: 'health', who: 'Alex', note: 'Dental check-up', amount: 320 },
    { id: 't23', date: '2026-11-23', category: 'food', who: 'Mei', note: 'Groceries — weekly shop', amount: 178 },
    { id: 't24', date: '2026-11-24', category: 'utilities', who: 'Joint', note: 'Gas bill', amount: 145 },
    { id: 't25', date: '2026-11-25', category: 'entertainment', who: 'Joint', note: 'Board game night supplies', amount: 260 },
    { id: 't26', date: '2026-11-26', category: 'shopping', who: 'Alex', note: 'Shoes — running pair', amount: 240 },
    { id: 't27', date: '2026-11-26', category: 'transport', who: 'Mei', note: 'Metro card top-up', amount: 85 },
  ],
};

export const TRANSACTIONS = TRANSACTIONS_BY_MONTH['2026-11'];

// Recurring bills, rendered for any selected month: `day` is the day of
// the month the bill falls due. Paid flags for November live in the store;
// earlier months are all paid (they are in the past).
export const BILL_TEMPLATES = [
  { id: 'b1', name: 'Rent — landlord transfer', amount: 5000, day: 1, recurring: 'Monthly' },
  { id: 'b2', name: 'Electricity — State Grid', amount: 320, day: 4, recurring: 'Monthly' },
  { id: 'b3', name: 'Water — city water dept', amount: 98, day: 12, recurring: 'Monthly' },
  { id: 'b4', name: 'Internet — China Telecom broadband', amount: 199, day: 28, recurring: 'Monthly' },
  { id: 'b5', name: 'Mobile phone × 2 — China Mobile', amount: 129, day: 30, recurring: 'Monthly' },
  { id: 'b6', name: 'Gym membership', amount: 199, day: 1, recurring: 'Monthly' },
  { id: 'b7', name: 'Home insurance', amount: 450, day: 15, recurring: 'Quarterly' },
  { id: 'b8', name: 'Credit card repayment', amount: 2400, day: 25, recurring: 'Monthly' },
  { id: 'b9', name: 'Car insurance', amount: 1200, day: 20, recurring: 'Quarterly' },
];

export const BILLS = [
  { id: 'b1', name: 'Rent — landlord transfer', amount: 5000, due: '2026-11-01', paid: true, recurring: 'Monthly' },
  { id: 'b2', name: 'Electricity — State Grid', amount: 320, due: '2026-11-04', paid: true, recurring: 'Monthly' },
  { id: 'b3', name: 'Water — city water dept', amount: 98, due: '2026-11-12', paid: true, recurring: 'Monthly' },
  { id: 'b4', name: 'Internet — China Telecom broadband', amount: 199, due: '2026-11-28', paid: false, recurring: 'Monthly' },
  { id: 'b5', name: 'Mobile phone × 2 — China Mobile', amount: 129, due: '2026-11-30', paid: false, recurring: 'Monthly' },
  { id: 'b6', name: 'Gym membership', amount: 199, due: '2026-12-01', paid: false, recurring: 'Monthly' },
  { id: 'b7', name: 'Home insurance', amount: 450, due: '2026-11-15', paid: true, recurring: 'Quarterly' },
  { id: 'b8', name: 'Credit card repayment', amount: 2400, due: '2026-11-25', paid: true, recurring: 'Monthly' },
  { id: 'b9', name: 'Car insurance', amount: 1200, due: '2026-11-20', paid: false, recurring: 'Quarterly' },
];

export const GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 30000, saved: 18400, note: 'Six months of essentials, kept in a separate account.' },
  { id: 'g2', name: 'Japan trip — spring', target: 12000, saved: 7600, note: 'Flights and hotels for two, cherry-blossom week.' },
  { id: 'g3', name: 'New laptop', target: 8000, saved: 5200, note: 'Replacing the 2019 laptop before it gives up.' },
];

// Debts, avalanche order (highest rate first). Balances as of 26 Nov 2026.
export const DEBTS = [
  { id: 'd1', name: 'Credit card — Bank of China', balance: 8600, apr: 18.9, minPayment: 430, dueDay: 25, note: 'Revolving balance from the autumn move.' },
  { id: 'd2', name: 'Personal loan — home renovation', balance: 12000, apr: 7.2, minPayment: 1050, dueDay: 10, note: '24-month term, 9 payments left.' },
];

// Assets. Emergency fund and the two smaller goals are the same money the
// Goals page shows, so net worth never double-counts them: checking +
// emergency fund + other goal savings = ¥40,751; debts ¥20,600.
export const ASSETS = [
  { id: 'a1', name: 'Checking account', amount: 9551, note: 'Day-to-day account, salary lands here.' },
  { id: 'a2', name: 'Emergency fund', amount: 18400, note: 'Same balance as the Emergency fund goal.' },
  { id: 'a3', name: 'Goal savings (trip + laptop)', amount: 12800, note: 'Japan trip ¥7,600 + new laptop ¥5,200.' },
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

export function monthLabel(id) {
  const m = MONTHS.find((x) => x.id === id);
  return m ? m.label : id;
}

// Verified sums (node, after writing): Jun 12400, Jul 13100, Aug 12800,
// Sep 13600, Oct 12900, Nov 13192 — each equals its MONTHLY_HISTORY row.
