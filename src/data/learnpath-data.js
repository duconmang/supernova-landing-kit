/* ===== LEARNPATH MOCK DATA ===== */

export const userProfile = {
  name: 'Sang Dev',
  avatar: '🎓',
  streak: 32,
  xp: 4250,
  level: 12,
};

export const currentPath = {
  title: 'Full-Stack Web Developer',
  progress: 58,
  totalModules: 12,
  completedModules: 7,
  estimatedTime: '6 tháng',
  startDate: '01/01/2026',
};

export const modules = [
  { id: 'm1', title: 'HTML & CSS cơ bản', status: 'done', xp: 200, icon: '🌐', lessons: 8, completedLessons: 8 },
  { id: 'm2', title: 'JavaScript ES6+', status: 'done', xp: 350, icon: '⚡', lessons: 12, completedLessons: 12 },
  { id: 'm3', title: 'React.js Fundamentals', status: 'done', xp: 400, icon: '⚛️', lessons: 10, completedLessons: 10 },
  { id: 'm4', title: 'State Management', status: 'done', xp: 300, icon: '🔄', lessons: 6, completedLessons: 6 },
  { id: 'm5', title: 'Node.js & Express', status: 'done', xp: 350, icon: '🟢', lessons: 8, completedLessons: 8 },
  { id: 'm6', title: 'Database (SQL & NoSQL)', status: 'done', xp: 400, icon: '🗄️', lessons: 10, completedLessons: 10 },
  { id: 'm7', title: 'REST API Design', status: 'done', xp: 300, icon: '🔌', lessons: 6, completedLessons: 6 },
  { id: 'm8', title: 'Authentication & Security', status: 'active', xp: 350, icon: '🔐', lessons: 8, completedLessons: 3 },
  { id: 'm9', title: 'Testing (Jest + Cypress)', status: 'locked', xp: 300, icon: '🧪', lessons: 6, completedLessons: 0 },
  { id: 'm10', title: 'Docker & CI/CD', status: 'locked', xp: 400, icon: '🐳', lessons: 8, completedLessons: 0 },
  { id: 'm11', title: 'Cloud Deploy (AWS)', status: 'locked', xp: 450, icon: '☁️', lessons: 10, completedLessons: 0 },
  { id: 'm12', title: 'Portfolio & Interview', status: 'locked', xp: 500, icon: '🎯', lessons: 5, completedLessons: 0 },
];

export const dailyChallenge = {
  title: 'Implement JWT Refresh Token',
  difficulty: 'Trung bình',
  xpReward: 50,
  timeLimit: '30 phút',
  language: 'Node.js',
};

export const weeklyActivity = [
  { day: 'T2', minutes: 90 },
  { day: 'T3', minutes: 45 },
  { day: 'T4', minutes: 120 },
  { day: 'T5', minutes: 60 },
  { day: 'T6', minutes: 30 },
  { day: 'T7', minutes: 0 },
  { day: 'CN', minutes: 0 },
];

export const achievements = [
  { icon: '🔥', title: '30-Day Streak', desc: 'Học 30 ngày liên tiếp' },
  { icon: '⚡', title: 'Speed Learner', desc: 'Hoàn thành 3 module trong 1 tuần' },
  { icon: '🏆', title: 'API Master', desc: 'Đạt 100% bài tập REST API' },
];
