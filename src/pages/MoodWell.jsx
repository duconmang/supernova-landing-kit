import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AnimatedSection, MorphImage, fromLeft, fromRight, fromTop, fromBottom } from '../animations';
import heroImg from '../assets/heroes/moodwell.png';
import {
  userProfile, moodOptions, recentEntries, aiTherapist, weeklyMoodTrend
} from '../data/moodwell-data';

export default function MoodWell() {
  const [selectedMood, setSelectedMood] = useState('good');
  const [journalText, setJournalText] = useState('');
  
  const activeMood = moodOptions.find(m => m.id === selectedMood);

  return (
    <div className="page-wrapper" style={{ background: '#0a1015' }}>
      <div className="bg-noise" />
      <div className="bg-gradient">
        <div className="bg-orb" style={{ width: 600, height: 600, background: 'rgba(16,185,129,0.06)', top: '5%', left: '15%' }} />
        <div className="bg-orb" style={{ width: 400, height: 400, background: 'rgba(59,130,246,0.06)', bottom: '-15%', right: '5%', animationDelay: '-8s' }} />
      </div>

      <div className="page-content" style={{ padding: '20px 40px' }}>
        {/* === NAV === */}
        <AnimatedSection variants={fromTop} delay={0}>
          <nav className="nav">
            <div className="nav-brand">
              <div className="nav-icon" style={{ background: 'linear-gradient(135deg, #10b981, #3b82f6)' }}>🌱</div>
              <span className="nav-name">MoodWell</span>
            </div>
            <ul className="nav-links">
              <li><a href="#">Nhật ký</a></li>
              <li><a href="#">Phân tích</a></li>
              <li><a href="#">Góc Thiền</a></li>
            </ul>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>🔥 {userProfile.streak} ngày liên tiếp</span>
              <button className="nav-cta" style={{ background: 'linear-gradient(135deg, #10b981, #3b82f6)', color: '#fff' }}>Viết ngay</button>
            </div>
          </nav>
        </AnimatedSection>

        {/* === MAIN 3-COLUMN LAYOUT === */}
        <div className="hero-section" style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr 1.1fr', gap: 24, alignItems: 'start' }}>

          {/* ====== LEFT COLUMN: Profile & History Logs ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <AnimatedSection variants={fromLeft} delay={0.1}>
              <div className="badge" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', color: '#34d399', marginBottom: 12 }}>
                🧘‍♀️ AI Therapist
              </div>
              <h1 className="hero-title" style={{ fontSize: '2.4rem', marginBottom: 10 }}>
                Lắng nghe<br />
                <span style={{ background: 'linear-gradient(135deg, #10b981, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>tâm trí bạn</span>
              </h1>
              <p className="hero-desc" style={{ fontSize: '0.85rem', maxWidth: 300, marginBottom: 0 }}>
                Ghi chép cảm xúc mỗi ngày, để AI thấu hiểu và giúp bạn cân bằng lại tâm trí.
              </p>
            </AnimatedSection>

            {/* Daily Prompt */}
            <AnimatedSection variants={fromLeft} delay={0.25}>
              <div className="fp-card" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(59,130,246,0.05))', borderColor: 'rgba(16,185,129,0.2)' }}>
                <div style={{ fontSize: '0.7rem', color: '#34d399', fontWeight: 700, marginBottom: 8 }}>Câu hỏi hôm nay:</div>
                <div style={{ fontSize: '0.9rem', fontWeight: 600, fontStyle: 'italic' }}>"Điều gì làm bạn cảm thấy biết ơn trong 24 giờ qua?"</div>
              </div>
            </AnimatedSection>

            {/* Recent Entries */}
            <AnimatedSection variants={fromLeft} delay={0.35}>
              <div className="fp-card">
                <div className="fp-card-header">
                   <span>📔 Nhật ký gần đây</span>
                   <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)' }}>Tháng 3</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                   {recentEntries.map((entry, i) => {
                     const moodObj = moodOptions.find(m => m.id === entry.moodId);
                     return (
                       <div key={i} style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: 12, borderLeft: `3px solid ${moodObj.color}` }}>
                         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                           <span style={{ fontSize: '1.2rem' }}>{moodObj.emoji}</span>
                           <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>{entry.date}</span>
                         </div>
                         <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)', margin: '0 0 8px 0', lineHeight: 1.5 }}>
                           "{entry.text}"
                         </p>
                         <div style={{ display: 'flex', gap: 6 }}>
                           {entry.insights.map((ins, j) => (
                             <span key={j} style={{ background: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: 10, fontSize: '0.55rem', color: 'rgba(255,255,255,0.5)' }}>#{ins}</span>
                           ))}
                         </div>
                       </div>
                     );
                   })}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* ====== CENTER COLUMN: Journal Entry ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
            <MorphImage src={heroImg} alt="MoodWell Scene" glowColor="rgba(16,185,129,0.15)" />

            <AnimatedSection variants={fromBottom} delay={0.4} style={{ width: '100%' }}>
              <div className="fp-card" style={{ padding: 24 }}>
                <div style={{ textAlign: 'center', marginBottom: 20 }}>
                  <h3 style={{ margin: '0 0 16px 0', fontSize: '1.2rem' }}>Bạn đang cảm thấy thế nào?</h3>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
                    {moodOptions.map(m => (
                      <motion.button
                        key={m.id}
                        onClick={() => setSelectedMood(m.id)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        style={{
                          width: 48, height: 48, borderRadius: '50%', border: 'none', cursor: 'pointer', fontSize: '1.6rem',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          background: selectedMood === m.id ? m.glow : 'rgba(255,255,255,0.03)',
                          border: selectedMood === m.id ? `2px solid ${m.color}` : '2px solid transparent',
                          transition: 'all 0.2s', filter: selectedMood === m.id ? 'none' : 'grayscale(60%) opacity(0.5)'
                        }}
                      >
                        {m.emoji}
                      </motion.button>
                    ))}
                  </div>
                  <div style={{ marginTop: 12, fontSize: '0.85rem', fontWeight: 700, color: activeMood.color }}>
                    {activeMood.label}
                  </div>
                </div>

                <textarea
                  value={journalText}
                  onChange={(e) => setJournalText(e.target.value)}
                  placeholder="Kể cho AI nghe điều gì đang làm bạn bận tâm hôm nay..."
                  style={{
                    width: '100%', height: 120, background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: 12, padding: '16px', color: '#fff', fontSize: '0.8rem', resize: 'none',
                    lineHeight: 1.6, fontFamily: 'inherit', outline: 'none'
                  }}
                />
                
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
                  <button style={{ 
                    padding: '10px 24px', borderRadius: 10, background: 'linear-gradient(135deg, #10b981, #3b82f6)',
                    color: '#fff', border: 'none', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer',
                    boxShadow: '0 8px 24px rgba(16,185,129,0.2)'
                  }}>Ghi nhận & Phân tích</button>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* ====== RIGHT COLUMN: Insights & Trends ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* AI Insights */}
            <AnimatedSection variants={fromRight} delay={0.2}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>🧠 Trí tuệ thấu cảm (AI)</span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                   <div style={{ position: 'relative', width: 64, height: 64 }}>
                     <svg width="64" height="64" style={{ transform: 'rotate(-90deg)' }}>
                       <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                       <motion.circle cx="32" cy="32" r="28" fill="none" stroke="#10b981" strokeWidth="6"
                         strokeLinecap="round" strokeDasharray={2*Math.PI*28}
                         initial={{ strokeDashoffset: 2*Math.PI*28 }}
                         animate={{ strokeDashoffset: (2*Math.PI*28) * (1 - aiTherapist.sentimentScore/100) }}
                         transition={{ duration: 1.5, ease: 'easeOut' }}
                       />
                     </svg>
                     <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                       <span style={{ fontSize: '1rem', fontWeight: 800 }}>{aiTherapist.sentimentScore}</span>
                       <span style={{ fontSize: '0.5rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Tích cực</span>
                     </div>
                   </div>
                   <div style={{ flex: 1, fontSize: '0.75rem', lineHeight: 1.6, color: 'rgba(255,255,255,0.7)' }}>
                     {aiTherapist.analysis}
                   </div>
                </div>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 12 }}>
                  <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#34d399', textTransform: 'uppercase', letterSpacing: 1 }}>AI Gợi ý cho bạn</span>
                  <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {aiTherapist.tips.map((t, idx) => (
                      <div key={idx} style={{ display: 'flex', gap: 10, alignItems: 'center', background: 'rgba(255,255,255,0.02)', padding: '8px', borderRadius: 8 }}>
                         <span style={{ fontSize: '1.2rem' }}>{t.icon}</span>
                         <span style={{ fontSize: '0.75rem', color: '#fff' }}>{t.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Weekly Trend Chart */}
            <AnimatedSection variants={fromRight} delay={0.4}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>📈 Xu hướng cảm xúc (7 ngày)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: 100, marginTop: 10, paddingBottom: 10, borderBottom: '1px dotted rgba(255,255,255,0.1)' }}>
                  {weeklyMoodTrend.map((d, i) => {
                     const heightPct = d.score;
                     return (
                      <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 24 }}>
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: `${heightPct}%`, opacity: 1 }}
                          transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                          style={{ width: '100%', borderRadius: 12, background: d.color, minHeight: 4, position: 'relative' }}
                        >
                          <div style={{ position: 'absolute', top: -18, left: '50%', transform: 'translateX(-50%)', fontSize: '0.5rem', fontWeight: 700, opacity: 0.5 }}>{d.score}</div>
                        </motion.div>
                        <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>{d.day}</span>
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
