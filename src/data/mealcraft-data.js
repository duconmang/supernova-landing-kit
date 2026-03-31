/* ===== MEALCRAFT MOCK DATA ===== */

export const userProfile = {
  name: 'Linh',
  avatar: '👩‍🍳',
  goal: 'Giảm mỡ, tăng cơ',
  diet: 'Eat Clean',
  targetCalories: 1500,
};

// 7 days menu - 3 meals a day
export const weeklyMenu = [
  {
    id: 'mon',
    day: 'T2',
    date: '25/03',
    totalCalories: 1450,
    macros: { protein: 110, carbs: 120, fat: 45 },
    meals: [
      { id: 'm1_b', type: 'Sáng', name: 'Yến mạch mix trái cây đỏ', time: '07:30', cals: 320, icon: '🥣', done: true },
      { id: 'm1_l', type: 'Trưa', name: 'Cơm gạo lứt & ức gà áp chảo', time: '12:00', cals: 580, icon: '🍗', done: true },
      { id: 'm1_d', type: 'Tối', name: 'Salad cá hồi sốt chanh leo', time: '19:00', cals: 550, icon: '🥗', done: true },
    ]
  },
  {
    id: 'tue',
    day: 'T3',
    date: '26/03',
    totalCalories: 1520,
    macros: { protein: 115, carbs: 130, fat: 48 },
    meals: [
      { id: 'm2_b', type: 'Sáng', name: 'Bánh mì ngũ cốc & trứng luộc', time: '07:30', cals: 350, icon: '🥚', done: true },
      { id: 'm2_l', type: 'Trưa', name: 'Bún gạo nướng thịt bò tỏi', time: '12:15', cals: 620, icon: '🍜', done: true },
      { id: 'm2_d', type: 'Tối', name: 'Súp bí đỏ & bánh mì nướng', time: '18:45', cals: 450, icon: '🎃', done: false },
    ]
  },
  {
    id: 'wed',
    day: 'T4',
    date: '27/03',
    totalCalories: 1480,
    macros: { protein: 105, carbs: 125, fat: 42 },
    meals: [
      { id: 'm3_b', type: 'Sáng', name: 'Smoothie xanh & hạt chia', time: '07:45', cals: 280, icon: '🥤', done: false },
      { id: 'm3_l', type: 'Trưa', name: 'Cá phi lê hấp xì dầu', time: '12:00', cals: 550, icon: '🐟', done: false },
      { id: 'm3_d', type: 'Tối', name: 'Gà nướng rau củ ngũ sắc', time: '19:00', cals: 650, icon: '🍢', done: false },
    ]
  },
  {
    id: 'thu',
    day: 'T5',
    date: '28/03',
    totalCalories: 1490,
    macros: { protein: 120, carbs: 110, fat: 45 },
    meals: [
      { id: 'm4_b', type: 'Sáng', name: 'Pancake chuối yến mạch', time: '08:00', cals: 380, icon: '🥞', done: false },
      { id: 'm4_l', type: 'Trưa', name: 'Beefsteak sốt tiêu đen', time: '12:30', cals: 650, icon: '🥩', done: false },
      { id: 'm4_d', type: 'Tối', name: 'Salad bơ trứng cuộn', time: '19:30', cals: 460, icon: '🥑', done: false },
    ]
  },
  {
    id: 'fri',
    day: 'T6',
    date: '29/03',
    totalCalories: 1550,
    macros: { protein: 110, carbs: 140, fat: 50 },
    meals: [
      { id: 'm5_b', type: 'Sáng', name: 'Phở lứt gà xé', time: '07:30', cals: 420, icon: '🍜', done: false },
      { id: 'm5_l', type: 'Trưa', name: 'Tôm sốt bơ tỏi & măng tây', time: '12:00', cals: 580, icon: '🍤', done: false },
      { id: 'm5_d', type: 'Tối', name: 'Ức gà cuộn nấm kim châm', time: '19:00', cals: 550, icon: '🌯', done: false },
    ]
  },
  {
    id: 'sat',
    day: 'T7',
    date: '30/03',
    totalCalories: 1650,
    macros: { protein: 100, carbs: 160, fat: 55 },
    meals: [
      { id: 'm6_b', type: 'Sáng', name: 'Bánh cuốn lứt gạo', time: '08:30', cals: 450, icon: '🌮', done: false },
      { id: 'm6_l', type: 'Trưa', name: 'Spaghetti sốt bò băm', time: '13:00', cals: 680, icon: '🍝', done: false },
      { id: 'm6_d', type: 'Tối', name: 'Pizza keto đế súp lơ', time: '19:30', cals: 520, icon: '🍕', done: false },
    ]
  },
  {
    id: 'sun',
    day: 'CN',
    date: '31/03',
    totalCalories: 1350,
    macros: { protein: 90, carbs: 110, fat: 40 },
    meals: [
      { id: 'm7_b', type: 'Sáng', name: 'Sữa chua Hy Lạp mix hạt', time: '09:00', cals: 280, icon: '🍦', done: false },
      { id: 'm7_l', type: 'Trưa', name: 'Cơm rang dưa bò lứt', time: '13:30', cals: 620, icon: '🍛', done: false },
      { id: 'm7_d', type: 'Tối', name: 'Rau củ luộc kho quẹt chay', time: '18:30', cals: 450, icon: '🥦', done: false },
    ]
  }
];

export const shoppingList = [
  { item: 'Ức gà phi lê', amount: '1 kg', category: 'Thịt & Cá', done: true },
  { item: 'Cá hồi Na Uy', amount: '500g', category: 'Thịt & Cá', done: true },
  { item: 'Bơ sáp', amount: '3 quả', category: 'Trái cây', done: false },
  { item: 'Yến mạch cán dẹt', amount: '1 hộp', category: 'Đồ khô', done: false },
  { item: 'Sữa chua Hy Lạp', amount: '2 hộp', category: 'Sữa', done: false },
  { item: 'Bông cải xanh', amount: '2 bắp', category: 'Thực vật', done: false },
];

export const nutritionGuides = [
  { icon: '🥦', title: 'Tăng cường chất xơ', desc: 'Súp lơ mềm luộc bổ sung trong hôm nay', type: 'tip' },
  { icon: '💧', title: 'Thiếu nước', desc: 'Mới uống 1.2L / 2.5L. Hãy bổ sung ngay!', type: 'warning' },
];

export const caloriesChartData = [
  { day: 'T2', value: 1450, limit: 1500 },
  { day: 'T3', value: 1520, limit: 1500 },
  { day: 'T4', value: 0, limit: 1500 },
  { day: 'T5', value: 0, limit: 1500 },
  { day: 'T6', value: 0, limit: 1500 },
  { day: 'T7', value: 0, limit: 1500 },
  { day: 'CN', value: 0, limit: 1500 },
];

export const macrosTarget = {
  protein: 120, // g
  carbs: 150,  // g
  fat: 50,     // g
};
