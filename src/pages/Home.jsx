import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import focusflowImg from '../assets/heroes/focusflow.png';
import paletteaiImg from '../assets/heroes/paletteai.png';
import mealcraftImg from '../assets/heroes/mealcraft.png';
import codesnapImg from '../assets/heroes/codesnap.png';
import moodwellImg from '../assets/heroes/moodwell.png';
import budgetwiseImg from '../assets/heroes/budgetwise.png';
import travelmapImg from '../assets/heroes/travelmap.png';
import fitpulseImg from '../assets/heroes/fitpulse.png';
import soundscapeImg from '../assets/heroes/soundscape.png';
import learnpathImg from '../assets/heroes/learnpath.png';

const apps = [
  { id: 'focusflow', name: 'FocusFlow', desc: 'AI Pomodoro & quản lý tập trung', tag: 'Productivity', img: focusflowImg, color: '#7c3aed' },
  { id: 'paletteai', name: 'PaletteAI', desc: 'Tạo bảng màu bằng AI cho designer', tag: 'Design', img: paletteaiImg, color: '#ec4899' },
  { id: 'mealcraft', name: 'MealCraft', desc: 'Lên kế hoạch bữa ăn thông minh', tag: 'Health', img: mealcraftImg, color: '#f59e0b' },
  { id: 'codesnap', name: 'CodeSnap', desc: 'Chụp ảnh code đẹp để chia sẻ', tag: 'Developer', img: codesnapImg, color: '#10b981' },
  { id: 'moodwell', name: 'MoodWell', desc: 'Theo dõi tâm trạng & sức khỏe tinh thần', tag: 'Wellness', img: moodwellImg, color: '#8b5cf6' },
  { id: 'budgetwise', name: 'BudgetWise', desc: 'Quản lý tài chính cá nhân', tag: 'Finance', img: budgetwiseImg, color: '#22c55e' },
  { id: 'travelmap', name: 'TravelMap', desc: 'Lên kế hoạch du lịch tương tác', tag: 'Travel', img: travelmapImg, color: '#06b6d4' },
  { id: 'fitpulse', name: 'FitPulse', desc: 'AI huấn luyện viên thể dục', tag: 'Fitness', img: fitpulseImg, color: '#ef4444' },
  { id: 'soundscape', name: 'SoundScape', desc: 'Trộn âm thanh ambient cho tập trung', tag: 'Audio', img: soundscapeImg, color: '#6366f1' },
  { id: 'learnpath', name: 'LearnPath', desc: 'Lộ trình học tập cá nhân hóa bằng AI', tag: 'Education', img: learnpathImg, color: '#3b82f6' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.92 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const headerVariants = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Home() {
  return (
    <div className="home-wrapper">
      <div className="bg-noise" />
      <div className="bg-gradient">
        <div className="bg-orb" style={{ width: 500, height: 500, background: 'rgba(124,58,237,0.12)', top: '-15%', left: '-5%' }} />
        <div className="bg-orb" style={{ width: 400, height: 400, background: 'rgba(6,182,212,0.08)', bottom: '-10%', right: '-3%', animationDelay: '-7s' }} />
      </div>
      <div className="bg-grid" />

      <div className="home-content">
        <motion.div className="home-header" variants={headerVariants} initial="hidden" animate="visible">
          <motion.div
            style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 6 }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <span style={{ fontSize: '1rem', fontWeight: 800, background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              ▲ Landing Collection
            </span>
          </motion.div>
          <h1>Bộ sưu tập <span>Landing Pages</span></h1>
          <p>10 ý tưởng web-app với thiết kế one-page premium</p>
        </motion.div>

        <motion.div className="home-grid" variants={containerVariants} initial="hidden" animate="visible">
          {apps.map((app) => (
            <motion.div key={app.id} variants={cardVariants} style={{ willChange: 'transform, opacity' }}>
              <Link to={`/${app.id}`} className="home-card" style={{ height: '100%' }}>
                {/* Image area — takes 80% of card */}
                <div className="card-image-area">
                  <img src={app.img} alt={app.name} className="card-preview" />
                  <div className="card-image-overlay" style={{ background: `linear-gradient(180deg, transparent 40%, ${app.color}20 100%)` }} />
                </div>
                {/* Info area — bottom 20% */}
                <div className="card-info-area">
                  <div className="card-info-left">
                    <h3>{app.name}</h3>
                    <p>{app.desc}</p>
                  </div>
                  <span className="card-arrow">→</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
