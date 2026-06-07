import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import auditforgeLogo from '../assets/auditforge_logo.png';

export interface NodeMapProps {
  activeNodeIndex: number;
  previousNodeIndex: number;
  /**
   * 'zooming-out' — mounts already zoomed into prevNode, animates out to full map
    * 'traveling'   — camera settles from overview toward the target node
    * 'paused'      — camera is paused on the target node preview, waiting for keypress
   * 'zooming'     — zooms into activeNode then fades out before slide appears
   * 'slide'       — currently showing the slide
   */
  phase: 'zooming-out' | 'traveling' | 'paused' | 'zooming' | 'slide';
  embedded?: boolean;
  isLogo?: boolean;
}

interface MapNode {
  id: string;
  label: string;
  x: number; // % of width
  y: number; // % of height
  size: 'center' | 'hub' | 'leaf';
  color: string;
  slideIndex: number;
  parentId?: string;
}

const NODES: MapNode[] = [
  // Sentinel (center)
  { id: 'sentinel',     label: 'Forge Sentinel',   x: 50, y: 50, size: 'center', color: '#FFE600', slideIndex: 22 },

  // Benchmark Studio cluster (top)
  { id: 'benchmark',    label: 'Benchmark Studio',  x: 50, y: 16, size: 'hub',    color: '#A78BFA', slideIndex: 9 },
  { id: 'smart-import', label: 'Smart Import',      x: 24, y: 10, size: 'leaf',   color: '#C4B5FD', slideIndex: 10, parentId: 'benchmark' },
  { id: 'cmd-gen',      label: 'Command Gen',       x: 75, y: 25, size: 'leaf',   color: '#C4B5FD', slideIndex: 11, parentId: 'benchmark' },
  { id: 'copilot',      label: 'Forge Copilot',     x: 76, y: 10, size: 'leaf',   color: '#F59E0B', slideIndex: 12, parentId: 'benchmark' },
  { id: 'quality',      label: 'Quality System',    x: 25, y: 25, size: 'leaf',   color: '#A78BFA', slideIndex: 13, parentId: 'benchmark' },

  // Mission Control cluster (bottom-left)
  { id: 'mission',      label: 'Mission Control',   x: 21, y: 66, size: 'hub',    color: '#34D399', slideIndex: 15 },
  { id: 'discovery',    label: 'Discovery',         x: 10, y: 60, size: 'leaf',   color: '#F97316', slideIndex: 16, parentId: 'mission' },
  { id: 'scan-engine',  label: 'Scan Engine',       x: 12, y: 80, size: 'leaf',   color: '#34D399', slideIndex: 17, parentId: 'mission' },
  { id: 'connect',      label: 'Connect',           x: 27, y: 86, size: 'leaf',   color: '#FBBF24', slideIndex: 18, parentId: 'mission' },
  { id: 'lens',         label: 'Forge Lens',        x: 37, y: 68, size: 'leaf',   color: '#8B5CF6', slideIndex: 20, parentId: 'mission' },
  { id: 'trail',        label: 'Trail',             x: 32, y: 48, size: 'leaf',   color: '#2DD4BF', slideIndex: 19, parentId: 'mission' },

  // Report Studio cluster (bottom-right)
  { id: 'report',       label: 'Report Studio',     x: 79, y: 66, size: 'hub',    color: '#38BDF8', slideIndex: 23 },
  { id: 'insights',     label: 'Insights',          x: 90, y: 52, size: 'leaf',   color: '#22D3EE', slideIndex: 24, parentId: 'report' },
  { id: 'resolve',      label: 'Resolve',           x: 90, y: 77, size: 'leaf',   color: '#34D399', slideIndex: 25, parentId: 'report' },

  // Independent hubs
  { id: 'sustainer',   label: 'Sustainer',          x: 86, y: 38, size: 'hub',    color: '#6366F1', slideIndex: 28 },
  { id: 'gatekeeper',   label: 'Gatekeeper',        x: 14, y: 38, size: 'hub',    color: '#EF4444', slideIndex: 29 },
  { id: 'cli',          label: 'Forge CLI',         x: 74, y: 84, size: 'hub',    color: '#A1A1AA', slideIndex: 27 },
];

