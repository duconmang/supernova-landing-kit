import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AnimatedSection, MorphImage, fromLeft, fromRight, fromTop, fromBottom, scaleUp } from '../animations';
import heroImg from '../assets/heroes/budgetwise.png';
import {
  userProfile, accountSummary, monthlyBudget, recentTransactions,
  savingsGoals, weeklySpending, insights, accountCards, spendingByCategory,
} from '../data/budgetwise-data';

/* ===== Helper: Format VND ===== */
function fmtVND(n) {
  const abs = Math.abs(n);
  if (abs >= 1000000) return `${(abs / 1000000).toFixed(1)}M₫`;
  if (abs >= 1000) return `${(abs / 1000).toFixed(0)}K₫`;
  return `${abs}₫`;
}
function fmtFull(n) {
  return new Intl.NumberFormat('vi-VN').format(Math.abs(n)) + '₫';
}

/* ===== Mini spending chart ===== */
function SpendingChart({ data }) {
  const max = Math.max(...data.map(d => d.amount), 1);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 60 }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: `${(d.amount / max) * 42 + 6}px` }}
            transition={{ duration: 0.6, delay: 0.7 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: '100%', borderRadius: 4,
              background: 'linear-gradient(180deg, #22c55e, rgba(34,197,94,0.4))',
            }}
          />
          <span style={{ fontSize: '0.5rem', color: 'rgba(255,255,255,0.3)', fontWeight: 600 }}>{d.day}</span>
        </div>
      ))}
    </div>
  );
}

