import { useState, useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion, LayoutGroup } from 'framer-motion';
import { SLIDES } from './slideData';
import NodeMap from './components/NodeMap';
import { TitleSlide, AgendaSlide, EYSlide, WhatIsConfigReviewSlide, ConfigReviewTodaySlide, ToolsTodaySlide, CommercialToolsSlide, AuditForgeIntroSlide, EcosystemSlide, ConclusionSlide } from './components/slides/IntroSlides';
import { SentinelSlide, ArchitectureSlide, TestingSlide, DeploymentSlide, ThanksSlide } from './components/slides/SpecialSlides';
import {
  GatekeeperSlide, SmartImportSlide, BenchmarkStudioSlide, CommandGenSlide,
  CopilotSlide, QualitySlide, LensSlide, MissionControlSlide, DiscoverySlide,
  ScanEngineSlide, ConnectSlide, TrailSlide,
  ReportStudioSlide, InsightsSlide, ResolveSlide, CLISlide, SustainerSlide,
} from './components/slides/ServiceSlides';
import VideoSlide from './components/slides/VideoSlide';
import { prefetchVideos } from './videoCache';

const SLIDE_COMPONENTS: Record<string, React.FC> = {
  'title': TitleSlide,
  'agenda': AgendaSlide,
  'ey-global': EYSlide,
  'what-is-config-review': WhatIsConfigReviewSlide,
  'config-review-today': ConfigReviewTodaySlide,
  'tools-today': ToolsTodaySlide,
  'commercial-tools': CommercialToolsSlide,
  'auditforge-intro': AuditForgeIntroSlide,
  'ecosystem': EcosystemSlide,
  'smart-import': SmartImportSlide,
  'benchmark-studio': BenchmarkStudioSlide,
  'command-gen': CommandGenSlide,
  'copilot': CopilotSlide,
  'quality': QualitySlide,
  'lens': LensSlide,
  'mission-control': MissionControlSlide,
  'discovery': DiscoverySlide,
  'scan-engine': ScanEngineSlide,
  'connect': ConnectSlide,
  'sentinel': SentinelSlide,
  'trail': TrailSlide,
  'report-studio': ReportStudioSlide,
  'insights': InsightsSlide,
  'resolve': ResolveSlide,
  'cli': CLISlide,
  'sustainer': SustainerSlide,
  'gatekeeper': GatekeeperSlide,
  'architecture': ArchitectureSlide,
  'testing': TestingSlide,
  'deployment': DeploymentSlide,
  'conclusion': ConclusionSlide,
  'thanks': ThanksSlide,
};

/**
 * State machine:
 * 1. 'slide' — viewing a slide
 * 2. 'map-traveling' — node map visible, camera settles from overview toward the target node
 * 3. 'map-paused' — camera paused on the target node preview, waiting for user keypress
 * 4. 'map-zooming' — zooming into the active node, then show slide
 * 5. 'map-zooming-out' — zooming out from previous node to full map
 */
type ViewState = 'slide' | 'map-zooming-out' | 'map-traveling' | 'map-paused' | 'map-zooming';

/**
 * Topic label for the corner progress badge — each slide's own name.
 * A few intro/closing slides get a shorter override; everything else
 * (especially the service slides) uses its own title verbatim.
 */
function sectionLabel(slide: typeof SLIDES[number]): string {
  const overrides: Record<string, string> = {
    'agenda': 'Roadmap',
    'ey-global': 'Context',
    'what-is-config-review': 'Foundations',
    'config-review-today': 'The Process',
    'tools-today': 'The Tools',
    'commercial-tools': 'Problematic',
    'auditforge-intro': 'The Solution',
    'ecosystem': 'Ecosystem',
    'architecture': 'Architecture',
    'testing': 'Testing',
    'deployment': 'Deployment',
    'conclusion': 'Conclusion',
  };
  return overrides[slide.id] ?? slide.title;
}

