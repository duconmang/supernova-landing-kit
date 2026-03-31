import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AnimatedSection, MorphImage, fromLeft, fromRight, fromTop, fromBottom } from '../animations';
import heroImg from '../assets/heroes/learnpath.png';
import {
  userProfile, currentPath, modules, dailyChallenge, weeklyActivity, achievements
} from '../data/learnpath-data';

function XPBar({ xp, level }) {
  const xpForNext = level * 500;
  const pct = Math.min((xp % xpForNext) / xpForNext * 100, 100);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #f59e0b, #ef4444)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 900 }}>
        {level}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
          <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.5)' }}>Level {level}</span>
          <span style={{ fontSize: '0.6rem', color: '#fbbf24', fontWeight: 700 }}>{xp} XP</span>
        </div>
        <div style={{ height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.06)' }}>
          <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, delay: 0.3 }}
            style={{ height: '100%', borderRadius: 3, background: 'linear-gradient(90deg, #f59e0b, #ef4444)' }}
          />
        </div>
      </div>
    </div>
  );
}

export default function LearnPath() {
  const statusColors = { done: '#10b981', active: '#3b82f6', locked: 'rgba(255,255,255,0.15)' };
  const statusLabels = { done: '✅', active: '📖', locked: '🔒' };

  return (
    <div className="page-wrapper" style={{ background: '#0a0815' }}>
      <div className="bg-noise" />
      <div className="bg-gradient">
        <div className="bg-orb" style={{ width: 600, height: 600, background: 'rgba(245,158,11,0.06)', top: '5%', left: '20%' }} />
        <div className="bg-orb" style={{ width: 400, height: 400, background: 'rgba(239,68,68,0.04)', bottom: '-10%', right: '15%', animationDelay: '-6s' }} />
      </div>

      <div className="page-content" style={{ padding: '20px 40px' }}>
        {/* === NAV === */}
        <AnimatedSection variants={fromTop} delay={0}>
          <nav className="nav">
            <div className="nav-brand">
              <div className="nav-icon" style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)' }}>🎓</div>
              <span className="nav-name">LearnPath</span>
            </div>
            <ul className="nav-links">
              <li><a href="#">Lộ trình</a></li>
              <li><a href="#">Thử thách</a></li>
              <li><a href="#">Bảng xếp hạng</a></li>
              <li><a href="#">Chứng chỉ</a></li>
            </ul>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>🔥 {userProfile.streak} ngày streak</span>
              <button className="nav-cta" style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)', color: '#fff' }}>Hồ sơ</button>
            </div>
          </nav>
        </AnimatedSection>

        {/* === MAIN 3-COLUMN LAYOUT === */}
        <div className="hero-section" style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr 1fr', gap: 24, alignItems: 'start' }}>

          {/* ====== LEFT COLUMN ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <AnimatedSection variants={fromLeft} delay={0.1}>
              <div className="badge" style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', color: '#fbbf24', marginBottom: 12 }}>
                🚀 AI Learning Coach
              </div>
              <h1 className="hero-title" style={{ fontSize: '2.4rem', marginBottom: 10 }}>
                Lộ trình<br />
                <span style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>thông minh</span>
              </h1>
              <p className="hero-desc" style={{ fontSize: '0.85rem', maxWidth: 300, marginBottom: 0 }}>
                AI xây dựng lộ trình cá nhân hóa và theo dõi tiến độ hàng ngày để đưa bạn đến mục tiêu nghề nghiệp.
              </p>
            </AnimatedSection>

            {/* User Level */}
            <AnimatedSection variants={fromLeft} delay={0.2}>
              <div className="fp-card">
                <XPBar xp={userProfile.xp} level={userProfile.level} />
              </div>
            </AnimatedSection>

            {/* Current Path Overview */}
            <AnimatedSection variants={fromLeft} delay={0.3}>
              <div className="fp-card">
                <div className="fp-card-header"><span>🎯 {currentPath.title}</span></div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
                  <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(255,255,255,0.02)', borderRadius: 8 }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#f59e0b' }}>{currentPath.completedModules}/{currentPath.totalModules}</div>
                    <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)' }}>Modules</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(255,255,255,0.02)', borderRadius: 8 }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ef4444' }}>{currentPath.progress}%</div>
                    <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)' }}>Hoàn thành</div>
                  </div>
                </div>
                <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${currentPath.progress}%` }}
                    transition={{ duration: 1.2, delay: 0.5, ease: [0.22,1,0.36,1] }}
                    style={{ height: '100%', borderRadius: 3, background: 'linear-gradient(90deg, #f59e0b, #ef4444)' }}
                  />
                </div>
              </div>
            </AnimatedSection>

            {/* Daily Challenge */}
            <AnimatedSection variants={fromLeft} delay={0.4}>
              <div className="fp-card" style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.08), rgba(239,68,68,0.04))', borderColor: 'rgba(245,158,11,0.15)' }}>
                <div className="fp-card-header"><span>⚔️ Thử thách hôm nay</span></div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 8 }}>{dailyChallenge.title}</div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
                  {[
                    { l: dailyChallenge.difficulty, c: '#fbbf24' },
                    { l: `+${dailyChallenge.xpReward} XP`, c: '#10b981' },
                    { l: dailyChallenge.timeLimit, c: '#3b82f6' },
                    { l: dailyChallenge.language, c: '#a78bfa' },
                  ].map((tag, i) => (
                    <span key={i} style={{ background: `${tag.c}15`, color: tag.c, padding: '3px 10px', borderRadius: 6, fontSize: '0.6rem', fontWeight: 700 }}>{tag.l}</span>
                  ))}
                </div>
                <button style={{ width: '100%', padding: '10px', background: 'linear-gradient(135deg, #f59e0b, #ef4444)', color: '#fff', border: 'none', borderRadius: 8, fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>🚀 Bắt đầu thử thách</button>
              </div>
            </AnimatedSection>
          </div>

          {/* ====== CENTER COLUMN: Roadmap ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
            <MorphImage src={heroImg} alt="LearnPath" glowColor="rgba(245,158,11,0.15)" />

            <AnimatedSection variants={fromBottom} delay={0.4} style={{ width: '100%' }}>
              <div className="fp-card" style={{ padding: 20, maxHeight: 380, overflowY: 'auto' }}>
                <div className="fp-card-header"><span>🗺️ Lộ trình Module</span></div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 0, position: 'relative', paddingLeft: 26 }}>
                  <div style={{ position: 'absolute', left: 11, top: 4, bottom: 4, width: 2, background: 'rgba(255,255,255,0.06)', borderRadius: 1 }} />
                  {modules.map((mod, i) => (
                    <motion.div key={mod.id}
                      initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.5 + i * 0.05 }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', position: 'relative',
                        borderRadius: 10, marginBottom: 4,
                        background: mod.status === 'active' ? 'rgba(59,130,246,0.08)' : 'transparent',
                        border: mod.status === 'active' ? '1px solid rgba(59,130,246,0.2)' : '1px solid transparent',
                        opacity: mod.status === 'locked' ? 0.4 : 1
                      }}
                    >
                      <div style={{
                        position: 'absolute', left: -20, width: 14, height: 14, borderRadius: '50%',
                        background: statusColors[mod.status], display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.55rem', border: mod.status === 'locked' ? '2px solid rgba(255,255,255,0.2)' : 'none', zIndex: 2
                      }}>
                        {mod.status === 'done' && <span style={{ color: '#fff', fontSize: '0.5rem', fontWeight: 900 }}>✓</span>}
                      </div>
                      <span style={{ fontSize: '1.1rem' }}>{mod.icon}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '0.75rem', fontWeight: mod.status === 'active' ? 700 : 500, color: mod.status === 'locked' ? 'rgba(255,255,255,0.4)' : '#fff' }}>
                          {mod.title}
                        </div>
                        <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', marginTop: 2 }}>
                          {mod.completedLessons}/{mod.lessons} bài · +{mod.xp} XP
                        </div>
                      </div>
                      {mod.status === 'active' && (
                        <button style={{ padding: '4px 10px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: 6, fontSize: '0.6rem', fontWeight: 700, cursor: 'pointer' }}>Tiếp tục</button>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* ====== RIGHT COLUMN: Activity & Achievements ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Weekly Activity */}
            <AnimatedSection variants={fromRight} delay={0.2}>
              <div className="fp-card">
                <div className="fp-card-header"><span>📊 Hoạt động tuần (Phút)</span></div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 100, marginTop: 10, paddingBottom: 10, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  {weeklyActivity.map((d, i) => {
                    const heightPct = (d.minutes / 120) * 100;
                    return (
                      <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                        <motion.div
                          initial={{ height: 0 }} animate={{ height: `${Math.min(heightPct, 100)}%` }}
                          transition={{ duration: 0.8, delay: 0.5 + i * 0.08 }}
                          style={{ width: '100%', borderRadius: 4, background: d.minutes > 0 ? 'linear-gradient(180deg, #f59e0b, #ef4444)' : 'rgba(255,255,255,0.06)', minHeight: 4 }}
                        />
                        <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)' }}>{d.day}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </AnimatedSection>

            {/* Achievements */}
            <AnimatedSection variants={fromRight} delay={0.35}>
              <div className="fp-card">
                <div className="fp-card-header"><span>🏆 Thành tựu</span></div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {achievements.map((a, i) => (
                    <div key={i} style={{
                      display: 'flex', alignItems: 'center', gap: 12, padding: '10px', borderRadius: 12,
                      background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)'
                    }}>
                      <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(245,158,11,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>{a.icon}</div>
                      <div>
                        <div style={{ fontSize: '0.75rem', fontWeight: 700 }}>{a.title}</div>
                        <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)' }}>{a.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* Suggest New Path */}
            <AnimatedSection variants={fromRight} delay={0.5}>
              <div className="fp-card">
                <div className="fp-card-header"><span>🧠 AI đề xuất tiếp theo</span></div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: 6 }}>Mobile Developer (React Native)</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.5, marginBottom: 12 }}>
                  Với nền tảng React.js vững chắc, bạn chỉ cần thêm 3 tháng để trở thành Mobile Developer.
                </div>
                <button style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px dashed rgba(245,158,11,0.3)', background: 'rgba(245,158,11,0.02)', color: '#fbbf24', fontSize: '0.7rem', fontWeight: 700, cursor: 'pointer' }}>
                  Xem lộ trình →
                </button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>

      <Link to="/" className="back-link">← Quay lại</Link>
    </div>
  );
}
