/* ===== TRAVELMAP MOCK DATA ===== */

export const currentTrip = {
  name: 'Đà Lạt Healing 3N2Đ',
  destination: 'Đà Lạt, Lâm Đồng',
  dates: '12/04 - 14/04/2026',
  budget: 5000000,
  spent: 2850000,
  travelers: 4,
  cover: '🏔️',
};

export const itinerary = [
  {
    day: 1,
    label: 'Ngày 1 — Khám phá',
    date: '12/04',
    stops: [
      { time: '06:00', title: 'Bay HCM → Liên Khương', icon: '✈️', cost: 800000, type: 'transport', done: true },
      { time: '08:30', title: 'Check-in homestay Teepee Village', icon: '🏕️', cost: 450000, type: 'hotel', done: true },
      { time: '10:00', title: 'Thung lũng Tình Yêu', icon: '🌸', cost: 100000, type: 'attraction', done: true },
      { time: '12:30', title: 'Ăn trưa: Phở Đà Lạt', icon: '🍜', cost: 150000, type: 'food', done: true },
      { time: '14:00', title: 'Hồ Tuyền Lâm + Thác Datanla', icon: '🌊', cost: 200000, type: 'attraction', done: false },
      { time: '18:00', title: 'Chợ đêm Đà Lạt', icon: '🌙', cost: 300000, type: 'food', done: false },
    ]
  },
  {
    day: 2,
    label: 'Ngày 2 — Phiêu lưu',
    date: '13/04',
    stops: [
      { time: '06:00', title: 'Săn mây đỉnh Lang Biang', icon: '☁️', cost: 150000, type: 'attraction', done: false },
      { time: '09:00', title: 'Cà phê Mê Linh', icon: '☕', cost: 80000, type: 'food', done: false },
      { time: '11:00', title: 'Vườn hoa thành phố', icon: '🌺', cost: 50000, type: 'attraction', done: false },
      { time: '13:00', title: 'Lẩu gà lá é', icon: '🍲', cost: 250000, type: 'food', done: false },
      { time: '15:00', title: 'Crazy House', icon: '🏚️', cost: 100000, type: 'attraction', done: false },
      { time: '19:00', title: 'Nướng BBQ hồ Xuân Hương', icon: '🥩', cost: 400000, type: 'food', done: false },
    ]
  },
  {
    day: 3,
    label: 'Ngày 3 — Thư giãn',
    date: '14/04',
    stops: [
      { time: '08:00', title: 'Spa & tắm khoáng', icon: '♨️', cost: 300000, type: 'wellness', done: false },
      { time: '11:00', title: 'Mua quà: Mứt Đà Lạt', icon: '🎁', cost: 200000, type: 'shopping', done: false },
      { time: '13:00', title: 'Ăn trưa: Bánh căn', icon: '🥘', cost: 120000, type: 'food', done: false },
      { time: '15:00', title: 'Bay về HCM', icon: '✈️', cost: 800000, type: 'transport', done: false },
    ]
  }
];

export const budgetBreakdown = [
  { category: 'Di chuyển', amount: 1600000, color: '#3b82f6', icon: '✈️' },
  { category: 'Lưu trú', amount: 900000, color: '#8b5cf6', icon: '🏕️' },
  { category: 'Ăn uống', amount: 1300000, color: '#f59e0b', icon: '🍜' },
  { category: 'Tham quan', amount: 600000, color: '#10b981', icon: '🌸' },
  { category: 'Mua sắm', amount: 200000, color: '#ec4899', icon: '🎁' },
  { category: 'Khác', amount: 400000, color: '#64748b', icon: '♨️' },
];

export const companions = [
  { name: 'Bạn', avatar: '🧑' },
  { name: 'An', avatar: '👩' },
  { name: 'Minh', avatar: '👨' },
  { name: 'Hoa', avatar: '👩‍🦰' },
];
