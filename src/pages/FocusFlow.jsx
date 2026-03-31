import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AnimatedSection, MorphImage, fromLeft, fromRight, fromTop, fromBottom } from '../animations';
import heroImg from '../assets/heroes/focusflow.png';
import {
  userProfile, todaysTasks, weeklyStats, currentSession, projects, distractions,
} from '../data/focusflow-data';

// Helper: Format seconds to MM:SS
const formatTime = (secs) => {
  const m = Math.floor(secs / 60).toString().padStart(2, '0');
  const s = (secs % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
};

/* ===== Progress ring component ===== */
function TimerRing({ pct, size = 260, stroke = 12, color = '#3b82f6', text = '25:00', mode = 'Pomodoro' }) {
  const r = (size - stroke) / 2;
  const circum = 2 * Math.PI * r;
  const offset = circum * (1 - pct / 100);
  return (
    <div style={{ position: 'relative', width: size, height: size, margin: '0 auto' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', filter: `drop-shadow(0 0 16px ${color}40)` }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.05)" strokeWidth={stroke} />
        <motion.circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeLinecap="round" strokeDasharray={circum}
          initial={{ strokeDashoffset: circum }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', 
        alignItems: 'center', justifyContent: 'center'
      }}>
        <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 4 }}>{mode}</div>
        <div style={{ fontSize: '4rem', fontWeight: 900, lineHeight: 1, letterSpacing: -2, color: '#fff' }}>{text}</div>
        <div style={{ fontSize: '0.9rem', color: color, fontWeight: 700, marginTop: 10 }}>Đang tập trung</div>
      </div>
    </div>
  );
}