const EDGES: [string, string][] = [
  ['sentinel', 'benchmark'],
  ['sentinel', 'mission'],
  ['sentinel', 'report'],
  ['sentinel', 'sustainer'],
  ['sentinel', 'gatekeeper'],
  ['sentinel', 'cli'],
  ['benchmark', 'smart-import'],
  ['benchmark', 'copilot'],
  ['benchmark', 'quality'],
  ['benchmark', 'cmd-gen'],
  ['mission', 'discovery'],
  ['mission', 'scan-engine'],
  ['mission', 'connect'],
  ['mission', 'lens'],
  ['mission', 'trail'],
  ['report', 'insights'],
  ['report', 'resolve'],
];

const RADII = { center: 22, hub: 13, leaf: 8 };
const ENTRY_SCALE = 4.6;
const PREVIEW_SCALE = 1.08;
const BACKDROP_PAD = 220;

const CLUSTERS = [
  { id: 'cluster-benchmark', x: 50, y: 18, rx: 270, ry: 150, color: '#7C5CFF' },
  { id: 'cluster-mission', x: 24, y: 66, rx: 235, ry: 165, color: '#1FBF89' },
  { id: 'cluster-report', x: 77, y: 67, rx: 235, ry: 165, color: '#259CFF' },
  { id: 'cluster-core', x: 50, y: 50, rx: 310, ry: 210, color: '#FFE600' },
];

// Deterministic star field (seeded LCG — always the same pattern)
function seededRand(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 0xFFFFFFFF;
  };
}
const _rng = seededRand(7);
const STARS = Array.from({ length: 200 }, () => ({
  cx:      _rng() * 100,
  cy:      _rng() * 100,
  r:       0.06 + _rng() * 0.16,
  opacity: 0.07 + _rng() * 0.28,
}));

