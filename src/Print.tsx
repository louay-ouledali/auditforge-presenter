import { SLIDES } from './slideData';
import {
  TitleSlide, AgendaSlide, EYSlide, WhatIsConfigReviewSlide, ConfigReviewTodaySlide,
  ToolsTodaySlide, CommercialToolsSlide, AuditForgeIntroSlide, EcosystemSlide, ConclusionSlide,
} from './components/slides/IntroSlides';
import { SentinelSlide, ArchitectureSlide, TestingSlide, DeploymentSlide, ThanksSlide } from './components/slides/SpecialSlides';
import {
  GatekeeperSlide, SmartImportSlide, BenchmarkStudioSlide, CommandGenSlide,
  CopilotSlide, QualitySlide, LensSlide, MissionControlSlide, DiscoverySlide,
  ScanEngineSlide, ConnectSlide, TrailSlide,
  ReportStudioSlide, InsightsSlide, ResolveSlide, CLISlide, SustainerSlide,
} from './components/slides/ServiceSlides';
import auditforgeLogo from './assets/auditforge_logo.png';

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
  'benchmark-studio': BenchmarkStudioSlide,
  'smart-import': SmartImportSlide,
  'command-gen': CommandGenSlide,
  'copilot': CopilotSlide,
  'quality': QualitySlide,
  'mission-control': MissionControlSlide,
  'discovery': DiscoverySlide,
  'scan-engine': ScanEngineSlide,
  'connect': ConnectSlide,
  'trail': TrailSlide,
  'lens': LensSlide,
  'sentinel': SentinelSlide,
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

const TOPIC_OVERRIDES: Record<string, string> = {
  'agenda': 'Roadmap',
  'ey-global': 'Context', 'what-is-config-review': 'Foundations',
  'config-review-today': 'The Process', 'tools-today': 'The Tools',
  'commercial-tools': 'Problematic', 'auditforge-intro': 'The Solution',
  'ecosystem': 'Ecosystem', 'architecture': 'Architecture',
  'testing': 'Testing', 'deployment': 'Deployment', 'conclusion': 'Conclusion',
};
const topicOf = (s: typeof SLIDES[number]) => TOPIC_OVERRIDES[s.id] ?? s.title;
const CONTENT_TOTAL = SLIDES.filter((s) => !s.video).length;

function DemoPlaceholder({ title }: { title: string }) {
  return (
    <div className="slide" style={{ flexDirection: 'column', gap: 26, background: '#000' }}>
      <img src={auditforgeLogo} alt="AuditForge" style={{ width: 120, height: 120, objectFit: 'contain', filter: 'drop-shadow(0 0 46px rgba(255,230,0,0.34))' }} />
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 62, fontWeight: 800, color: '#fff', letterSpacing: -1 }}>▶ {title.replace(/ — Demo$/, '')}</div>
      <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: 4, textTransform: 'uppercase', color: 'var(--ey-yellow)' }}>Live Walkthrough · Demo Video</div>
    </div>
  );
}

export default function Print() {
  let contentNum = 0;
  return (
    <>
      <style>{`
        html, body, #root { overflow: visible !important; height: auto !important; }
        .print-page {
          width: 1920px;
          height: 1080px;
          position: relative;
          overflow: hidden;
          background: var(--dark);
          page-break-after: always;
          break-after: page;
        }
        .print-page:last-child { page-break-after: auto; break-after: auto; }
        .print-page .slide { width: 100%; height: 100%; }
        .print-page .ambient-bg { position: absolute; }
        @page { size: 1920px 1080px; margin: 0; }
        @media print { html, body { margin: 0; padding: 0; } }
      `}</style>
      {SLIDES.map((slide) => {
        const SlideComponent = SLIDE_COMPONENTS[slide.id];
        if (!slide.video) contentNum += 1;
        const showBadge = !slide.video && slide.id !== 'title' && slide.id !== 'thanks';
        const label = topicOf(slide);
        const num = contentNum;
        return (
          <div key={slide.id} className="print-page" data-video={slide.video || ''}>
            <div className="ambient-bg">
              <div className="ambient-orb ambient-orb--gold" />
              <div className="ambient-orb ambient-orb--blue" />
              <div className="ambient-orb ambient-orb--purple" />
            </div>
            <div className="presentation" style={{ width: '100%', height: '100%' }}>
              {slide.video ? <DemoPlaceholder title={slide.title} /> : SlideComponent && <SlideComponent />}
            </div>
            {showBadge && (
              <div style={{ position: 'absolute', top: 40, right: 62, zIndex: 30, textAlign: 'right' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, letterSpacing: 1, lineHeight: 1 }}>
                  <span style={{ fontSize: 27, color: 'var(--ey-yellow)' }}>{String(num).padStart(2, '0')}</span>
                  <span style={{ fontSize: 16, color: 'rgba(255,255,255,0.52)' }}> / {String(CONTENT_TOTAL).padStart(2, '0')}</span>
                </div>
                {label && (
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(255,255,255,0.68)', marginTop: 7 }}>
                    {label}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}
