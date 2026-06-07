import { useEffect, useRef, useState } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import logo from '../../assets/auditforge_logo.png';
import { loadVideoBlob } from '../../videoCache';

/**
 * Mild zoom applied on top of `object-fit: contain`.
 *   1.0  = pure contain — full content, nothing cropped on the sides, only a
 *          thin natural margin top/bottom. Safe default; never clips side
 *          content. Raise above 1.0 to shrink the margins at the cost of
 *          cropping the left/right edges.
 */
const FILL_SCALE = 1.0;
const YELLOW = '#FFE600';

/* ── Wave geometry (viewBox 140 × 100, stretched to 140vw × 100vh) ──
 * A dark band wider than the screen with a wavy left and right edge. It sweeps
 * left→right: the right (leading) wave covers, then the left (trailing) wave
 * uncovers — one continuous forward motion, like a Canva wipe.            */
const FILL_PATH =
  'M 10 -2 C 16 20 4 35 10 50 C 16 65 4 80 10 102 ' +
  'L 130 102 C 124 80 136 65 130 50 C 124 35 136 20 130 -2 Z';
const RIGHT_EDGE = 'M 130 102 C 124 80 136 65 130 50 C 124 35 136 20 130 -2';
const LEFT_EDGE = 'M 10 -2 C 16 20 4 35 10 50 C 16 65 4 80 10 102';

// Band is 140vw wide; these x positions (as % of the band's own width) place it
// off-left, centred-covering, and off-right respectively.
const X_OFF_LEFT = '-100%'; //   right wave at the left screen edge → uncovered
const X_COVER = '-14.2857%'; //  band centred, both waves off-screen → full cover
const X_OFF_RIGHT = '71.4286%'; // left wave past the right screen edge → revealed

/**
 * Cinematic "enter the demo" transition — a yellow wave sweep.
 *
 * Timeline (≈1.7s, one-shot — cannot loop):
 *   1. sweep-in  — dark wave panel flows in from the left, led by a glowing
 *                  yellow wavy edge, until it covers the screen.
 *   2. beat      — the AuditForge logo does a single heartbeat with a synced
 *                  glow; the "LIVE DEMO" caption fades in.
 *   3. sweep-out — the panel flows off to the right (trailing yellow wave),
 *                  uncovering the video, which starts playing on the reveal.
 */
