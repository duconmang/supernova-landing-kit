/* ===== FOCUSFLOW MOCK DATA ===== */

export const userProfile = {
  name: 'Đức Phát',
  level: 'Master Focus',
  avatar: '🧠',
  totalFocusTime: 124, // hours
};

export const todaysTasks = [
  { id: 't1', title: 'Hoàn thiện chức năng Login', project: 'QLCV-App', estPomodoros: 2, completed: 2, done: true, color: '#3b82f6' },
  { id: 't2', title: 'Viết tài liệu API', project: 'QLCV-App', estPomodoros: 1, completed: 1, done: true, color: '#3b82f6' },
  { id: 't3', title: 'Thiết kế Landing Page SaaS', project: 'Freelance', estPomodoros: 4, completed: 1, done: false, color: '#ec4899', active: true },
  { id: 't4', title: 'Review Code đồng nghiệp', project: 'Team', estPomodoros: 1, completed: 0, done: false, color: '#10b981' },
  { id: 't5', title: 'Refactor cấu trúc Database', project: 'QLCV-App', estPomodoros: 3, completed: 0, done: false, color: '#3b82f6' },
];

export const weeklyStats = {
  days: [
    { day: 'T2', focusedMinutes: 180, goal: 200 },
    { day: 'T3', focusedMinutes: 240, goal: 200 },
    { day: 'T4', focusedMinutes: 210, goal: 200 },
    { day: 'T5', focusedMinutes: 150, goal: 200 },
    { day: 'T6', focusedMinutes: 300, goal: 200 },
    { day: 'T7', focusedMinutes: 60, goal: 100 },
    { day: 'CN', focusedMinutes: 0, goal: 50 },
  ],
  totalPomos: 38,
  deepWorkAvg: '3.5 giờ/ngày',
  productivityScore: 92, // /100
};

export const currentSession = {
  taskId: 't3',
  mode: 'POMODORO', // POMODORO, SHORT_BREAK, LONG_BREAK
  timeLeft: 14 * 60 + 25, // seconds (14:25)
  totalTime: 25 * 60, // 25 mins
  bgMusic: '🌧️ Mưa trong rừng',
};

export const projects = [
  { name: 'QLCV-App', time: '14.5h', color: '#3b82f6' },
  { name: 'Freelance', time: '8.2h', color: '#ec4899' },
  { name: 'Học tập', time: '4h', color: '#8b5cf6' },
  { name: 'Khác', time: '2h', color: '#64748b' },
];

export const distractions = [
  { type: 'Facebook', count: 2 },
  { type: 'YouTube', count: 1 },
];
