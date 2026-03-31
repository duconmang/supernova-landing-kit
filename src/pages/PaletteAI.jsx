import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedSection, MorphImage, fromLeft, fromRight, fromTop, fromBottom } from '../animations';
import heroImg from '../assets/heroes/paletteai.png';
import {
  userProfile, currentPalette, currentShades, recentPalettes, wcagContrast, cssCodeSnippet
} from '../data/paletteai-data';

export default function PaletteAI() {
  const [copiedColor, setCopiedColor] = useState(null);

  const handleCopy = (hex) => {
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 1500);
  };

  return (
    <div className="page-wrapper" style={{ background: '#0a0510' }}>
      <div className="bg-noise" />
      <div className="bg-gradient">
        <div className="bg-orb" style={{ width: 600, height: 600, background: 'rgba(236,72,153,0.08)', top: '15%', left: '20%' }} />
        <div className="bg-orb" style={{ width: 400, height: 400, background: 'rgba(139,92,246,0.06)', bottom: '-10%', right: '15%', animationDelay: '-4s' }} />
      </div>

      <div className="page-content" style={{ padding: '20px 40px' }}>
        {/* === NAV === */}
        <AnimatedSection variants={fromTop} delay={0}>
          <nav className="nav">
            <div className="nav-brand">
              <div className="nav-icon" style={{ background: 'linear-gradient(135deg, #ec4899, #8b5cf6)' }}>🎨</div>
              <span className="nav-name">PaletteAI</span>
            </div>
            <ul className="nav-links">
              <li><a href="#">Trình tạo</a></li>
              <li><a href="#">Khám phá</a></li>
              <li><a href="#">Thư viện</a></li>
              <li><a href="#">API</a></li>
            </ul>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>👑 {userProfile.plan} Plan</span>
              <button className="nav-cta" style={{ background: 'linear-gradient(135deg, #ec4899, #8b5cf6)', color: '#fff' }}>Gói thiết kế</button>
            </div>
          </nav>
        </AnimatedSection>

        {/* === MAIN 3-COLUMN LAYOUT === */}
        <div className="hero-section" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr', gap: 24, alignItems: 'start' }}>

          {/* ====== LEFT COLUMN: Branding & Recent ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <AnimatedSection variants={fromLeft} delay={0.1}>
              <div className="badge" style={{ background: 'rgba(236,72,153,0.1)', border: '1px solid rgba(236,72,153,0.2)', color: '#f472b6', marginBottom: 12 }}>✨ AI Color Generator</div>
              <h1 className="hero-title" style={{ fontSize: '2.4rem', marginBottom: 10 }}>
                Sắc màu<br />
                <span style={{ background: 'linear-gradient(135deg, #ec4899, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>hoàn hảo</span>
              </h1>
              <p className="hero-desc" style={{ fontSize: '0.85rem', maxWidth: 340, marginBottom: 0 }}>
                Upload ảnh hoặc nhập dòng text, AI sẽ trích xuất và phối màu chuẩn mực cho UI của bạn.
              </p>
            </AnimatedSection>

            {/* Input Prompt */}
            <AnimatedSection variants={fromLeft} delay={0.25}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>🪄 Nhập ý tưởng</span>
                </div>
                <textarea 
                  rows="3" 
                  defaultValue={currentPalette.prompt}
                  style={{ 
                    width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 10, padding: '10px', color: '#fff', fontSize: '0.75rem', resize: 'none',
                    fontFamily: 'inherit', outline: 'none'
                  }}
                />
                <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
                  <button style={{ flex: 1, padding: '10px 0', background: 'linear-gradient(135deg, #ec4899, #8b5cf6)', color: '#fff', border: 'none', borderRadius: 8, fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>✨ Tạo Palette</button>
                  <button style={{ padding: '10px 14px', background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: '1rem', cursor: 'pointer' }}>📸</button>
                </div>
              </div>
            </AnimatedSection>

            {/* Recent History */}
            <AnimatedSection variants={fromLeft} delay={0.35}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>📚 Lịch sử gần đây</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {recentPalettes.map((p, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 0' }}>
                      <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>{p.name}</span>
                      <div style={{ display: 'flex', gap: 4 }}>
                        {p.colors.map((c, j) => (
                          <div key={j} style={{ width: 14, height: 14, borderRadius: '50%', background: c }} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* ====== CENTER COLUMN: Big Image & Color Blocks ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
            {/* The Extracted Image */}
            <div style={{ width: '100%', position: 'relative' }}>
               <MorphImage src={currentPalette.imageUrl} alt="Extracted Image" glowColor="rgba(236,72,153,0.3)" />
               <AnimatedSection variants={fromBottom} delay={0.4} style={{ position: 'absolute', bottom: -12, left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
                 <div style={{ padding: '6px 16px', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)', borderRadius: 20, border: '1px solid rgba(255,255,255,0.1)', fontSize: '0.65rem', fontWeight: 600, color: '#f472b6', whiteSpace: 'nowrap' }}>
                   Nguồn ảnh: Unsplash
                 </div>
               </AnimatedSection>
            </div>

            {/* Big Interactive Color Palette */}
            <AnimatedSection variants={fromBottom} delay={0.5} style={{ width: '100%', marginTop: 10 }}>
              <div style={{ display: 'flex', height: 140, borderRadius: 20, overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.05)' }}>
                {currentPalette.colors.map((c, i) => (
                  <motion.div 
                    key={c.id}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => handleCopy(c.hex)}
                    style={{
                      flex: 1, background: c.hex, position: 'relative', cursor: 'pointer',
                      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
                    }}
                    whileHover={{ flex: 1.3, transition: { duration: 0.3 } }}
                  >
                    <div style={{
                      position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', 
                      alignItems: 'center', justifyContent: 'space-between', padding: '16px 0',
                      opacity: 0, transition: 'opacity 0.2s'
                    }} className="color-hover-content">
                      <span style={{ fontSize: '1rem' }}>{c.locked ? '🔒' : '🔓'}</span>
                      <div style={{ textAlign: 'center' }}>
                         <div style={{ fontSize: '0.8rem', fontWeight: 900, textShadow: '0 2px 4px rgba(0,0,0,0.5)', letterSpacing: 1 }}>{c.hex}</div>
                         <div style={{ fontSize: '0.6rem', fontWeight: 600, textShadow: '0 2px 4px rgba(0,0,0,0.5)', opacity: 0.8 }}>{c.name}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                {/* CSS purely to reveal contents on hover */}
                <style>{`
                  .color-hover-content:hover { opacity: 1 !important; }
                `}</style>
              </div>
            </AnimatedSection>

            {/* Notification / Toolbar */}
            <AnimatedSection variants={fromBottom} delay={0.8} style={{ width: '100%', height: 30 }}>
              <AnimatePresence>
                {copiedColor && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                    style={{ textAlign: 'center', fontSize: '0.75rem', color: '#4ade80', fontWeight: 700 }}
                  >
                    ✨ Đã copy mã {copiedColor} vào Clipboard!
                  </motion.div>
                )}
              </AnimatePresence>
            </AnimatedSection>
          </div>

          {/* ====== RIGHT COLUMN: Tools & Export ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Tone Variations */}
            <AnimatedSection variants={fromRight} delay={0.2}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>🎨 Tông màu ({currentShades.primary})</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {currentShades.shades.map((s, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', width: 30 }}>{s.weight}</span>
                      <div style={{ height: 24, flex: 1, borderRadius: 6, background: s.hex, position: 'relative' }}>
                        {s.active && <div style={{ position: 'absolute', top: '50%', left: -8, transform: 'translateY(-50%)', width: 4, height: 12, background: '#fff', borderRadius: 2 }} />}
                      </div>
                      <span style={{ fontSize: '0.65rem', color: s.active ? '#fff' : 'rgba(255,255,255,0.6)', fontWeight: s.active ? 800 : 500 }}>{s.hex}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* Accessibility Check */}
            <AnimatedSection variants={fromRight} delay={0.35}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>👁️ WCAG Contrast </span>
                  <span style={{ fontSize: '0.65rem', color: '#4ade80', background: 'rgba(34,197,94,0.1)', padding: '2px 8px', borderRadius: 4, fontWeight: 700 }}>AA Pass</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', background: wcagContrast.background, borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)' }}>
                  <span style={{ color: wcagContrast.foreground, fontSize: '1.2rem', fontWeight: 800 }}>Màu văn bản mẫu</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
                  <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)' }}>Contrast Ratio: <span style={{ color: '#fff', fontWeight: 700 }}>{wcagContrast.ratio}</span></div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <div style={{ fontSize: '0.6rem', color: wcagContrast.largeFixed ? '#4ade80' : '#f87171' }}>{wcagContrast.largeFixed ? '✓' : '✗'} Text lớn</div>
                    <div style={{ fontSize: '0.6rem', color: wcagContrast.normalFixed ? '#4ade80' : '#f87171' }}>{wcagContrast.normalFixed ? '✓' : '✗'} Text nhỏ</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Code Export */}
            <AnimatedSection variants={fromRight} delay={0.5}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>💻 CSS Copy</span>
                </div>
                <pre style={{ 
                  margin: 0, padding: '12px', background: 'rgba(0,0,0,0.3)', borderRadius: 8,
                  fontSize: '0.65rem', fontFamily: 'monospace', color: '#a78bfa', overflowX: 'auto', border: '1px solid rgba(255,255,255,0.05)'
                }}>
                  {cssCodeSnippet}
                </pre>
                <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                  <button style={{ flex: 1, background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 6, color: '#fff', fontSize: '0.7rem', padding: '8px 0', cursor: 'pointer', fontWeight: 600 }}>Tải SVG</button>
                  <button style={{ flex: 1, background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 6, color: '#fff', fontSize: '0.7rem', padding: '8px 0', cursor: 'pointer', fontWeight: 600 }}>Tailwind</button>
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
