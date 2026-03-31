import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AnimatedSection, MorphImage, fromLeft, fromRight, fromTop, fromBottom } from '../animations';
import heroImg from '../assets/heroes/travelmap.png';
import {
  currentTrip, itinerary, budgetBreakdown, companions
} from '../data/travelmap-data';

const typeColors = { transport: '#3b82f6', hotel: '#8b5cf6', attraction: '#10b981', food: '#f59e0b', wellness: '#ec4899', shopping: '#a855f7' };
const formatVND = (n) => n.toLocaleString('vi-VN') + 'đ';

export default function TravelMap() {
  const [activeDay, setActiveDay] = useState(1);
  const dayData = itinerary.find(d => d.day === activeDay) || itinerary[0];
  const spentPct = Math.round((currentTrip.spent / currentTrip.budget) * 100);

  return (
    <div className="page-wrapper" style={{ background: '#080d12' }}>
      <div className="bg-noise" />
      <div className="bg-gradient">
        <div className="bg-orb" style={{ width: 600, height: 600, background: 'rgba(16,185,129,0.06)', top: '5%', left: '20%' }} />
        <div className="bg-orb" style={{ width: 400, height: 400, background: 'rgba(59,130,246,0.05)', bottom: '-10%', right: '10%', animationDelay: '-7s' }} />
      </div>

      <div className="page-content" style={{ padding: '20px 40px' }}>
        {/* === NAV === */}
        <AnimatedSection variants={fromTop} delay={0}>
          <nav className="nav">
            <div className="nav-brand">
              <div className="nav-icon" style={{ background: 'linear-gradient(135deg, #10b981, #0ea5e9)' }}>🗺️</div>
              <span className="nav-name">TravelMap</span>
            </div>
            <ul className="nav-links">
              <li><a href="#">Lịch trình</a></li>
              <li><a href="#">Bản đồ</a></li>
              <li><a href="#">Chi phí</a></li>
              <li><a href="#">Bạn đồng hành</a></li>
            </ul>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ display: 'flex', gap: -4 }}>
                {companions.map((c, i) => (
                  <div key={i} style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', marginLeft: i > 0 ? -8 : 0, border: '2px solid #080d12', position: 'relative', zIndex: companions.length - i }}>{c.avatar}</div>
                ))}
              </div>
              <button className="nav-cta" style={{ background: 'linear-gradient(135deg, #10b981, #0ea5e9)', color: '#fff' }}>Chia sẻ</button>
            </div>
          </nav>
        </AnimatedSection>

        {/* === MAIN 3-COLUMN LAYOUT === */}
        <div className="hero-section" style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr 1fr', gap: 24, alignItems: 'start' }}>

          {/* ====== LEFT COLUMN ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <AnimatedSection variants={fromLeft} delay={0.1}>
              <div className="badge" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', color: '#34d399', marginBottom: 12 }}>
                🤖 AI Trip Planner
              </div>
              <h1 className="hero-title" style={{ fontSize: '2.2rem', marginBottom: 10 }}>
                Khám phá<br />
                <span style={{ background: 'linear-gradient(135deg, #10b981, #0ea5e9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Đà Lạt</span>
              </h1>
              <p className="hero-desc" style={{ fontSize: '0.82rem', maxWidth: 300, marginBottom: 0 }}>
                {currentTrip.dates} · {currentTrip.travelers} người · Budget {formatVND(currentTrip.budget)}
              </p>
            </AnimatedSection>

            {/* Day Selector */}
            <AnimatedSection variants={fromLeft} delay={0.2}>
              <div className="fp-card">
                <div className="fp-card-header"><span>📅 Chọn ngày</span></div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {itinerary.map(d => (
                    <button key={d.day} onClick={() => setActiveDay(d.day)} style={{
                      flex: 1, padding: '12px 0', borderRadius: 10, cursor: 'pointer', border: 'none', textAlign: 'center',
                      background: activeDay === d.day ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.02)',
                      border: activeDay === d.day ? '1px solid rgba(16,185,129,0.3)' : '1px solid transparent', transition: 'all 0.2s'
                    }}>
                      <div style={{ fontSize: '0.9rem', fontWeight: 800, color: activeDay === d.day ? '#34d399' : 'rgba(255,255,255,0.4)' }}>N{d.day}</div>
                      <div style={{ fontSize: '0.6rem', color: activeDay === d.day ? '#6ee7b7' : 'rgba(255,255,255,0.2)' }}>{d.date}</div>
                    </button>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* Budget Progress */}
            <AnimatedSection variants={fromLeft} delay={0.3}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>💰 Ngân sách</span>
                  <span style={{ fontSize: '0.6rem', color: spentPct > 80 ? '#ef4444' : '#34d399', fontWeight: 700 }}>{spentPct}%</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', marginBottom: 8 }}>
                  <span style={{ color: 'rgba(255,255,255,0.5)' }}>Đã chi: <strong style={{ color: '#fff' }}>{formatVND(currentTrip.spent)}</strong></span>
                  <span style={{ color: 'rgba(255,255,255,0.3)' }}>/ {formatVND(currentTrip.budget)}</span>
                </div>
                <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${spentPct}%` }} transition={{ duration: 1, delay: 0.5, ease: [0.22,1,0.36,1] }}
                    style={{ height: '100%', borderRadius: 4, background: spentPct > 80 ? '#ef4444' : 'linear-gradient(90deg, #10b981, #0ea5e9)' }}
                  />
                </div>
              </div>
            </AnimatedSection>

            {/* Budget Breakdown */}
            <AnimatedSection variants={fromLeft} delay={0.4}>
              <div className="fp-card">
                <div className="fp-card-header"><span>📊 Chi phí theo loại</span></div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {budgetBreakdown.map((b, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: '1rem' }}>{b.icon}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                          <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)' }}>{b.category}</span>
                          <span style={{ fontSize: '0.65rem', fontWeight: 700 }}>{formatVND(b.amount)}</span>
                        </div>
                        <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.06)' }}>
                          <motion.div initial={{ width: 0 }} animate={{ width: `${(b.amount / currentTrip.budget) * 100}%` }}
                            transition={{ duration: 0.8, delay: 0.6 + i * 0.08 }}
                            style={{ height: '100%', borderRadius: 2, background: b.color }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* ====== CENTER COLUMN: Hero + Timeline ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
            <MorphImage src={heroImg} alt="TravelMap Đà Lạt" glowColor="rgba(16,185,129,0.2)" />

            <AnimatedSection variants={fromBottom} delay={0.4} style={{ width: '100%' }}>
              <div className="fp-card" style={{ padding: 20 }}>
                <div className="fp-card-header"><span>🗓️ {dayData.label}</span></div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 0, position: 'relative', paddingLeft: 20 }}>
                  {/* Vertical line */}
                  <div style={{ position: 'absolute', left: 7, top: 6, bottom: 6, width: 2, background: 'rgba(255,255,255,0.06)', borderRadius: 1 }} />
                  {dayData.stops.map((stop, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.06 }}
                      style={{ display: 'flex', alignItems: 'flex-start', gap: 14, padding: '10px 0', position: 'relative' }}
                    >
                      {/* Dot on timeline */}
                      <div style={{ position: 'absolute', left: -17, top: 14, width: 10, height: 10, borderRadius: '50%', background: stop.done ? '#10b981' : 'rgba(255,255,255,0.15)', border: stop.done ? 'none' : '2px solid rgba(255,255,255,0.2)', zIndex: 2 }} />
                      <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', fontWeight: 700, width: 36, flexShrink: 0, paddingTop: 2 }}>{stop.time}</span>
                      <div style={{ flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <span style={{ fontSize: '0.8rem', fontWeight: stop.done ? 500 : 600, color: stop.done ? 'rgba(255,255,255,0.4)' : '#fff', textDecoration: stop.done ? 'line-through' : 'none' }}>
                            {stop.icon} {stop.title}
                          </span>
                        </div>
                        <span style={{ fontSize: '0.65rem', color: typeColors[stop.type] || '#fff', fontWeight: 700 }}>
                          {formatVND(stop.cost)}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* ====== RIGHT COLUMN: AI Tips ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <AnimatedSection variants={fromRight} delay={0.2}>
              <div className="fp-card" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(14,165,233,0.04))', borderColor: 'rgba(16,185,129,0.15)' }}>
                <div className="fp-card-header"><span>🤖 AI Gợi ý</span></div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: 12 }}>Hôm nay nên mặc áo khoác nhẹ</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
                  Nhiệt độ Đà Lạt ngày 12/4: <strong style={{ color: '#34d399' }}>18°C ☁️</strong>. Chiều tối có mưa nhẹ, hãy mang theo ô.
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection variants={fromRight} delay={0.3}>
              <div className="fp-card">
                <div className="fp-card-header"><span>📍 Điểm highlight</span></div>
                {[
                  { place: 'Thung lũng Tình Yêu', rating: '4.5⭐', note: 'Chụp ảnh đẹp nhất lúc 9-10h sáng' },
                  { place: 'Hồ Tuyền Lâm', rating: '4.7⭐', note: 'Chèo thuyền kayak cực chill' },
                  { place: 'Chợ đêm Đà Lạt', rating: '4.2⭐', note: 'Nên đi sau 19h để đông vui' },
                ].map((p, i) => (
                  <div key={i} style={{ padding: '10px 0', borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{p.place}</span>
                      <span style={{ fontSize: '0.6rem', color: '#fbbf24' }}>{p.rating}</span>
                    </div>
                    <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)' }}>{p.note}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection variants={fromRight} delay={0.4}>
              <div className="fp-card">
                <div className="fp-card-header"><span>👥 Bạn đồng hành</span></div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {companions.map((c, i) => (
                    <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                      <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem' }}>{c.avatar}</div>
                      <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.5)' }}>{c.name}</span>
                    </div>
                  ))}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', border: '2px dashed rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', cursor: 'pointer', color: 'rgba(255,255,255,0.3)' }}>+</div>
                    <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)' }}>Mời</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection variants={fromRight} delay={0.5}>
              <div style={{ display: 'flex', gap: 10 }}>
                <button className="btn-primary" style={{ flex: 1, background: 'linear-gradient(135deg, #10b981, #0ea5e9)', boxShadow: '0 6px 24px rgba(16,185,129,0.2)', padding: '12px 0', textAlign: 'center' }}>
                  📥 Tải PDF
                </button>
                <button className="btn-secondary" style={{ flex: 1, padding: '12px 0', textAlign: 'center' }}>
                  🔗 Chia sẻ link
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
