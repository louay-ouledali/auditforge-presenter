import { motion } from 'framer-motion';
import React from 'react';
import type { ReactNode, ComponentType } from 'react';

const stagger = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.12, delayChildren: 0.2, duration: 0.5 } },
};

interface ServiceSlideProps {
  slideId: string;
  icon: ComponentType<{ size?: number }>;
  title: string;
  subtitle: string;
  color: string;
  colorVar: string;
  bullets: string[];
  keyStat?: string;
  diagram?: ReactNode;
}

export default function ServiceSlide({
  slideId, icon: Icon, title, subtitle, color, colorVar, bullets, keyStat, diagram,
}: ServiceSlideProps) {
  void slideId;

  const iconCls = colorVar === 'purple' ? 'service-header__icon--purple'
    : colorVar === 'emerald' ? 'service-header__icon--emerald'
    : colorVar === 'sky' ? 'service-header__icon--sky'
    : 'service-header__icon--yellow';

  const hasDiagram = Boolean(diagram);

  return (
    <div className="slide slide--service" style={{ background: 'transparent' }}>
      <div className={`slide__content service-slide__content${hasDiagram ? '' : ' service-slide__content--single'}`}>
        {/* Text Column */}
        <div className={`service-slide__main${hasDiagram ? '' : ' service-slide__main--single'}`}>
          {/* Header */}
          <motion.div className="service-header" custom={0} variants={stagger} initial="hidden" animate="visible" style={{ marginBottom: 0 }}>
            <div className={`service-header__icon ${iconCls}`}>
              <Icon size={32} />
            </div>
            <div className="service-header__text">
              <h2 style={{ color: '#fff' }}>{title}</h2>
              <p>{subtitle}</p>
            </div>
          </motion.div>

          {/* Bullets */}
          {bullets && bullets.length > 0 && (
            <motion.ul className="bullet-list" custom={1} variants={stagger} initial="hidden" animate="visible" style={{ margin: 0 }}>
              {bullets.map((b, i) => (
                <li key={i}>
                  <div className="bullet-icon" style={{ background: color, boxShadow: `0 0 8px ${color}80` }} />
                  <span dangerouslySetInnerHTML={{ __html: b }} />
                </li>
              ))}
            </motion.ul>
          )}

          {/* Key stat */}
          {keyStat && (
            <motion.div className="key-stat" custom={2} variants={stagger} initial="hidden" animate="visible"
              style={{
                borderColor: color, background: `${color}08`, color,
                width: '100%', borderLeft: `4px solid ${color}`,
                borderRadius: '0 12px 12px 0', padding: '24px 32px', margin: 0
              }}>
              {keyStat}
            </motion.div>
          )}
        </div>

        {/* Right Column: Diagram */}
        {hasDiagram && (
          <motion.div className="service-slide__diagram" custom={3} variants={stagger} initial="hidden" animate="visible"
            style={{ transformOrigin: 'center' }}>
            {diagram}
          </motion.div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   FLOW DIAGRAM — vertical numbered steps
   ══════════════════════════════════════════ */
export function FlowDiagram({ steps, color }: { steps: string[]; color: string }) {
  const isCompact = steps.length >= 5;
  const isDense = steps.length >= 6;
  const wrapperGap = isDense ? 10 : isCompact ? 12 : 16;
  const cardGap = isDense ? 10 : isCompact ? 12 : 16;
  const cardPadding = isDense ? '16px 16px' : isCompact ? '18px 18px' : '24px 20px';
  const badgeSize = isDense ? 36 : isCompact ? 40 : 48;
  const badgeRadius = isDense ? 10 : 12;
  const badgeFontSize = isDense ? 18 : isCompact ? 20 : 22;
  const textSize = isDense ? 16 : isCompact ? 17 : 18;
  const connectorHeight = isDense ? 16 : isCompact ? 20 : 40;
  const connectorWidth = isDense ? 3 : 4;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      maxWidth: 500,
      gap: wrapperGap,
      transform: isDense ? 'scale(0.9)' : undefined,
      transformOrigin: 'center top',
    }}>
      {steps.map((step, i) => (
        <React.Fragment key={i}>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + i * 0.15, duration: 0.5, type: 'spring' }}
            style={{
              flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: cardGap,
              padding: cardPadding, borderRadius: 16,
              background: 'rgba(10,10,10,0.8)', border: `1px solid rgba(28,28,28,0.8)`,
              boxShadow: `0 8px 32px rgba(0,0,0,0.4), inset 0 0 20px ${color}10`,
              position: 'relative',
              width: '100%'
            }}
          >
            {/* Number badge */}
            <div style={{
              width: badgeSize, height: badgeSize, borderRadius: badgeRadius,
              background: `${color}15`, border: `2px solid ${color}40`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: badgeFontSize, fontWeight: 800, color, fontFamily: 'var(--font-mono)',
              boxShadow: `0 0 20px ${color}30`
            }}>
              {i + 1}
            </div>
            {/* Step text */}
            <div style={{
              fontSize: textSize, fontWeight: 600, color: 'rgba(255,255,255,0.9)',
              textAlign: 'center', lineHeight: 1.3, fontFamily: 'var(--font-display)'
            }}>
              {step}
            </div>
            {/* Bottom Glow */}
            <div style={{
              position: 'absolute', bottom: 0, left: '20%', right: '20%', height: 2,
              background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
              opacity: 0.6
            }} />
          </motion.div>
          {/* Connector line */}
          {i < steps.length - 1 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: connectorHeight, opacity: 1 }}
              transition={{ delay: 0.35 + i * 0.15, duration: 0.4 }}
              style={{
                width: connectorWidth, background: `linear-gradient(180deg, ${color}30, ${color}80, ${color}30)`,
                borderRadius: 2, boxShadow: `0 0 12px ${color}50`
              }}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════
   LAYER DIAGRAM — stacked cards with left accent
   ══════════════════════════════════════════ */
export function LayerDiagram({ layers, color }: { layers: { label: string; desc: string }[]; color: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%', maxWidth: 800 }}>
      {layers.map((l, i) => (
        <motion.div
          key={i}
          style={{
            padding: '20px 24px', borderRadius: 16,
            background: 'rgba(17,17,17,0.7)',
            border: '1px solid rgba(28,28,28,0.8)',
            borderLeft: `6px solid ${color}`,
            position: 'relative',
            overflow: 'hidden',
            boxShadow: `0 12px 40px rgba(0,0,0,0.5)`,
          }}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + i * 0.15, duration: 0.5, type: 'spring' }}
          whileHover={{ scale: 1.02, x: 10, borderColor: `${color}50` }}
        >
          {/* Subtle gradient bg */}
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0, width: 200,
            background: `linear-gradient(to right, ${color}15, transparent)`,
            pointerEvents: 'none',
          }} />
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 24 }}>
            <div style={{
              width: 50, height: 50, borderRadius: 12, background: `${color}15`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: `1px solid ${color}30`, color, fontSize: 20, fontWeight: 800,
              fontFamily: 'var(--font-mono)'
            }}>
              L{i+1}
            </div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 700, color, lineHeight: 1.3, fontFamily: 'var(--font-display)' }}>{l.label}</div>
              <div style={{ fontSize: 16, color: 'rgba(255,255,255,0.7)', marginTop: 4, lineHeight: 1.5 }}>{l.desc}</div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════
   HUB-SPOKE DIAGRAM — center + orbiting nodes
   ══════════════════════════════════════════ */
