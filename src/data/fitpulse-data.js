/* ===== FITPULSE MOCK DATA ===== */

export const userProfile = {
  name: 'Minh Tuấn',
  avatar: '💪',
  level: 'Intermediate',
  streak: 14,
  memberSince: 'T1/2026',
  age: 26,
  weight: 72,
  height: 175,
  bmi: 23.5,
  goalWeight: 68,
};

export const todayWorkout = {
  name: 'Upper Body Power',
  type: 'Strength',
  duration: '45 phút',
  calories: 342,
  heartRate: 128,
  completion: 67,
  timeElapsed: '28:45',
  exercises: [
    { id: 1, name: 'Bench Press', sets: '4×12', weight: '40kg', rest: '90s', done: true, icon: '🏋️' },
    { id: 2, name: 'Incline Dumbbell Press', sets: '3×10', weight: '18kg', rest: '60s', done: true, icon: '💪' },
    { id: 3, name: 'Push-ups', sets: '3×20', weight: 'Body', rest: '45s', done: true, icon: '🫸' },
    { id: 4, name: 'Shoulder Press', sets: '4×10', weight: '20kg', rest: '90s', done: false, icon: '🔝' },
    { id: 5, name: 'Lateral Raises', sets: '3×15', weight: '8kg', rest: '45s', done: false, icon: '🦅' },
    { id: 6, name: 'Tricep Dips', sets: '3×12', weight: 'Body', rest: '60s', done: false, icon: '⬇️' },
  ],
};

export const weeklyPlan = [
  { day: 'T2', name: 'Chest & Tri', done: true, active: false },
  { day: 'T3', name: 'Back & Bi', done: true, active: false },
  { day: 'T4', name: 'Nghỉ', done: true, active: false, rest: true },
  { day: 'T5', name: 'Upper Body', done: false, active: true },
  { day: 'T6', name: 'Legs', done: false, active: false },
  { day: 'T7', name: 'Cardio', done: false, active: false },
  { day: 'CN', name: 'Nghỉ', done: false, active: false, rest: true },
];

export const weeklyStats = {
  totalWorkouts: 3,
  totalCalories: 1280,
  totalMinutes: 135,
  avgHeartRate: 124,
};

export const bodyStats = [
  { label: 'Cân nặng', value: '72 kg', change: '-0.5', positive: true, icon: '⚖️' },
  { label: 'BMI', value: '23.5', change: '-0.2', positive: true, icon: '📐' },
  { label: 'Mỡ cơ thể', value: '18.2%', change: '-0.8', positive: true, icon: '🔥' },
  { label: 'Cơ bắp', value: '42.1%', change: '+0.3', positive: true, icon: '💪' },
];

export const recentAchievements = [
  { icon: '🔥', title: '14 ngày streak!', desc: 'Tập liên tục 2 tuần', time: 'Hôm nay' },
  { icon: '🏆', title: 'PR Bench Press', desc: 'Nâng 50kg x 8 reps', time: '2 ngày trước' },
  { icon: '⚡', title: '100 Push-ups', desc: 'Hoàn thành thử thách', time: '5 ngày trước' },
];

export const caloriesChartData = [
  { day: 'T2', value: 380 },
  { day: 'T3', value: 520 },
  { day: 'T4', value: 0 },
  { day: 'T5', value: 342 },
  { day: 'T6', value: 0 },
  { day: 'T7', value: 0 },
  { day: 'CN', value: 0 },
];

export const muscleGroups = [
  { name: 'Ngực', pct: 85, color: '#ef4444' },
  { name: 'Lưng', pct: 72, color: '#f97316' },
  { name: 'Vai', pct: 65, color: '#fbbf24' },
  { name: 'Tay', pct: 78, color: '#22c55e' },
  { name: 'Chân', pct: 55, color: '#3b82f6' },
  { name: 'Core', pct: 60, color: '#8b5cf6' },
];

export const leaderboard = [
  { rank: 1, name: 'An Nguyễn', score: '2,450 cal', avatar: '🏅' },
  { rank: 2, name: 'Minh Tuấn', score: '1,280 cal', avatar: '💪', isUser: true },
  { rank: 3, name: 'Hải Đặng', score: '1,150 cal', avatar: '🔥' },
];
