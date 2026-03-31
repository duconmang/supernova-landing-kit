/* ===== BUDGETWISE MOCK DATA ===== */

export const userProfile = {
  name: 'Phương Anh',
  avatar: '💰',
  memberSince: 'T12/2025',
  plan: 'Premium',
};

export const accountSummary = {
  totalBalance: 42850000,
  income: 22000000,
  expense: 8650000,
  savings: 5500000,
  balanceChange: 12.5, // percent
};

export const monthlyBudget = {
  total: 12000000,
  spent: 8650000,
  remaining: 3350000,
  categories: [
    { name: 'Ăn uống', icon: '🍜', budget: 3500000, spent: 2850000, color: '#f97316' },
    { name: 'Di chuyển', icon: '🚗', budget: 1500000, spent: 980000, color: '#3b82f6' },
    { name: 'Mua sắm', icon: '🛍️', budget: 2000000, spent: 1750000, color: '#ec4899' },
    { name: 'Giải trí', icon: '🎮', budget: 1500000, spent: 620000, color: '#8b5cf6' },
    { name: 'Hóa đơn', icon: '📄', budget: 2000000, spent: 1800000, color: '#06b6d4' },
    { name: 'Khác', icon: '📦', budget: 1500000, spent: 650000, color: '#64748b' },
  ],
};

export const recentTransactions = [
  { id: 1, icon: '☕', name: 'Highlands Coffee', category: 'Ăn uống', amount: -55000, date: 'Hôm nay 09:15', method: 'MoMo' },
  { id: 2, icon: '💵', name: 'Lương tháng 3', category: 'Thu nhập', amount: 15000000, date: 'Hôm nay 08:00', method: 'Chuyển khoản' },
  { id: 3, icon: '🛒', name: 'Shopee — Ốp lưng', category: 'Mua sắm', amount: -320000, date: 'Hôm qua 21:30', method: 'ZaloPay' },
  { id: 4, icon: '⛽', name: 'Đổ xăng', category: 'Di chuyển', amount: -180000, date: 'Hôm qua 17:45', method: 'Tiền mặt' },
  { id: 5, icon: '🎬', name: 'CGV — Vé phim', category: 'Giải trí', amount: -150000, date: '26/03 19:00', method: 'Thẻ tín dụng' },
  { id: 6, icon: '🍕', name: 'Pizza 4Ps', category: 'Ăn uống', amount: -450000, date: '26/03 12:30', method: 'MoMo' },
  { id: 7, icon: '💡', name: 'Tiền điện T3', category: 'Hóa đơn', amount: -850000, date: '25/03 10:00', method: 'Tự động' },
  { id: 8, icon: '🏠', name: 'Tiền nhà T4', category: 'Hóa đơn', amount: -4500000, date: '25/03 08:00', method: 'Chuyển khoản' },
  { id: 9, icon: '💰', name: 'Freelance Design', category: 'Thu nhập', amount: 7000000, date: '24/03 15:00', method: 'Chuyển khoản' },
  { id: 10, icon: '📱', name: 'Gói cước di động', category: 'Hóa đơn', amount: -199000, date: '23/03 09:00', method: 'Tự động' },
];

export const savingsGoals = [
  { id: 1, name: 'Du lịch Đà Nẵng', icon: '🏖️', target: 8000000, saved: 5760000, deadline: 'T6/2026', color: '#22c55e' },
  { id: 2, name: 'MacBook Pro M4', icon: '💻', target: 45000000, saved: 20250000, deadline: 'T12/2026', color: '#6366f1' },
  { id: 3, name: 'Quỹ khẩn cấp', icon: '🛡️', target: 30000000, saved: 18000000, deadline: 'Không giới hạn', color: '#f59e0b' },
];

export const weeklySpending = [
  { day: 'T2', amount: 450000 },
  { day: 'T3', amount: 280000 },
  { day: 'T4', amount: 1250000 },
  { day: 'T5', amount: 180000 },
  { day: 'T6', amount: 620000 },
  { day: 'T7', amount: 850000 },
  { day: 'CN', amount: 380000 },
];

export const insights = [
  { icon: '📊', title: 'Chi tiêu ăn uống tăng 15%', desc: 'So với tuần trước, bạn chi nhiều hơn cho ăn uống.', type: 'warning' },
  { icon: '🎯', title: 'Sắp đạt mục tiêu!', desc: 'Du lịch Đà Nẵng còn 28% nữa là hoàn thành.', type: 'success' },
  { icon: '💡', title: 'Tiết kiệm thêm 500K', desc: 'Giảm chi giải trí sẽ giúp bạn đạt mục tiêu sớm hơn.', type: 'tip' },
];

export const accountCards = [
  { bank: 'Vietcombank', number: '•••• 4521', balance: 28500000, color: '#22c55e', type: 'Tài khoản chính' },
  { bank: 'Techcombank', number: '•••• 7893', balance: 14350000, color: '#ef4444', type: 'Tiết kiệm' },
];

export const spendingByCategory = [
  { name: 'Ăn uống', pct: 33, color: '#f97316' },
  { name: 'Hóa đơn', pct: 21, color: '#06b6d4' },
  { name: 'Mua sắm', pct: 20, color: '#ec4899' },
  { name: 'Di chuyển', pct: 11, color: '#3b82f6' },
  { name: 'Giải trí', pct: 7, color: '#8b5cf6' },
  { name: 'Khác', pct: 8, color: '#64748b' },
];