export function HubSpoke({ center, spokes, color }: { center: string; spokes: string[]; color: string }) {
  const svgW = 800;
  const svgH = 460;
  const cx = svgW / 2;
  const cy = svgH / 2;
  const orbitR = 180;
  const centerR = 64;
  const spokeR = 48;

  return (
    <svg width={svgW} height={svgH} viewBox={`0 0 ${svgW} ${svgH}`}
      style={{ maxWidth: '100%', overflow: 'visible' }}>
      <defs>
        <radialGradient id={`hs-${center}`}>
          <stop offset="0%" stopColor={color} stopOpacity="0.15" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient glow */}
      <circle cx={cx} cy={cy} r={orbitR + 60} fill={`url(#hs-${center})`} />

      {/* Orbit ring (Animated) */}
      <motion.circle cx={cx} cy={cy} r={orbitR}
        fill="none" stroke={`${color}20`} strokeWidth={2} strokeDasharray="8 12"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        style={{ originX: '50%', originY: '50%' }}
      />

      {/* Spoke lines + nodes */}
      {spokes.map((s, i) => {
        const angle = (i / spokes.length) * Math.PI * 2 - Math.PI / 2;
        const sx = cx + Math.cos(angle) * orbitR;
        const sy = cy + Math.sin(angle) * orbitR;
        return (
          <motion.g key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.1, type: 'spring' }}
          >
            {/* Animated line drawing from center */}
            <motion.line x1={cx} y1={cy} x2={sx} y2={sy}
              stroke={`${color}30`} strokeWidth={2}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
            />
            {/* Node */}
            <circle cx={sx} cy={sy} r={spokeR}
              fill="rgba(17,17,17,0.95)" stroke={`${color}40`} strokeWidth={2}
              style={{ filter: `drop-shadow(0 0 12px ${color}20)` }}
            />
            <text x={sx} y={sy} textAnchor="middle" dominantBaseline="middle"
              fill="rgba(255,255,255,0.9)" fontSize={16} fontFamily="var(--font-display)" fontWeight={600}>
              {s}
            </text>
          </motion.g>
        );
      })}

      {/* Center hub */}
      <motion.g
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 12 }}
      >
        <circle cx={cx} cy={cy} r={centerR}
          fill="rgba(10,10,10,1)" stroke={color} strokeWidth={3}
          style={{ filter: `drop-shadow(0 0 24px ${color}60)` }}
        />
        <circle cx={cx} cy={cy} r={centerR - 10}
          fill="none" stroke={`${color}40`} strokeWidth={2} strokeDasharray="4 4"
          style={{ animation: 'spin-slow 20s linear infinite', transformOrigin: 'center' }}
        />
        <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle"
          fill={color} fontSize={18} fontFamily="var(--font-display)" fontWeight={800} letterSpacing={1}>
          {center}
        </text>
      </motion.g>
    </svg>
  );
}
