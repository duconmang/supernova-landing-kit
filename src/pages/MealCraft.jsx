import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AnimatedSection, MorphImage, fromLeft, fromRight, fromTop, fromBottom } from '../animations';
import heroImg from '../assets/heroes/mealcraft.png';
import {
  userProfile, weeklyMenu, shoppingList, nutritionGuides, macrosTarget
} from '../data/mealcraft-data';

/* ===== Progress ring component ===== */
function ProgressRing({ pct, size = 56, stroke = 4, color = '#f59e0b' }) {
  const r = (size - stroke) / 2;
  const circum = 2 * Math.PI * r;
  const offset = circum * (1 - pct / 100);
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} />
      <motion.circle
        cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeLinecap="round" strokeDasharray={circum}
        initial={{ strokeDashoffset: circum }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

export default function MealCraft() {
  const [selectedDayId, setSelectedDayId] = useState('mon');
  const activeMenu = weeklyMenu.find(m => m.id === selectedDayId) || weeklyMenu[0];
  
  const calPct = Math.min(100, Math.round((activeMenu.totalCalories / userProfile.targetCalories) * 100));

  return (
    <div className="page-wrapper" style={{ background: '#0a0806' }}>
      <div className="bg-noise" />
      <div className="bg-gradient">
        <div className="bg-orb" style={{ width: 600, height: 600, background: 'rgba(245,158,11,0.08)', top: '5%', left: '30%' }} />
        <div className="bg-orb" style={{ width: 400, height: 400, background: 'rgba(234,88,12,0.06)', bottom: '-5%', right: '10%', animationDelay: '-6s' }} />
      </div>

      <div className="page-content" style={{ padding: '20px 40px' }}>
        {/* === NAV === */}
        <AnimatedSection variants={fromTop} delay={0}>
          <nav className="nav">
            <div className="nav-brand">
              <div className="nav-icon" style={{ background: 'linear-gradient(135deg, #f59e0b, #ea580c)' }}>🍳</div>
              <span className="nav-name">MealCraft</span>
            </div>
            <ul className="nav-links">
              <li><a href="#">Thực đơn</a></li>
              <li><a href="#">Công thức</a></li>
              <li><a href="#">Shopping List</a></li>
              <li><a href="#">Dinh dưỡng</a></li>
            </ul>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>🤖 {userProfile.goal}</span>
              <button className="nav-cta" style={{ background: 'linear-gradient(135deg, #f59e0b, #ea580c)', color: '#fff' }}>Hôm nay ({activeMenu.date})</button>
            </div>
          </nav>
        </AnimatedSection>

        {/* === MAIN 3-COLUMN LAYOUT === */}
        <div className="hero-section" style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr 1fr', gap: 24, alignItems: 'start' }}>

          {/* ====== LEFT COLUMN ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Hero text */}
            <AnimatedSection variants={fromLeft} delay={0.1}>
              <div className="badge" style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', color: '#fbbf24', marginBottom: 12 }}>
                🔥 AI Nutritionist
              </div>
              <h1 className="hero-title" style={{ fontSize: '2.4rem', marginBottom: 10 }}>
                Bữa ăn<br />
                <span style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>thông minh</span>
              </h1>
              <p className="hero-desc" style={{ fontSize: '0.85rem', maxWidth: 340, marginBottom: 0 }}>
                Lên lịch thực đơn tuần, đếm calories tự động và xuất danh sách đi chợ thông minh.
              </p>
            </AnimatedSection>

            {/* Weekly Calendar Selector */}
            <AnimatedSection variants={fromLeft} delay={0.25}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>📅 Lịch ăn uống tuần này</span>
                </div>
                <div style={{ display: 'flex', gap: 5 }}>
                  {weeklyMenu.map((dayObj) => {
                    const isActive = dayObj.id === selectedDayId;
                    return (
                      <button 
                        key={dayObj.id} 
                        onClick={() => setSelectedDayId(dayObj.id)}
                        style={{
                          flex: 1, textAlign: 'center', padding: '10px 0', borderRadius: 10, cursor: 'pointer', border: 'none',
                          background: isActive ? 'rgba(245,158,11,0.15)' : 'rgba(255,255,255,0.02)',
                          border: isActive ? '1px solid rgba(245,158,11,0.3)' : '1px solid transparent',
                          transition: 'all 0.2s',
                        }}>
                        <div style={{ fontSize: '0.65rem', fontWeight: 700, color: isActive ? '#fbbf24' : 'rgba(255,255,255,0.4)', marginBottom: 4 }}>
                          {dayObj.day}
                        </div>
                        <div style={{ fontSize: '0.55rem', color: isActive ? '#fcd34d' : 'rgba(255,255,255,0.2)' }}>
                          {dayObj.date}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </AnimatedSection>

            {/* Daily Overall Calories */}
            <AnimatedSection variants={fromLeft} delay={0.35}>
              <div className="fp-card" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ position: 'relative' }}>
                  <ProgressRing pct={calPct} color={calPct > 100 ? '#ef4444' : '#f59e0b'} />
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 800, color: calPct > 100 ? '#ef4444' : '#fbbf24' }}>
                    {calPct}%
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>Mức Calo ngày {activeMenu.day}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                    <span style={{ fontSize: '1.4rem', fontWeight: 800 }}>{activeMenu.totalCalories}</span>
                    <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)' }}>/ {userProfile.targetCalories} kcal</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* AI Nutrition Guides */}
            <AnimatedSection variants={fromLeft} delay={0.45}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>💡 Lời khuyên cho bạn</span>
                </div>
                {nutritionGuides.map((ins, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'flex-start', gap: 10, padding: '8px 10px', borderRadius: 10,
                    background: ins.type === 'tip' ? 'rgba(34,197,94,0.04)' : 'rgba(239,68,68,0.04)',
                    marginBottom: i < nutritionGuides.length - 1 ? 6 : 0,
                  }}>
                    <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>{ins.icon}</span>
                    <div>
                      <div style={{ fontSize: '0.68rem', fontWeight: 600, marginBottom: 2 }}>{ins.title}</div>
                      <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.35)', lineHeight: 1.4 }}>{ins.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* ====== CENTER COLUMN — Image + Meals ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
            {/* Hero Image Morph */}
            <MorphImage src={heroImg} alt="MealCraft" glowColor="rgba(245,158,11,0.25)" />

            {/* CTA */}
            <AnimatedSection variants={fromBottom} delay={0.4} style={{ width: '100%' }}>
              <div style={{ display: 'flex', gap: 10 }}>
                <button className="btn-primary" style={{ flex: 1, background: 'linear-gradient(135deg, #f59e0b, #ea580c)', boxShadow: '0 6px 28px rgba(245,158,11,0.2)', padding: '13px 0', textAlign: 'center' }}>
                  🛒 Đi chợ tuần này
                </button>
                <button className="btn-secondary" style={{ flex: 1, padding: '13px 0', textAlign: 'center' }}>
                  ✏️ Thay đổi thực đơn
                </button>
              </div>
            </AnimatedSection>

            {/* Meal Plan List */}
            <AnimatedSection variants={fromBottom} delay={0.5} style={{ width: '100%' }}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>🍽 Thực đơn ngày {activeMenu.date}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {activeMenu.meals.map((meal) => (
                    <motion.div key={meal.id} 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 12, padding: '12px', borderRadius: 12,
                        background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.03)',
                      }}
                    >
                      <div style={{ 
                        width: 40, height: 40, borderRadius: '50%', background: 'rgba(245,158,11,0.1)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem'
                      }}>
                        {meal.icon}
                      </div>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 2 }}>
                          <span style={{ fontSize: '0.6rem', fontWeight: 800, color: '#fbbf24', textTransform: 'uppercase', letterSpacing: 0.5 }}>{meal.type}</span>
                          <span style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)' }}>{meal.time}</span>
                        </div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 600, textDecoration: meal.done ? 'line-through' : 'none', color: meal.done ? 'rgba(255,255,255,0.4)' : '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {meal.name}
                        </div>
                      </div>

                      <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: meal.done ? 'rgba(255,255,255,0.3)' : '#fff' }}>{meal.cals} cal</span>
                        {meal.done ? (
                          <span style={{ fontSize: '0.55rem', background: 'rgba(34,197,94,0.15)', color: '#4ade80', padding: '2px 8px', borderRadius: 4, fontWeight: 700 }}>Hoàn thành</span>
                        ) : (
                          <button style={{ 
                            fontSize: '0.55rem', background: 'rgba(255,255,255,0.05)', color: '#fbbf24', padding: '2px 8px', borderRadius: 4, fontWeight: 600, border: 'none', cursor: 'pointer' 
                          }}>Nấu ngay</button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* ====== RIGHT COLUMN ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Macro distribution today */}
            <AnimatedSection variants={fromRight} delay={0.2}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>⚖️ Dinh dưỡng ({activeMenu.day})</span>
                </div>
                {[
                  { name: 'Protein', g: activeMenu.macros.protein, target: macrosTarget.protein, c: '#ef4444' },
                  { name: 'Carbs', g: activeMenu.macros.carbs, target: macrosTarget.carbs, c: '#22c55e' },
                  { name: 'Fat', g: activeMenu.macros.fat, target: macrosTarget.fat, c: '#8b5cf6' },
                ].map((m, i) => {
                  const pct = Math.min((m.g / m.target) * 100, 100);
                  const isOver = m.g > m.target;
                  return (
                     <div key={m.name} style={{ marginBottom: 10 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 4 }}>
                          <span style={{ fontSize: '0.65rem', fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>{m.name}</span>
                          <div style={{ fontSize: '0.55rem' }}>
                            <span style={{ fontWeight: 700, color: isOver ? '#ef4444' : '#fff' }}>{m.g}g</span> 
                            <span style={{ color: 'rgba(255,255,255,0.3)' }}> / {m.target}g</span>
                          </div>
                        </div>
                        <div style={{ height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ duration: 0.8, delay: 0.4 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                            style={{ height: '100%', borderRadius: 3, background: isOver ? '#ef4444' : m.c }}
                          />
                        </div>
                     </div>
                  );
                })}
              </div>
            </AnimatedSection>

            {/* Shopping List checklist */}
            <AnimatedSection variants={fromRight} delay={0.35}>
              <div className="fp-card" style={{ flex: 1 }}>
                <div className="fp-card-header">
                  <span>🛒 Danh sách đi chợ lễ</span>
                  <span style={{ fontSize: '0.6rem', fontWeight: 600, color: '#fbbf24' }}>
                    {shoppingList.filter(i => i.done).length}/{shoppingList.length}
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {shoppingList.map((item, idx) => (
                    <div key={idx} style={{ 
                      display: 'flex', alignItems: 'center', gap: 10, padding: '8px', borderRadius: 8,
                      background: item.done ? 'rgba(34,197,94,0.05)' : 'rgba(255,255,255,0.015)'
                    }}>
                       <div style={{ 
                         width: 16, height: 16, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center',
                         border: item.done ? 'none' : '1px solid rgba(255,255,255,0.2)',
                         background: item.done ? '#22c55e' : 'transparent'
                       }}>
                         {item.done && <span style={{ fontSize: '0.6rem', color: '#fff', fontWeight: 900 }}>✓</span>}
                       </div>
                       <div style={{ flex: 1, fontSize: '0.75rem', fontWeight: 500, color: item.done ? 'rgba(255,255,255,0.4)' : '#fff', textDecoration: item.done ? 'line-through' : 'none' }}>
                         {item.item}
                       </div>
                       <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)' }}>{item.amount}</div>
                    </div>
                  ))}
                </div>
                <button style={{ 
                  width: '100%', padding: '10px 0', marginTop: 12, borderRadius: 8, border: '1px dashed rgba(245,158,11,0.3)', 
                  background: 'rgba(245,158,11,0.02)', color: '#fbbf24', fontSize: '0.7rem', fontWeight: 700, cursor: 'pointer' 
                }}>+ Thêm đồ cần mua</button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>

      <Link to="/" className="back-link">← Quay lại</Link>
    </div>
  );
}