const CONTENT_SLIDES = SLIDES.filter((s) => !s.video);

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState(0);
  const [viewState, setViewState] = useState<ViewState>('slide');
  const [direction, setDirection] = useState(0);
  const [black, setBlack] = useState(false);
  const zoomTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Remote control (presenter console)
  // role: '' = standalone deck, 'live' = control-panel iframe, 'audience' = projector
  const role = new URLSearchParams(window.location.search).get('role') || '';
  const bcRef = useRef<BroadcastChannel | null>(null);
  const autoAdvanceRef = useRef(false);
  const api = useRef<{ goNext: () => void; goPrev: () => void; gotoIndex: (i: number, a: boolean) => void;
    setBlack: (b: boolean) => void; idx: number } | null>(null);

  const emit = useCallback((msg: object) => {
    try { bcRef.current?.postMessage(msg); } catch { /* noop */ }
    try { window.opener?.postMessage(msg, '*'); } catch { /* noop */ }
    try { if (window.parent && window.parent !== window) window.parent.postMessage(msg, '*'); } catch { /* noop */ }
  }, []);

  // Navigate to a slide index
  const navigateTo = useCallback((index: number) => {
    if (index < 0 || index >= SLIDES.length) return;
    if (index === currentSlide && viewState === 'slide') return;

    const target = SLIDES[index];
    setDirection(index > currentSlide ? 1 : -1);
    setPrevSlide(currentSlide);
    setCurrentSlide(index);

    if (target.showNodeTransition !== false) {
      // Show node map with cinematic zoom out first
      setViewState('map-zooming-out');
    } else {
      // Direct slide transition
      setViewState('slide');
    }
  }, [currentSlide, viewState]);

  // Forward / back, viewState-aware (shared by keyboard + remote)
  const goNext = useCallback(() => {
    if (viewState === 'map-traveling') { setViewState('map-paused'); return; }
    if (viewState === 'map-paused') {
      setViewState(SLIDES[currentSlide].id === 'thanks' ? 'slide' : 'map-zooming');
      return;
    }
    if (viewState === 'map-zooming') return;
    navigateTo(currentSlide + 1);
  }, [viewState, currentSlide, navigateTo]);

  const goPrev = useCallback(() => {
    if (viewState === 'map-traveling') { setViewState('map-paused'); return; }
    if (viewState === 'map-paused') {
      const prevIdx = Math.max(0, currentSlide - 1);
      setDirection(-1); setPrevSlide(currentSlide); setCurrentSlide(prevIdx);
      setViewState(SLIDES[prevIdx].showNodeTransition !== false ? 'map-traveling' : 'slide');
      return;
    }
    if (viewState === 'map-zooming') return;
    navigateTo(currentSlide - 1);
  }, [viewState, currentSlide, navigateTo]);

  // Absolute navigation used by the console — deterministic, so every deck window stays in lockstep.
  // animate=true plays the node-map transition and auto-completes it (no 2nd press needed).
  const gotoIndex = useCallback((index: number, animate: boolean) => {
    if (index < 0 || index >= SLIDES.length) return;
    if (index === currentSlide) { autoAdvanceRef.current = false; setViewState('slide'); return; }
    setDirection(index > currentSlide ? 1 : -1);
    setPrevSlide(currentSlide);
    setCurrentSlide(index);
    if (animate && SLIDES[index].showNodeTransition !== false) {
      autoAdvanceRef.current = true;
      setViewState('map-zooming-out');
    } else {
      autoAdvanceRef.current = false;
      setViewState('slide');
    }
  }, [currentSlide]);

  // keep latest handlers/state reachable from the (once-mounted) bridge
  api.current = { goNext, goPrev, gotoIndex, setBlack, idx: currentSlide };

  // When zooming out finishes, start traveling
  // (1 080 ms = zoom-out duration + small settle buffer)
  useEffect(() => {
    if (viewState === 'map-zooming-out') {
      const t = setTimeout(() => setViewState('map-traveling'), 1080);
      return () => clearTimeout(t);
    }
  }, [viewState]);

  // When the camera settle finishes, pause on the target node preview
  useEffect(() => {
    if (viewState === 'map-traveling') {
      const t = setTimeout(() => setViewState('map-paused'), 900);
      return () => clearTimeout(t);
    }
  }, [viewState, currentSlide]);

  // When the final zoom finishes, show the slide
  useEffect(() => {
    if (viewState === 'map-zooming') {
      zoomTimer.current = setTimeout(() => setViewState('slide'), 1120);
      return () => clearTimeout(zoomTimer.current);
    }
  }, [viewState]);

  // Console-driven auto-advance: dwell briefly on the node map, then zoom in (no 2nd press)
  useEffect(() => {
    if (viewState === 'map-paused' && autoAdvanceRef.current) {
      const t = setTimeout(() => setViewState(SLIDES[currentSlide].id === 'thanks' ? 'slide' : 'map-zooming'), 850);
      return () => clearTimeout(t);
    }
  }, [viewState, currentSlide]);

  // Keyboard handler
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      const key = e.key;
      if (key === 'f' || key === 'F') { document.documentElement.requestFullscreen?.(); return; }
      if (key === 'Escape') { document.exitFullscreen?.(); return; }
      const isNext = key === 'ArrowRight' || key === 'ArrowDown' || key === ' ';
      const isPrev = key === 'ArrowLeft' || key === 'ArrowUp';
      if (!isNext && !isPrev) return;
      e.preventDefault();
      // when driven by the console, the deck windows take navigation only from the bridge
      if (role === 'live' || role === 'audience') return;
      if (isNext) goNext(); else goPrev();
    };
    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, [goNext, goPrev, role]);

  // Remote-control bridge: receive commands, broadcast state changes
  useEffect(() => {
    let bc: BroadcastChannel | null = null;
    try { bc = new BroadcastChannel('auditforge_present'); bcRef.current = bc; } catch { /* noop */ }
    const applyVideo = (a: string, rate?: number) => {
      const v = document.querySelector('video');
      if (!v) return;
      if (a === 'play') v.play().catch(() => {});
      else if (a === 'pause') v.pause();
      else if (a === 'restart') { v.currentTime = 0; v.play().catch(() => {}); }
      else if (a === 'rate' && rate) v.playbackRate = rate;
    };
    const onMsg = (data: { cmd?: string; index?: number; on?: boolean; a?: string; rate?: number; animate?: boolean } | null) => {
      if (!data || !data.cmd) return;
      const A = api.current; if (!A) return;
      if (data.cmd === 'goto' && typeof data.index === 'number') A.gotoIndex(data.index, !!data.animate);
      else if (data.cmd === 'next') A.gotoIndex(A.idx + 1, true);
      else if (data.cmd === 'prev') A.gotoIndex(A.idx - 1, true);
      else if (data.cmd === 'black') A.setBlack(!!data.on);
      else if (data.cmd === 'video') applyVideo(data.a || '', data.rate);
    };
    const winListener = (e: MessageEvent) => onMsg(e.data);
    if (bc) bc.onmessage = (e) => onMsg(e.data);
    window.addEventListener('message', winListener);
    // announce so an already-open console pushes us the current position
    emit({ evt: 'hello' });
    return () => { window.removeEventListener('message', winListener); try { bc?.close(); } catch { /* noop */ } bcRef.current = null; };
  }, [emit]);

  // Broadcast our state whenever it changes (console mirrors this)
  useEffect(() => {
    document.body.dataset.slide = String(currentSlide);
    emit({ evt: 'state', index: currentSlide, viewState, video: !!SLIDES[currentSlide].video, black });
  }, [currentSlide, viewState, black, emit]);

  // Fully preload every demo clip into memory up front, so when the presenter
  // reaches a demo it plays from RAM — no mid-playback fetches from the dev
  // server (the cold-cache stall). The console preview never decodes video.
  useEffect(() => {
    if (role === 'live') return;
    prefetchVideos(SLIDES.map((s) => s.video));
  }, [role]);

  // Audience window: hide the cursor
  useEffect(() => {
    if (role !== 'audience') return;
    document.body.style.cursor = 'none';
  }, [role]);

  // Track mouse for ambient cursor glow
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const slide = SLIDES[currentSlide];
  const SlideComponent = SLIDE_COMPONENTS[slide.id];
  const isLogoScene = slide.id === 'thanks';
  const showMap = viewState !== 'slide' || isLogoScene;

  // Progress badge: number among content (non-video) slides + a short topic.
  const slideNumber = SLIDES.slice(0, currentSlide + 1).filter((s) => !s.video).length;
  const topicLabel = sectionLabel(slide);
  const showBadge = viewState === 'slide' && !slide.video && slide.id !== 'title' && slide.id !== 'thanks';

  const slideVariants = {
    enter: { opacity: 0, scale: 0.985, y: 18, filter: 'blur(8px)' },
    center: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' },
    exit: { opacity: 0, scale: 1.01, y: -14, filter: 'blur(10px)' },
  };

  return (
    <>
      <div className="ambient-bg">
        <div className="ambient-orb ambient-orb--gold" />
        <div className="ambient-orb ambient-orb--blue" />
        <div className="ambient-orb ambient-orb--purple" />
        <div className="cursor-glow" />
      </div>

      <div className="presentation">
        <LayoutGroup>
          {/* Node Map (full-screen interstitial) */}
          <AnimatePresence>
            {showMap && (
              <NodeMap
                activeNodeIndex={currentSlide}
                previousNodeIndex={prevSlide}
                phase={
                  viewState === 'map-zooming-out' ? 'zooming-out'
                    : viewState === 'map-traveling' ? 'traveling'
                    : viewState === 'map-paused'   ? 'paused'
                    : viewState === 'map-zooming'  ? 'zooming'
                    : 'slide'
                }
                isLogo={isLogoScene}
              />
            )}
          </AnimatePresence>

          {/* Slide content */}
          <AnimatePresence mode="wait" custom={direction}>
            {viewState === 'slide' && (
              <motion.div
                key={slide.id}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
                style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
              >
                {slide.video ? <VideoSlide src={slide.video} forward={direction >= 0} label={slide.title} preview={role === 'live'} /> : SlideComponent && <SlideComponent />}
              </motion.div>
            )}
          </AnimatePresence>
        </LayoutGroup>

        {/* Progress badge — top-right corner */}
        <AnimatePresence>
          {showBadge && (
            <motion.div
              key={`badge-${slide.id}`}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: 'absolute', top: 34, right: 52, zIndex: 30, textAlign: 'right', pointerEvents: 'none' }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, letterSpacing: 1, lineHeight: 1 }}>
                <span style={{ fontSize: 26, color: 'var(--ey-yellow)' }}>{String(slideNumber).padStart(2, '0')}</span>
                <span style={{ fontSize: 15, color: 'rgba(255,255,255,0.52)' }}> / {String(CONTENT_SLIDES.length).padStart(2, '0')}</span>
              </div>
              {topicLabel && (
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, letterSpacing: 2.5, textTransform: 'uppercase', color: 'rgba(255,255,255,0.68)', marginTop: 6 }}>
                  {topicLabel}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {black && <div style={{ position: 'fixed', inset: 0, background: '#000', zIndex: 9999 }} />}
    </>
  );
}

export default App;
