import { motion } from 'framer-motion';

export function MiniBarChart({ data, maxValue, accentColor = 'var(--color-primary, #ef4444)' }) {
  const max = maxValue || Math.max(...data.map(d => d.value), 1);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 70 }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: d.value > 0 ? `${(d.value / max) * 50 + 8}px` : 4 }}
            transition={{ duration: 0.6, delay: 0.8 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: '100%', borderRadius: 4, minHeight: 4,
              background: d.value > 0 ? `linear-gradient(180deg, ${accentColor}, ${accentColor}80)` : 'rgba(255,255,255,0.06)',
            }}
          />
          <span style={{ fontSize: '0.5rem', color: 'rgba(255,255,255,0.3)', fontWeight: 600 }}>{d.day}</span>
        </div>
      ))}
    </div>
  );
}

export function ProgressRing({ pct, size = 56, stroke = 4, color = 'var(--color-primary, #ef4444)' }) {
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
