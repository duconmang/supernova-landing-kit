/* ===== SOUNDSCAPE MOCK DATA ===== */

export const userProfile = {
  name: 'Dev Phát',
  avatar: '🎧',
  plan: 'Premium',
};

export const soundChannels = [
  { id: 'rain', name: 'Mưa rừng', icon: '🌧️', volume: 75, color: '#3b82f6', active: true },
  { id: 'fire', name: 'Lửa trại', icon: '🔥', volume: 40, color: '#f59e0b', active: true },
  { id: 'wind', name: 'Gió nhẹ', icon: '🍃', volume: 20, color: '#10b981', active: true },
  { id: 'bird', name: 'Chim hót', icon: '🐦', volume: 0, color: '#8b5cf6', active: false },
  { id: 'wave', name: 'Sóng biển', icon: '🌊', volume: 0, color: '#06b6d4', active: false },
  { id: 'thunder', name: 'Sấm sét', icon: '⚡', volume: 0, color: '#ec4899', active: false },
  { id: 'cafe', name: 'Quán café', icon: '☕', volume: 0, color: '#a855f7', active: false },
  { id: 'train', name: 'Tàu hỏa', icon: '🚂', volume: 0, color: '#64748b', active: false },
];

export const presets = [
  { id: 'p1', name: 'Đêm mưa ấm', icon: '🌧️🔥', channels: { rain: 80, fire: 50, wind: 10 }, plays: 1240 },
  { id: 'p2', name: 'Bãi biển nhiệt đới', icon: '🏖️', channels: { wave: 70, bird: 30, wind: 40 }, plays: 890 },
  { id: 'p3', name: 'Quán café Sài Gòn', icon: '☕🎵', channels: { cafe: 60, rain: 20 }, plays: 2100 },
  { id: 'p4', name: 'Rừng sâu thẳm', icon: '🌲', channels: { bird: 50, wind: 60, rain: 15 }, plays: 560 },
];

export const sleepTimer = {
  active: true,
  remaining: '45:00',
  total: '60:00',
};

export const stats = {
  totalListened: '128 giờ',
  favoriteSound: '🌧️ Mưa rừng',
  streak: 21,
  avgSession: '42 phút',
};