export default function NodeMap({
  activeNodeIndex,
  previousNodeIndex,
  phase,
  embedded,
  isLogo,
}: NodeMapProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [viewport, setViewport] = useState(() => ({
    width: embedded ? 1000 : (typeof window !== 'undefined' ? window.innerWidth : 1920),
    height: embedded ? 560 : (typeof window !== 'undefined' ? window.innerHeight : 1080),
  }));

  useEffect(() => {
    if (embedded) {
      setViewport({ width: 1000, height: 560 });
      return;
    }

    const element = rootRef.current;
    if (!element) return;

    const updateViewport = () => {
      const rect = element.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      setViewport(prev => prev.width === width && prev.height === height ? prev : { width, height });
    };

    updateViewport();
    const observer = new ResizeObserver(updateViewport);
    observer.observe(element);
    window.addEventListener('resize', updateViewport);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateViewport);
    };
  }, [embedded]);

  // Dimensions
  const W = viewport.width;
  const H = viewport.height;

  const toOriginalSVG = (n: MapNode) => ({ x: (n.x / 100) * W, y: (n.y / 100) * H });

  const toSVG = (n: MapNode) => {
    const pos = isLogo ? { x: 50, y: 50 } : { x: n.x, y: n.y };
    return { x: (pos.x / 100) * W, y: (pos.y / 100) * H };
  };

  const nodeById   = new Map(NODES.map(n => [n.id, n]));
  const activeNode = NODES.find(n => n.slideIndex === activeNodeIndex);
  const prevNode   = NODES.find(n => n.slideIndex === previousNodeIndex);

  // Relationship helpers
  const isActive  = (n: MapNode) => n.slideIndex === activeNodeIndex;
  const isRelated = (n: MapNode) => {
    if (!activeNode) return false;
    return (
      n.id === activeNode.parentId ||
      n.parentId === activeNode.id ||
      (!!activeNode.parentId && n.parentId === activeNode.parentId) ||
      n.id === 'sentinel'
    );
  };

  // Camera math: pan so the node appears centred, origin at (0,0)
  const cameraFor = (n: MapNode | undefined, scale: number) => {
    if (!n) return { x: 0, y: 0, scale: 1 };
    const p = toSVG(n);
    return {
      x:     W / 2 - p.x * scale,
      y:     H / 2 - p.y * scale,
      scale,
    };
  };

  // SVG pan/zoom animation state
  const overviewCamera = { x: 0, y: 0, scale: 1, opacity: 1 };
  const previewCamera  = { ...cameraFor(activeNode, PREVIEW_SCALE), opacity: 1 };
  // Camera centred on the node we just left, at the same travel zoom — so the
  // pan starts from that node and goes straight to the next one (never via the
  // whole-map centre). Falls back to overview when there is no previous node.
  const departCamera   = prevNode ? { ...cameraFor(prevNode, PREVIEW_SCALE), opacity: 1 } : overviewCamera;
  const entryCamera    = { ...cameraFor(prevNode, ENTRY_SCALE), opacity: 1 };
  const exitCamera     = { ...cameraFor(activeNode, ENTRY_SCALE), opacity: 0 };

  // On mount with zooming-out, start already at prevNode zoom level
  const svgInitial = phase === 'zooming-out' && !isLogo
    ? entryCamera
    : overviewCamera;

  const svgAnimate = isLogo ? overviewCamera : phase === 'zooming-out'
    ? departCamera
    : phase === 'traveling' || phase === 'paused'
      ? previewCamera
      : exitCamera;

  const cameraDuration = phase === 'traveling' ? 0.9 : 1.08;
  const svgTransition = {
    x: { duration: cameraDuration, ease: [0.16, 1, 0.3, 1] as const },
    y: { duration: cameraDuration, ease: [0.16, 1, 0.3, 1] as const },
    scale: { duration: cameraDuration, ease: [0.16, 1, 0.3, 1] as const },
    opacity: { duration: 0.45, ease: 'easeInOut' as const },
  };

  // Render
  return (
    <motion.div
      ref={rootRef}
      style={
        embedded
          ? {
              position: 'relative',
              width: '100%',
              height: H,
              overflow: 'hidden',
              borderRadius: 12,
            }
          : {
              position: 'fixed',
              inset: 0,
              zIndex: isLogo ? 0 : 10,
              background: '#000000',
              overflow: 'hidden',
            }
      }
      initial={embedded ? undefined : { opacity: 0 }}
      animate={embedded ? undefined : { opacity: 1 }}
      exit={embedded   ? undefined : { opacity: 0 }}
      transition={{ duration: 0.28 }}
    >
      {/* ── Service name label (full-screen, hidden during final zoom-in) ── */}
      {!embedded && phase !== 'zooming' && !isLogo && (
        <motion.div
          key={`lbl-${activeNode?.id ?? 'none'}`}
          style={{
            position: 'absolute',
            top: '5.5vh',
            left: 0,
            right: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 5,
            zIndex: 3,
            pointerEvents: 'none',
          }}
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 3.5,
              textTransform: 'uppercase',
              color: activeNode?.color ?? '#FFE600',
              opacity: 0.75,
              fontFamily: 'var(--font-display)',
            }}
          >
            {activeNode ? 'Next Up' : 'AuditForge'}
          </div>
          <div
            style={{
              fontSize: 23,
              fontWeight: 800,
              fontFamily: 'var(--font-display)',
              color: '#ffffff',
              letterSpacing: -0.4,
              textShadow: `0 0 32px ${(activeNode?.color ?? '#FFE600')}50`,
            }}
          >
            {activeNode?.label ?? 'Overview'}
          </div>
        </motion.div>
      )}

      {/* ── Press → hint ── */}
      {!embedded && phase === 'paused' && !isLogo && (
        <motion.div
          style={{
            position: 'absolute',
            bottom: '7vh',
            left: '50%',
            translateX: '-50%',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'rgba(5, 5, 12, 0.88)',
            border: '1px solid rgba(255,255,255,0.07)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            padding: '9px 22px',
            borderRadius: 40,
            zIndex: 3,
            pointerEvents: 'none',
          }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span
            style={{
              color: 'rgba(255,255,255,0.78)',
              fontSize: 14,
              fontWeight: 500,
              letterSpacing: 0.2,
            }}
          >
            Press{' '}
            <kbd
              style={{
                display: 'inline-block',
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 5,
                padding: '2px 9px',
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                color: '#fff',
              }}
            >
              →
            </kbd>{' '}
            to enter
          </span>
        </motion.div>
      )}



      {/* ── Logo Reveal ── */}
      {isLogo && (
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 20,
          }}
        >
          {/* Shockwave */}
          <motion.div
            style={{
              position: 'absolute',
              left: '50%', top: '50%',
              width: 20, height: 20,
              marginLeft: -10, marginTop: -10,
              borderRadius: '50%',
              background: '#ffffff',
              boxShadow: '0 0 100px 60px rgba(255, 230, 0, 0.8)',
            }}
            initial={{ scale: 0, opacity: 1 }}
            animate={(phase === 'zooming' || phase === 'slide') ? { opacity: 0 } : { scale: [0, 80], opacity: [1, 0] }}
            transition={{ duration: 1.5, delay: (phase === 'zooming' || phase === 'slide') ? 0 : 1.1, ease: "easeOut" }}
          />
          {/* Logo */}
          {phase !== 'slide' && (
            <motion.img
              layoutId="auditforge-magic-logo"
              src={auditforgeLogo}
              alt="AuditForge"
              style={{ position: 'absolute', zIndex: 21, objectFit: 'contain', width: 550, left: '50%', top: '50%', x: '-50%', y: '-50%' }}
              initial={{ opacity: 0, filter: 'blur(20px) brightness(3)' }}
              animate={{ opacity: 1, filter: 'blur(0px) brightness(1)' }}
              transition={{ duration: 1.4, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
            />
          )}
        </motion.div>
      )}

      {/* ── SVG Map ── */}
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${W} ${H}`}
        style={{
          position: embedded ? 'relative' : 'absolute',
          inset: 0,
          transformOrigin: '0 0',
          overflow: 'visible',
          display: 'block',
        }}
      >
        <defs>
          <radialGradient id="nm-bg" cx="50%" cy="50%" r="65%">
            <stop offset="0%"   stopColor="#000000" />
            <stop offset="100%" stopColor="#000000" />
          </radialGradient>
          <radialGradient id="nm-vig" cx="50%" cy="50%" r="70%">
            <stop offset="50%"  stopColor="transparent" stopOpacity="0"    />
            <stop offset="100%" stopColor="#000000"     stopOpacity="0.55" />
          </radialGradient>
        </defs>

        {/* Background */}
        {!embedded && (
          <>
            <rect x={-BACKDROP_PAD} y={-BACKDROP_PAD} width={W + BACKDROP_PAD * 2} height={H + BACKDROP_PAD * 2} fill="url(#nm-bg)" />
            <rect x={-BACKDROP_PAD} y={-BACKDROP_PAD} width={W + BACKDROP_PAD * 2} height={H + BACKDROP_PAD * 2} fill="url(#nm-vig)" />
            <g opacity={0.28}>
              {Array.from({ length: 10 }).map((_, index) => {
                const y = ((index + 1) / 11) * H;
                return <line key={`grid-h-${index}`} x1={-BACKDROP_PAD} y1={y} x2={W + BACKDROP_PAD} y2={y} stroke="rgba(255,255,255,0.025)" strokeWidth={1} />;
              })}
              {Array.from({ length: 16 }).map((_, index) => {
                const x = ((index + 1) / 17) * W;
                return <line key={`grid-v-${index}`} x1={x} y1={-BACKDROP_PAD} x2={x} y2={H + BACKDROP_PAD} stroke="rgba(255,255,255,0.02)" strokeWidth={1} />;
              })}
            </g>
          </>
        )}
      </svg>

      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          transformOrigin: '0 0',
          pointerEvents: 'none',
        }}
        initial={embedded ? undefined : svgInitial}
        animate={embedded ? undefined : svgAnimate}
        transition={svgTransition}
      >
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${W} ${H}`}
          style={{ position: 'absolute', inset: 0, overflow: 'visible', display: 'block' }}
        >
        <defs>
          {NODES.map(n => (
            <radialGradient key={`gd-${n.id}`} id={`gd-${n.id}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%"   stopColor={n.color} stopOpacity="0.55" />
              <stop offset="100%" stopColor={n.color} stopOpacity="0"    />
            </radialGradient>
          ))}
          {CLUSTERS.map(cluster => (
            <radialGradient key={cluster.id} id={cluster.id} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={cluster.color} stopOpacity="0.16" />
              <stop offset="55%" stopColor={cluster.color} stopOpacity="0.06" />
              <stop offset="100%" stopColor={cluster.color} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>

        {CLUSTERS.map(cluster => (
          <ellipse
            key={`bg-${cluster.id}`}
            cx={(cluster.x / 100) * W}
            cy={(cluster.y / 100) * H}
            rx={embedded ? cluster.rx * 0.78 : cluster.rx}
            ry={embedded ? cluster.ry * 0.78 : cluster.ry}
            fill={`url(#${cluster.id})`}
          />
        ))}

        {/* Star field */}
        {STARS.map((s, i) => (
          <circle
            key={i}
            cx={(s.cx / 100) * W}
            cy={(s.cy / 100) * H}
            r={s.r * (embedded ? 1.6 : 1)}
            fill="white"
            opacity={s.opacity * (embedded ? 0.5 : 1)}
          />
        ))}

        {/* ── Edges ── */}
        {EDGES.map(([fromId, toId]) => {
          const from = nodeById.get(fromId);
          const to   = nodeById.get(toId);
          if (!from || !to) return null;
          const fp = toSVG(from);
          const tp = toSVG(to);

          const activeEdge  = isActive(from) || isActive(to);
          const relatedEdge = isRelated(from) || isRelated(to);

          const edx = tp.x - fp.x, edy = tp.y - fp.y;
          const elen = Math.sqrt(edx * edx + edy * edy) || 1;
          const ex = (fp.x + tp.x) / 2 - (edy / elen) * elen * 0.05;
          const ey = (fp.y + tp.y) / 2 + (edx / elen) * elen * 0.05;

          const stroke   = activeEdge  ? from.color
                         : relatedEdge ? from.color
                         : '#ffffff';
          const sWidth   = activeEdge  ? 1.8 : relatedEdge ? 1.05 : 0.5;
          const sOpacity = activeEdge  ? 0.75 : relatedEdge ? 0.28 : 0.07;

          const fpOrig = toOriginalSVG(from);
          const tpOrig = toOriginalSVG(to);
          const edxOrig = tpOrig.x - fpOrig.x, edyOrig = tpOrig.y - fpOrig.y;
          const elenOrig = Math.sqrt(edxOrig * edxOrig + edyOrig * edyOrig) || 1;
          const exOrig = (fpOrig.x + tpOrig.x) / 2 - (edyOrig / elenOrig) * elenOrig * 0.05;
          const eyOrig = (fpOrig.y + tpOrig.y) / 2 + (edxOrig / elenOrig) * elenOrig * 0.05;

          return (
            <g key={`e-${fromId}-${toId}`}>
              {(activeEdge || relatedEdge) && (
                <motion.path
                  fill="none"
                  stroke={stroke}
                  strokeWidth={sWidth * 3.2}
                  strokeOpacity={activeEdge ? 0.08 : 0.04}
                  strokeLinecap="round"
                  initial={{ d: `M ${fpOrig.x} ${fpOrig.y} Q ${exOrig} ${eyOrig} ${tpOrig.x} ${tpOrig.y}`, pathLength: 0, opacity: 0 }}
                  animate={{ d: `M ${fp.x} ${fp.y} Q ${ex} ${ey} ${tp.x} ${tp.y}`, pathLength: 1, opacity: isLogo ? 0 : 1 }}
                  transition={{ duration: isLogo ? 1.2 : 1.3, ease: isLogo ? "easeIn" : [0.16, 1, 0.3, 1] }}
                />
              )}
              <motion.path
                fill="none"
                stroke={stroke}
                strokeWidth={sWidth}
                strokeOpacity={sOpacity}
                strokeLinecap="round"
                strokeDasharray={activeEdge ? '0' : relatedEdge ? '4 6' : '3 12'}
                initial={{ d: `M ${fpOrig.x} ${fpOrig.y} Q ${exOrig} ${eyOrig} ${tpOrig.x} ${tpOrig.y}`, pathLength: 0, opacity: 0 }}
                animate={{ d: `M ${fp.x} ${fp.y} Q ${ex} ${ey} ${tp.x} ${tp.y}`, pathLength: 1, opacity: isLogo ? 0 : 1 }}
                transition={{ duration: isLogo ? 1.2 : 1.3, ease: isLogo ? "easeIn" : [0.16, 1, 0.3, 1] }}
              />
            </g>
          );
        })}

        {/* ── Glow halos ── */}
        {NODES.map(n => {
          const p       = toSVG(n);
          const origP   = toOriginalSVG(n);
          const r       = RADII[n.size];
          const active  = isActive(n);
          const glowR   = active         ? r * 7.5
                        : n.size === 'center' ? r * 5
                        : r * 3.5;
          const opacity = active ? 0.9 : n.size === 'center' ? 0.55 : 0.35;
          return (
            <motion.circle
              key={`halo-${n.id}`}
              fill={`url(#gd-${n.id})`}
              opacity={opacity}
              initial={{ cx: origP.x, cy: origP.y, r: 0 }}
              animate={{ cx: p.x, cy: p.y, r: isLogo ? 0 : glowR, opacity: isLogo ? 0 : opacity }}
              transition={{ duration: isLogo ? 1.2 : 1.1, ease: isLogo ? "easeIn" : [0.16, 1, 0.3, 1] }}
            />
          );
        })}

        {/* ── Pulse rings on active node ── */}
        {activeNode && [0, 1].map(i => {
          const p = toSVG(activeNode);
          const origP = toOriginalSVG(activeNode);
          const r = RADII[activeNode.size];
          return (
            <motion.circle
              key={`pulse-${activeNode.id}-${i}`}
              fill="none"
              stroke={activeNode.color}
              strokeWidth={i === 0 ? 1.5 : 1}
              initial={{ cx: origP.x, cy: origP.y, r: r + 3 + i * 4, opacity: 0.35 }}
              animate={{ cx: p.x, cy: p.y, r: isLogo ? 0 : [r + 3, r + 20 + i * 8], opacity: isLogo ? 0 : [0.5, 0] }}
              transition={{
                duration: isLogo ? 1.2 : 1.9,
                repeat: isLogo ? 0 : Infinity,
                ease: isLogo ? 'easeIn' : 'easeOut',
                delay: isLogo ? 0 : i * 0.6,
              }}
            />
          );
        })}

        {/* ── Active node orbital halo ── */}
        {activeNode && phase !== 'zooming' && (() => {
          const p = toSVG(activeNode);
          const origP = toOriginalSVG(activeNode);
          const r = RADII[activeNode.size] + 18;
          return (
            <motion.g
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 0.9, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.circle
                r={r}
                fill="none"
                stroke={`${activeNode.color}66`}
                strokeWidth={1.35}
                strokeDasharray="22 10 4 12"
                initial={{ cx: origP.x, cy: origP.y, opacity: 1 }}
                animate={{ cx: p.x, cy: p.y, rotate: isLogo ? 0 : 360, opacity: isLogo ? 0 : 1, r: isLogo ? 0 : r }}
                transition={{ duration: isLogo ? 1.2 : 18, ease: isLogo ? 'easeIn' : 'linear', repeat: isLogo ? 0 : Infinity }}
                style={{ originX: `${p.x}px`, originY: `${p.y}px` }}
              />
              <motion.circle
                r={r + 8}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth={0.9}
                strokeDasharray="2 10"
                initial={{ cx: origP.x, cy: origP.y, opacity: 1 }}
                animate={{ cx: p.x, cy: p.y, rotate: isLogo ? 0 : -360, opacity: isLogo ? 0 : 1, r: isLogo ? 0 : r + 8 }}
                transition={{ duration: isLogo ? 1.2 : 24, ease: isLogo ? 'easeIn' : 'linear', repeat: isLogo ? 0 : Infinity }}
                style={{ originX: `${p.x}px`, originY: `${p.y}px` }}
              />
            </motion.g>
          );
        })()}

        {/* ── Nodes ── */}
        {NODES.map(n => {
          const p       = toSVG(n);
          const origP   = toOriginalSVG(n);
          const r       = RADII[n.size];
          const active  = isActive(n);
          const related = isRelated(n);
          const dim     = !active && !related && !!activeNode;

          const fillOp   = active ? 1    : dim ? 0.07 : 0.20;
          const strokeOp = active ? 1    : dim ? 0.15 : 0.48;
          const extra    = active ? 3.5  : 0;
          const gPx      = active ? 18   : 5;
          const gAlpha   = active ? 'BB' : '44';
          const diamond = n.size === 'center' ? r + 16 : n.size === 'hub' ? r + 10 : r + 6;
          const sparkle = active ? diamond + 10 : n.size === 'hub' ? diamond + 5 : 0;

          return (
            <motion.g key={`nd-${n.id}`}>
              {diamond > 0 && (
                <motion.rect
                  width={diamond}
                  height={diamond}
                  rx={n.size === 'center' ? 3 : 2}
                  fill="none"
                  stroke={active ? 'rgba(255,255,255,0.72)' : `${n.color}${related ? '88' : '3A'}`}
                  strokeWidth={active ? 1.4 : 0.9}
                  strokeOpacity={active ? 1 : related ? 0.65 : 0.32}
                  transform={`rotate(45 ${p.x} ${p.y})`}
                  initial={{ x: origP.x - diamond / 2, y: origP.y - diamond / 2, scale: 0.8, opacity: 0 }}
                  animate={{ x: p.x - diamond / 2, y: p.y - diamond / 2, scale: isLogo ? 0 : 1, opacity: isLogo ? 0 : active ? 1 : related ? 0.9 : 0.75 }}
                  transition={{ duration: isLogo ? 1.2 : 0.8, ease: isLogo ? "easeIn" : [0.16, 1, 0.3, 1] }}
                />
              )}
              {sparkle > 0 && (
                <motion.g animate={{ opacity: isLogo ? 0 : 1 }} transition={{ duration: isLogo ? 1.0 : 0.8, ease: "easeIn" }}>
                  <motion.line initial={{ x1: origP.x - sparkle * 0.28, y1: origP.y - sparkle * 0.28, x2: origP.x - sparkle * 0.12, y2: origP.y - sparkle * 0.12 }} animate={{ x1: p.x - sparkle * 0.28, y1: p.y - sparkle * 0.28, x2: p.x - sparkle * 0.12, y2: p.y - sparkle * 0.12 }} stroke={`${n.color}AA`} strokeWidth={1.2} strokeLinecap="round" transition={{ duration: isLogo ? 1.2 : 0.8 }} />
                  <motion.line initial={{ x1: origP.x + sparkle * 0.12, y1: origP.y + sparkle * 0.12, x2: origP.x + sparkle * 0.28, y2: origP.y + sparkle * 0.28 }} animate={{ x1: p.x + sparkle * 0.12, y1: p.y + sparkle * 0.12, x2: p.x + sparkle * 0.28, y2: p.y + sparkle * 0.28 }} stroke={`${n.color}AA`} strokeWidth={1.2} strokeLinecap="round" transition={{ duration: isLogo ? 1.2 : 0.8 }} />
                  <motion.line initial={{ x1: origP.x - sparkle * 0.28, y1: origP.y + sparkle * 0.28, x2: origP.x - sparkle * 0.12, y2: origP.y + sparkle * 0.12 }} animate={{ x1: p.x - sparkle * 0.28, y1: p.y + sparkle * 0.28, x2: p.x - sparkle * 0.12, y2: p.y + sparkle * 0.12 }} stroke={`${n.color}AA`} strokeWidth={1.2} strokeLinecap="round" transition={{ duration: isLogo ? 1.2 : 0.8 }} />
                  <motion.line initial={{ x1: origP.x + sparkle * 0.12, y1: origP.y - sparkle * 0.12, x2: origP.x + sparkle * 0.28, y2: origP.y - sparkle * 0.28 }} animate={{ x1: p.x + sparkle * 0.12, y1: p.y - sparkle * 0.12, x2: p.x + sparkle * 0.28, y2: p.y - sparkle * 0.28 }} stroke={`${n.color}AA`} strokeWidth={1.2} strokeLinecap="round" transition={{ duration: isLogo ? 1.2 : 0.8 }} />
                </motion.g>
              )}
              <motion.circle
                fill={n.color}
                fillOpacity={fillOp}
                stroke={n.color}
                strokeOpacity={strokeOp}
                strokeWidth={active ? 2 : 1}
                style={{ filter: `drop-shadow(0 0 ${gPx}px ${n.color}${gAlpha})` }}
                initial={{ cx: origP.x, cy: origP.y, r: 0, opacity: 0 }}
                animate={{ cx: p.x, cy: p.y, r: isLogo ? 0 : r + extra, opacity: isLogo ? 0 : 1 }}
                transition={{
                  duration: isLogo ? 1.2 : undefined,
                  type: isLogo ? 'tween' : 'spring',
                  ease: isLogo ? 'easeIn' : undefined,
                  stiffness: isLogo ? undefined : 220,
                  damping: isLogo ? undefined : 24,
                }}
              />
              <motion.circle
                r={Math.max(2.5, r * 0.34)}
                fill={active ? '#FFFFFF' : 'rgba(255,255,255,0.92)'}
                opacity={active ? 0.95 : related ? 0.78 : 0.62}
                initial={{ cx: origP.x, cy: origP.y }}
                animate={{ cx: p.x, cy: p.y, opacity: isLogo ? 0 : active ? 0.95 : related ? 0.78 : 0.62 }}
                transition={{ duration: isLogo ? 1.2 : 0.8, ease: isLogo ? "easeIn" : [0.16, 1, 0.3, 1] }}
              />
              {n.size === 'center' && (
                <motion.circle
                  r={r * 0.43}
                  fill="none"
                  stroke="rgba(255,255,255,0.4)"
                  strokeWidth={1}
                  initial={{ cx: origP.x, cy: origP.y }}
                  animate={{ cx: p.x, cy: p.y, opacity: isLogo ? 0 : 1 }}
                  transition={{ duration: isLogo ? 1.2 : 0.8, ease: isLogo ? "easeIn" : [0.16, 1, 0.3, 1] }}
                />
              )}
            </motion.g>
          );
        })}

        {/* ── Labels ── */}
        {NODES.map(n => {
          const p       = toSVG(n);
          const origP   = toOriginalSVG(n);
          const r       = RADII[n.size];
          const active  = isActive(n);
          const related = isRelated(n);
          const show    = n.size !== 'leaf' || active || related;
          if (!show) return null;

          const fs      = n.size === 'center' ? 17 : n.size === 'hub' ? 13 : 11.5;
          const dy      = r + (n.size === 'center' ? 25 : 18);
          const labelFill = active ? '#ffffff' : related ? 'rgba(255,255,255,0.78)' : 'rgba(255,255,255,0.38)';
          const pillW   = n.label.length * (n.size === 'center' ? 9.8 : 7) + 14;
          const pillH   = fs + 8;

          return (
            <motion.g
              key={`lbl-${n.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.38 + NODES.indexOf(n) * 0.016 }}
            >
              <motion.rect
                width={pillW}
                height={pillH}
                rx={pillH / 2}
                fill="rgba(3,3,10,0.68)"
                initial={{ x: origP.x - pillW / 2, y: origP.y + dy - pillH / 2 - 0.5, opacity: 1 }}
                animate={{ x: p.x - pillW / 2, y: p.y + dy - pillH / 2 - 0.5, opacity: isLogo ? 0 : 1 }}
                transition={{ duration: isLogo ? 1.0 : 0.8, ease: isLogo ? "easeIn" : [0.16, 1, 0.3, 1] }}
              />
              <motion.text
                textAnchor="middle"
                dominantBaseline="middle"
                fill={labelFill}
                fontSize={fs}
                fontFamily="var(--font-display)"
                fontWeight={active ? 700 : 600}
                initial={{ x: origP.x, y: origP.y + dy, opacity: 1 }}
                animate={{ x: p.x, y: p.y + dy, opacity: isLogo ? 0 : 1 }}
                transition={{ duration: isLogo ? 1.0 : 0.8, ease: isLogo ? "easeIn" : [0.16, 1, 0.3, 1] }}
              >
                {n.label}
              </motion.text>
            </motion.g>
          );
        })}
        </svg>
      </motion.div>
    </motion.div>
  );
}

export { NODES };