function DemoIntro({
  label,
  onReveal,
  onDone,
}: {
  label: string;
  onReveal: () => void;
  onDone: () => void;
}) {
  const band = useAnimationControls();
  const logoC = useAnimationControls();
  const stage = useAnimationControls();

  const section = (label.split('—')[0] || label).trim();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      // 1 — sweep the wave panel in to cover the screen
      await band.start({ x: X_COVER, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } });
      if (cancelled) return;

      // 2 — reveal the logo + caption, single heartbeat
      stage.start({ opacity: 1, transition: { duration: 0.24, ease: 'easeOut' } });
      await logoC.start({
        scale: [1, 1.1, 1, 1.06, 1],
        filter: [
          `drop-shadow(0 0 24px ${YELLOW}4d)`,
          `drop-shadow(0 0 70px ${YELLOW})`,
          `drop-shadow(0 0 30px ${YELLOW}66)`,
          `drop-shadow(0 0 54px ${YELLOW}cc)`,
          `drop-shadow(0 0 24px ${YELLOW}4d)`,
        ],
        transition: { duration: 0.62, times: [0, 0.16, 0.42, 0.6, 0.85], ease: 'easeInOut' },
      });
      if (cancelled) return;

      // 3 — reveal: start the video, fade the logo, sweep the panel off right
      onReveal();
      stage.start({ opacity: 0, transition: { duration: 0.28, ease: 'easeIn' } });
      await band.start({ x: X_OFF_RIGHT, transition: { duration: 0.58, ease: [0.64, 0, 0.78, 0] } });
      if (cancelled) return;

      onDone();
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {/* Wave panel that sweeps across */}
      <motion.div
        initial={{ x: X_OFF_LEFT }}
        animate={band}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '140vw',
          height: '100vh',
          zIndex: 2,
          willChange: 'transform',
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 140 100"
          preserveAspectRatio="none"
          style={{ display: 'block', overflow: 'visible' }}
        >
          <defs>
            <linearGradient id="wave-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#101015" />
              <stop offset="55%" stopColor="#0a0a0d" />
              <stop offset="100%" stopColor="#060608" />
            </linearGradient>
            <linearGradient id="wave-edge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF27A" />
              <stop offset="50%" stopColor={YELLOW} />
              <stop offset="100%" stopColor="#F5B400" />
            </linearGradient>
          </defs>

          <path d={FILL_PATH} fill="url(#wave-fill)" />

          {/* Glowing wavy edges (crisp, no haze) */}
          <path
            d={RIGHT_EDGE}
            fill="none"
            stroke="url(#wave-edge)"
            strokeWidth={2}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            style={{ filter: `drop-shadow(0 0 5px ${YELLOW}) drop-shadow(0 0 14px ${YELLOW}88)` }}
          />
          <path
            d={LEFT_EDGE}
            fill="none"
            stroke="url(#wave-edge)"
            strokeWidth={2}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            style={{ filter: `drop-shadow(0 0 5px ${YELLOW}) drop-shadow(0 0 14px ${YELLOW}88)` }}
          />
        </svg>
      </motion.div>

      {/* Logo + caption stage (over the panel while it covers the screen) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={stage}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
          pointerEvents: 'none',
        }}
      >
        <motion.img
          src={logo}
          alt="AuditForge"
          initial={{ scale: 1, filter: `drop-shadow(0 0 24px ${YELLOW}4d)` }}
          animate={logoC}
          style={{ width: 'min(28vw, 290px)', height: 'auto' }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 13,
              letterSpacing: '0.42em',
              textTransform: 'uppercase',
              color: YELLOW,
              paddingLeft: '0.42em',
            }}
          >
            Live Demo
          </span>
          {section && (
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(22px, 3vw, 34px)',
                fontWeight: 600,
                color: '#fff',
              }}
            >
              {section}
            </span>
          )}
          <div
            style={{
              width: 64,
              height: 2,
              marginTop: 4,
              background: `linear-gradient(to right, transparent, ${YELLOW}, transparent)`,
            }}
          />
        </div>
      </motion.div>
    </>
  );
}

/**
 * Full-screen demo video slide. Plays the source at native quality (the browser
 * just downscales the 4K source for display). On forward entry it runs the
 * DemoIntro wave transition first; on backward entry it shows the video at once.
 */
export default function VideoSlide({
  src,
  forward = true,
  label = '',
  preview = false,
}: {
  src: string;
  forward?: boolean;
  label?: string;
  preview?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showIntro, setShowIntro] = useState(forward);
  // The fully-downloaded clip as an in-memory object URL. Until it's ready the
  // <video> has no src, so playback can only ever begin from a complete file —
  // never a half-buffered stream that could stall mid-clip.
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  // Forward entry waits for the DemoIntro wave to reveal; backward entry is live at once.
  const [revealed, setRevealed] = useState(!forward);

  // Pull the whole file into memory (shared cache; usually already prefetched).
  useEffect(() => {
    if (preview) return;
    let cancelled = false;
    loadVideoBlob(src)
      .then((u) => { if (!cancelled) setVideoUrl(u); })
      .catch(() => { if (!cancelled) setVideoUrl(src); }); // last resort: stream directly
    return () => { cancelled = true; };
  }, [src, preview]);

  // Start only when the clip is fully present AND it has been revealed.
  useEffect(() => {
    if (preview || !revealed || !videoUrl) return;
    const el = videoRef.current;
    if (!el) return;
    // Presenter already interacted (arrow key) so audio is allowed; fall back
    // to muted autoplay if the browser still blocks it.
    el.play().catch(() => {
      el.muted = true;
      el.play().catch(() => {});
    });
  }, [preview, revealed, videoUrl]);

  // The console's embedded preview never renders a <video> at all — so only the
  // projector decodes the demo, leaving the playback smooth and contention-free.
  if (preview) {
    return (
      <div style={{ position: 'fixed', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, background: '#000', zIndex: 50 }}>
        <div style={{ fontSize: 'min(8vw,72px)', color: '#FFE600', lineHeight: 1 }}>▶</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(15px,2.2vw,24px)', color: '#fff' }}>Demo plays on the presentation screen</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(255,255,255,0.45)', letterSpacing: 1 }}>{label}</div>
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        background: '#000',
        overflow: 'hidden',
        zIndex: 50,
      }}
    >
      <video
        ref={videoRef}
        src={videoUrl ?? undefined}
        controls={!preview}
        muted={preview}
        preload="auto"
        playsInline
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          transform: `scale(${FILL_SCALE})`,
          display: 'block',
          filter: 'brightness(1.07) contrast(1.02)',
        }}
      />

      {showIntro && (
        <DemoIntro label={label} onReveal={() => setRevealed(true)} onDone={() => setShowIntro(false)} />
      )}
    </div>
  );
}