/* ===== Donut-style segment bar (horizontal) ===== */
function CategoryBar({ categories }) {
  const total = categories.reduce((s, c) => s + c.pct, 0);
  return (
    <div style={{ display: 'flex', height: 8, borderRadius: 4, overflow: 'hidden', gap: 2 }}>
      {categories.map((c, i) => (
        <motion.div
          key={i}
          initial={{ width: 0 }}
          animate={{ width: `${c.pct}%` }}
          transition={{ duration: 0.8, delay: 0.6 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          style={{ background: c.color, borderRadius: 2 }}
        />
      ))}
    </div>
  );
}

export default function BudgetWise() {
  const [txTab, setTxTab] = useState('all');
  const filteredTx = txTab === 'all'
    ? recentTransactions.slice(0, 6)
    : txTab === 'income'
      ? recentTransactions.filter(t => t.amount > 0).slice(0, 6)
      : recentTransactions.filter(t => t.amount < 0).slice(0, 6);
  const budgetPct = Math.round((monthlyBudget.spent / monthlyBudget.total) * 100);

  return (
    <div className="page-wrapper" style={{ background: '#040907' }}>
      <div className="bg-noise" />
      <div className="bg-gradient">
        <div className="bg-orb" style={{ width: 500, height: 500, background: 'rgba(34,197,94,0.08)', top: '-10%', left: '40%' }} />
        <div className="bg-orb" style={{ width: 400, height: 400, background: 'rgba(16,185,129,0.05)', bottom: '5%', left: '-5%', animationDelay: '-9s' }} />
      </div>

      <div className="page-content" style={{ padding: '20px 40px' }}>
        {/* === NAV === */}
        <AnimatedSection variants={fromTop} delay={0}>
          <nav className="nav">
            <div className="nav-brand">
              <div className="nav-icon" style={{ background: 'linear-gradient(135deg, #22c55e, #10b981)' }}>💰</div>
              <span className="nav-name">BudgetWise</span>
            </div>
            <ul className="nav-links">
              <li><a href="#">Tổng quan</a></li>
              <li><a href="#">Ngân sách</a></li>
              <li><a href="#">Tiết kiệm</a></li>
              <li><a href="#">Báo cáo</a></li>
            </ul>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)' }}>👋 Chào {userProfile.name}</span>
              <button className="nav-cta" style={{ background: 'linear-gradient(135deg, #22c55e, #10b981)', color: '#fff' }}>+ Thêm giao dịch</button>
            </div>
          </nav>
        </AnimatedSection>

        {/* === MAIN 3-COLUMN LAYOUT === */}
        <div className="hero-section" style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr 1fr', gap: 24, alignItems: 'start' }}>

          {/* ====== LEFT COLUMN ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Hero text + balance card */}
            <AnimatedSection variants={fromLeft} delay={0.1}>
              <div className="badge" style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', color: '#4ade80', marginBottom: 12 }}>
                💚 Smart Finance AI
              </div>
              <h1 className="hero-title" style={{ fontSize: '2.4rem', marginBottom: 10 }}>
                Tiền bạc<br />
                <span style={{ background: 'linear-gradient(135deg, #22c55e, #10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>thông minh</span>
              </h1>
              <p className="hero-desc" style={{ fontSize: '0.85rem', maxWidth: 340, marginBottom: 0 }}>
                Theo dõi chi tiêu, lập ngân sách, đạt mục tiêu tài chính với AI advisor cá nhân.
              </p>
            </AnimatedSection>

            {/* Total balance card */}
            <AnimatedSection variants={fromLeft} delay={0.22}>
              <div className="fp-card" style={{ borderColor: 'rgba(34,197,94,0.12)' }}>
                <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>💳 Tổng số dư</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <motion.div
                    style={{ fontSize: '1.5rem', fontWeight: 800 }}
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {fmtFull(accountSummary.totalBalance)}
                  </motion.div>
                  <span style={{ fontSize: '0.65rem', fontWeight: 600, color: '#4ade80', background: 'rgba(34,197,94,0.1)', padding: '3px 10px', borderRadius: 8 }}>↑ {accountSummary.balanceChange}%</span>
                </div>
                {/* Income / Expense mini row */}
                <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                  <div style={{ flex: 1, background: 'rgba(34,197,94,0.06)', borderRadius: 10, padding: '8px 12px' }}>
                    <div style={{ fontSize: '0.52rem', color: 'rgba(255,255,255,0.35)', marginBottom: 2 }}>📈 Thu nhập</div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#4ade80' }}>+{fmtVND(accountSummary.income)}</div>
                  </div>
                  <div style={{ flex: 1, background: 'rgba(239,68,68,0.05)', borderRadius: 10, padding: '8px 12px' }}>
                    <div style={{ fontSize: '0.52rem', color: 'rgba(255,255,255,0.35)', marginBottom: 2 }}>📉 Chi tiêu</div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#f87171' }}>-{fmtVND(accountSummary.expense)}</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Bank cards */}
            <AnimatedSection variants={fromLeft} delay={0.32}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>🏦 Tài khoản</span>
                </div>
                {accountCards.map((card, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 12,
                    background: `${card.color}08`, marginBottom: i < accountCards.length - 1 ? 6 : 0,
                    border: `1px solid ${card.color}15`,
                  }}>
                    <div style={{
                      width: 36, height: 24, borderRadius: 6, background: `linear-gradient(135deg, ${card.color}, ${card.color}80)`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.55rem', fontWeight: 700, color: '#fff',
                    }}>₫</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.72rem', fontWeight: 600 }}>{card.bank}</div>
                      <div style={{ fontSize: '0.52rem', color: 'rgba(255,255,255,0.3)' }}>{card.number} · {card.type}</div>
                    </div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: card.color }}>{fmtVND(card.balance)}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* AI Insights */}
            <AnimatedSection variants={fromLeft} delay={0.42}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>🤖 AI Insights</span>
                </div>
                {insights.map((ins, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'flex-start', gap: 10, padding: '8px 10px', borderRadius: 10,
                    background: ins.type === 'warning' ? 'rgba(245,158,11,0.04)' : ins.type === 'success' ? 'rgba(34,197,94,0.04)' : 'rgba(99,102,241,0.04)',
                    marginBottom: i < insights.length - 1 ? 6 : 0,
                  }}>
                    <span style={{ fontSize: '1rem', flexShrink: 0 }}>{ins.icon}</span>
                    <div>
                      <div style={{ fontSize: '0.68rem', fontWeight: 600, marginBottom: 1 }}>{ins.title}</div>
                      <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.35)', lineHeight: 1.4 }}>{ins.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* ====== CENTER COLUMN — Image + Budget + Transactions ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
            {/* Hero Image */}
            <MorphImage src={heroImg} alt="BudgetWise" glowColor="rgba(34,197,94,0.3)" />

            {/* CTA */}
            <AnimatedSection variants={fromBottom} delay={0.4} style={{ width: '100%' }}>
              <div style={{ display: 'flex', gap: 10 }}>
                <button className="btn-primary" style={{ flex: 1, background: 'linear-gradient(135deg, #22c55e, #10b981)', boxShadow: '0 6px 28px rgba(34,197,94,0.2)', padding: '13px 0', textAlign: 'center' }}>
                  💰 Bắt đầu miễn phí
                </button>
                <button className="btn-secondary" style={{ flex: 1, padding: '13px 0', textAlign: 'center' }}>
                  📊 Xem báo cáo
                </button>
              </div>
            </AnimatedSection>

            {/* Transactions list */}
            <AnimatedSection variants={fromBottom} delay={0.5} style={{ width: '100%' }}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>📝 Giao dịch gần đây</span>
                </div>
                {/* Filter tabs */}
                <div style={{ display: 'flex', gap: 4, marginBottom: 10 }}>
                  {[
                    { key: 'all', label: 'Tất cả' },
                    { key: 'income', label: '📈 Thu' },
                    { key: 'expense', label: '📉 Chi' },
                  ].map(t => (
                    <button key={t.key} onClick={() => setTxTab(t.key)} style={{
                      padding: '5px 14px', borderRadius: 8, border: 'none', fontSize: '0.6rem', fontWeight: 600,
                      background: txTab === t.key ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.03)',
                      color: txTab === t.key ? '#4ade80' : 'rgba(255,255,255,0.4)',
                      cursor: 'pointer', transition: 'all 0.2s',
                    }}>{t.label}</button>
                  ))}
                </div>
                {/* Transaction items */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {filteredTx.map((tx) => (
                    <div key={tx.id} style={{
                      display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 10,
                      background: 'rgba(255,255,255,0.02)', transition: 'background 0.2s',
                    }}>
                      <span style={{ fontSize: '1.1rem' }}>{tx.icon}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: '0.72rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tx.name}</div>
                        <div style={{ fontSize: '0.52rem', color: 'rgba(255,255,255,0.3)' }}>{tx.date} · {tx.method}</div>
                      </div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: tx.amount >= 0 ? '#4ade80' : '#f87171', flexShrink: 0 }}>
                        {tx.amount >= 0 ? '+' : '-'}{fmtFull(tx.amount)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* ====== RIGHT COLUMN ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Monthly budget */}
            <AnimatedSection variants={fromRight} delay={0.2}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>🎯 Ngân sách tháng 3</span>
                  <span style={{ fontSize: '0.58rem', fontWeight: 700, color: budgetPct > 80 ? '#f87171' : '#4ade80' }}>{budgetPct}%</span>
                </div>
                {/* Budget overall bar */}
                <div style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.55rem', marginBottom: 4 }}>
                    <span style={{ color: 'rgba(255,255,255,0.4)' }}>Đã chi: {fmtVND(monthlyBudget.spent)}</span>
                    <span style={{ color: 'rgba(255,255,255,0.4)' }}>Còn: {fmtVND(monthlyBudget.remaining)}</span>
                  </div>
                  <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${budgetPct}%` }}
                      transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      style={{ height: '100%', borderRadius: 3, background: budgetPct > 80 ? 'linear-gradient(90deg, #22c55e, #f97316, #ef4444)' : 'linear-gradient(90deg, #22c55e, #10b981)' }}
                    />
                  </div>
                </div>
                {/* Per-category */}
                {monthlyBudget.categories.map((cat, i) => {
                  const catPct = Math.round((cat.spent / cat.budget) * 100);
                  return (
                    <div key={i} style={{ marginBottom: 8 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                        <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.5)' }}>{cat.icon} {cat.name}</span>
                        <span style={{ fontSize: '0.52rem', color: catPct > 90 ? '#f87171' : 'rgba(255,255,255,0.3)' }}>{fmtVND(cat.spent)} / {fmtVND(cat.budget)}</span>
                      </div>
                      <div style={{ height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(catPct, 100)}%` }}
                          transition={{ duration: 0.7, delay: 0.6 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                          style={{ height: '100%', borderRadius: 2, background: catPct > 90 ? '#ef4444' : cat.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </AnimatedSection>

            {/* Spending by category bar */}
            <AnimatedSection variants={fromRight} delay={0.35}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>📊 Phân bổ chi tiêu</span>
                </div>
                <CategoryBar categories={spendingByCategory} />
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
                  {spendingByCategory.map((c, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <div style={{ width: 8, height: 8, borderRadius: 2, background: c.color }} />
                      <span style={{ fontSize: '0.52rem', color: 'rgba(255,255,255,0.4)' }}>{c.name} {c.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* Savings goals */}
            <AnimatedSection variants={fromRight} delay={0.42}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>🎯 Mục tiêu tiết kiệm</span>
                </div>
                {savingsGoals.map((g, i) => {
                  const pct = Math.round((g.saved / g.target) * 100);
                  return (
                    <div key={i} style={{ marginBottom: i < savingsGoals.length - 1 ? 12 : 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ fontSize: '0.9rem' }}>{g.icon}</span>
                          <div>
                            <div style={{ fontSize: '0.68rem', fontWeight: 600 }}>{g.name}</div>
                            <div style={{ fontSize: '0.5rem', color: 'rgba(255,255,255,0.3)' }}>Deadline: {g.deadline}</div>
                          </div>
                        </div>
                        <span style={{ fontSize: '0.6rem', fontWeight: 700, color: g.color }}>{pct}%</span>
                      </div>
                      <div style={{ height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.9, delay: 0.7 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                          style={{ height: '100%', borderRadius: 3, background: `linear-gradient(90deg, ${g.color}, ${g.color}80)` }}
                        />
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 3 }}>
                        <span style={{ fontSize: '0.5rem', color: 'rgba(255,255,255,0.3)' }}>{fmtVND(g.saved)}</span>
                        <span style={{ fontSize: '0.5rem', color: 'rgba(255,255,255,0.3)' }}>{fmtVND(g.target)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </AnimatedSection>

            {/* Weekly spending chart */}
            <AnimatedSection variants={fromRight} delay={0.52}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>📈 Chi tiêu tuần này</span>
                  <span style={{ fontSize: '0.58rem', fontWeight: 700, color: '#4ade80' }}>{fmtVND(weeklySpending.reduce((s, d) => s + d.amount, 0))}</span>
                </div>
                <SpendingChart data={weeklySpending} />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>

      <Link to="/" className="back-link">← Quay lại</Link>
    </div>
  );
}
