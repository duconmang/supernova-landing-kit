/* ===== MOODWELL MOCK DATA ===== */

export const userProfile = {
  name: 'Linh Trang',
  streak: 14,
  avatar: '🧘‍♀️',
};

export const moodOptions = [
  { id: 'great', emoji: '🌟', label: 'Rất tốt', color: '#10b981', glow: 'rgba(16,185,129,0.4)' },
  { id: 'good', emoji: '😊', label: 'Vui vẻ', color: '#3b82f6', glow: 'rgba(59,130,246,0.4)' },
  { id: 'okay', emoji: '😐', label: 'Bình thường', color: '#8b5cf6', glow: 'rgba(139,92,246,0.4)' },
  { id: 'sad', emoji: '🌧️', label: 'Buồn bã', color: '#64748b', glow: 'rgba(100,116,139,0.4)' },
  { id: 'stress', emoji: '🤯', label: 'Căng thẳng', color: '#ef4444', glow: 'rgba(239,68,68,0.4)' },
];

export const recentEntries = [
  { date: 'Hôm nay, 21:30', moodId: 'good', text: 'Hoàn thành xong task sớm, cảm thấy khá nhẹ nhõm. Đi ăn tối vui vẻ với bạn.', insights: ['Thành tựu', 'Kết nối xã hội'] },
  { date: 'Hôm qua, 22:00', moodId: 'stress', text: 'Deadline dồn dập, sếp mắng oan. Khá mệt mỏi và muốn nghỉ việc.', insights: ['Áp lực công việc', 'Bất công'] },
  { date: 'T3, 19:00', moodId: 'okay', text: 'Một ngày lặp lại tẻ nhạt. Mưa suốt.', insights: ['Chán nản', 'Thời tiết'] },
];

export const aiTherapist = {
  analysis: "Dựa vào các ghi chú gần đây, bạn đang gặp dao động tâm trạng mạnh trong công việc (thay đổi từ Căng thẳng sang Vui vẻ rất nhanh).",
  tips: [
    { icon: '☕', text: 'Tách bạch cảm xúc công việc và cá nhân.' },
    { icon: '🚶‍♀️', text: 'Nên dành 15 phút đi bộ nếu cảm thấy quá tải.' },
    { icon: '📝', text: 'Thử viết ra 3 điều biết ơn mỗi buổi sáng.' },
  ],
  sentimentScore: 65, // out of 100
};

export const weeklyMoodTrend = [
  { day: 'T2', score: 60, color: '#8b5cf6' },
  { day: 'T3', score: 40, color: '#64748b' },
  { day: 'T4', score: 30, color: '#ef4444' },
  { day: 'T5', score: 50, color: '#8b5cf6' },
  { day: 'T6', score: 80, color: '#3b82f6' },
  { day: 'T7', score: 90, color: '#10b981' },
];