export default function FocusFlow() {
  const activeTask = todaysTasks.find(t => t.active) || todaysTasks[0];
  const timerPct = (currentSession.timeLeft / currentSession.totalTime) * 100;
  
  return (
    <div className="page-wrapper" style={{ background: '#080a0f' }}>
      <div className="bg-noise" />
      <div className="bg-gradient">
        <div className="bg-orb" style={{ width: 600, height: 600, background: 'rgba(59,130,246,0.08)', top: '15%', left: '20%' }} />
        <div className="bg-orb" style={{ width: 400, height: 400, background: 'rgba(139,92,246,0.06)', bottom: '-10%', right: '15%', animationDelay: '-4s' }} />
      </div>

      <div className="page-content" style={{ padding: '20px 40px' }}>
        {/* === NAV === */}
        <AnimatedSection variants={fromTop} delay={0}>
          <nav className="nav">
            <div className="nav-brand">
              <div className="nav-icon" style={{ background: 'linear-gradient(135deg, #3b82f6, #6366f1)' }}>🧠</div>
              <span className="nav-name">FocusFlow</span>
            </div>
            <ul className="nav-links">
              <li><a href="#">Hôm nay</a></li>
              <li><a href="#">Dự án</a></li>
              <li><a href="#">Nhạc Lofi</a></li>
              <li><a href="#">Thống kê</a></li>
            </ul>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>👑 {userProfile.level}</span>
              <button className="nav-cta" style={{ background: 'linear-gradient(135deg, #3b82f6, #6366f1)', color: '#fff' }}>Hồ sơ</button>
            </div>
          </nav>
        </AnimatedSection>

        {/* === MAIN 3-COLUMN LAYOUT === */}
        <div className="hero-section" style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr 1fr', gap: 24, alignItems: 'start' }}>

          {/* ====== LEFT COLUMN: Dashboard & Insights ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <AnimatedSection variants={fromLeft} delay={0.1}>
              <div className="badge" style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)', color: '#60a5fa', marginBottom: 12 }}>
                🎧 AI Focus Coach
              </div>
              <h1 className="hero-title" style={{ fontSize: '2.4rem', marginBottom: 10 }}>
                Chiến thắng<br />
                <span style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>sự xao nhãng</span>
              </h1>
              <p className="hero-desc" style={{ fontSize: '0.85rem', maxWidth: 340, marginBottom: 0 }}>
                Đồng hồ Pomodoro thông minh chặn web giải trí, phát nhạc nền và đo lường độ tập trung.
              </p>
            </AnimatedSection>

            {/* Quick Stats Overview */}
            <AnimatedSection variants={fromLeft} delay={0.2}>
              <div className="fp-card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: 12 }}>
                  <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>🎯 Điểm tập trung</div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#3b82f6' }}>{weeklyStats.productivityScore}/100</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: 12 }}>
                  <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>📈 Trung bình (tuần)</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800 }}>{weeklyStats.deepWorkAvg}</div>
                </div>
              </div>
            </AnimatedSection>

            {/* Time by Projects */}
            <AnimatedSection variants={fromLeft} delay={0.3}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>📁 Dự án tuần này</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {projects.map((p, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 10, height: 10, borderRadius: 3, background: p.color }} />
                        <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>{p.name}</span>
                      </div>
                      <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>{p.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* AI Blocker Insights */}
            <AnimatedSection variants={fromLeft} delay={0.4}>
              <div className="fp-card" style={{ borderColor: 'rgba(239,68,68,0.1)' }}>
                <div className="fp-card-header">
                  <span>🛡️ AI Blocker</span>
                  <span style={{ fontSize: '0.6rem', color: '#ef4444', backgroundColor: 'rgba(239,68,68,0.1)', padding: '2px 8px', borderRadius: 4 }}>Đã chặn 3 lượt</span>
                </div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.5 }}>
                  Trong phiên làm việc này, AI đã tự động đóng: <br/>
                  <strong style={{ color: '#fff' }}>Facebook (2 lần)</strong> và <strong style={{ color: '#fff' }}>YouTube (1 lần)</strong>.
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* ====== CENTER COLUMN: Timer Dashboard ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center', justifyContent: 'center' }}>
            {/* The Big Timer */}
            <AnimatedSection variants={fromBottom} delay={0.2} style={{ width: '100%', padding: '20px 0' }}>
              <div style={{ background: 'radial-gradient(circle at center, rgba(59,130,246,0.15) 0%, transparent 60%)', padding: '40px 0', borderRadius: 30 }}>
                <TimerRing pct={timerPct} text={formatTime(currentSession.timeLeft)} mode="Pomodoro" />
              </div>
            </AnimatedSection>

            {/* Timer Controls */}
            <AnimatedSection variants={fromBottom} delay={0.3} style={{ width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
                <button style={{ 
                  width: 50, height: 50, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', 
                  border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1.2rem', cursor: 'pointer', transition: 'all 0.2s'
                }}>■</button>
                <button style={{ 
                  width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg, #3b82f6, #6366f1)', 
                  border: 'none', color: '#fff', fontSize: '1.5rem', cursor: 'pointer', boxShadow: '0 8px 32px rgba(59,130,246,0.3)', transition: 'all 0.2s'
                }}>⏸</button>
                <button style={{ 
                  width: 50, height: 50, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', 
                  border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1.2rem', cursor: 'pointer', transition: 'all 0.2s'
                }}>⏵|</button>
              </div>
            </AnimatedSection>

            {/* Music/Soundscape Selector */}
            <AnimatedSection variants={fromBottom} delay={0.4} style={{ width: '100%' }}>
              <div className="fp-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', background: 'rgba(59,130,246,0.05)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>🌧️</div>
                  <div>
                    <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', marginBottom: 2 }}>Đang phát nhạc nền</div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Mưa trong rừng nhiệt đới</div>
                  </div>
                </div>
                <button style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 8, padding: '6px 14px', color: '#fff', fontSize: '0.7rem', fontWeight: 600, cursor: 'pointer' }}>Đổi</button>
              </div>
            </AnimatedSection>
          </div>

          {/* ====== RIGHT COLUMN: Task List & Charts ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Today's Tasks */}
            <AnimatedSection variants={fromRight} delay={0.2}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>✅ Nhiệm vụ hôm nay</span>
                  <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)' }}>
                    {todaysTasks.filter(t => t.done).length}/{todaysTasks.length} hoàn thành
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {todaysTasks.map(t => (
                    <motion.div key={t.id}
                      style={{
                        padding: '12px', borderRadius: 12, display: 'flex', flexDirection: 'column', gap: 6,
                        background: t.active ? 'rgba(59,130,246,0.1)' : 'rgba(255,255,255,0.02)',
                        border: t.active ? '1px solid rgba(59,130,246,0.3)' : '1px solid rgba(255,255,255,0.03)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                        <div style={{ 
                           width: 18, height: 18, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 2,
                           border: t.done ? 'none' : '2px solid rgba(255,255,255,0.2)', background: t.done ? '#10b981' : 'transparent'
                        }}>
                          {t.done && <span style={{ fontSize: '0.6rem', color: '#fff', fontWeight: 900 }}>✓</span>}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: '0.8rem', fontWeight: t.active ? 700 : 500, color: t.done ? 'rgba(255,255,255,0.4)' : '#fff', textDecoration: t.done ? 'line-through' : 'none' }}>
                            {t.title}
                          </div>
                          <div style={{ fontSize: '0.6rem', color: t.color, fontWeight: 600, opacity: t.done ? 0.4 : 0.8, marginTop: 4 }}>
                            {t.project}
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 6, marginLeft: 28 }}>
                         {Array.from({ length: t.estPomodoros }).map((_, idx) => (
                           <div key={idx} style={{ 
                             width: 12, height: 12, borderRadius: '50%', 
                             background: idx < t.completed ? t.color : 'rgba(255,255,255,0.1)',
                             opacity: t.done ? 0.4 : 1
                           }} />
                         ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
            
            {/* Weekly focus chart */}
            <AnimatedSection variants={fromRight} delay={0.35}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>📊 Thời gian tập trung (Phút)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 80, marginTop: 10, paddingBottom: 10, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  {weeklyStats.days.map((d, i) => {
                     const heightPct = (d.focusedMinutes / 300) * 100;
                     return (
                      <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                        <motion.div
                          initial={{ height: 0 }} animate={{ height: `${heightPct}%` }}
                          transition={{ duration: 0.8, delay: 0.5 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                          style={{ width: '100%', borderRadius: 4, background: d.focusedMinutes >= d.goal ? '#3b82f6' : 'rgba(255,255,255,0.1)', minHeight: 4 }}
                        />
                        <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)' }}>{d.day}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </AnimatedSection>

          </div>
        </div>
      </div>

      <Link to="/" className="back-link">← Quay lại</Link>
    </div>
  );
}
