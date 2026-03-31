import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AnimatedSection, MorphImage, fromLeft, fromRight, fromBottom } from '../animations';
import { MiniBarChart, ProgressRing } from '../components/Charts';
import heroImg from '../assets/heroes/fitpulse.png';
import {
  userProfile, todayWorkout, weeklyPlan, weeklyStats,
  bodyStats, recentAchievements, caloriesChartData, muscleGroups,
} from '../data/fitpulse-data';

export default function FitPulse() {
  const [showAllExercises, setShowAllExercises] = useState(false);
  const displayedExercises = showAllExercises ? todayWorkout.exercises : todayWorkout.exercises.slice(0, 4);

  return (
    <div className="page-wrapper" style={{ background: '#0a0505' }}>
      <div className="bg-noise" />
      <div className="bg-gradient">
        <div className="bg-orb" style={{ width: 600, height: 600, background: 'rgba(239,68,68,0.08)', top: '-15%', right: '-5%' }} />
        <div className="bg-orb" style={{ width: 500, height: 500, background: 'rgba(249,115,22,0.05)', bottom: '-10%', left: '20%', animationDelay: '-7s' }} />
      </div>

      <div className="page-content" style={{ padding: '20px 40px' }}>
        {/* === NAV === */}
        <AnimatedSection variants={{ hidden: { y: -60, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }} delay={0}>
          <nav className="nav">
            <div className="nav-brand">
              <div className="nav-icon" style={{ background: 'linear-gradient(135deg, #ef4444, #f97316)' }}>💪</div>
              <span className="nav-name">FitPulse</span>
            </div>
            <ul className="nav-links">
              <li><a href="#">Bài tập</a></li>
              <li><a href="#">Kế hoạch</a></li>
              <li><a href="#">Dinh dưỡng</a></li>
              <li><a href="#">Cộng đồng</a></li>
            </ul>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>🔥 {userProfile.streak} ngày streak</span>
              <button className="nav-cta" style={{ background: 'linear-gradient(135deg, #ef4444, #f97316)', color: '#fff' }}>Tập ngay</button>
            </div>
          </nav>
        </AnimatedSection>

        {/* === MAIN 3-COLUMN LAYOUT === */}
        <div className="hero-section" style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr 1fr', gap: 24, alignItems: 'start' }}>

          {/* ====== LEFT COLUMN ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Hero text */}
            <AnimatedSection variants={fromLeft} delay={0.1}>
              <div className="badge" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171', marginBottom: 12 }}>
                🔥 AI Personal Trainer
              </div>
              <h1 className="hero-title" style={{ fontSize: '2.4rem', marginBottom: 10 }}>
                Tập luyện<br />
                <span style={{ background: 'linear-gradient(135deg, #ef4444, #f97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>thông minh</span>
              </h1>
              <p className="hero-desc" style={{ fontSize: '0.85rem', maxWidth: 340, marginBottom: 0 }}>
                AI huấn luyện viên cá nhân tạo bài tập phù hợp thể trạng, theo dõi tiến độ realtime.
              </p>
            </AnimatedSection>

            {/* Weekly plan */}
            <AnimatedSection variants={fromLeft} delay={0.25}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>📅 Kế hoạch tuần này</span>
                  <span style={{ fontSize: '0.6rem', color: '#f87171', fontWeight: 600 }}>{weeklyStats.totalWorkouts}/6</span>
                </div>
                <div style={{ display: 'flex', gap: 5 }}>
                  {weeklyPlan.map((d, i) => (
                    <div key={i} style={{
                      flex: 1, textAlign: 'center', padding: '8px 0', borderRadius: 10,
                      background: d.active ? 'rgba(239,68,68,0.15)' : 'rgba(255,255,255,0.02)',
                      border: d.active ? '1px solid rgba(239,68,68,0.3)' : '1px solid transparent',
                    }}>
                      <div style={{ fontSize: '0.6rem', fontWeight: 700, color: d.active ? '#f87171' : 'rgba(255,255,255,0.35)', marginBottom: 4 }}>
                        {d.day}
                      </div>
                      <div style={{
                        width: 18, height: 18, borderRadius: 6, margin: '0 auto',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.55rem',
                        background: d.done ? 'rgba(34,197,94,0.2)' : d.rest ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.04)',
                        color: d.done ? '#4ade80' : 'rgba(255,255,255,0.2)',
                      }}>
                        {d.done ? '✓' : d.rest ? '—' : d.active ? '▶' : '○'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* Today's workout */}
            <AnimatedSection variants={fromLeft} delay={0.35}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>🏋️ {todayWorkout.name}</span>
                  <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.35)' }}>{todayWorkout.duration}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {displayedExercises.map((ex) => (
                    <div key={ex.id} style={{
                      display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px', borderRadius: 10,
                      background: ex.done ? 'rgba(34,197,94,0.04)' : 'rgba(255,255,255,0.02)',
                      border: `1px solid ${ex.done ? 'rgba(34,197,94,0.08)' : 'rgba(255,255,255,0.03)'}`,
                    }}>
                      <span style={{
                        width: 24, height: 24, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.6rem', fontWeight: 700, flexShrink: 0,
                        background: ex.done ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.1)',
                        color: ex.done ? '#4ade80' : '#f87171',
                      }}>{ex.done ? '✓' : '▶'}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: '0.72rem', fontWeight: 600, color: ex.done ? 'rgba(255,255,255,0.5)' : '#fff', textDecoration: ex.done ? 'line-through' : 'none' }}>{ex.name}</div>
                        <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)' }}>{ex.sets} · {ex.weight}</div>
                      </div>
                      <span style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.2)' }}>{ex.rest}</span>
                    </div>
                  ))}
                  {todayWorkout.exercises.length > 4 && (
                    <button
                      onClick={() => setShowAllExercises(!showAllExercises)}
                      style={{
                        background: 'none', border: 'none', color: '#f87171', fontSize: '0.65rem',
                        cursor: 'pointer', padding: '4px 0', fontWeight: 600, textAlign: 'center',
                      }}
                    >
                      {showAllExercises ? 'Thu gọn ↑' : `Xem thêm ${todayWorkout.exercises.length - 4} bài tập ↓`}
                    </button>
                  )}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* ====== CENTER COLUMN — Hero Image + Live Stats ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
            {/* Hero Image */}
            <div style={{ position: 'relative', width: '100%' }}>
              <MorphImage src={heroImg} alt="FitPulse" glowColor="rgba(239,68,68,0.3)" />

              {/* Floating live stats */}
              <AnimatedSection variants={fromBottom} delay={0.6} style={{ position: 'absolute', bottom: -12, left: '50%', transform: 'translateX(-50%)', zIndex: 10, width: '92%' }}>
                <div style={{
                  display: 'flex', gap: 2, padding: '10px 14px', borderRadius: 14,
                  background: 'rgba(0,0,0,0.65)', border: '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(16px)',
                }}>
                  {[
                    { val: todayWorkout.calories, unit: 'KCAL', color: '#f87171', icon: '🔥' },
                    { val: todayWorkout.timeElapsed, unit: 'THỜI GIAN', color: '#fbbf24', icon: '⏱️' },
                    { val: `${todayWorkout.completion}%`, unit: 'HOÀN THÀNH', color: '#4ade80', icon: '✓' },
                    { val: todayWorkout.heartRate, unit: 'BPM', color: '#f87171', icon: '❤️' },
                  ].map((s, i) => (
                    <div key={i} style={{ flex: 1, textAlign: 'center' }}>
                      <div style={{ fontSize: '0.55rem', marginBottom: 2 }}>{s.icon}</div>
                      <motion.div
                        style={{ fontSize: '0.95rem', fontWeight: 800, color: s.color }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      >{s.val}</motion.div>
                      <div style={{ fontSize: '0.45rem', color: 'rgba(255,255,255,0.35)', letterSpacing: 0.5, marginTop: 1 }}>{s.unit}</div>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            </div>

            {/* CTA buttons */}
            <AnimatedSection variants={fromBottom} delay={0.45} style={{ width: '100%' }}>
              <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                <button className="btn-primary" style={{ flex: 1, background: 'linear-gradient(135deg, #ef4444, #f97316)', boxShadow: '0 6px 28px rgba(239,68,68,0.25)', padding: '13px 0', textAlign: 'center' }}>
                  💪 Tiếp tục tập
                </button>
                <button className="btn-secondary" style={{ flex: 1, padding: '13px 0', textAlign: 'center' }}>
                  📋 Đổi bài tập
                </button>
              </div>
            </AnimatedSection>

            {/* Calories chart */}
            <AnimatedSection variants={fromBottom} delay={0.55} style={{ width: '100%' }}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>📊 Calories tuần này</span>
                  <span style={{ fontSize: '0.6rem', fontWeight: 700, color: '#f87171' }}>{weeklyStats.totalCalories} kcal</span>
                </div>
                <MiniBarChart data={caloriesChartData} maxValue={600} accentColor="var(--color-primary)" />
              </div>
            </AnimatedSection>
          </div>

          {/* ====== RIGHT COLUMN ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Completion ring + body stats */}
            <AnimatedSection variants={fromRight} delay={0.2}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>📈 Tiến độ hôm nay</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ position: 'relative' }}>
                    <ProgressRing pct={todayWorkout.completion} color="var(--color-primary)" />
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 800, color: '#f87171' }}>
                      {todayWorkout.completion}%
                    </div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 600, marginBottom: 2 }}>Upper Body Power</div>
                    <div style={{ fontSize: '0.58rem', color: 'rgba(255,255,255,0.35)' }}>3/6 bài đã hoàn thành</div>
                    <div style={{ fontSize: '0.58rem', color: 'rgba(255,255,255,0.35)' }}>Còn ~17 phút nữa</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Body measurements */}
            <AnimatedSection variants={fromRight} delay={0.3}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>⚖️ Chỉ số cơ thể</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {bodyStats.map((s, i) => (
                    <div key={i} style={{ background: 'rgba(255,255,255,0.02)', borderRadius: 10, padding: '10px 12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                        <span style={{ fontSize: '0.85rem' }}>{s.icon}</span>
                        <span style={{ fontSize: '0.5rem', fontWeight: 600, color: s.positive ? '#4ade80' : '#f87171' }}>{s.change}</span>
                      </div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 800 }}>{s.value}</div>
                      <div style={{ fontSize: '0.52rem', color: 'rgba(255,255,255,0.3)', marginTop: 1 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* Muscle group focus */}
            <AnimatedSection variants={fromRight} delay={0.4}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>🎯 Nhóm cơ (tuần)</span>
                </div>
                {muscleGroups.map((m, i) => (
                  <div key={i} style={{ marginBottom: 6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.58rem', marginBottom: 3 }}>
                      <span style={{ color: 'rgba(255,255,255,0.5)' }}>{m.name}</span>
                      <span style={{ color: m.color, fontWeight: 600 }}>{m.pct}%</span>
                    </div>
                    <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                      <motion.div
                        style={{ height: '100%', borderRadius: 2, background: m.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${m.pct}%` }}
                        transition={{ duration: 0.8, delay: 0.6 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Achievements */}
            <AnimatedSection variants={fromRight} delay={0.5}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>🏆 Thành tích gần đây</span>
                </div>
                {recentAchievements.map((a, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: i < recentAchievements.length - 1 ? 8 : 0 }}>
                    <span style={{ fontSize: '1.2rem' }}>{a.icon}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 600 }}>{a.title}</div>
                      <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)' }}>{a.desc}</div>
                    </div>
                    <span style={{ fontSize: '0.5rem', color: 'rgba(255,255,255,0.2)', flexShrink: 0 }}>{a.time}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>

      <Link to="/" className="back-link">← Quay lại</Link>
    </div>
  );
}
