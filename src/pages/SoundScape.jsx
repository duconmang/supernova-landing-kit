import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AnimatedSection, MorphImage, fromLeft, fromRight, fromTop, fromBottom } from '../animations';
import heroImg from '../assets/heroes/soundscape.png';
import {
  userProfile, soundChannels, presets, sleepTimer, stats
} from '../data/soundscape-data';

export default function SoundScape() {
  const [channels, setChannels] = useState(soundChannels);

  const toggleChannel = (id) => {
    setChannels(prev => prev.map(ch =>
      ch.id === id ? { ...ch, active: !ch.active, volume: ch.active ? 0 : 50 } : ch
    ));
  };

  const setVolume = (id, vol) => {
    setChannels(prev => prev.map(ch =>
      ch.id === id ? { ...ch, volume: vol, active: vol > 0 } : ch
    ));
  };

  const activeChannels = channels.filter(c => c.active);

  return (
    <div className="page-wrapper" style={{ background: '#060810' }}>
      <div className="bg-noise" />
      <div className="bg-gradient">
        <div className="bg-orb" style={{ width: 600, height: 600, background: 'rgba(139,92,246,0.06)', top: '5%', left: '25%' }} />
        <div className="bg-orb" style={{ width: 400, height: 400, background: 'rgba(59,130,246,0.05)', bottom: '-10%', right: '15%', animationDelay: '-5s' }} />
      </div>

      <div className="page-content" style={{ padding: '20px 40px' }}>
        {/* === NAV === */}
        <AnimatedSection variants={fromTop} delay={0}>
          <nav className="nav">
            <div className="nav-brand">
              <div className="nav-icon" style={{ background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)' }}>🎵</div>
              <span className="nav-name">SoundScape</span>
            </div>
            <ul className="nav-links">
              <li><a href="#">Mixer</a></li>
              <li><a href="#">Preset</a></li>
              <li><a href="#">Giấc ngủ</a></li>
              <li><a href="#">Cộng đồng</a></li>
            </ul>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>👑 {userProfile.plan}</span>
              <button className="nav-cta" style={{ background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)', color: '#fff' }}>Nâng cấp</button>
            </div>
          </nav>
        </AnimatedSection>

        {/* === MAIN 3-COLUMN LAYOUT === */}
        <div className="hero-section" style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr 1fr', gap: 24, alignItems: 'start' }}>

          {/* ====== LEFT COLUMN ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <AnimatedSection variants={fromLeft} delay={0.1}>
              <div className="badge" style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)', color: '#a78bfa', marginBottom: 12 }}>
                🎧 Ambient Mixer
              </div>
              <h1 className="hero-title" style={{ fontSize: '2.4rem', marginBottom: 10 }}>
                Âm thanh<br />
                <span style={{ background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>chữa lành</span>
              </h1>
              <p className="hero-desc" style={{ fontSize: '0.85rem', maxWidth: 300, marginBottom: 0 }}>
                Mix các lớp âm thanh tự nhiên thành bản giao hưởng riêng cho giấc ngủ, thiền định hoặc học tập.
              </p>
            </AnimatedSection>

            {/* Quick Stats */}
            <AnimatedSection variants={fromLeft} delay={0.2}>
              <div className="fp-card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {[
                  { label: '🎧 Tổng nghe', value: stats.totalListened },
                  { label: '🔥 Streak', value: `${stats.streak} ngày` },
                  { label: '❤️ Yêu thích', value: stats.favoriteSound },
                  { label: '⏱ Trung bình', value: stats.avgSession },
                ].map((s, i) => (
                  <div key={i} style={{ padding: '10px', background: 'rgba(255,255,255,0.02)', borderRadius: 10, textAlign: 'center' }}>
                    <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>{s.label}</div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>{s.value}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Sleep Timer */}
            <AnimatedSection variants={fromLeft} delay={0.3}>
              <div className="fp-card" style={{ borderColor: 'rgba(139,92,246,0.15)' }}>
                <div className="fp-card-header">
                  <span>😴 Hẹn giờ ngủ</span>
                  <span style={{ fontSize: '0.6rem', fontWeight: 700, color: '#a78bfa', background: 'rgba(139,92,246,0.1)', padding: '2px 8px', borderRadius: 4 }}>Đang chạy</span>
                </div>
                <div style={{ textAlign: 'center', padding: '10px 0' }}>
                  <div style={{ fontSize: '2.5rem', fontWeight: 900, background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    {sleepTimer.remaining}
                  </div>
                  <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>còn lại / {sleepTimer.total}</div>
                </div>
                <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                  <motion.div initial={{ width: '100%' }} animate={{ width: '75%' }} transition={{ duration: 2, delay: 0.5 }}
                    style={{ height: '100%', borderRadius: 2, background: 'linear-gradient(90deg, #8b5cf6, #3b82f6)' }}
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* ====== CENTER COLUMN: Mixer ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
            <MorphImage src={heroImg} alt="SoundScape" glowColor="rgba(139,92,246,0.2)" />

            {/* Mixer Grid */}
            <AnimatedSection variants={fromBottom} delay={0.4} style={{ width: '100%' }}>
              <div className="fp-card" style={{ padding: 20 }}>
                <div className="fp-card-header"><span>🎛️ Sound Mixer</span><span style={{ fontSize: '0.6rem', color: '#a78bfa' }}>{activeChannels.length} đang phát</span></div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  {channels.map((ch, i) => (
                    <motion.div key={ch.id}
                      initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + i * 0.05 }}
                      style={{
                        padding: '14px', borderRadius: 14, cursor: 'pointer',
                        background: ch.active ? `${ch.color}12` : 'rgba(255,255,255,0.02)',
                        border: ch.active ? `1px solid ${ch.color}40` : '1px solid rgba(255,255,255,0.04)',
                        transition: 'all 0.3s'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontSize: '1.4rem' }}>{ch.icon}</span>
                          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: ch.active ? '#fff' : 'rgba(255,255,255,0.4)' }}>{ch.name}</span>
                        </div>
                        <button onClick={() => toggleChannel(ch.id)} style={{
                          width: 36, height: 18, borderRadius: 9, border: 'none', cursor: 'pointer', position: 'relative',
                          background: ch.active ? ch.color : 'rgba(255,255,255,0.1)', transition: 'background 0.3s'
                        }}>
                          <div style={{
                            width: 14, height: 14, borderRadius: '50%', background: '#fff', position: 'absolute', top: 2,
                            left: ch.active ? 20 : 2, transition: 'left 0.3s'
                          }} />
                        </button>
                      </div>
                      {ch.active && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <input type="range" min="0" max="100" value={ch.volume}
                            onChange={(e) => setVolume(ch.id, Number(e.target.value))}
                            style={{ flex: 1, accentColor: ch.color, height: 4, cursor: 'pointer' }}
                          />
                          <span style={{ fontSize: '0.6rem', fontWeight: 700, color: ch.color, width: 28, textAlign: 'right' }}>{ch.volume}%</span>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* ====== RIGHT COLUMN: Presets ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <AnimatedSection variants={fromRight} delay={0.2}>
              <div className="fp-card">
                <div className="fp-card-header"><span>💾 Preset có sẵn</span></div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {presets.map((p, i) => (
                    <div key={p.id} style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', borderRadius: 12,
                      background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)', cursor: 'pointer', transition: 'all 0.2s'
                    }}>
                      <div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>{p.icon} {p.name}</div>
                        <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>▶ {p.plays.toLocaleString()} lượt nghe</div>
                      </div>
                      <button style={{
                        padding: '6px 14px', borderRadius: 8, border: '1px solid rgba(139,92,246,0.3)',
                        background: 'rgba(139,92,246,0.1)', color: '#a78bfa', fontSize: '0.65rem', fontWeight: 700, cursor: 'pointer'
                      }}>Áp dụng</button>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection variants={fromRight} delay={0.4}>
              <div className="fp-card">
                <div className="fp-card-header"><span>🎨 Tạo Preset mới</span></div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <input type="text" placeholder="Tên preset (VD: Giấc ngủ sâu)"
                    style={{ width: '100%', padding: '10px 12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#fff', fontSize: '0.75rem', outline: 'none' }}
                  />
                  <button style={{
                    width: '100%', padding: '10px', borderRadius: 8, border: 'none',
                    background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)', color: '#fff', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer',
                    boxShadow: '0 6px 20px rgba(139,92,246,0.2)'
                  }}>💾 Lưu Preset hiện tại</button>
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
