import { SLIDES } from '../../slideData';
import ServiceSlide, { FlowDiagram, LayerDiagram, HubSpoke } from './ServiceSlide';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Sparkles, KeyRound, FileInput, FlaskConical, Wrench, Layers, Database, Container, Bot, GitBranch, CheckCircle, Hammer, Zap, Radar, Building2, Crosshair, Server, ScanLine, Flag, Terminal, Monitor, Network, FolderTree, Radio, FileDown, RefreshCw, Search, Cable, Activity, Fingerprint, Upload, Play, Scale, Save, XCircle, AlertCircle, HelpCircle, FileText, Cpu, Link as LinkIcon, Shield, Plus, ExternalLink, Download, Send, Clock, Eye, TrendingUp, TrendingDown, BarChart3, Lightbulb, UserCheck, Package, Settings, Mail, MessageSquare, Palette } from 'lucide-react';

function CustomGatekeeperDiagram({ color }: { color: string }) {
  const nodes = [
    { icon: KeyRound,    label: 'JWT + bcrypt',     angle: -Math.PI / 2 },
    { icon: Lock,        label: 'Fernet + PBKDF2',  angle: 0 },
    { icon: Sparkles,    label: 'Prompt Sanitizer', angle: Math.PI / 2 },
    { icon: ShieldCheck, label: 'SQL & Priv Guard', angle: Math.PI },
  ];
  return (
    <div style={{ position: 'relative', width: 600, height: 420, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <motion.div initial={{ scale: 0, x: '-50%', y: '-50%' }} animate={{ scale: 1, x: '-50%', y: '-50%' }} transition={{ type: 'spring' }}
        style={{ position: 'absolute', left: '50%', top: '50%', width: 120, height: 120, borderRadius: '50%', background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `2px solid ${color}50`, zIndex: 10, boxShadow: `0 0 40px ${color}40` }}>
        <ShieldCheck size={56} color={color} />
      </motion.div>

      {nodes.map((n, i) => {
        const cx = Math.cos(n.angle) * 200;
        const cy = Math.sin(n.angle) * 155;
        return (
          <motion.div key={i} initial={{ opacity: 0, x: 0, y: 0 }} animate={{ opacity: 1, x: cx, y: cy }} transition={{ delay: 0.2 + i * 0.1, type: 'spring' }}
            style={{ position: 'absolute', zIndex: 5, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 64, height: 64, borderRadius: 16, background: 'rgba(10,10,10,0.8)', border: `1px solid ${color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <n.icon size={26} color={color} />
            </div>
            <div style={{ fontSize: 17, fontWeight: 600, fontFamily: 'var(--font-display)', color: 'rgba(255,255,255,0.9)', textAlign: 'center', maxWidth: 140, lineHeight: 1.25 }}>{n.label}</div>
          </motion.div>
        );
      })}

      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}>
        <motion.line x1={300} y1={145} x2={300} y2={95}  stroke={`${color}30`} strokeWidth={2.5} strokeDasharray="6 6" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.4, duration: 0.9 }} />
        <motion.line x1={365} y1={210} x2={460} y2={210} stroke={`${color}30`} strokeWidth={2.5} strokeDasharray="6 6" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.9 }} />
        <motion.line x1={300} y1={275} x2={300} y2={325} stroke={`${color}30`} strokeWidth={2.5} strokeDasharray="6 6" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 0.9 }} />
        <motion.line x1={235} y1={210} x2={140} y2={210} stroke={`${color}30`} strokeWidth={2.5} strokeDasharray="6 6" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.7, duration: 0.9 }} />
      </svg>
    </div>
  );
}

function s(id: string) { return SLIDES.find(sl => sl.id === id)!; }

/* ═══════════════════════════════════════════
   SMART IMPORT — full-bleed staircase fallback diagram
   ═══════════════════════════════════════════ */
const siFade = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

const SI = {
  card:    'transparent',
  card2:   'rgba(255,255,255,0.018)',
  cardOut: 'rgba(167,139,250,0.04)',
  edge:    'rgba(255,255,255,0.22)',
  edge2:   'rgba(255,255,255,0.14)',
  text:    '#ffffff',
  text2:   'rgba(255,255,255,0.96)',
  text3:   'rgba(255,255,255,0.90)',
  purple:  '#A78BFA',
  yellow:  '#FFE600',
} as const;

function SiTag({ children, muted }: { children: React.ReactNode; muted?: boolean }) {
  return (
    <span style={{
      fontFamily: 'var(--font-mono)',
      fontSize: 18, fontWeight: 500, letterSpacing: 0.3,
      color: muted ? SI.text2 : '#fff',
      padding: '6px 12px',
      background: 'transparent',
      border: `1.5px solid ${muted ? SI.edge2 : 'rgba(167,139,250,0.5)'}`,
      borderRadius: 6,
    }}>{children}</span>
  );
}

function SiTier({
  num, kind, title, titleSub, body, tags, mutedTags, outLabel, outTitle, outSub,
  topPx, leftPx,
}: {
  num: '01'|'02'|'03'; kind: string; title: React.ReactNode; titleSub?: string;
  body: string; tags: string[]; mutedTags?: boolean;
  outLabel: string; outTitle: React.ReactNode; outSub: string;
  topPx: number; leftPx: number;
}) {
  return (
    <div style={{
      position: 'absolute', top: topPx, left: leftPx, right: 0,
      display: 'grid', gridTemplateColumns: '320px 1fr 350px',
      background: SI.card,
      border: `1.5px solid ${SI.edge}`,
      borderRadius: 12,
      height: 200,
      overflow: 'hidden',
      zIndex: 2,
    }}>
      {/* ID PANEL */}
      <div style={{
        background: SI.card2,
        borderRight: `1.5px solid ${SI.edge2}`,
        padding: '20px 26px',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 10,
      }}>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 16, letterSpacing: 2.8, textTransform: 'uppercase',
          color: SI.purple, fontWeight: 700,
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <span style={{ width: 10, height: 10, background: SI.purple, borderRadius: 2 }} />
          Tier {num}
        </div>
        <div style={{
          fontSize: 31, fontWeight: 700, color: '#fff',
          letterSpacing: -0.4, lineHeight: 1.08,
        }}>
          {title}
          {titleSub && (
            <div style={{ color: SI.text2, fontWeight: 500, fontSize: 18, marginTop: 3 }}>
              {titleSub}
            </div>
          )}
        </div>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 16, color: SI.text3,
          letterSpacing: 1.6, textTransform: 'uppercase', fontWeight: 600,
        }}>{kind}</div>
      </div>

      {/* BODY PANEL */}
      <div style={{
        padding: '20px 30px',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 11,
      }}>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 15, letterSpacing: 2.8, textTransform: 'uppercase',
          color: SI.text3, fontWeight: 700,
        }}>What it matches</div>
        <div style={{ fontSize: 20, lineHeight: 1.4, color: SI.text }}>{body}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 2 }}>
          {tags.map((t) => <SiTag key={t} muted={mutedTags}>{t}</SiTag>)}
        </div>
      </div>

      {/* OUTPUT PANEL */}
      <div style={{
        background: SI.cardOut,
        borderLeft: `1.5px solid ${SI.edge2}`,
        padding: '20px 26px',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 10,
        position: 'relative',
      }}>
        <span style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: 5, background: SI.purple,
        }} />
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 15, letterSpacing: 2.8, textTransform: 'uppercase',
          color: SI.purple, fontWeight: 700,
        }}>{outLabel}</div>
        <div style={{
          fontSize: 26, fontWeight: 700, color: '#fff',
          letterSpacing: -0.3, lineHeight: 1.16,
        }}>{outTitle}</div>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 17, color: SI.text3, letterSpacing: 0.4, lineHeight: 1.5,
        }}>{outSub}</div>
      </div>
    </div>
  );
}

function SiFallbackChip({ topPx, leftPx, reason }: { topPx: number; leftPx: number; reason: string }) {
  return (
    <div style={{
      position: 'absolute', top: topPx, left: leftPx, zIndex: 3,
      display: 'flex', alignItems: 'center',
    }}>
      <div style={{
        background: 'rgba(8,8,12,0.92)',
        border: `1.5px solid rgba(255,230,0,0.6)`,
        borderRadius: 8,
        padding: '7px 14px 7px 11px',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <svg width={16} height={16} viewBox="0 0 24 24" fill="none"
             stroke={SI.yellow} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="4" x2="12" y2="20" />
          <polyline points="6 14 12 20 18 14" />
        </svg>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 15, letterSpacing: 2, textTransform: 'uppercase',
          color: SI.yellow, fontWeight: 700,
        }}>Fallback</span>
        <em style={{
          fontStyle: 'normal', color: SI.text2, fontWeight: 500, fontSize: 17, marginLeft: 3,
        }}>{reason}</em>
      </div>
    </div>
  );
}

export function SmartImportSlide() {
  return (
    <div className="slide" style={{
      padding: 0, alignItems: 'stretch', justifyContent: 'flex-start',
    }}>
      <div style={{
        width: '100%', height: '100%',
        padding: '40px 64px',
        display: 'flex', flexDirection: 'column',
        boxSizing: 'border-box',
        position: 'relative',
      }}>

        {/* HEADER */}
        <motion.div custom={0} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 22 }}>
          <div style={{
            width: 64, height: 64, borderRadius: 14,
            background: 'transparent', border: `1.5px solid rgba(167,139,250,0.5)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <FileInput size={30} color={SI.purple} strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 52, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>
              Smart Import
            </div>
            <div style={{ fontSize: 19, color: SI.text2, marginTop: 5, fontWeight: 400 }}>
              Three input tiers · one fallback chain · one unified database
            </div>
          </div>
        </motion.div>

        {/* STAGE: source + tiers */}
        <motion.div custom={1} variants={siFade} initial="hidden" animate="visible"
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: '240px 1fr',
            gap: 36,
            minHeight: 0,
          }}>

          {/* SOURCE */}
          <div style={{
            background: SI.card, border: `1.5px solid ${SI.edge}`,
            borderRadius: 14,
            padding: '34px 22px',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18,
          }}>
            <div style={{
              width: 96, height: 118,
              background: 'transparent', border: `1.5px solid ${SI.edge}`,
              borderRadius: 8, position: 'relative', overflow: 'hidden',
            }}>
              {/* corner fold */}
              <div style={{
                position: 'absolute', right: -1.5, top: -1.5, width: 34, height: 34,
                background: '#0a0a0e',
                borderLeft: `1.5px solid ${SI.edge}`,
                borderBottom: `1.5px solid ${SI.edge}`,
              }} />
              {/* lines */}
              {[52, 66, 80, 94].map((y) => (
                <div key={y} style={{
                  position: 'absolute', left: 14, right: 14, top: y, height: 1.5,
                  background: SI.text3,
                }} />
              ))}
            </div>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 17, letterSpacing: 2.8, textTransform: 'uppercase',
              color: SI.text2, fontWeight: 700, textAlign: 'center',
            }}>User input</div>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 16, color: SI.text3, textAlign: 'center',
              lineHeight: 1.85, letterSpacing: 0.4,
            }}>
              PDF · TXT · CSV<br />HTML · JSON · XML
            </div>
          </div>

          {/* TIERS COLUMN */}
          <div style={{ position: 'relative', height: '100%' }}>

            {/* SVG: staircase fallback L-lines */}
            <svg width="170" height="700" viewBox="0 0 170 700"
                 style={{
                   position: 'absolute', top: 0, left: 0,
                   pointerEvents: 'none', zIndex: 1,
                 }}>
              <defs>
                <marker id="si-arrow" viewBox="0 0 14 14" refX="11" refY="7" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
                  <path d="M0,0 L14,7 L0,14 z" fill="#FFE600" fillOpacity="0.92" />
                </marker>
              </defs>
              {/* L1: tier 1 → tier 2 (tier 1 bottom y=200; tier 2 center y=348) */}
              <path d="M 22 200 L 22 348 L 65 348"
                    fill="none" stroke="#FFE600" strokeOpacity="0.75" strokeWidth="3"
                    markerEnd="url(#si-arrow)" />
              {/* L2: tier 2 → tier 3 (tier 2 bottom y=448; tier 3 center y=596) */}
              <path d="M 87 448 L 87 596 L 130 596"
                    fill="none" stroke="#FFE600" strokeOpacity="0.75" strokeWidth="3"
                    markerEnd="url(#si-arrow)" />
            </svg>

            {/* TIER 1 */}
            <SiTier
              num="01" kind="Native parser"
              title={<>Supported<br />Benchmark</>}
              body="A document that fits a known security-framework signature."
              tags={['CIS', 'NIST 800-53', 'ISO 27001', 'XCCDF']}
              outLabel="Saved as"
              outTitle={<>AuditForge<br />Rule Set</>}
              outSub="native · scannable"
              topPx={0} leftPx={0}
            />

            {/* FALLBACK 1 */}
            <SiFallbackChip topPx={208} leftPx={54} reason="not a recognized benchmark" />

            {/* TIER 2 */}
            <SiTier
              num="02" kind="Report reverse-engineer"
              title={<>Vendor<br />Scan Report</>}
              body="A third-party scan export. We reverse-engineer it into a rule set + findings."
              tags={['Nessus', 'STIG', 'Qualys', 'OpenVAS']}
              outLabel="Saved as"
              outTitle={<>Extracted<br />Rule Set</>}
              outSub="+ findings · host data"
              topPx={248} leftPx={65}
            />

            {/* FALLBACK 2 */}
            <SiFallbackChip topPx={456} leftPx={119} reason="not a vendor report" />

            {/* TIER 3 */}
            <SiTier
              num="03" kind="LLM fallback"
              title={<>Unknown Parser</>}
              titleSub="(AI pipeline)"
              body="Anything else. An LLM reads the file, infers the platform, extracts rules."
              tags={['handwritten notes', 'vendor PDFs', 'wiki dumps', 'OCR']} mutedTags
              outLabel="Saved as"
              outTitle={<>AI-Generated<br />Rule Set</>}
              outSub="platform-detected"
              topPx={496} leftPx={130}
            />
          </div>
        </motion.div>

        {/* FOOTER: 2 KEY BULLETS */}
        <motion.div custom={2} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: 22 }}>
          {[
            { glyph: '∞', title: 'Infinite scalability',
              sub: 'Any text-based file becomes a structured benchmark — the AI fallback means the auditor never hits a dead end.' },
            { glyph: '⇄', title: 'Easy transition to AuditForge',
              sub: 'Nessus history, Qualys exports, STIG scans, custom guides — every vendor\'s data lands in one unified database.' },
          ].map((b) => (
            <div key={b.title} style={{
              background: 'transparent',
              border: `1.5px solid ${SI.edge}`,
              borderLeft: `5px solid ${SI.yellow}`,
              borderRadius: 10,
              padding: '18px 26px',
              display: 'flex', gap: 20, alignItems: 'center',
            }}>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 38, fontWeight: 700, color: SI.yellow,
                lineHeight: 1, minWidth: 42, textAlign: 'center',
              }}>{b.glyph}</div>
              <div>
                <div style={{ fontSize: 23, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>{b.title}</div>
                <div style={{ fontSize: 18.5, color: SI.text2, marginTop: 4, lineHeight: 1.5 }}>{b.sub}</div>
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   BENCHMARK STUDIO — horizontal 3-phase intro
   ═══════════════════════════════════════════ */
type ServiceProvider = { name: string; Icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }> };

function BsPhaseCard({
  num, title, body, detail, service,
}: {
  num: '01'|'02'|'03';
  title: string;
  body: string;
  detail: string;
  service: ServiceProvider;
}) {
  return (
    <div style={{
      flex: 1, minWidth: 0,
      display: 'flex', flexDirection: 'column',
      background: SI.card,
      border: `1.5px solid ${SI.edge}`,
      borderRadius: 12,
      padding: '34px 32px',
      gap: 20,
    }}>
      {/* Kicker */}
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 17, letterSpacing: 2.8, textTransform: 'uppercase',
        color: SI.purple, fontWeight: 700,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <span style={{ width: 11, height: 11, background: SI.purple, borderRadius: 2 }} />
        Phase {num}
      </div>

      {/* Title */}
      <div style={{
        fontSize: 44, fontWeight: 700, color: '#fff',
        letterSpacing: -0.5, lineHeight: 1.05,
      }}>{title}</div>

      {/* Body */}
      <div style={{ fontSize: 23, lineHeight: 1.55, color: SI.text }}>{body}</div>

      {/* Detail caption */}
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 19, color: SI.text3,
        letterSpacing: 0.4, lineHeight: 1.65,
      }}>{detail}</div>

      {/* Spacer pushes provider section to bottom */}
      <div style={{ flex: 1 }} />

      {/* Divider */}
      <div style={{ height: 1, background: SI.edge2, marginTop: 4 }} />

      {/* Provider */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 14, letterSpacing: 2.5, textTransform: 'uppercase',
          color: SI.text3, fontWeight: 700,
        }}>Powered by</div>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 12,
          padding: '11px 18px',
          border: `1.5px solid rgba(167,139,250,0.55)`,
          borderRadius: 8,
          width: 'fit-content',
          background: 'transparent',
        }}>
          <service.Icon size={20} color={SI.purple} strokeWidth={2} />
          <span style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 18, fontWeight: 600, color: '#fff',
            letterSpacing: -0.1,
          }}>{service.name}</span>
        </div>
      </div>
    </div>
  );
}

export function BenchmarkStudioSlide() {
  const smartImport: ServiceProvider = { name: 'Smart Import', Icon: FileInput };
  const commandGen:  ServiceProvider = { name: 'Command Generation', Icon: Wrench };

  return (
    <div className="slide" style={{
      padding: 0, alignItems: 'stretch', justifyContent: 'flex-start',
    }}>
      <div style={{
        width: '100%', height: '100%',
        padding: '40px 64px',
        display: 'flex', flexDirection: 'column',
        boxSizing: 'border-box',
        position: 'relative',
      }}>

        {/* HEADER */}
        <motion.div custom={0} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 28 }}>
          <div style={{
            width: 64, height: 64, borderRadius: 14,
            background: 'transparent', border: `1.5px solid rgba(167,139,250,0.5)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <FlaskConical size={30} color={SI.purple} strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 52, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>
              Benchmark Studio
            </div>
            <div style={{ fontSize: 19, color: SI.text2, marginTop: 5, fontWeight: 400 }}>
              Three phases · two services · one rule library
            </div>
          </div>
        </motion.div>

        {/* PHASES ROW (horizontal) */}
        <motion.div custom={1} variants={siFade} initial="hidden" animate="visible"
          style={{
            flex: 1, minHeight: 0,
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 28,
          }}>
          <BsPhaseCard
            num="01" title="Extract"
            body="Parse a raw document into structured rules with categories, severity, and remediation."
            detail="Hybrid regex + LLM extraction · 14 native parsers + AI fallback"
            service={smartImport}
          />
          <BsPhaseCard
            num="02" title="Generate"
            body="Produce one executable audit command per rule, across every supported platform."
            detail="Templates first · cache second · LLM as last resort"
            service={commandGen}
          />
          <BsPhaseCard
            num="03" title="Validate"
            body="Verify every command meets quality thresholds before a benchmark goes live."
            detail="5-tier deterministic checks + optional AI review"
            service={commandGen}
          />
        </motion.div>

        {/* FOOTER: SPECS as 2 KEY BULLETS */}
        <motion.div custom={2} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: 28 }}>
          {[
            { glyph: '42', title: 'Preloaded library',
              sub: '42 packs · 5,644 rules ready to scan instantly — no PDF needed for day-one coverage.' },
            { glyph: '✎',  title: 'Fully editable',
              sub: 'Every rule editable inline; custom packs can be authored from scratch or uploaded as PDF, CSV, or text.' },
          ].map((b) => (
            <div key={b.title} style={{
              background: 'transparent',
              border: `1.5px solid ${SI.edge}`,
              borderLeft: `5px solid ${SI.yellow}`,
              borderRadius: 10,
              padding: '18px 26px',
              display: 'flex', gap: 20, alignItems: 'center',
            }}>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 38, fontWeight: 700, color: SI.yellow,
                lineHeight: 1, minWidth: 56, textAlign: 'center',
              }}>{b.glyph}</div>
              <div>
                <div style={{ fontSize: 23, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>{b.title}</div>
                <div style={{ fontSize: 18.5, color: SI.text2, marginTop: 4, lineHeight: 1.5 }}>{b.sub}</div>
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   COMMAND GENERATION — vertical decision cascade
   ═══════════════════════════════════════════ */
type CgIcon = React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;

function CgArrow({ label }: { label?: string }) {
  return (
    <div style={{
      flexShrink: 0, height: 36, position: 'relative',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <svg width="22" height="36" viewBox="0 0 22 36" fill="none">
        <line x1="11" y1="2" x2="11" y2="27" stroke="rgba(255,255,255,0.32)" strokeWidth="2" />
        <path d="M5 25 L11 34 L17 25" stroke="rgba(255,255,255,0.5)" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label && (
        <span style={{
          position: 'absolute', left: 'calc(50% + 30px)',
          fontFamily: 'var(--font-mono)', fontSize: 16.5, fontWeight: 700,
          color: SI.yellow, letterSpacing: 1, whiteSpace: 'nowrap',
        }}>
          {label}
        </span>
      )}
    </div>
  );
}

function CgStep({
  icon: Icon, step, name, condition, action, accent,
}: {
  icon: CgIcon;
  step: string;
  name: string;
  condition: string;
  action: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <div style={{
      flex: accent ? 1.28 : 1, minHeight: 0,
      display: 'grid', gridTemplateColumns: '350px 1fr',
      border: `1.5px solid ${accent ? 'rgba(167,139,250,0.45)' : SI.edge}`,
      borderRadius: 13,
      background: 'transparent',
      overflow: 'hidden',
    }}>
      {/* identity zone */}
      <div style={{
        borderRight: `1.5px solid ${SI.edge2}`,
        padding: '0 32px',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 11,
      }}>
        <Icon size={28} color={accent ? SI.purple : SI.purple} strokeWidth={2} />
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 16, letterSpacing: 2.6,
          textTransform: 'uppercase', color: SI.text3, fontWeight: 700,
        }}>{step}</div>
        <div style={{ fontSize: 28, fontWeight: 700, color: '#fff', letterSpacing: -0.4, lineHeight: 1.1 }}>
          {name}
        </div>
      </div>
      {/* logic zone */}
      <div style={{
        padding: '0 40px',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 9,
      }}>
        <div style={{ fontSize: 21, fontWeight: 600, color: '#fff', lineHeight: 1.3 }}>
          {condition}
        </div>
        <div style={{ fontSize: 18.5, color: SI.text2, lineHeight: 1.5 }}>
          {action}
        </div>
      </div>
    </div>
  );
}

export function CommandGenSlide() {
  return (
    <div className="slide" style={{
      padding: 0, alignItems: 'stretch', justifyContent: 'flex-start',
    }}>
      <div style={{
        width: '100%', height: '100%',
        padding: '38px 64px',
        display: 'flex', flexDirection: 'column',
        boxSizing: 'border-box',
      }}>

        {/* HEADER */}
        <motion.div custom={0} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 18 }}>
          <div style={{
            width: 60, height: 60, borderRadius: 14,
            background: 'transparent', border: `1.5px solid rgba(167,139,250,0.5)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Wrench size={28} color={SI.purple} strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 50, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>
              Command Generation
            </div>
            <div style={{ fontSize: 18, color: SI.text2, marginTop: 4, fontWeight: 400 }}>
              A decision cascade — the cheapest method that produces a working command wins
            </div>
          </div>
        </motion.div>

        {/* CASCADE */}
        <motion.div custom={1} variants={siFade} initial="hidden" animate="visible"
          style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>

          {/* input pill */}
          <div style={{
            flexShrink: 0, alignSelf: 'center',
            display: 'flex', alignItems: 'center', gap: 14,
            border: `1.5px solid ${SI.edge}`, borderRadius: 999,
            padding: '11px 26px', background: 'transparent',
          }}>
            <FileInput size={18} color={SI.purple} strokeWidth={2} />
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: 15.5, letterSpacing: 2,
              textTransform: 'uppercase', color: SI.purple, fontWeight: 700,
            }}>From Smart Import</span>
            <span style={{ width: 1, height: 17, background: SI.edge2 }} />
            <span style={{ fontSize: 18.5, color: '#fff', fontWeight: 500 }}>
              a rule + its detected platform
            </span>
          </div>

          <CgArrow />

          <CgStep
            icon={Layers} step="Step 01 · Template"
            name="Template"
            condition="Is there a ready-made template for this rule's platform?"
            action="Yes → fill the command from 16 Jinja2 templates across 7 transports. Deterministic, zero LLM cost."
          />

          <CgArrow label="no template match" />

          <CgStep
            icon={Database} step="Step 02 · Cache"
            name="Cache"
            condition="Has a similar rule already been solved in another benchmark?"
            action="Yes → reuse that proven command, matched by Jaccard similarity scoring."
          />

          <CgArrow label="no cache hit" />

          <CgStep
            icon={Sparkles} step="Step 03 · LLM"
            name="LLM"
            condition="Nothing matched — generate the command from scratch."
            action="The LLM writes a fresh command. Used only for rules that templates and cache can't cover."
          />

          <CgArrow label="command generated" />

          <CgStep
            icon={Container} step="Validate" accent
            name="Docker dry-run"
            condition="Every generated command is test-run in an ephemeral Docker container."
            action={
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div>
                  <strong style={{ color: '#fff', fontWeight: 700 }}>Pass</strong>
                  {' '}→ command accepted, stored as a DSL expression.
                </div>
                <div>
                  <strong style={{ color: SI.yellow, fontWeight: 700 }}>Fail</strong>
                  {' '}→ self-healing auto-flags it and regenerates until it passes&nbsp;↺
                </div>
              </div>
            }
          />
        </motion.div>

        {/* FOOTER: 2 KEY BULLETS */}
        <motion.div custom={2} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, marginTop: 18 }}>
          {[
            { glyph: '67%', title: 'Template-first economics',
              sub: '67.1% of rules are covered with zero LLM cost — the model only fills genuine gaps.' },
            { glyph: '{ }', title: 'Expression DSL',
              sub: 'Every check is encoded as contains: / regex: / >= / && — deterministic and auditable.' },
          ].map((b) => (
            <div key={b.title} style={{
              background: 'transparent',
              border: `1.5px solid ${SI.edge}`,
              borderRadius: 12,
              padding: '16px 24px',
              display: 'flex', gap: 18, alignItems: 'center',
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: 11, flexShrink: 0,
                border: `1.5px solid rgba(255,230,0,0.5)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-mono)', fontSize: 19, fontWeight: 700, color: SI.yellow,
              }}>{b.glyph}</div>
              <div>
                <div style={{ fontSize: 21, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>{b.title}</div>
                <div style={{ fontSize: 18, color: SI.text2, marginTop: 3, lineHeight: 1.5 }}>{b.sub}</div>
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   FORGE COPILOT — icon-container bullets + hub
   ═══════════════════════════════════════════ */
const COP_AMBER = '#F59E0B';

export function CopilotSlide() {
  const bullets = [
    { icon: Bot,        title: 'Agentic AI chat',     sub: 'Reasons through each request with a 5-iteration tool-calling loop.' },
    { icon: Wrench,     title: '30 registered tools', sub: 'Rule CRUD, pipeline control, quality checks, gap analysis.' },
    { icon: ShieldCheck,title: 'Anti-hallucination',  sub: 'Forced workflows, hallucination detector, tool-name validation.' },
    { icon: GitBranch,  title: 'Multi-agent pipeline',sub: 'Mine → Template Match → Gap Analysis → LLM Generation.' },
  ];

  return (
    <div className="slide" style={{
      padding: 0, alignItems: 'stretch', justifyContent: 'flex-start',
    }}>
      <div style={{
        width: '100%', height: '100%',
        padding: '40px 64px',
        display: 'flex', flexDirection: 'column',
        boxSizing: 'border-box',
      }}>

        {/* HEADER */}
        <motion.div custom={0} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 30 }}>
          <div style={{
            width: 64, height: 64, borderRadius: 14,
            background: 'transparent', border: `1.5px solid rgba(245,158,11,0.5)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Sparkles size={30} color={COP_AMBER} strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 52, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>
              Forge Copilot
            </div>
            <div style={{ fontSize: 19, color: SI.text2, marginTop: 5, fontWeight: 400 }}>
              An AI-powered assistant for building and refining benchmarks
            </div>
          </div>
        </motion.div>

        {/* MAIN: bullets (left) + hub (right) */}
        <motion.div custom={1} variants={siFade} initial="hidden" animate="visible"
          style={{
            flex: 1, minHeight: 0,
            display: 'grid', gridTemplateColumns: '46fr 54fr', gap: 48,
            alignItems: 'stretch',
          }}>

          {/* LEFT — icon-container bullets */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, height: '100%' }}>
            {bullets.map((b) => (
              <div key={b.title} style={{
                flex: 1, minHeight: 0,
                background: 'transparent',
                border: `1.5px solid ${SI.edge}`,
                borderRadius: 14,
                padding: '24px 30px',
                display: 'flex', gap: 24, alignItems: 'center',
              }}>
                <div style={{
                  width: 66, height: 66, borderRadius: 13, flexShrink: 0,
                  border: `1.5px solid rgba(245,158,11,0.5)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <b.icon size={30} color={COP_AMBER} strokeWidth={2} />
                </div>
                <div>
                  <div style={{ fontSize: 26, fontWeight: 700, color: '#fff', letterSpacing: -0.3 }}>{b.title}</div>
                  <div style={{ fontSize: 19, color: SI.text2, marginTop: 5, lineHeight: 1.5 }}>{b.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT — hub diagram, enlarged */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ transform: 'scale(1.22)', transformOrigin: 'center' }}>
              <HubSpoke center="Copilot" color={COP_AMBER}
                spokes={['Search', 'Create', 'Edit', 'Quality', 'Pipeline', 'Gaps']} />
            </div>
          </div>
        </motion.div>

        {/* FOOTER — key stat bar */}
        <motion.div custom={2} variants={siFade} initial="hidden" animate="visible"
          style={{
            marginTop: 30,
            background: 'transparent',
            border: `1.5px solid ${SI.edge}`,
            borderRadius: 12,
            padding: '18px 28px',
            display: 'flex', gap: 20, alignItems: 'center',
          }}>
          <div style={{
            width: 54, height: 54, borderRadius: 11, flexShrink: 0,
            border: `1.5px solid rgba(245,158,11,0.5)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Sparkles size={26} color={COP_AMBER} strokeWidth={2} />
          </div>
          <div style={{ fontSize: 20, color: '#fff', fontWeight: 500, lineHeight: 1.45 }}>
            <strong style={{ fontWeight: 700 }}>30 tools · 7 prompt templates</strong>
            <span style={{ color: SI.text2 }}> — with a zero-LLM fallback via regex intent classification.</span>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   QUALITY SYSTEM — 3 layer bands + confidence chart
   ═══════════════════════════════════════════ */
const QS_TIERS = [
  { score: 0.85, label: 'Template' },
  { score: 0.80, label: 'Curated' },
  { score: 0.70, label: 'Calibrated' },
  { score: 0.65, label: 'LLM-validated' },
  { score: 0.55, label: 'Self-healed' },
  { score: 0.50, label: 'LLM-generated' },
  { score: 0.40, label: 'Copilot' },
];

function QsBand({
  layerNum, layerName, when, icon: Icon, components,
}: {
  layerNum: string;
  layerName: string;
  when: string;
  icon: CgIcon;
  components: { name: string; desc: string }[];
}) {
  return (
    <div style={{
      flex: 1, minHeight: 0,
      display: 'grid',
      gridTemplateColumns: `300px repeat(${components.length}, 1fr)`,
      border: `1.5px solid ${SI.edge}`,
      borderRadius: 13,
      background: 'transparent',
      overflow: 'hidden',
    }}>
      {/* identity panel */}
      <div style={{
        borderRight: `1.5px solid ${SI.edge2}`,
        padding: '0 30px',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 8,
      }}>
        <Icon size={25} color={SI.purple} strokeWidth={2} />
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 15.5, letterSpacing: 2.5,
          textTransform: 'uppercase', color: SI.text3, fontWeight: 700,
        }}>Layer {layerNum}</div>
        <div style={{ fontSize: 26, fontWeight: 700, color: '#fff', letterSpacing: -0.4, lineHeight: 1.1 }}>
          {layerName}
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15.5, color: SI.purple, letterSpacing: 0.4 }}>
          {when}
        </div>
      </div>
      {/* component panels */}
      {components.map((c, i) => (
        <div key={c.name} style={{
          borderLeft: i === 0 ? 'none' : `1.5px solid ${SI.edge2}`,
          padding: '0 26px',
          display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 8,
        }}>
          <div style={{ fontSize: 19, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>{c.name}</div>
          <div style={{ fontSize: 17.5, color: SI.text2, lineHeight: 1.5 }}>{c.desc}</div>
        </div>
      ))}
    </div>
  );
}

export function QualitySlide() {
  return (
    <div className="slide" style={{
      padding: 0, alignItems: 'stretch', justifyContent: 'flex-start',
    }}>
      <div style={{
        width: '100%', height: '100%',
        padding: '40px 64px',
        display: 'flex', flexDirection: 'column',
        boxSizing: 'border-box',
      }}>

        {/* HEADER */}
        <motion.div custom={0} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 22 }}>
          <div style={{
            width: 64, height: 64, borderRadius: 14,
            background: 'transparent', border: `1.5px solid rgba(167,139,250,0.5)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <CheckCircle size={30} color={SI.purple} strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 52, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>
              Quality System
            </div>
            <div style={{ fontSize: 19, color: SI.text2, marginTop: 5, fontWeight: 400 }}>
              Command correctness, validated at every stage of the lifecycle
            </div>
          </div>
        </motion.div>

        {/* 3 LAYER BANDS */}
        <motion.div custom={1} variants={siFade} initial="hidden" animate="visible"
          style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <QsBand
            layerNum="01" layerName="Build-Time" when="during pack generation" icon={Hammer}
            components={[
              { name: 'DB Templates', desc: 'Deterministic command chains — 67.1% of database rules matched, zero LLM.' },
              { name: 'Static Validator', desc: 'Transport-aware syntax checks — caught 42 errors across 5,644 rules.' },
              { name: 'Semantic Reviewer', desc: 'LLM flags inversions & tautologies, proposes one-click fixes.' },
            ]}
          />
          <QsBand
            layerNum="02" layerName="Runtime" when="during scan execution" icon={Zap}
            components={[
              { name: 'Environment Discovery', desc: 'Probes the target for real paths, versions & config locations first.' },
              { name: 'Self-Healing', desc: 'Classifies the error, then pattern-fixes or regenerates the command.' },
              { name: 'Calibration Engine', desc: 'Recalibrates expressions from the actual scan output.' },
            ]}
          />
          <QsBand
            layerNum="03" layerName="CI · Release" when="before a pack ships" icon={ShieldCheck}
            components={[
              { name: 'Container Matrix', desc: 'Runs every command on a default and a hardened container.' },
              { name: 'Differential Verdict', desc: 'GOOD · SUSPICIOUS · BROKEN — flags checks that prove nothing.' },
              { name: 'Release Gate', desc: 'Broken commands are caught before the pack ever ships.' },
            ]}
          />
        </motion.div>

        {/* FOOTER — confidence-score provenance chart */}
        <motion.div custom={2} variants={siFade} initial="hidden" animate="visible"
          style={{
            marginTop: 20,
            border: `1.5px solid ${SI.edge}`,
            borderRadius: 13,
            padding: '20px 30px',
            display: 'grid', gridTemplateColumns: '370px 1fr', gap: 34,
            alignItems: 'center',
          }}>
          {/* heading */}
          <div>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 15.5, letterSpacing: 2.5,
              textTransform: 'uppercase', color: SI.purple, fontWeight: 700, marginBottom: 8,
            }}>Confidence Score</div>
            <div style={{ fontSize: 18, color: SI.text2, lineHeight: 1.5 }}>
              Every command carries one — it tracks the command's <strong style={{ color: '#fff', fontWeight: 600 }}>provenance</strong>,
              from a deterministic template down to a copilot gap-fill.
            </div>
          </div>
          {/* 7-tier bar chart */}
          <div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, height: 104 }}>
              {QS_TIERS.map((t) => {
                const op = 0.22 + ((t.score - 0.40) / 0.45) * 0.62;
                return (
                  <div key={t.label} style={{
                    flex: 1, display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'flex-end', gap: 7, height: '100%',
                  }}>
                    <div style={{
                      fontFamily: 'var(--font-mono)', fontSize: 18, fontWeight: 700, color: '#fff',
                    }}>{t.score.toFixed(2)}</div>
                    <div style={{
                      width: '100%', maxWidth: 92,
                      height: `${(t.score / 0.85) * 74}px`,
                      background: `rgba(167,139,250,${op})`,
                      border: `1px solid rgba(167,139,250,0.65)`,
                      borderRadius: '5px 5px 0 0',
                    }} />
                  </div>
                );
              })}
            </div>
            <div style={{ height: 1.5, background: SI.edge2, margin: '0 0 8px' }} />
            <div style={{ display: 'flex', gap: 14 }}>
              {QS_TIERS.map((t) => (
                <div key={t.label} style={{
                  flex: 1, textAlign: 'center',
                  fontFamily: 'var(--font-mono)', fontSize: 15.5, color: SI.text3,
                  letterSpacing: 0.3,
                }}>{t.label}</div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

const LN = '#8B5CF6';
const LN_BORDER = 'rgba(139,92,246,0.55)';

export function LensSlide() {
  const missions = [
    { id: '#38', name: 'Q1 baseline',  scans: 14, ts: 'Jan 2026' },
    { id: '#41', name: 'Linux infra',  scans:  9, ts: 'Feb 2026' },
    { id: '#42', name: 'Windows AD',   scans: 11, ts: 'Mar 2026' },
    { id: '#44', name: 'DB hardening', scans:  7, ts: 'Apr 2026' },
    { id: '#46', name: 'Re-audit run', scans: 12, ts: 'May 2026' },
  ];

  const outputs = [
    { icon: Layers,    label: 'Categories', brief: 'severity · domain · standard breakdown' },
    { icon: GitBranch, label: 'Patterns',   brief: 'recurring gaps across every target' },
    { icon: Scale,     label: 'Deltas',     brief: 'mission-over-mission diff' },
    { icon: Sparkles,  label: 'Insights',   brief: 'audience-aware executive briefing' },
  ];

  /* ── Fixed-pixel canvas geometry ── */
  const W = 1600, H = 560;
  const MISS_X = 0, MISS_W = 440, MISS_RIGHT = MISS_X + MISS_W;
  const OUT_X = W - 440, OUT_W = 440, OUT_LEFT = OUT_X;
  const LENS_CX = W / 2, LENS_CY = H / 2;
  const LENS_R  = 140;

  // mission cards (5): header at y=38, cards stacked 84h + 12gap from y=72
  const MISS_HEAD_Y = 38;
  const MISS_CARD_H = 84, MISS_GAP = 12, MISS_START_Y = 72;
  const missionCenter = (i: number) => MISS_START_Y + i * (MISS_CARD_H + MISS_GAP) + MISS_CARD_H / 2;

  // output cards (4): header at y=58, cards 100h + 16gap from y=94
  const OUT_HEAD_Y = 58;
  const OUT_CARD_H = 100, OUT_GAP = 16, OUT_START_Y = 94;
  const outputCenter = (i: number) => OUT_START_Y + i * (OUT_CARD_H + OUT_GAP) + OUT_CARD_H / 2;

  return (
    <div className="slide" style={{
      padding: 0, alignItems: 'stretch', justifyContent: 'flex-start',
    }}>
      <div style={{
        width: '100%', height: '100%',
        padding: '36px 56px',
        display: 'flex', flexDirection: 'column',
        boxSizing: 'border-box',
      }}>

        {/* HEADER */}
        <motion.div custom={0} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 14 }}>
          <div style={{
            width: 70, height: 70, borderRadius: 15,
            background: 'transparent', border: `1.5px solid ${LN_BORDER}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Eye size={33} color={LN} strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 57, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>
              Forge Lens
            </div>
            <div style={{ fontSize: 21, color: SI.text2, marginTop: 5, fontWeight: 400 }}>
              Many missions in — one cross-cutting narrative out.
            </div>
          </div>
        </motion.div>

        {/* HERO — fixed-pixel canvas (W×H) with pixel-aligned rays */}
        <motion.div custom={1} variants={siFade} initial="hidden" animate="visible"
          style={{
            flex: 1, minHeight: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
          <div style={{ position: 'relative', width: W, height: H }}>

            {/* RAYS — drawn first so they sit under the lens body */}
            <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}
                 style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <linearGradient id="ln-ray-in" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%"   stopColor={LN} stopOpacity="0.10" />
                  <stop offset="100%" stopColor={LN} stopOpacity="0.75" />
                </linearGradient>
                <linearGradient id="ln-ray-out" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%"   stopColor={LN} stopOpacity="0.75" />
                  <stop offset="100%" stopColor={LN} stopOpacity="0.10" />
                </linearGradient>
                <radialGradient id="ln-glow">
                  <stop offset="0%"   stopColor={LN} stopOpacity="0.18" />
                  <stop offset="100%" stopColor={LN} stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* ambient glow */}
              <circle cx={LENS_CX} cy={LENS_CY} r={LENS_R + 110} fill="url(#ln-glow)" />

              {/* converging rays: mission card right edge → lens center */}
              {missions.map((_, i) => (
                <line key={`in-${i}`}
                  x1={MISS_RIGHT} y1={missionCenter(i)}
                  x2={LENS_CX}    y2={LENS_CY}
                  stroke="url(#ln-ray-in)" strokeWidth="1.5" />
              ))}

              {/* diverging rays: lens center → output card left edge */}
              {outputs.map((_, i) => (
                <line key={`out-${i}`}
                  x1={LENS_CX}    y1={LENS_CY}
                  x2={OUT_LEFT}   y2={outputCenter(i)}
                  stroke="url(#ln-ray-out)" strokeWidth="1.5" />
              ))}

              {/* outer dashed lens ring */}
              <circle cx={LENS_CX} cy={LENS_CY} r={LENS_R + 26} fill="none"
                stroke="rgba(139,92,246,0.22)" strokeWidth="1.2" strokeDasharray="4 6" />
              <circle cx={LENS_CX} cy={LENS_CY} r={LENS_R + 10} fill="none"
                stroke="rgba(139,92,246,0.38)" strokeWidth="1.2" strokeDasharray="3 5" />
            </svg>

            {/* LENS BODY — solid bg masks rays passing through */}
            <div style={{
              position: 'absolute', left: LENS_CX, top: LENS_CY,
              transform: 'translate(-50%, -50%)',
              width: LENS_R * 2, height: LENS_R * 2, borderRadius: '50%',
              border: `2.5px solid ${LN}`,
              background: '#0a0a0e',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              zIndex: 2,
            }}>
              <Eye size={88} color={LN} strokeWidth={1.7} />
              <div style={{
                marginTop: 14,
                fontFamily: 'var(--font-mono)', fontSize: 17, letterSpacing: 3.5,
                color: LN, fontWeight: 700, textTransform: 'uppercase',
              }}>The Lens</div>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 15, letterSpacing: 0.5,
                color: SI.text3, marginTop: 6,
              }}>workspace AI pass</div>
            </div>

            {/* LEFT — mission column */}
            <div style={{
              position: 'absolute', left: MISS_X, top: 0, width: MISS_W, height: H,
              zIndex: 3,
            }}>
              <div style={{
                position: 'absolute', left: 4, top: MISS_HEAD_Y - 28,
                fontFamily: 'var(--font-mono)', fontSize: 17, letterSpacing: 3,
                textTransform: 'uppercase', color: SI.text3, fontWeight: 700,
              }}>Workspace · 5 missions</div>

              {missions.map((m, i) => {
                const top = MISS_START_Y + i * (MISS_CARD_H + MISS_GAP);
                return (
                  <div key={m.id} style={{
                    position: 'absolute', left: 0, top, width: MISS_W, height: MISS_CARD_H,
                    border: `1.5px solid ${SI.edge}`, borderRadius: 13,
                    padding: '0 22px',
                    display: 'grid', gridTemplateColumns: 'auto auto 1fr auto', gap: 14,
                    alignItems: 'center',
                    background: '#0a0a0e',
                  }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 10,
                      border: `1.5px solid ${LN_BORDER}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Crosshair size={22} color={LN} strokeWidth={2} />
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-mono)', fontSize: 18, fontWeight: 700, color: LN,
                      letterSpacing: 0.5,
                    }}>{m.id}</div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 19, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>{m.name}</div>
                      <div style={{
                        fontFamily: 'var(--font-mono)', fontSize: 15, color: SI.text3, marginTop: 2,
                      }}>{m.ts}</div>
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-mono)', fontSize: 17, color: SI.text2,
                      letterSpacing: 0.3,
                    }}>{m.scans} scans</div>
                  </div>
                );
              })}
            </div>

            {/* RIGHT — outputs column */}
            <div style={{
              position: 'absolute', left: OUT_X, top: 0, width: OUT_W, height: H,
              zIndex: 3,
            }}>
              <div style={{
                position: 'absolute', left: 4, top: OUT_HEAD_Y - 28,
                fontFamily: 'var(--font-mono)', fontSize: 17, letterSpacing: 3,
                textTransform: 'uppercase', color: SI.text3, fontWeight: 700,
              }}>Cross-Mission Outputs</div>

              {outputs.map((o, i) => {
                const top = OUT_START_Y + i * (OUT_CARD_H + OUT_GAP);
                return (
                  <div key={o.label} style={{
                    position: 'absolute', left: 0, top, width: OUT_W, height: OUT_CARD_H,
                    border: `1.5px solid ${LN_BORDER}`, borderRadius: 14,
                    padding: '0 22px',
                    display: 'flex', alignItems: 'center', gap: 18,
                    background: 'rgba(139,92,246,0.05)',
                  }}>
                    <div style={{
                      width: 60, height: 60, borderRadius: 13,
                      border: `1.5px solid ${LN_BORDER}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                      <o.icon size={30} color={LN} strokeWidth={2} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 22, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>{o.label}</div>
                      <div style={{ fontSize: 17.5, color: SI.text2, marginTop: 4, lineHeight: 1.35 }}>{o.brief}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* CALLOUTS — larger, more readable */}
        <motion.div custom={2} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, marginTop: 22 }}>
          {/* Delta */}
          <div style={{ padding: '6px 4px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
              <div style={{
                width: 62, height: 62, borderRadius: 13, flexShrink: 0,
                border: `1.5px solid ${LN_BORDER}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Scale size={32} color={LN} strokeWidth={2} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>
                  Mission-over-mission delta
                </div>
                <div style={{ fontSize: 18, color: SI.text2, marginTop: 3, lineHeight: 1.4 }}>
                  Three-bucket diff between any two re-audits.
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { Icon: TrendingUp,   label: 'Improved',     color: '#34D399', value: '+24 findings' },
                { Icon: TrendingDown, label: 'Regressed',    color: '#F87171', value: '-7 findings'  },
                { Icon: AlertCircle,  label: 'Still broken', color: LN,        value: '12 findings'  },
              ].map((b) => (
                <div key={b.label} style={{
                  flex: 1,
                  border: `1px solid ${SI.edge}`, borderRadius: 11,
                  padding: '12px 14px',
                  display: 'flex', alignItems: 'center', gap: 12,
                }}>
                  <b.Icon size={22} color={b.color} strokeWidth={2} />
                  <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                    <div style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>{b.label}</div>
                    <div style={{
                      fontFamily: 'var(--font-mono)', fontSize: 16, color: b.color, marginTop: 2,
                    }}>{b.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Fingerprint */}
          <div style={{ padding: '6px 4px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
              <div style={{
                width: 62, height: 62, borderRadius: 13, flexShrink: 0,
                border: `1.5px solid ${LN_BORDER}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Fingerprint size={32} color={LN} strokeWidth={2} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>
                  Workspace fingerprint
                </div>
                <div style={{ fontSize: 18, color: SI.text2, marginTop: 3, lineHeight: 1.4 }}>
                  Architectural patterns the auditor would otherwise miss.
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { Icon: Lock,    label: 'Auth drift',     hint: '4 of 5 missions'    },
                { Icon: Network, label: 'Network expose', hint: '11 shared findings' },
                { Icon: Bot,     label: 'AI rationale',   hint: 'per-pattern story'  },
              ].map((p) => (
                <div key={p.label} style={{
                  flex: 1,
                  border: `1px solid ${SI.edge}`, borderRadius: 11,
                  padding: '12px 14px',
                  display: 'flex', alignItems: 'center', gap: 12,
                }}>
                  <p.Icon size={22} color={LN} strokeWidth={2} />
                  <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                    <div style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>{p.label}</div>
                    <div style={{
                      fontFamily: 'var(--font-mono)', fontSize: 16, color: SI.text3, marginTop: 2,
                    }}>{p.hint}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MISSION CONTROL — hierarchy spine + connector layer
   ═══════════════════════════════════════════ */
const MC = '#34D399';
const MC_BORDER = 'rgba(52,211,153,0.55)';

function McNode({
  shape, icon: Icon, label, descriptor, sub, highlight,
}: {
  shape: 'rect' | 'circle' | 'diamond';
  icon: CgIcon;
  label: string;
  descriptor: string;
  sub?: string;
  highlight?: boolean;
}) {
  const border = `1.5px solid ${highlight ? MC : MC_BORDER}`;
  let shapeEl: React.ReactNode;
  if (shape === 'circle') {
    shapeEl = (
      <div style={{
        width: 162, height: 162, borderRadius: '50%', border,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: highlight ? 'rgba(52,211,153,0.06)' : 'transparent',
      }}>
        <Icon size={58} color={MC} strokeWidth={1.9} />
      </div>
    );
  } else if (shape === 'diamond') {
    shapeEl = (
      <div style={{ width: 162, height: 162, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{
          width: 116, height: 116, transform: 'rotate(45deg)', borderRadius: 14, border,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ transform: 'rotate(-45deg)' }}>
            <Icon size={52} color={MC} strokeWidth={1.9} />
          </div>
        </div>
      </div>
    );
  } else {
    shapeEl = (
      <div style={{
        width: 162, height: 162, borderRadius: 30, border,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: highlight ? 'rgba(52,211,153,0.06)' : 'transparent',
      }}>
        <Icon size={58} color={MC} strokeWidth={1.9} />
      </div>
    );
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 17, width: 224 }}>
      {shapeEl}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 29, fontWeight: 700, color: '#fff', letterSpacing: -0.3 }}>{label}</div>
        <div style={{ fontSize: 19.5, color: SI.text2, marginTop: 6, lineHeight: 1.4 }}>{descriptor}</div>
        {sub && (
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 16, color: MC,
            marginTop: 9, letterSpacing: 0.3,
          }}>{sub}</div>
        )}
      </div>
    </div>
  );
}

function McArrow({ label }: { label: string }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9,
      width: 124, marginTop: 60,
    }}>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 17, letterSpacing: 1.8,
        textTransform: 'uppercase', color: SI.text3, fontWeight: 700,
      }}>{label}</div>
      <svg width="124" height="15" viewBox="0 0 124 15" fill="none">
        <line x1="2" y1="7.5" x2="112" y2="7.5" stroke="rgba(52,211,153,0.5)" strokeWidth="2" />
        <path d="M106 2.5 L116 7.5 L106 12.5" stroke="rgba(52,211,153,0.8)" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function MissionControlSlide() {
  const connectors = [
    { icon: Terminal,   name: 'SSH',         sub: 'Linux hosts' },
    { icon: Monitor,    name: 'WinRM',       sub: 'Windows hosts' },
    { icon: Network,    name: 'Netmiko',     sub: 'network devices' },
    { icon: Database,   name: 'Databases',   sub: '5 SQL / NoSQL engines' },
    { icon: FolderTree, name: 'LDAP / AD',   sub: 'discover + bulk-add' },
    { icon: Radio,      name: 'Agent',       sub: 'firewalled hosts' },
    { icon: FileDown,   name: 'Script Export', sub: 'air-gapped' },
  ];

  return (
    <div className="slide" style={{
      padding: 0, alignItems: 'stretch', justifyContent: 'flex-start',
    }}>
      <div style={{
        width: '100%', height: '100%',
        padding: '40px 64px',
        display: 'flex', flexDirection: 'column',
        boxSizing: 'border-box',
      }}>

        {/* HEADER */}
        <motion.div custom={0} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 14 }}>
          <div style={{
            width: 70, height: 70, borderRadius: 15,
            background: 'transparent', border: `1.5px solid ${MC_BORDER}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Radar size={33} color={MC} strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 57, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>
              Mission Control
            </div>
            <div style={{ fontSize: 21, color: SI.text2, marginTop: 5, fontWeight: 400 }}>
              The hierarchy that organizes every audit — and the connectors that reach every system
            </div>
          </div>
        </motion.div>

        {/* DIAGRAM — fills the remaining vertical space */}
        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>

        {/* HIERARCHY SPINE */}
        <motion.div custom={1} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', marginTop: 52 }}>
          <McNode shape="rect" icon={Building2} label="Client"
            descriptor="the audited organization" />
          <McArrow label="groups" />
          <McNode shape="rect" icon={Crosshair} label="Mission"
            descriptor="one audit engagement" sub="created → in&nbsp;progress → locked" />
          <McArrow label="scopes" />
          <McNode shape="rect" icon={Server} label="Target"
            descriptor="a system in scope" highlight />
          <McArrow label="runs" />
          <McNode shape="circle" icon={ScanLine} label="Scan"
            descriptor="one execution run" />
          <McArrow label="yields" />
          <McNode shape="diamond" icon={Flag} label="Finding"
            descriptor="PASS / FAIL per rule" />
        </motion.div>

        {/* DROP — stretchy connector line from Target to connector layer */}
        <motion.div custom={2} variants={siFade} initial="hidden" animate="visible"
          style={{
            flex: 1, minHeight: 56,
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            margin: '18px 0',
          }}>
          <div style={{ flex: 1, width: 2, background: 'rgba(52,211,153,0.5)' }} />
          <svg width="18" height="13" viewBox="0 0 18 13" fill="none">
            <path d="M3 2 L9 11 L15 2" stroke="rgba(52,211,153,0.85)" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>

        {/* CONNECTOR LAYER */}
        <motion.div custom={3} variants={siFade} initial="hidden" animate="visible"
          style={{
            border: `1.5px solid ${SI.edge}`, borderRadius: 16,
            padding: '30px 40px 34px',
            display: 'flex', flexDirection: 'column', gap: 24,
          }}>
          {/* heading */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: 17.5, letterSpacing: 2.5,
              textTransform: 'uppercase', color: MC, fontWeight: 700,
            }}>Reaching the target</span>
            <span style={{ fontSize: 18, color: SI.text2 }}>
              Eleven connectors — one for every kind of system.
            </span>
          </div>

          {/* connector tiles */}
          <div style={{
            display: 'flex',
            border: `1.5px solid ${SI.edge2}`, borderRadius: 12, overflow: 'hidden',
          }}>
            {connectors.map((c, i) => (
              <div key={c.name} style={{
                flex: 1,
                borderLeft: i === 0 ? 'none' : `1.5px solid ${SI.edge2}`,
                padding: '30px 12px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
              }}>
                <c.icon size={37} color={MC} strokeWidth={2} />
                <div style={{ fontSize: 21, fontWeight: 700, color: '#fff' }}>{c.name}</div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 16.5, color: SI.text3,
                  textAlign: 'center', letterSpacing: 0.2,
                }}>{c.sub}</div>
              </div>
            ))}
          </div>

          {/* callouts */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            {[
              { icon: RefreshCw, title: 'Dual-connector fallback',
                desc: 'If the primary transport fails, AuditForge auto-retries on a secondary.' },
              { icon: Lock, title: 'Encrypted credentials',
                desc: 'Connection secrets are Fernet-encrypted and stored per target.' },
            ].map((cl) => (
              <div key={cl.title} style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <div style={{
                  width: 60, height: 60, borderRadius: 13, flexShrink: 0,
                  border: `1.5px solid ${MC_BORDER}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <cl.icon size={29} color={MC} strokeWidth={2} />
                </div>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>{cl.title}</div>
                  <div style={{ fontSize: 18, color: SI.text2, marginTop: 3, lineHeight: 1.45 }}>{cl.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        </div>

      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   FORGE DISCOVERY — scan stages + host inference
   ═══════════════════════════════════════════ */
const DC = '#F97316';
const DC_BORDER = 'rgba(249,115,22,0.55)';

function DcStage({
  layer, name, icon: Icon, brief, chips,
}: {
  layer: string; name: string; icon: CgIcon; brief: string; chips: string[];
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, width: 320 }}>
      <div style={{
        width: 180, height: 180, borderRadius: '50%',
        border: `1.5px solid ${DC_BORDER}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative',
      }}>
        <div style={{
          position: 'absolute', inset: 13, borderRadius: '50%',
          border: `1px dashed rgba(249,115,22,0.25)`,
        }} />
        <Icon size={66} color={DC} strokeWidth={1.9} />
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 17, letterSpacing: 2.4,
          textTransform: 'uppercase', color: SI.text3, fontWeight: 700,
        }}>{layer}</div>
        <div style={{ fontSize: 33, fontWeight: 700, color: '#fff', letterSpacing: -0.3, marginTop: 7 }}>{name}</div>
        <div style={{ fontSize: 18, color: SI.text2, marginTop: 6, lineHeight: 1.4 }}>{brief}</div>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, justifyContent: 'center', maxWidth: 310 }}>
        {chips.map((c) => (
          <span key={c} style={{
            fontFamily: 'var(--font-mono)', fontSize: 16.5, color: '#fff',
            padding: '5px 12px',
            border: `1px solid rgba(249,115,22,0.45)`,
            borderRadius: 7,
            letterSpacing: 0.2,
          }}>{c}</span>
        ))}
      </div>
    </div>
  );
}

function DcArrow() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      width: 92, marginTop: 83,
    }}>
      <svg width="92" height="14" viewBox="0 0 92 14" fill="none">
        <line x1="2" y1="7" x2="80" y2="7" stroke="rgba(249,115,22,0.5)" strokeWidth="2" strokeDasharray="5 5" />
        <path d="M74 2 L84 7 L74 12" stroke="rgba(249,115,22,0.85)" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function DiscoverySlide() {
  const hostExamples = [
    { os: 'Linux',      osIcon: Terminal,  port: '22',           method: 'SSH',     methodIcon: Terminal },
    { os: 'Windows',    osIcon: Monitor,   port: '5985 · 3389',  method: 'WinRM',   methodIcon: Monitor  },
    { os: 'PostgreSQL', osIcon: Database,  port: '5432',         method: 'DB direct', methodIcon: Database },
    { os: 'Network',    osIcon: Network,   port: '161 · 22',     method: 'Netmiko', methodIcon: Network  },
  ];

  return (
    <div className="slide" style={{
      padding: 0, alignItems: 'stretch', justifyContent: 'flex-start',
    }}>
      <div style={{
        width: '100%', height: '100%',
        padding: '36px 52px',
        display: 'flex', flexDirection: 'column',
        boxSizing: 'border-box',
      }}>

        {/* HEADER */}
        <motion.div custom={0} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 14 }}>
          <div style={{
            width: 70, height: 70, borderRadius: 15,
            background: 'transparent', border: `1.5px solid ${DC_BORDER}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Search size={33} color={DC} strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 57, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>
              Forge Discovery
            </div>
            <div style={{ fontSize: 21, color: SI.text2, marginTop: 5, fontWeight: 400 }}>
              Network reconnaissance — four scan layers, every host fingerprinted, the right connector inferred
            </div>
          </div>
        </motion.div>

        {/* DIAGRAM — fills remaining space */}
        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>

          {/* SCAN STAGES */}
          <motion.div custom={1} variants={siFade} initial="hidden" animate="visible"
            style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', marginTop: 40 }}>
            <DcStage layer="Layer 2" name="ARP" icon={Cable}
              brief="MAC + vendor lookup" chips={['broadcast', 'OUI']} />
            <DcArrow />
            <DcStage layer="Layer 3" name="ICMP" icon={Activity}
              brief="Parallel ping sweep" chips={['liveness', '1s']} />
            <DcArrow />
            <DcStage layer="Layer 4" name="TCP" icon={Network}
              brief="47 curated ports · banners" chips={['22', '443', '3389', '5985', '5432']} />
            <DcArrow />
            <DcStage layer="Layer 5" name="App probes" icon={Radio}
              brief="6 UDP protocols" chips={['mDNS', 'SSDP', 'SNMP', 'NetBIOS', 'DNS', 'NTP']} />
          </motion.div>

          {/* DROP — short connector down to inference */}
          <motion.div custom={2} variants={siFade} initial="hidden" animate="visible"
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              margin: '24px 0',
            }}>
            <div style={{ width: 2, height: 38, background: 'rgba(249,115,22,0.5)' }} />
            <svg width="18" height="13" viewBox="0 0 18 13" fill="none">
              <path d="M3 2 L9 11 L15 2" stroke="rgba(249,115,22,0.85)" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>

          {/* INFERENCE PANEL — OS + connector inference (fills remaining height) */}
          <motion.div custom={3} variants={siFade} initial="hidden" animate="visible"
            style={{
              flex: 1, minHeight: 0,
              border: `1.5px solid ${SI.edge}`, borderRadius: 16,
              padding: '32px 40px 34px',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22,
            }}>
            {/* heading */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <Fingerprint size={32} color={DC} strokeWidth={2} />
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 18, letterSpacing: 2.5,
                textTransform: 'uppercase', color: DC, fontWeight: 700,
              }}>Fingerprint &amp; infer</span>
              <span style={{ fontSize: 19, color: SI.text2 }}>
                Open ports → OS guess → the connector Mission Control should use.
              </span>
            </div>

            {/* host cards row */}
            <div style={{
              display: 'flex',
              border: `1.5px solid ${SI.edge2}`, borderRadius: 12, overflow: 'hidden',
            }}>
              {hostExamples.map((h, i) => (
                <div key={h.os} style={{
                  flex: 1,
                  borderLeft: i === 0 ? 'none' : `1.5px solid ${SI.edge2}`,
                  padding: '32px 22px',
                  display: 'flex', alignItems: 'center', gap: 18,
                }}>
                  <div style={{
                    width: 66, height: 66, borderRadius: 13, flexShrink: 0,
                    border: `1.5px solid ${DC_BORDER}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <h.osIcon size={32} color={DC} strokeWidth={2} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 21, fontWeight: 700, color: '#fff' }}>{h.os}</div>
                    <div style={{
                      fontFamily: 'var(--font-mono)', fontSize: 17, color: SI.text3,
                      marginTop: 4, letterSpacing: 0.2,
                    }}>:{h.port}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <svg width="26" height="14" viewBox="0 0 26 14" fill="none">
                      <line x1="0" y1="7" x2="18" y2="7" stroke="rgba(249,115,22,0.7)" strokeWidth="1.8" />
                      <path d="M14 2.5 L21 7 L14 11.5" stroke="rgba(249,115,22,0.9)" strokeWidth="1.8"
                        strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div style={{
                      fontSize: 19, fontWeight: 600, color: '#fff', whiteSpace: 'nowrap',
                    }}>{h.method}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* callouts */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
              {[
                { icon: Container, title: 'Host-mode agent sidecar',
                  desc: 'Docker CAP_NET_RAW for real Layer-2 ARP and multicast — not just a ping sweep.' },
                { icon: ShieldCheck, title: 'Pure Python · zero dependencies',
                  desc: 'Runs on any host, in any container — no Nmap or external tools required.' },
              ].map((cl) => (
                <div key={cl.title} style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                  <div style={{
                    width: 64, height: 64, borderRadius: 13, flexShrink: 0,
                    border: `1.5px solid ${DC_BORDER}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <cl.icon size={31} color={DC} strokeWidth={2} />
                  </div>
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>{cl.title}</div>
                    <div style={{ fontSize: 18, color: SI.text2, marginTop: 3, lineHeight: 1.45 }}>{cl.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SCAN ENGINE — per-rule loop + modes + findings
   ═══════════════════════════════════════════ */
const SE = '#34D399';
const SE_BORDER = 'rgba(52,211,153,0.55)';

function SeTile({
  icon: Icon, name, sub, accent = SE, borderColor = SE_BORDER,
}: {
  icon: CgIcon; name: string; sub: string;
  accent?: string; borderColor?: string;
}) {
  return (
    <div style={{
      border: `1.5px solid ${SI.edge}`, borderRadius: 13,
      padding: '20px 22px',
      display: 'flex', gap: 16, alignItems: 'center',
    }}>
      <div style={{
        width: 56, height: 56, borderRadius: 12, flexShrink: 0,
        border: `1.5px solid ${borderColor}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon size={28} color={accent} strokeWidth={2} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>{name}</div>
        <div style={{ fontSize: 17, color: SI.text2, marginTop: 3, lineHeight: 1.4 }}>{sub}</div>
      </div>
    </div>
  );
}

function SeLoop() {
  const W = 700, H = 600;
  const cx = 350, cy = 300;
  const trackR = 190;
  const labelR = 220;
  const points = [
    { angle: 0,   label: 'Transport', icon: Network,  brief: 'infer sql / shell / ps / cli' },
    { angle: 72,  label: 'Execute',   icon: Play,     brief: 'run on the right connector' },
    { angle: 144, label: 'Evaluate',  icon: Scale,    brief: '3-tier error classification' },
    { angle: 216, label: 'Self-heal', icon: RefreshCw, brief: 'pattern fix · LLM regen' },
    { angle: 288, label: 'Store',     icon: Save,     brief: 'finding saved · next rule' },
  ];
  const polar = (deg: number, r: number) => ({
    x: cx + r * Math.sin((deg * Math.PI) / 180),
    y: cy - r * Math.cos((deg * Math.PI) / 180),
  });

  // rotation-arrow arc from 0° to 36°
  const arc0 = polar(0, trackR);
  const arc1 = polar(36, trackR);
  // arrowhead at end of arc, tangent direction
  const tA = (36 * Math.PI) / 180;
  const tx = Math.cos(tA), ty = Math.sin(tA);
  const ahLen = 14, ahWid = 7;
  const ah1 = { x: arc1.x - ahLen * tx - ahWid * -ty, y: arc1.y - ahLen * ty - ahWid * tx };
  const ah2 = { x: arc1.x - ahLen * tx + ahWid * -ty, y: arc1.y - ahLen * ty + ahWid * tx };

  return (
    <div style={{ position: 'relative', width: W, height: H }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', inset: 0 }}>
        {/* ambient inner glow */}
        <defs>
          <radialGradient id="se-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(52,211,153,0.10)" />
            <stop offset="100%" stopColor="rgba(52,211,153,0)" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={trackR - 10} fill="url(#se-glow)" />

        {/* track */}
        <circle cx={cx} cy={cy} r={trackR} fill="none"
          stroke="rgba(52,211,153,0.4)" strokeWidth="1.5" strokeDasharray="6 5" />
        {/* inner subtle ring */}
        <circle cx={cx} cy={cy} r={trackR - 78} fill="none"
          stroke="rgba(52,211,153,0.18)" strokeWidth="1" strokeDasharray="3 4" />

        {/* rotation indicator — solid arc + arrowhead */}
        <path d={`M ${arc0.x} ${arc0.y} A ${trackR} ${trackR} 0 0 1 ${arc1.x} ${arc1.y}`}
          fill="none" stroke={SE} strokeWidth="4" strokeLinecap="round" />
        <path d={`M ${ah1.x} ${ah1.y} L ${arc1.x} ${arc1.y} L ${ah2.x} ${ah2.y}`}
          fill="none" stroke={SE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

        {/* 5 perimeter dots */}
        {points.map((p) => {
          const d = polar(p.angle, trackR);
          return (
            <g key={p.angle}>
              <circle cx={d.x} cy={d.y} r={13} fill="#0a0a0a" />
              <circle cx={d.x} cy={d.y} r={9} fill={SE} />
            </g>
          );
        })}
      </svg>

      {/* center label */}
      <div style={{
        position: 'absolute', left: cx, top: cy,
        transform: 'translate(-50%, -50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
        maxWidth: 200, textAlign: 'center',
      }}>
        <RefreshCw size={38} color={SE} strokeWidth={2} />
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 17.5, letterSpacing: 3,
          textTransform: 'uppercase', color: SE, fontWeight: 700,
        }}>Per-rule loop</div>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 15, color: SI.text3,
          lineHeight: 1.45,
        }}>connect &amp; env discovery happen once per scan</div>
      </div>

      {/* perimeter labels */}
      {points.map((p) => {
        const lp = polar(p.angle, labelR);
        const isTop    = p.angle === 0;
        const isRight  = p.angle === 72 || p.angle === 144;
        const isLeft   = p.angle === 216 || p.angle === 288;
        const wrap: React.CSSProperties = {
          position: 'absolute',
          display: 'flex', alignItems: 'center', gap: 12,
        };
        if (isTop) {
          wrap.left = lp.x; wrap.top = lp.y;
          wrap.transform = 'translate(-50%, -100%)';
          wrap.flexDirection = 'column';
          wrap.alignItems = 'center';
          wrap.gap = 8;
        } else if (isRight) {
          wrap.left = lp.x; wrap.top = lp.y;
          wrap.transform = 'translate(0, -50%)';
        } else if (isLeft) {
          wrap.left = lp.x; wrap.top = lp.y;
          wrap.transform = 'translate(-100%, -50%)';
        }
        return (
          <div key={p.angle} style={wrap}>
            {!isLeft && (
              <div style={{
                width: 52, height: 52, borderRadius: 13, flexShrink: 0,
                border: `1.5px solid ${SE_BORDER}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <p.icon size={24} color={SE} strokeWidth={2} />
              </div>
            )}
            <div style={{ textAlign: isLeft ? 'right' : isRight ? 'left' : 'center', maxWidth: 150 }}>
              <div style={{ fontSize: 19, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>{p.label}</div>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 15.5, color: SI.text2,
                marginTop: 4, lineHeight: 1.4,
              }}>{p.brief}</div>
            </div>
            {isLeft && (
              <div style={{
                width: 52, height: 52, borderRadius: 13, flexShrink: 0,
                border: `1.5px solid ${SE_BORDER}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <p.icon size={24} color={SE} strokeWidth={2} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function ScanEngineSlide() {
  const modes = [
    { icon: Activity, name: 'Network',       sub: 'live remote execution via connectors' },
    { icon: FileDown, name: 'Script Export', sub: 'offline ZIP for air-gapped runs' },
    { icon: Radio,    name: 'Agent',         sub: 'via the Forge Connect WebSocket' },
    { icon: Upload,   name: 'Import',        sub: 'replay third-party scan results' },
  ];
  const findings = [
    { icon: CheckCircle, name: 'PASS',           sub: 'compliant',          color: SE,           border: SE_BORDER },
    { icon: XCircle,     name: 'FAIL',           sub: 'non-compliant',      color: '#EF4444',    border: 'rgba(239,68,68,0.55)' },
    { icon: AlertCircle, name: 'ERROR',          sub: 'execution problem',  color: '#F59E0B',    border: 'rgba(245,158,11,0.55)' },
    { icon: HelpCircle,  name: 'MANUAL_REVIEW',  sub: 'human verdict needed', color: 'rgba(255,255,255,0.91)', border: 'rgba(255,255,255,0.3)' },
  ];

  return (
    <div className="slide" style={{
      padding: 0, alignItems: 'stretch', justifyContent: 'flex-start',
    }}>
      <div style={{
        width: '100%', height: '100%',
        padding: '38px 56px',
        display: 'flex', flexDirection: 'column',
        boxSizing: 'border-box',
      }}>

        {/* HEADER */}
        <motion.div custom={0} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 16 }}>
          <div style={{
            width: 70, height: 70, borderRadius: 15,
            background: 'transparent', border: `1.5px solid ${SE_BORDER}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Cpu size={33} color={SE} strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 57, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>
              Scan Engine
            </div>
            <div style={{ fontSize: 21, color: SI.text2, marginTop: 5, fontWeight: 400 }}>
              The execution loop — four ways in, one engine per rule, four kinds of finding out.
            </div>
          </div>
        </motion.div>

        {/* MAIN — 3 columns */}
        <motion.div custom={1} variants={siFade} initial="hidden" animate="visible"
          style={{
            flex: 1, minHeight: 0,
            display: 'grid', gridTemplateColumns: '440px 700px 440px',
            justifyContent: 'center', gap: 36,
            alignItems: 'center',
          }}>

          {/* LEFT — scan modes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 16, letterSpacing: 2.5,
              textTransform: 'uppercase', color: SE, fontWeight: 700, marginBottom: 4,
            }}>Modes &nbsp;·&nbsp; how rules come in</div>
            {modes.map((m) => <SeTile key={m.name} {...m} />)}
          </div>

          {/* CENTER — loop */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <SeLoop />
          </div>

          {/* RIGHT — findings outcomes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 16, letterSpacing: 2.5,
              textTransform: 'uppercase', color: SE, fontWeight: 700, marginBottom: 4,
            }}>Findings &nbsp;·&nbsp; what comes out</div>
            {findings.map((f) => (
              <SeTile key={f.name} icon={f.icon} name={f.name} sub={f.sub}
                accent={f.color} borderColor={f.border} />
            ))}
          </div>

        </motion.div>

        {/* BOTTOM — callouts */}
        <motion.div custom={2} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: 18 }}>
          {[
            { icon: FileText, title: 'Config Audit mode',
              desc: 'Offline assessment of network-device configs — 7 vendor parsers (Cisco IOS, FortiOS, JunOS, PAN-OS, Check Point, pfSense, fallback) evaluated against benchmark rules.' },
            { icon: Zap, title: 'Circuit breaker',
              desc: 'Twenty consecutive errors — almost certainly a connection failure — auto-abort the scan and disconnect cleanly.' },
          ].map((cl) => (
            <div key={cl.title} style={{
              border: `1.5px solid ${SI.edge}`, borderRadius: 13,
              padding: '18px 24px',
              display: 'flex', gap: 18, alignItems: 'center',
            }}>
              <div style={{
                width: 60, height: 60, borderRadius: 13, flexShrink: 0,
                border: `1.5px solid ${SE_BORDER}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <cl.icon size={28} color={SE} strokeWidth={2} />
              </div>
              <div>
                <div style={{ fontSize: 21, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>{cl.title}</div>
                <div style={{ fontSize: 18, color: SI.text2, marginTop: 3, lineHeight: 1.45 }}>{cl.desc}</div>
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   FORGE CONNECT — outbound WebSocket enrollment
   ═══════════════════════════════════════════ */
const CN = '#FFE600';
const CN_BORDER = 'rgba(255,230,0,0.55)';

function CnStep({
  num, icon: Icon, title, brief,
}: {
  num: number; icon: CgIcon; title: string; brief: string;
}) {
  return (
    <div style={{
      width: 500, flexShrink: 0,
      border: `1.5px solid ${SI.edge}`, borderRadius: 14,
      padding: '24px 28px',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
      position: 'relative',
    }}>
      <div style={{
        position: 'absolute', top: 14, left: 20,
        fontFamily: 'var(--font-mono)', fontSize: 18, fontWeight: 700,
        color: CN, letterSpacing: 1.8,
      }}>{num.toString().padStart(2, '0')}</div>
      <div style={{
        width: 78, height: 78, borderRadius: 16,
        border: `1.5px solid ${CN_BORDER}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginTop: 4,
      }}>
        <Icon size={36} color={CN} strokeWidth={2} />
      </div>
      <div style={{ fontSize: 25, fontWeight: 700, color: '#fff', letterSpacing: -0.2, textAlign: 'center' }}>
        {title}
      </div>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 17, color: SI.text2,
        textAlign: 'center', letterSpacing: 0.2, lineHeight: 1.45,
      }}>{brief}</div>
    </div>
  );
}

function CnChevron({ dir = 'right' }: { dir?: 'right' | 'left' }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0, width: 36,
      transform: dir === 'left' ? 'scaleX(-1)' : undefined,
    }}>
      <svg width="26" height="18" viewBox="0 0 26 18" fill="none">
        <path d="M4 3 L13 9 L4 15" stroke="rgba(255,230,0,0.75)" strokeWidth="2.6"
          strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 3 L22 9 L13 15" stroke="rgba(255,230,0,0.55)" strokeWidth="2.6"
          strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function CnTurn() {
  return (
    <div style={{
      display: 'flex', justifyContent: 'flex-end',
      padding: '6px 0',
    }}>
      <div style={{ width: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
        <svg width="34" height="56" viewBox="0 0 34 56" fill="none">
          <line x1="17" y1="2" x2="17" y2="42" stroke="rgba(255,230,0,0.65)" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M7 38 L17 52 L27 38" stroke="rgba(255,230,0,0.85)" strokeWidth="2.6"
            strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: 15, letterSpacing: 2,
          textTransform: 'uppercase', color: SI.text3, fontWeight: 700,
        }}>continues</span>
      </div>
    </div>
  );
}

export function ConnectSlide() {
  const steps = [
    { num: 1, icon: Plus,         title: 'Create session',  brief: 'unique 6-char code issued' },
    { num: 2, icon: ExternalLink, title: 'Open the portal', brief: 'target validates the code' },
    { num: 3, icon: Download,     title: 'Download agent',  brief: 'Linux or Windows script' },
    { num: 4, icon: Radio,        title: 'Dial out',        brief: 'outbound WebSocket egress' },
    { num: 5, icon: Send,         title: 'Send sysinfo',    brief: 'OS · IPs · open ports' },
    { num: 6, icon: Play,         title: 'Run scan',        brief: 'live progress streamed' },
  ];
  const row1 = steps.slice(0, 3);
  const row2 = [...steps.slice(3)].reverse(); // visually 06, 05, 04 left→right

  return (
    <div className="slide" style={{
      padding: 0, alignItems: 'stretch', justifyContent: 'flex-start',
    }}>
      <div style={{
        width: '100%', height: '100%',
        padding: '36px 56px',
        display: 'flex', flexDirection: 'column',
        boxSizing: 'border-box',
      }}>

        {/* HEADER */}
        <motion.div custom={0} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 14 }}>
          <div style={{
            width: 70, height: 70, borderRadius: 15,
            background: 'transparent', border: `1.5px solid ${CN_BORDER}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <LinkIcon size={33} color={CN} strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 57, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>
              Forge Connect
            </div>
            <div style={{ fontSize: 21, color: SI.text2, marginTop: 5, fontWeight: 400 }}>
              Outbound-only agent enrollment — for targets that can't accept inbound connections
            </div>
          </div>
        </motion.div>

        {/* HERO — Target | arrow assembly with shield checkpoint | AuditForge */}
        <motion.div custom={1} variants={siFade} initial="hidden" animate="visible"
          style={{
            display: 'grid', gridTemplateColumns: '1fr 460px 1fr',
            gap: 28, alignItems: 'stretch', height: 240, marginTop: 6,
          }}>

          {/* Target panel */}
          <div style={{
            border: `1.5px solid ${SI.edge}`, borderRadius: 16,
            padding: '22px 28px',
            display: 'flex', alignItems: 'center', gap: 22,
          }}>
            <div style={{
              width: 88, height: 88, borderRadius: 18, flexShrink: 0,
              border: `1.5px solid ${CN_BORDER}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Server size={42} color={CN} strokeWidth={2} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 15.5, letterSpacing: 2.5,
                textTransform: 'uppercase', color: SI.text3, fontWeight: 700,
              }}>The target</div>
              <div style={{ fontSize: 28, fontWeight: 700, color: '#fff', letterSpacing: -0.3, lineHeight: 1.1, marginTop: 4 }}>
                Behind a firewall
              </div>
              <div style={{ fontSize: 18, color: SI.text2, marginTop: 6, lineHeight: 1.5 }}>
                No inbound port — the host just runs a lightweight agent script.
              </div>
            </div>
          </div>

          {/* CENTER — arrow with shield checkpoint, labels above & below the arrow line */}
          <div style={{
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 18,
          }}>
            {/* OUTBOUND WEBSOCKET — above the arrow */}
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 17, letterSpacing: 4,
              color: CN, fontWeight: 700, textTransform: 'uppercase',
            }}>Outbound WebSocket</div>

            {/* The arrow + shield checkpoint */}
            <div style={{ position: 'relative', width: 440, height: 68 }}>
              <svg width="440" height="68" viewBox="0 0 440 68" style={{ position: 'absolute', inset: 0 }}>
                <defs>
                  <marker id="cn-aro" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="10" markerHeight="10" orient="auto-start-reverse">
                    <path d="M0,0 L12,6 L0,12 z" fill={CN} />
                  </marker>
                </defs>
                <line x1="6"   y1="34" x2="180" y2="34"
                      stroke={CN} strokeWidth="3.5" strokeLinecap="round" />
                <line x1="262" y1="34" x2="430" y2="34"
                      stroke={CN} strokeWidth="3.5" strokeLinecap="round"
                      markerEnd="url(#cn-aro)" />
              </svg>
              {/* Shield checkpoint — sits in the middle, masking the line */}
              <div style={{
                position: 'absolute', left: 220 - 34, top: 0,
                width: 68, height: 68, borderRadius: '50%',
                border: `2px solid ${CN}`, background: '#0a0a0e',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                zIndex: 2,
              }}>
                <Shield size={34} color={CN} strokeWidth={2} />
              </div>
            </div>

            {/* FIREWALL · EGRESS ONLY — below the arrow line, clear of any collision */}
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 15, letterSpacing: 2.5,
              color: SI.text3, fontWeight: 700, textTransform: 'uppercase',
            }}>Firewall &nbsp;·&nbsp; egress only</div>
          </div>

          {/* AuditForge panel */}
          <div style={{
            border: `1.5px solid ${SI.edge}`, borderRadius: 16,
            padding: '22px 28px',
            display: 'flex', alignItems: 'center', gap: 22,
          }}>
            <div style={{
              width: 88, height: 88, borderRadius: 18, flexShrink: 0,
              border: `1.5px solid ${CN_BORDER}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Cpu size={42} color={CN} strokeWidth={2} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 15.5, letterSpacing: 2.5,
                textTransform: 'uppercase', color: SI.text3, fontWeight: 700,
              }}>The server</div>
              <div style={{ fontSize: 28, fontWeight: 700, color: '#fff', letterSpacing: -0.3, lineHeight: 1.1, marginTop: 4 }}>
                AuditForge
              </div>
              <div style={{ fontSize: 18, color: SI.text2, marginTop: 6, lineHeight: 1.5 }}>
                The session manager accepts the WebSocket and drives the scan.
              </div>
            </div>
          </div>
        </motion.div>

        {/* ENROLLMENT FLOW — snake/worm in 3+3 */}
        <motion.div custom={2} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', flexDirection: 'column', marginTop: 22 }}>
          {/* Row 1: cards 1 → 2 → 3 (left to right) */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'stretch' }}>
            {row1.flatMap((st, i) =>
              i < row1.length - 1
                ? [<CnStep key={`r1-s${i}`} {...st} />, <CnChevron key={`r1-c${i}`} dir="right" />]
                : [<CnStep key={`r1-s${i}`} {...st} />]
            )}
          </div>
          {/* turn — down arrow on the right, aligned with card 3 */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: 500 * 3 + 36 * 2, display: 'flex', justifyContent: 'flex-end' }}>
              <CnTurn />
            </div>
          </div>
          {/* Row 2: cards 6 ← 5 ← 4 (left to right visually, right to left in flow) */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'stretch' }}>
            {row2.flatMap((st, i) =>
              i < row2.length - 1
                ? [<CnStep key={`r2-s${i}`} {...st} />, <CnChevron key={`r2-c${i}`} dir="left" />]
                : [<CnStep key={`r2-s${i}`} {...st} />]
            )}
          </div>
        </motion.div>

        {/* CALLOUTS — restored at the bottom */}
        <motion.div custom={3} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: 18 }}>
          {/* enrollment code callout with K7B3M9 chip */}
          <div style={{
            border: `1.5px solid ${SI.edge}`, borderRadius: 13,
            padding: '18px 24px',
            display: 'flex', gap: 18, alignItems: 'center',
          }}>
            <div style={{
              width: 58, height: 58, borderRadius: 12, flexShrink: 0,
              border: `1.5px solid ${CN_BORDER}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <KeyRound size={27} color={CN} strokeWidth={2} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>
                  Single-use 6-char code
                </div>
                <span style={{
                  fontFamily: 'var(--font-mono)', fontSize: 19, fontWeight: 700,
                  color: CN, padding: '3px 12px',
                  border: `1.5px solid ${CN_BORDER}`, borderRadius: 8,
                  letterSpacing: 3.5,
                }}>K7B3M9</span>
              </div>
              <div style={{ fontSize: 17.5, color: SI.text2, marginTop: 4, lineHeight: 1.45 }}>
                Expires in 60 seconds — keeps the wrong machines off your scan.
              </div>
            </div>
          </div>

          {/* zero-dep agents callout */}
          <div style={{
            border: `1.5px solid ${SI.edge}`, borderRadius: 13,
            padding: '18px 24px',
            display: 'flex', gap: 18, alignItems: 'center',
          }}>
            <div style={{
              width: 58, height: 58, borderRadius: 12, flexShrink: 0,
              border: `1.5px solid ${CN_BORDER}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Terminal size={27} color={CN} strokeWidth={2} />
            </div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>
                Two zero-dependency agents
              </div>
              <div style={{ fontSize: 17.5, color: SI.text2, marginTop: 4, lineHeight: 1.45 }}>
                Linux Python (auto-installs websocket-client) and Windows native .NET PowerShell — drop them anywhere.
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

const TR = '#2DD4BF';
const TR_BORDER = 'rgba(45,212,191,0.55)';

export function TrailSlide() {
  const rows = [
    { ts: '09:12:08', user: 'admin',    action: 'scan.start',    target: 'mission#42' },
    { ts: '09:12:33', user: 'admin',    action: 'rule.edit',     target: 'CIS-Win-2.1' },
    { ts: '09:14:51', user: 'audit_42', action: 'config.review', target: 'server-prod-3' },
    { ts: '09:15:09', user: 'audit_42', action: 'target.add',    target: 'db-prod-7' },
    { ts: '09:16:02', user: 'system',   action: 'sentinel.tick', target: 'schedule#7' },
    { ts: '09:16:38', user: 'system',   action: 'agent.connect', target: 'K7B3M9 · linux-3' },
    { ts: '09:17:44', user: 'admin',    action: 'report.export', target: 'PDF · mission#42' },
  ];

  const sources = [
    { icon: Monitor,  label: 'UI',   hint: 'auditor clicks' },
    { icon: Terminal, label: 'API',  hint: 'CLI · scripts' },
    { icon: ScanLine, label: 'Scan', hint: 'engine events' },
  ];

  const indexes = [
    { icon: Crosshair, label: 'By Mission',     hint: 'mission-scoped feed' },
    { icon: Layers,    label: 'By Action Type', hint: 'group similar events' },
    { icon: Clock,     label: 'By Timestamp',   hint: 'chronological replay' },
  ];

  return (
    <div className="slide" style={{
      padding: 0, alignItems: 'stretch', justifyContent: 'flex-start',
    }}>
      <div style={{
        width: '100%', height: '100%',
        padding: '36px 56px',
        display: 'flex', flexDirection: 'column',
        boxSizing: 'border-box',
      }}>

        {/* HEADER */}
        <motion.div custom={0} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 18 }}>
          <div style={{
            width: 70, height: 70, borderRadius: 15,
            background: 'transparent', border: `1.5px solid ${TR_BORDER}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <FileText size={33} color={TR} strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 57, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>
              Forge Trail
            </div>
            <div style={{ fontSize: 21, color: SI.text2, marginTop: 5, fontWeight: 400 }}>
              Every action — captured, triple-indexed, append-only.
            </div>
          </div>
        </motion.div>

        {/* MAIN — sources → ledger → indexes/exports */}
        <motion.div custom={1} variants={siFade} initial="hidden" animate="visible"
          style={{
            flex: 1, minHeight: 0,
            display: 'grid', gridTemplateColumns: '300px 1fr 360px',
            gap: 36, alignItems: 'center',
          }}>

          {/* LEFT — Sources flowing in */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 17, letterSpacing: 3,
              textTransform: 'uppercase', color: SI.text3, fontWeight: 700,
            }}>Actions In</div>
            {sources.map((src) => (
              <div key={src.label} style={{
                border: `1.5px solid ${SI.edge}`, borderRadius: 13,
                padding: '16px 20px',
                display: 'flex', alignItems: 'center', gap: 16,
              }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 11, flexShrink: 0,
                  border: `1.5px solid ${TR_BORDER}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <src.icon size={26} color={TR} strokeWidth={2} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>{src.label}</div>
                  <div style={{
                    fontFamily: 'var(--font-mono)', fontSize: 15, color: SI.text3, marginTop: 2,
                    letterSpacing: 0.3,
                  }}>{src.hint}</div>
                </div>
              </div>
            ))}
          </div>

          {/* CENTER — the LEDGER (the hero) */}
          <div style={{
            position: 'relative',
            border: `1.5px solid ${TR_BORDER}`, borderRadius: 18,
            padding: '24px 30px',
          }}>
            {/* Ledger header strip */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              paddingBottom: 16, marginBottom: 18,
              borderBottom: `1px solid ${SI.edge2}`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <FileText size={22} color={TR} strokeWidth={2} />
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 17, letterSpacing: 3,
                  textTransform: 'uppercase', color: TR, fontWeight: 700,
                }}>Audit Ledger · Append-Only</div>
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 16, letterSpacing: 1.5,
                color: SI.text3,
              }}>last {rows.length} of 1,847</div>
            </div>

            {/* Column headers */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '120px 150px 1fr 220px',
              gap: 22, alignItems: 'center', marginBottom: 10,
              fontFamily: 'var(--font-mono)', fontSize: 15, letterSpacing: 2,
              color: SI.text3, textTransform: 'uppercase', fontWeight: 700,
            }}>
              <div>Timestamp</div>
              <div>User</div>
              <div>Action</div>
              <div>Target</div>
            </div>

            {/* Rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
              {rows.map((r, i) => (
                <div key={i} style={{
                  display: 'grid',
                  gridTemplateColumns: '120px 150px 1fr 220px',
                  gap: 22, alignItems: 'center',
                  fontFamily: 'var(--font-mono)', fontSize: 19,
                  paddingBottom: 11,
                  borderBottom: i < rows.length - 1 ? `1px dashed ${SI.edge2}` : 'none',
                }}>
                  <div style={{ color: SI.text3 }}>{r.ts}</div>
                  <div style={{ color: SI.text2 }}>{r.user}</div>
                  <div style={{ color: TR, fontWeight: 700, letterSpacing: 0.2 }}>{r.action}</div>
                  <div style={{ color: SI.text3, fontSize: 15 }}>{r.target}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Triple Index + Exports */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 17, letterSpacing: 3,
              textTransform: 'uppercase', color: SI.text3, fontWeight: 700,
            }}>Triple Index</div>
            {indexes.map((idx) => (
              <div key={idx.label} style={{
                border: `1.5px solid ${TR_BORDER}`, borderRadius: 13,
                padding: '14px 18px',
                display: 'flex', alignItems: 'center', gap: 16,
                background: 'rgba(45,212,191,0.05)',
              }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 11, flexShrink: 0,
                  border: `1.5px solid ${TR_BORDER}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <idx.icon size={24} color={TR} strokeWidth={2} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>{idx.label}</div>
                  <div style={{
                    fontFamily: 'var(--font-mono)', fontSize: 15, color: SI.text3, marginTop: 2,
                    letterSpacing: 0.3,
                  }}>{idx.hint}</div>
                </div>
              </div>
            ))}

            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 17, letterSpacing: 3,
              textTransform: 'uppercase', color: SI.text3, fontWeight: 700,
              marginTop: 14,
            }}>Export</div>
            <div style={{ display: 'flex', gap: 14 }}>
              {['CSV', 'JSON'].map((ex) => (
                <div key={ex} style={{
                  flex: 1,
                  border: `1.5px solid ${SI.edge}`, borderRadius: 13,
                  padding: '16px 18px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
                  fontFamily: 'var(--font-mono)', fontSize: 18, fontWeight: 700, color: '#fff',
                  letterSpacing: 1,
                }}>
                  <FileDown size={22} color={TR} strokeWidth={2} />
                  {ex}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CALLOUTS */}
        <motion.div custom={2} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: 22 }}>
          {[
            {
              icon: Save,
              title: 'Savepoint-isolated writes',
              desc: 'A failed log never poisons the main transaction — tolerant of schema drift on legacy databases.',
            },
            {
              icon: Fingerprint,
              title: 'Denormalized username',
              desc: 'Username stored on every row, not just a foreign key — the audit survives even after the user is deleted.',
            },
          ].map((cl) => (
            <div key={cl.title} style={{
              border: `1.5px solid ${SI.edge}`, borderRadius: 13,
              padding: '16px 22px',
              display: 'flex', gap: 18, alignItems: 'center',
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: 12, flexShrink: 0,
                border: `1.5px solid ${TR_BORDER}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <cl.icon size={27} color={TR} strokeWidth={2} />
              </div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>{cl.title}</div>
                <div style={{ fontSize: 17.5, color: SI.text2, marginTop: 3, lineHeight: 1.45 }}>{cl.desc}</div>
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}

const RS = '#38BDF8';
const RS_BORDER = 'rgba(56,189,248,0.55)';

function RsNode({
  shape, icon: Icon, label, descriptor, sub, highlight,
}: {
  shape: 'rect' | 'circle' | 'diamond';
  icon: CgIcon;
  label: string;
  descriptor: string;
  sub?: string;
  highlight?: boolean;
}) {
  const border = `1.5px solid ${highlight ? RS : RS_BORDER}`;
  let shapeEl: React.ReactNode;
  if (shape === 'circle') {
    shapeEl = (
      <div style={{
        width: 162, height: 162, borderRadius: '50%', border,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: highlight ? 'rgba(56,189,248,0.06)' : 'transparent',
      }}>
        <Icon size={58} color={RS} strokeWidth={1.9} />
      </div>
    );
  } else if (shape === 'diamond') {
    shapeEl = (
      <div style={{ width: 162, height: 162, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{
          width: 116, height: 116, transform: 'rotate(45deg)', borderRadius: 14, border,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ transform: 'rotate(-45deg)' }}>
            <Icon size={52} color={RS} strokeWidth={1.9} />
          </div>
        </div>
      </div>
    );
  } else {
    shapeEl = (
      <div style={{
        width: 162, height: 162, borderRadius: 30, border,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: highlight ? 'rgba(56,189,248,0.06)' : 'transparent',
      }}>
        <Icon size={58} color={RS} strokeWidth={1.9} />
      </div>
    );
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 17, width: 224 }}>
      {shapeEl}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 29, fontWeight: 700, color: '#fff', letterSpacing: -0.3 }}>{label}</div>
        <div style={{ fontSize: 19.5, color: SI.text2, marginTop: 6, lineHeight: 1.4 }}>{descriptor}</div>
        {sub && (
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 16, color: RS,
            marginTop: 9, letterSpacing: 0.3,
          }}>{sub}</div>
        )}
      </div>
    </div>
  );
}

function RsArrow({ label }: { label: string }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9,
      width: 124, marginTop: 60,
    }}>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 17, letterSpacing: 1.8,
        textTransform: 'uppercase', color: SI.text3, fontWeight: 700,
      }}>{label}</div>
      <svg width="124" height="15" viewBox="0 0 124 15" fill="none">
        <line x1="2" y1="7.5" x2="112" y2="7.5" stroke="rgba(56,189,248,0.5)" strokeWidth="2" />
        <path d="M106 2.5 L116 7.5 L106 12.5" stroke="rgba(56,189,248,0.8)" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function ReportStudioSlide() {
  const formats = [
    { icon: FileText, name: 'PDF',  sub: 'WeasyPrint · A4 · 16 sections' },
    { icon: Database, name: 'Excel', sub: 'openpyxl · 5 sheets' },
    { icon: FileDown, name: 'CSV',  sub: 'flat finding rows' },
    { icon: Monitor,  name: 'HTML', sub: 'Jinja2 · interactive dashboard' },
  ];

  return (
    <div className="slide" style={{
      padding: 0, alignItems: 'stretch', justifyContent: 'flex-start',
    }}>
      <div style={{
        width: '100%', height: '100%',
        padding: '40px 64px',
        display: 'flex', flexDirection: 'column',
        boxSizing: 'border-box',
      }}>

        {/* HEADER */}
        <motion.div custom={0} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 14 }}>
          <div style={{
            width: 70, height: 70, borderRadius: 15,
            background: 'transparent', border: `1.5px solid ${RS_BORDER}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <BarChart3 size={33} color={RS} strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 57, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>
              Report Studio
            </div>
            <div style={{ fontSize: 21, color: SI.text2, marginTop: 5, fontWeight: 400 }}>
              The reporting hub — one pipeline, four scopes, four formats. Home of Forge Insights.
            </div>
          </div>
        </motion.div>

        {/* DIAGRAM — fills the remaining vertical space */}
        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>

        {/* PIPELINE SPINE — Scope → Aggregate → Score → Render → Export */}
        <motion.div custom={1} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', marginTop: 36 }}>
          <RsNode shape="rect" icon={Crosshair} label="Scope"
            descriptor="what enters the report"
            sub="scan · target · mission · custom" />
          <RsArrow label="selects" />
          <RsNode shape="rect" icon={Layers} label="Aggregate"
            descriptor="9-step batched pipeline" sub="FP detection · port-risk · categories" />
          <RsArrow label="computes" />
          <RsNode shape="rect" icon={Scale} label="Risk Score"
            descriptor="A–F letter grade" sub="severity-weighted penalty" highlight />
          <RsArrow label="renders" />
          <RsNode shape="circle" icon={Sparkles} label="Insights"
            descriptor="AI exec & group summaries" sub="audience-targeted · 7 themes" />
          <RsArrow label="emits" />
          <RsNode shape="diamond" icon={FileDown} label="Export"
            descriptor="four output formats" />
        </motion.div>

        {/* DROP — stretchy connector */}
        <motion.div custom={2} variants={siFade} initial="hidden" animate="visible"
          style={{
            flex: 1, minHeight: 56,
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            margin: '18px 0',
          }}>
          <div style={{ flex: 1, width: 2, background: 'rgba(56,189,248,0.5)' }} />
          <svg width="18" height="13" viewBox="0 0 18 13" fill="none">
            <path d="M3 2 L9 11 L15 2" stroke="rgba(56,189,248,0.85)" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>

        {/* OUTPUT LAYER */}
        <motion.div custom={3} variants={siFade} initial="hidden" animate="visible"
          style={{
            padding: '14px 4px 8px',
            display: 'flex', flexDirection: 'column', gap: 24,
          }}>
          {/* heading */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: 17.5, letterSpacing: 2.5,
              textTransform: 'uppercase', color: RS, fontWeight: 700,
            }}>Four formats · one source of truth</span>
            <span style={{ fontSize: 18, color: SI.text2 }}>
              The same aggregated data, rendered by four engines.
            </span>
          </div>

          {/* format tiles */}
          <div style={{
            display: 'flex',
            border: `1.5px solid ${SI.edge2}`, borderRadius: 12, overflow: 'hidden',
          }}>
            {formats.map((f, i) => (
              <div key={f.name} style={{
                flex: 1,
                borderLeft: i === 0 ? 'none' : `1.5px solid ${SI.edge2}`,
                padding: '30px 12px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
              }}>
                <f.icon size={37} color={RS} strokeWidth={2} />
                <div style={{ fontSize: 21, fontWeight: 700, color: '#fff' }}>{f.name}</div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 16.5, color: SI.text3,
                  textAlign: 'center', letterSpacing: 0.2,
                }}>{f.sub}</div>
              </div>
            ))}
          </div>

          {/* callouts */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            {[
              { icon: BarChart3, title: '9 SVG chart types',
                desc: 'Donut · heatmap · radar · waterfall · treemap — all rendered as inline SVG, no JS dependency.' },
              { icon: Layers, title: '16 toggleable sections',
                desc: 'Cover, exec summary, findings register, business impact, appendix — every block opt-in.' },
            ].map((cl) => (
              <div key={cl.title} style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <div style={{
                  width: 60, height: 60, borderRadius: 13, flexShrink: 0,
                  border: `1.5px solid ${RS_BORDER}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <cl.icon size={29} color={RS} strokeWidth={2} />
                </div>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>{cl.title}</div>
                  <div style={{ fontSize: 18, color: SI.text2, marginTop: 3, lineHeight: 1.45 }}>{cl.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        </div>

      </div>
    </div>
  );
}

const IN = '#22D3EE';
const IN_BORDER = 'rgba(34,211,238,0.55)';

export function InsightsSlide() {
  const audiences = [
    {
      icon: Building2,
      tag: 'Executive',
      sample: '"Compliance dropped 8 % from Q1 — Remote Access controls drove most regressions."',
      bullets: ['Risk score', 'Top 3 concerns', 'Business impact'],
    },
    {
      icon: Cpu,
      tag: 'Technical',
      sample: '"Rule 5.2.4 — SSH PermitRootLogin=yes on 3 of 7 Linux hosts. Suggested fix: set to no."',
      bullets: ['Rule-level findings', 'Remediation commands', 'Error context'],
    },
    {
      icon: ShieldCheck,
      tag: 'Compliance',
      sample: '"Mapped to CIS Controls v8 — 14 controls partially satisfied, 6 unmet, evidence attached."',
      bullets: ['Framework mapping', 'Control coverage', 'Audit trail'],
    },
  ];

  const capabilities = [
    { icon: Crosshair,  label: 'Cross-target',     hint: 'systemic issues · outliers' },
    { icon: GitBranch,  label: 'Cross-mission',    hint: 'improved · regressed · still failing' },
    { icon: TrendingUp, label: 'Risk trajectory',  hint: 'improving · stable · declining' },
    { icon: Layers,     label: 'Auto-grouping',    hint: '15 keyword-scored categories' },
    { icon: XCircle,    label: 'FP detection',     hint: 'confidence · sub-type per finding' },
  ];

  return (
    <div className="slide" style={{
      padding: 0, alignItems: 'stretch', justifyContent: 'flex-start',
    }}>
      <div style={{
        width: '100%', height: '100%',
        padding: '36px 56px',
        display: 'flex', flexDirection: 'column',
        boxSizing: 'border-box',
      }}>

        {/* HEADER */}
        <motion.div custom={0} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 18 }}>
          <div style={{
            width: 70, height: 70, borderRadius: 15,
            background: 'transparent', border: `1.5px solid ${IN_BORDER}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Lightbulb size={33} color={IN} strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 57, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>
              Forge Insights
            </div>
            <div style={{ fontSize: 21, color: SI.text2, marginTop: 5, fontWeight: 400 }}>
              Three audiences, one truth — the AI narrator behind every report.
            </div>
          </div>
        </motion.div>

        {/* AUDIENCE CARDS — the headline feature, sized to use vertical space */}
        <motion.div custom={1} variants={siFade} initial="hidden" animate="visible"
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28,
            marginTop: 8,
          }}>
          {audiences.map((a) => (
            <div key={a.tag} style={{
              border: `1.5px solid ${IN_BORDER}`, borderRadius: 18,
              padding: '28px 30px',
              display: 'flex', flexDirection: 'column', gap: 20,
              background: 'rgba(34,211,238,0.04)',
            }}>
              {/* heading row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <div style={{
                  width: 70, height: 70, borderRadius: 15,
                  border: `1.5px solid ${IN_BORDER}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <a.icon size={36} color={IN} strokeWidth={2} />
                </div>
                <div>
                  <div style={{
                    fontFamily: 'var(--font-mono)', fontSize: 16, letterSpacing: 3,
                    textTransform: 'uppercase', color: SI.text3, fontWeight: 700,
                  }}>Audience</div>
                  <div style={{ fontSize: 36, fontWeight: 700, color: '#fff', letterSpacing: -0.4, lineHeight: 1, marginTop: 4 }}>
                    {a.tag}
                  </div>
                </div>
              </div>

              {/* sample LLM blurb */}
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 18,
                color: SI.text2, lineHeight: 1.55,
                paddingLeft: 18, borderLeft: `2px solid ${IN}`,
                fontStyle: 'italic',
              }}>{a.sample}</div>

              {/* bullets */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11, marginTop: 4 }}>
                {a.bullets.map((b) => (
                  <div key={b} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{
                      width: 8, height: 8, borderRadius: '50%', background: IN, flexShrink: 0,
                    }} />
                    <div style={{ fontSize: 19, color: '#fff', fontWeight: 500 }}>{b}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* ALSO POWERS strip — enlarged */}
        <motion.div custom={2} variants={siFade} initial="hidden" animate="visible"
          style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 17, letterSpacing: 3.5,
              textTransform: 'uppercase', color: IN, fontWeight: 700,
            }}>Also powers</div>
            <div style={{ flex: 1, height: 1, background: SI.edge2 }} />
            <div style={{ fontSize: 18, color: SI.text2 }}>
              the intelligence layer used across the whole platform.
            </div>
          </div>
          <div style={{
            display: 'flex',
            border: `1.5px solid ${SI.edge2}`, borderRadius: 14, overflow: 'hidden',
          }}>
            {capabilities.map((c, i) => (
              <div key={c.label} style={{
                flex: 1,
                borderLeft: i === 0 ? 'none' : `1.5px solid ${SI.edge2}`,
                padding: '26px 16px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
              }}>
                <c.icon size={34} color={IN} strokeWidth={2} />
                <div style={{ fontSize: 19, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>{c.label}</div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 16, color: SI.text3,
                  textAlign: 'center', letterSpacing: 0.2,
                }}>{c.hint}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CALLOUTS — pinned to footer via auto top-margin */}
        <motion.div custom={3} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44, marginTop: 'auto', paddingTop: 22 }}>

          {/* LEFT — 7 business impact themes */}
          <div style={{ padding: '6px 4px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <div style={{
                width: 68, height: 68, borderRadius: 14, flexShrink: 0,
                border: `1.5px solid ${IN_BORDER}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Flag size={34} color={IN} strokeWidth={2} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 26, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>
                  7 business impact themes
                </div>
                <div style={{ fontSize: 19, color: SI.text2, marginTop: 4, lineHeight: 1.4 }}>
                  Critical/high failures auto-cluster into business-language risk groups.
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[
                'Remote Access', 'Authentication', 'Audit Trails',
                'Network', 'Data Protection', 'Privilege Esc.', 'System Integrity',
              ].map((label) => (
                <div key={label} style={{
                  border: `1px solid ${SI.edge}`, borderRadius: 9,
                  padding: '8px 14px',
                  fontFamily: 'var(--font-mono)', fontSize: 17,
                  color: '#fff', fontWeight: 600, letterSpacing: 0.3,
                }}>{label}</div>
              ))}
            </div>
          </div>

          {/* RIGHT — customer data isolation */}
          <div style={{ padding: '6px 4px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <div style={{
                width: 68, height: 68, borderRadius: 14, flexShrink: 0,
                border: `1.5px solid ${IN_BORDER}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Lock size={34} color={IN} strokeWidth={2} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 26, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>
                  Customer data stays put
                </div>
                <div style={{ fontSize: 19, color: SI.text2, marginTop: 4, lineHeight: 1.4 }}>
                  Automated prompts see only aggregated metadata — raw scan output never reaches the LLM by default.
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { Icon: CheckCircle, label: 'Aggregated stats',  color: '#34D399' },
                { Icon: XCircle,     label: 'Raw scan output',   color: '#F87171' },
                { Icon: UserCheck,   label: 'Auditor opt-in',    color: IN },
              ].map((b) => (
                <div key={b.label} style={{
                  flex: 1,
                  border: `1px solid ${SI.edge}`, borderRadius: 12,
                  padding: '14px 16px',
                  display: 'flex', alignItems: 'center', gap: 12,
                }}>
                  <b.Icon size={22} color={b.color} strokeWidth={2} />
                  <div style={{ fontSize: 18.5, fontWeight: 600, color: '#fff', letterSpacing: -0.1 }}>
                    {b.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

const RV = '#34D399';
const RV_BORDER = 'rgba(52,211,153,0.55)';

export function ResolveSlide() {
  const modes = [
    {
      icon: Package,
      tag: 'Air-gapped Export',
      sample: '"Bundles remediate.sh + remediation_reference.json + README into a ZIP for offline runs."',
      bullets: ['Bash · PowerShell · SQL', 'Dry-run / WhatIf support', 'Pass/Fail/Skip counters'],
    },
    {
      icon: Network,
      tag: 'Network Live',
      sample: '"Direct push over existing SSH / WinRM / SQL — password verified server-side."',
      bullets: ['Password-gated', 'Auto-sudo on Linux', '4 KB stdout / stderr capture'],
    },
    {
      icon: Radio,
      tag: 'WebSocket Agent',
      sample: '"Dispatched through an enrolled Forge Connect agent — 30 s per-command timeout."',
      bullets: ['Outbound-only transport', 'Privilege confirmation', 'Graceful disconnect'],
    },
  ];

  const safeguards = [
    { icon: KeyRound,    label: 'Password gate',     hint: 'verified vs password_hash' },
    { icon: Search,      label: 'Privilege detect',  hint: '15+ regex patterns' },
    { icon: AlertCircle, label: 'High-risk default', hint: 'unchecked by default' },
    { icon: XCircle,     label: 'Destructive flag',  hint: 'DROP · rm -rf · Reset' },
    { icon: FolderTree,  label: 'GPO alternative',   hint: 'safer Windows path' },
  ];

  return (
    <div className="slide" style={{
      padding: 0, alignItems: 'stretch', justifyContent: 'flex-start',
    }}>
      <div style={{
        width: '100%', height: '100%',
        padding: '36px 56px',
        display: 'flex', flexDirection: 'column',
        boxSizing: 'border-box',
      }}>

        {/* HEADER */}
        <motion.div custom={0} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 18 }}>
          <div style={{
            width: 70, height: 70, borderRadius: 15,
            background: 'transparent', border: `1.5px solid ${RV_BORDER}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Wrench size={33} color={RV} strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 57, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>
              Forge Resolve
            </div>
            <div style={{ fontSize: 21, color: SI.text2, marginTop: 5, fontWeight: 400 }}>
              From detection to correction — three execution modes, never leaving the console.
            </div>
          </div>
        </motion.div>

        {/* EXECUTION MODE CARDS — taller to fill vertical space */}
        <motion.div custom={1} variants={siFade} initial="hidden" animate="visible"
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30,
            marginTop: 10,
          }}>
          {modes.map((m) => (
            <div key={m.tag} style={{
              border: `1.5px solid ${RV_BORDER}`, borderRadius: 18,
              padding: '34px 32px',
              display: 'flex', flexDirection: 'column', gap: 24,
              background: 'rgba(52,211,153,0.04)',
            }}>
              {/* heading row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <div style={{
                  width: 78, height: 78, borderRadius: 16,
                  border: `1.5px solid ${RV_BORDER}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <m.icon size={40} color={RV} strokeWidth={2} />
                </div>
                <div>
                  <div style={{
                    fontFamily: 'var(--font-mono)', fontSize: 16, letterSpacing: 3,
                    textTransform: 'uppercase', color: SI.text3, fontWeight: 700,
                  }}>Execution mode</div>
                  <div style={{ fontSize: 30, fontWeight: 700, color: '#fff', letterSpacing: -0.3, lineHeight: 1.05, marginTop: 4 }}>
                    {m.tag}
                  </div>
                </div>
              </div>

              {/* sample summary */}
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 18,
                color: SI.text2, lineHeight: 1.6,
                paddingLeft: 20, borderLeft: `2px solid ${RV}`,
                fontStyle: 'italic',
              }}>{m.sample}</div>

              {/* bullets */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 13, marginTop: 4 }}>
                {m.bullets.map((b) => (
                  <div key={b} style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
                    <div style={{
                      width: 9, height: 9, borderRadius: '50%', background: RV, flexShrink: 0,
                    }} />
                    <div style={{ fontSize: 18, color: '#fff', fontWeight: 500 }}>{b}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* SAFEGUARDS strip — taller */}
        <motion.div custom={2} variants={siFade} initial="hidden" animate="visible"
          style={{ marginTop: 30, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 17, letterSpacing: 3.5,
              textTransform: 'uppercase', color: RV, fontWeight: 700,
            }}>Safety net</div>
            <div style={{ flex: 1, height: 1, background: SI.edge2 }} />
            <div style={{ fontSize: 18, color: SI.text2 }}>
              Auditors stay in control of every privileged action.
            </div>
          </div>
          <div style={{
            display: 'flex',
            border: `1.5px solid ${SI.edge2}`, borderRadius: 14, overflow: 'hidden',
          }}>
            {safeguards.map((c, i) => (
              <div key={c.label} style={{
                flex: 1,
                borderLeft: i === 0 ? 'none' : `1.5px solid ${SI.edge2}`,
                padding: '32px 16px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
              }}>
                <c.icon size={38} color={RV} strokeWidth={2} />
                <div style={{ fontSize: 19, fontWeight: 700, color: '#fff', letterSpacing: -0.2, textAlign: 'center' }}>{c.label}</div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 16.5, color: SI.text3,
                  textAlign: 'center', letterSpacing: 0.2,
                }}>{c.hint}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CALLOUTS — pinned to footer */}
        <motion.div custom={3} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44, marginTop: 'auto', paddingTop: 22 }}>

          {/* LEFT — Scan Intelligence */}
          <div style={{ padding: '6px 4px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <div style={{
                width: 68, height: 68, borderRadius: 14, flexShrink: 0,
                border: `1.5px solid ${RV_BORDER}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Sparkles size={34} color={RV} strokeWidth={2} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 26, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>
                  Scan Intelligence
                </div>
                <div style={{ fontSize: 19, color: SI.text2, marginTop: 4, lineHeight: 1.4 }}>
                  Multi-scan delta with AI-ranked priority — surfaced through Forge Insights.
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { Icon: TrendingUp,   label: 'Improving',  color: '#34D399' },
                { Icon: TrendingDown, label: 'Declining',  color: '#F87171' },
                { Icon: Activity,     label: 'Stable',     color: RV },
              ].map((b) => (
                <div key={b.label} style={{
                  flex: 1,
                  border: `1px solid ${SI.edge}`, borderRadius: 12,
                  padding: '14px 16px',
                  display: 'flex', alignItems: 'center', gap: 12,
                }}>
                  <b.Icon size={22} color={b.color} strokeWidth={2} />
                  <div style={{ fontSize: 18.5, fontWeight: 600, color: '#fff', letterSpacing: -0.1 }}>
                    {b.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Full audit trail */}
          <div style={{ padding: '6px 4px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <div style={{
                width: 68, height: 68, borderRadius: 14, flexShrink: 0,
                border: `1.5px solid ${RV_BORDER}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <FileText size={34} color={RV} strokeWidth={2} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 26, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>
                  Full audit trail
                </div>
                <div style={{ fontSize: 19, color: SI.text2, marginTop: 4, lineHeight: 1.4 }}>
                  Every session action streamed to Forge Trail — immutable, exportable.
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[
                'resolve.session.created',
                'resolve.item.updated',
                'resolve.script.exported',
                'resolve.executed.network',
                'resolve.executed.agent',
                'resolve.results.exported',
              ].map((label) => (
                <div key={label} style={{
                  border: `1px solid ${SI.edge}`, borderRadius: 9,
                  padding: '7px 12px',
                  fontFamily: 'var(--font-mono)', fontSize: 15.5,
                  color: '#fff', fontWeight: 600, letterSpacing: 0.2,
                }}>{label}</div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

const CL = '#D4D4D8';
const CL_DIM = '#A1A1AA';
const CL_BORDER = 'rgba(212,212,216,0.45)';
const CL_OK = '#34D399';
const CL_PROMPT = '#FFE600';

export function CLISlide() {
  const commands = [
    { name: 'login',  hint: 'JWT + server URL → ~/.auditforge/' },
    { name: 'run',    hint: '8-step end-to-end pipeline' },
    { name: 'scan',   hint: 'single target · 3 s polling' },
    { name: 'report', hint: 'PDF · HTML · Excel download' },
    { name: 'status', hint: 'scan · batch · mission progress' },
  ];

  return (
    <div className="slide" style={{
      padding: 0, alignItems: 'stretch', justifyContent: 'flex-start',
    }}>
      <div style={{
        width: '100%', height: '100%',
        padding: '36px 56px',
        display: 'flex', flexDirection: 'column',
        boxSizing: 'border-box',
      }}>

        {/* HEADER */}
        <motion.div custom={0} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 18 }}>
          <div style={{
            width: 70, height: 70, borderRadius: 15,
            background: 'transparent', border: `1.5px solid ${CL_BORDER}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Terminal size={33} color={CL} strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 57, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>
              Forge CLI
            </div>
            <div style={{ fontSize: 21, color: SI.text2, marginTop: 5, fontWeight: 400 }}>
              Every feature, scriptable. The whole platform — from one terminal.
            </div>
          </div>
        </motion.div>

        {/* TERMINAL MOCKUP — the hero */}
        <motion.div custom={1} variants={siFade} initial="hidden" animate="visible"
          style={{
            border: `1.5px solid ${CL_BORDER}`, borderRadius: 14,
            background: '#0a0a0e',
            overflow: 'hidden',
            display: 'flex', flexDirection: 'column',
          }}>
          {/* Title bar */}
          <div style={{
            padding: '11px 18px',
            borderBottom: `1px solid ${SI.edge2}`,
            display: 'flex', alignItems: 'center', gap: 10,
            background: 'rgba(255,255,255,0.02)',
          }}>
            <div style={{ display: 'flex', gap: 7 }}>
              {['#F87171', '#FBBF24', '#34D399'].map(c => (
                <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c, opacity: 0.85 }} />
              ))}
            </div>
            <div style={{
              flex: 1, textAlign: 'center',
              fontFamily: 'var(--font-mono)', fontSize: 15.5, color: SI.text3,
              letterSpacing: 1, textTransform: 'uppercase',
            }}>auditforge — bash</div>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 15, color: SI.text3,
              letterSpacing: 1,
            }}>v1.0.0</div>
          </div>

          {/* Terminal body — one row per line */}
          <div style={{
            padding: '20px 26px',
            fontFamily: 'var(--font-mono)', fontSize: 17.5, lineHeight: 1.5,
            color: CL, whiteSpace: 'pre',
            display: 'flex', flexDirection: 'column',
          }}>
            <div><span style={{ color: SI.text3 }}>$ </span><span style={{ color: CL_PROMPT, fontWeight: 700 }}>auditforge login</span></div>
            <div>  <span style={{ color: CL_OK }}>✓</span> Authenticated as <span style={{ color: '#fff' }}>ouled</span> @ https://audit.ey.local</div>
            <div>&nbsp;</div>
            <div><span style={{ color: SI.text3 }}>$ </span><span style={{ color: CL_PROMPT, fontWeight: 700 }}>auditforge run</span> <span style={{ color: CL_DIM }}>\</span></div>
            <div><span style={{ color: CL_DIM }}>    --client "Acme Corp" \</span></div>
            <div><span style={{ color: CL_DIM }}>    --mission "Q2 Linux audit" \</span></div>
            <div><span style={{ color: CL_DIM }}>    --targets 10.0.1.5,10.0.1.6,10.0.1.7 \</span></div>
            <div><span style={{ color: CL_DIM }}>    --benchmark cis-debian-12 \</span></div>
            <div><span style={{ color: CL_DIM }}>    --report pdf</span></div>
            <div>&nbsp;</div>
            <div>  [1/8] Resolve client          <span style={{ color: CL_OK }}>✓ Acme Corp (id 42)</span></div>
            <div>  [2/8] Resolve mission         <span style={{ color: CL_OK }}>✓ Q2 Linux audit (id 118)</span></div>
            <div>  [3/8] Create targets          <span style={{ color: CL_OK }}>✓ 3 hosts added</span></div>
            <div>  [4/8] Auto-match benchmarks   <span style={{ color: CL_OK }}>✓ CIS Debian 12 selected</span></div>
            <div>  [5/8] Launch batch scan       <span style={{ color: CL_OK }}>✓ batch_id b9c1</span></div>
            <div>  [6/8] Scan progress           <span style={{ color: CL }}>▰▰▰▰▰▰▰▰░░ 80 %</span>  <span style={{ color: CL_DIM }}>3 of 3 hosts</span></div>
            <div>  [7/8] Generate report         <span style={{ color: CL_OK }}>✓ PDF (2.4 MB)</span></div>
            <div>  [8/8] Download report         <span style={{ color: CL_OK }}>✓ saved ./report.pdf</span></div>
            <div>&nbsp;</div>
            <div style={{ color: CL_DIM }}>  Compliance summary</div>
            <div style={{ color: CL_DIM }}>  ─────────────────────────────────────────────────────────</div>
            <div style={{ color: CL_DIM }}>   debian-prod-1   238 PASS ·  14 FAIL    <span style={{ color: CL_OK }}>94.4 %</span></div>
            <div style={{ color: CL_DIM }}>   debian-prod-2   240 PASS ·  12 FAIL    <span style={{ color: CL_OK }}>95.2 %</span></div>
            <div style={{ color: CL_DIM }}>   debian-prod-3   227 PASS ·  25 FAIL    <span style={{ color: '#FBBF24' }}>90.0 %</span></div>
            <div style={{ color: CL_DIM }}>  ─────────────────────────────────────────────────────────</div>
            <div style={{ color: CL_DIM }}>   Overall                                <span style={{ color: CL_OK, fontWeight: 700 }}>93.2 %</span></div>
            <div>&nbsp;</div>
            <div>
              <span style={{ color: SI.text3 }}>$ </span>
              <span style={{ display: 'inline-block', width: 9, height: 17, background: CL, verticalAlign: 'text-bottom' }} />
            </div>
          </div>
        </motion.div>

        {/* 5 COMMANDS STRIP */}
        <motion.div custom={2} variants={siFade} initial="hidden" animate="visible"
          style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 17, letterSpacing: 3.5,
              textTransform: 'uppercase', color: CL, fontWeight: 700,
            }}>5 commands</div>
            <div style={{ flex: 1, height: 1, background: SI.edge2 }} />
            <div style={{ fontSize: 18, color: SI.text2 }}>
              every feature in the web UI · scriptable.
            </div>
          </div>
          <div style={{
            display: 'flex',
            border: `1.5px solid ${SI.edge2}`, borderRadius: 12, overflow: 'hidden',
          }}>
            {commands.map((c, i) => (
              <div key={c.name} style={{
                flex: 1,
                borderLeft: i === 0 ? 'none' : `1.5px solid ${SI.edge2}`,
                padding: '18px 14px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
              }}>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 800,
                  color: CL_PROMPT, letterSpacing: 0.3,
                }}>{c.name}</div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 15.5, color: SI.text3,
                  textAlign: 'center', letterSpacing: 0.2, lineHeight: 1.4,
                }}>{c.hint}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CALLOUTS — pinned to footer */}
        <motion.div custom={3} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44, marginTop: 'auto', paddingTop: 22 }}>

          {/* LEFT — stack */}
          <div style={{ padding: '6px 4px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
              <div style={{
                width: 62, height: 62, borderRadius: 13, flexShrink: 0,
                border: `1.5px solid ${CL_BORDER}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Hammer size={31} color={CL} strokeWidth={2} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>
                  Built on a tight stack
                </div>
                <div style={{ fontSize: 18, color: SI.text2, marginTop: 3, lineHeight: 1.4 }}>
                  Coloured progress bars, tables and spinners — straight in the terminal.
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              {[
                { label: 'Typer', hint: 'command parsing' },
                { label: 'Rich',  hint: 'progress · tables' },
                { label: 'httpx', hint: '120 s / 300 s timeouts' },
              ].map((s) => (
                <div key={s.label} style={{
                  flex: 1,
                  border: `1px solid ${SI.edge}`, borderRadius: 11,
                  padding: '12px 14px',
                  display: 'flex', flexDirection: 'column', gap: 3,
                }}>
                  <div style={{
                    fontFamily: 'var(--font-mono)', fontSize: 19, fontWeight: 700, color: CL_PROMPT,
                  }}>{s.label}</div>
                  <div style={{
                    fontFamily: 'var(--font-mono)', fontSize: 15, color: SI.text3,
                  }}>{s.hint}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — API parity */}
          <div style={{ padding: '6px 4px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
              <div style={{
                width: 62, height: 62, borderRadius: 13, flexShrink: 0,
                border: `1.5px solid ${CL_BORDER}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <GitBranch size={31} color={CL} strokeWidth={2} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>
                  Zero behavioural drift
                </div>
                <div style={{ fontSize: 18, color: SI.text2, marginTop: 3, lineHeight: 1.4 }}>
                  Hits the same REST API as the web UI — perfect for CI/CD and scheduled audits.
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              {[
                { Icon: CheckCircle, label: 'Identical API surface' },
                { Icon: RefreshCw,   label: 'Idempotent resolves' },
                { Icon: Send,        label: 'Headless CI/CD' },
              ].map((b) => (
                <div key={b.label} style={{
                  flex: 1,
                  border: `1px solid ${SI.edge}`, borderRadius: 11,
                  padding: '12px 14px',
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <b.Icon size={20} color={CL_OK} strokeWidth={2} />
                  <div style={{ fontSize: 16.5, fontWeight: 600, color: '#fff', lineHeight: 1.25 }}>
                    {b.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

const SU = '#818CF8';
const SU_BORDER = 'rgba(129,140,248,0.55)';

export function SustainerSlide() {
  const pillars = [
    {
      icon: Bot,
      tag: 'LLM Connectors',
      sample: '"Ollama offline · OpenAI · Anthropic · Mistral · Groq · OpenRouter · custom — switch within 60 s, no restart."',
      bullets: ['7 providers', 'Fernet-encrypted keys', 'One-click connection test'],
    },
    {
      icon: GitBranch,
      tag: 'Model Routing',
      sample: '"Each AI task picks its own model — fast for parsing/copilot, strong for commands/reports/verification."',
      bullets: ['6 task types', 'Per-task overrides', 'Analysis can route offline'],
    },
    {
      icon: Scale,
      tag: 'Token Economy',
      sample: '"Monthly budget caps run-away cost. SHA-256 cache returns zero-cost hits, copilot stays live."',
      bullets: ['Cross-provider normalization', 'Color-coded usage gauge', 'Cache hits at zero tokens'],
    },
  ];

  const settingsAreas = [
    { icon: Bot,       label: 'LLM',       hint: 'mode · model · budget' },
    { icon: Lock,      label: 'Security',  hint: 'keys · session · CORS' },
    { icon: Mail,      label: 'SMTP',      hint: 'host · from · TLS' },
    { icon: MessageSquare, label: 'Slack', hint: 'webhook · Block Kit' },
    { icon: Palette,   label: 'Branding',  hint: 'logo · company · theme' },
    { icon: Database,  label: 'Database',  hint: 'engine · scan defaults' },
  ];

  return (
    <div className="slide" style={{
      padding: 0, alignItems: 'stretch', justifyContent: 'flex-start',
    }}>
      <div style={{
        width: '100%', height: '100%',
        padding: '36px 56px',
        display: 'flex', flexDirection: 'column',
        boxSizing: 'border-box',
      }}>

        {/* HEADER */}
        <motion.div custom={0} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 18 }}>
          <div style={{
            width: 70, height: 70, borderRadius: 15,
            background: 'transparent', border: `1.5px solid ${SU_BORDER}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Settings size={33} color={SU} strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 57, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>
              Forge Sustainer
            </div>
            <div style={{ fontSize: 21, color: SI.text2, marginTop: 5, fontWeight: 400 }}>
              The administrative backbone — every LLM, every dial, hot-reloadable.
            </div>
          </div>
        </motion.div>

        {/* 3 PILLAR CARDS */}
        <motion.div custom={1} variants={siFade} initial="hidden" animate="visible"
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30,
            marginTop: 10,
          }}>
          {pillars.map((p) => (
            <div key={p.tag} style={{
              border: `1.5px solid ${SU_BORDER}`, borderRadius: 18,
              padding: '34px 32px',
              display: 'flex', flexDirection: 'column', gap: 24,
              background: 'rgba(129,140,248,0.04)',
            }}>
              {/* heading row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <div style={{
                  width: 78, height: 78, borderRadius: 16,
                  border: `1.5px solid ${SU_BORDER}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <p.icon size={40} color={SU} strokeWidth={2} />
                </div>
                <div>
                  <div style={{
                    fontFamily: 'var(--font-mono)', fontSize: 16, letterSpacing: 3,
                    textTransform: 'uppercase', color: SI.text3, fontWeight: 700,
                  }}>Pillar</div>
                  <div style={{ fontSize: 30, fontWeight: 700, color: '#fff', letterSpacing: -0.3, lineHeight: 1.05, marginTop: 4 }}>
                    {p.tag}
                  </div>
                </div>
              </div>

              {/* sample */}
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 18,
                color: SI.text2, lineHeight: 1.65,
                paddingLeft: 22, borderLeft: `2px solid ${SU}`,
                fontStyle: 'italic',
              }}>{p.sample}</div>

              {/* bullets */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 15, marginTop: 6 }}>
                {p.bullets.map((b) => (
                  <div key={b} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{
                      width: 10, height: 10, borderRadius: '50%', background: SU, flexShrink: 0,
                    }} />
                    <div style={{ fontSize: 19.5, color: '#fff', fontWeight: 500 }}>{b}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* SETTINGS SURFACE strip */}
        <motion.div custom={2} variants={siFade} initial="hidden" animate="visible"
          style={{ marginTop: 30, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 17, letterSpacing: 3.5,
              textTransform: 'uppercase', color: SU, fontWeight: 700,
            }}>Also manages</div>
            <div style={{ flex: 1, height: 1, background: SI.edge2 }} />
            <div style={{ fontSize: 18, color: SI.text2 }}>
              the full application settings surface · one collapsible-panel UI.
            </div>
          </div>
          <div style={{
            display: 'flex',
            border: `1.5px solid ${SI.edge2}`, borderRadius: 14, overflow: 'hidden',
          }}>
            {settingsAreas.map((c, i) => (
              <div key={c.label} style={{
                flex: 1,
                borderLeft: i === 0 ? 'none' : `1.5px solid ${SI.edge2}`,
                padding: '34px 14px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
              }}>
                <c.icon size={38} color={SU} strokeWidth={2} />
                <div style={{ fontSize: 20, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>{c.label}</div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 16.5, color: SI.text3,
                  textAlign: 'center', letterSpacing: 0.2,
                }}>{c.hint}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CALLOUTS — pinned to footer */}
        <motion.div custom={3} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44, marginTop: 'auto', paddingTop: 22 }}>

          {/* LEFT — data isolation */}
          <div style={{ padding: '6px 4px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <div style={{
                width: 68, height: 68, borderRadius: 14, flexShrink: 0,
                border: `1.5px solid ${SU_BORDER}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Shield size={34} color={SU} strokeWidth={2} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>
                  Customer data isolation
                </div>
                <div style={{ fontSize: 18, color: SI.text2, marginTop: 4, lineHeight: 1.4 }}>
                  Automated LLM tasks see only benchmark metadata or aggregated stats.
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { Icon: CheckCircle, label: 'Benchmark metadata', color: '#34D399' },
                { Icon: CheckCircle, label: 'Aggregated stats',   color: '#34D399' },
                { Icon: AlertCircle, label: 'Raw output · opt-in',color: '#FBBF24' },
              ].map((b) => (
                <div key={b.label} style={{
                  flex: 1,
                  border: `1px solid ${SI.edge}`, borderRadius: 12,
                  padding: '12px 14px',
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <b.Icon size={20} color={b.color} strokeWidth={2} />
                  <div style={{ fontSize: 17.5, fontWeight: 600, color: '#fff', letterSpacing: -0.1, lineHeight: 1.25 }}>
                    {b.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — hot-reload */}
          <div style={{ padding: '6px 4px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <div style={{
                width: 68, height: 68, borderRadius: 14, flexShrink: 0,
                border: `1.5px solid ${SU_BORDER}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <RefreshCw size={34} color={SU} strokeWidth={2} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>
                  Hot-reload, no restart
                </div>
                <div style={{ fontSize: 18, color: SI.text2, marginTop: 4, lineHeight: 1.4 }}>
                  Settings propagate within 60 s — change providers, models, budgets on the fly.
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { label: 'Provider', hint: 'swap mid-session' },
                { label: 'Model',    hint: 'per-task override' },
                { label: 'Budget',   hint: 'tighten anytime' },
              ].map((s) => (
                <div key={s.label} style={{
                  flex: 1,
                  border: `1px solid ${SI.edge}`, borderRadius: 12,
                  padding: '12px 14px',
                  display: 'flex', flexDirection: 'column', gap: 3,
                }}>
                  <div style={{
                    fontFamily: 'var(--font-mono)', fontSize: 18, fontWeight: 700, color: SU,
                  }}>{s.label}</div>
                  <div style={{
                    fontFamily: 'var(--font-mono)', fontSize: 15, color: SI.text3,
                  }}>{s.hint}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

const GK = '#F87171';
const GK_BORDER = 'rgba(248,113,113,0.55)';

export function GatekeeperSlide() {
  const pillars = [
    {
      icon: KeyRound,
      tag: 'Authentication',
      sample: '"JWT (HS256) in an httpOnly cookie. Every jti revocable. bcrypt-hashed passwords, dual-key rotation."',
      bullets: ['JWT + bcrypt', 'JTI blacklist on logout', '21 of 25 routers guarded'],
    },
    {
      icon: Lock,
      tag: 'Encryption at Rest',
      sample: '"Fernet symmetric encryption for every credential — SSH, DB, AD, enable passwords, LLM API keys."',
      bullets: ['Cryptography library', 'Key derived from SECRET_KEY', 'Decrypt only on use'],
    },
    {
      icon: Sparkles,
      tag: 'Injection Guards',
      sample: '"SQL queries pass a read-only whitelist. Every LLM prompt sanitised for role/instruction injection."',
      bullets: ['Read-only SQL allow-list', '9 prompt-injection categories', 'xp_* SQL Server block'],
    },
  ];

  const safeguards = [
    { icon: Zap,         label: 'Rate limit',    hint: '5 / min · /auth/login' },
    { icon: XCircle,     label: 'Token blacklist', hint: 'jti revocation' },
    { icon: Lock,        label: 'Mission lock',  hint: 'SHA-256 · HTTP 423' },
    { icon: ShieldCheck, label: 'Route guard',   hint: '21 of 25 routers' },
    { icon: RefreshCw,   label: 'Auto-logout',   hint: '401 → /login' },
  ];

  return (
    <div className="slide" style={{
      padding: 0, alignItems: 'stretch', justifyContent: 'flex-start',
    }}>
      <div style={{
        width: '100%', height: '100%',
        padding: '36px 56px',
        display: 'flex', flexDirection: 'column',
        boxSizing: 'border-box',
      }}>

        {/* HEADER */}
        <motion.div custom={0} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 18 }}>
          <div style={{
            width: 70, height: 70, borderRadius: 15,
            background: 'transparent', border: `1.5px solid ${GK_BORDER}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Shield size={33} color={GK} strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 57, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>
              Forge Gatekeeper
            </div>
            <div style={{ fontSize: 21, color: SI.text2, marginTop: 5, fontWeight: 400 }}>
              The security umbrella — every other service operates behind it.
            </div>
          </div>
        </motion.div>

        {/* 3 PILLAR CARDS */}
        <motion.div custom={1} variants={siFade} initial="hidden" animate="visible"
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30,
            marginTop: 10,
          }}>
          {pillars.map((p) => (
            <div key={p.tag} style={{
              border: `1.5px solid ${GK_BORDER}`, borderRadius: 18,
              padding: '34px 32px',
              display: 'flex', flexDirection: 'column', gap: 24,
              background: 'rgba(248,113,113,0.04)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <div style={{
                  width: 78, height: 78, borderRadius: 16,
                  border: `1.5px solid ${GK_BORDER}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <p.icon size={40} color={GK} strokeWidth={2} />
                </div>
                <div>
                  <div style={{
                    fontFamily: 'var(--font-mono)', fontSize: 16, letterSpacing: 3,
                    textTransform: 'uppercase', color: SI.text3, fontWeight: 700,
                  }}>Layer</div>
                  <div style={{ fontSize: 30, fontWeight: 700, color: '#fff', letterSpacing: -0.3, lineHeight: 1.05, marginTop: 4 }}>
                    {p.tag}
                  </div>
                </div>
              </div>

              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 18,
                color: SI.text2, lineHeight: 1.65,
                paddingLeft: 22, borderLeft: `2px solid ${GK}`,
                fontStyle: 'italic',
              }}>{p.sample}</div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 15, marginTop: 6 }}>
                {p.bullets.map((b) => (
                  <div key={b} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{
                      width: 10, height: 10, borderRadius: '50%', background: GK, flexShrink: 0,
                    }} />
                    <div style={{ fontSize: 19.5, color: '#fff', fontWeight: 500 }}>{b}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* SAFEGUARDS strip */}
        <motion.div custom={2} variants={siFade} initial="hidden" animate="visible"
          style={{ marginTop: 30, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 17, letterSpacing: 3.5,
              textTransform: 'uppercase', color: GK, fontWeight: 700,
            }}>Also enforces</div>
            <div style={{ flex: 1, height: 1, background: SI.edge2 }} />
            <div style={{ fontSize: 18, color: SI.text2 }}>
              Five supporting boundaries the auditor never has to think about.
            </div>
          </div>
          <div style={{
            display: 'flex',
            border: `1.5px solid ${SI.edge2}`, borderRadius: 14, overflow: 'hidden',
          }}>
            {safeguards.map((c, i) => (
              <div key={c.label} style={{
                flex: 1,
                borderLeft: i === 0 ? 'none' : `1.5px solid ${SI.edge2}`,
                padding: '34px 14px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
              }}>
                <c.icon size={38} color={GK} strokeWidth={2} />
                <div style={{ fontSize: 20, fontWeight: 700, color: '#fff', letterSpacing: -0.2, textAlign: 'center' }}>{c.label}</div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 16.5, color: SI.text3,
                  textAlign: 'center', letterSpacing: 0.2,
                }}>{c.hint}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CALLOUTS — pinned to footer */}
        <motion.div custom={3} variants={siFade} initial="hidden" animate="visible"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44, marginTop: 'auto', paddingTop: 22 }}>

          {/* LEFT — encrypted fields */}
          <div style={{ padding: '6px 4px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <div style={{
                width: 68, height: 68, borderRadius: 14, flexShrink: 0,
                border: `1.5px solid ${GK_BORDER}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Lock size={34} color={GK} strokeWidth={2} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>
                  Every credential, encrypted
                </div>
                <div style={{ fontSize: 18, color: SI.text2, marginTop: 4, lineHeight: 1.4 }}>
                  Fernet-encrypted at rest — decrypted only at point of use.
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[
                'ssh_password',
                'db_connection_string',
                'enable_password',
                'ad_password',
                'llm_api_key',
              ].map((label) => (
                <div key={label} style={{
                  border: `1px solid ${SI.edge}`, borderRadius: 9,
                  padding: '8px 14px',
                  fontFamily: 'var(--font-mono)', fontSize: 16.5,
                  color: '#fff', fontWeight: 600, letterSpacing: 0.2,
                }}>{label}</div>
              ))}
            </div>
          </div>

          {/* RIGHT — prompt injection categories */}
          <div style={{ padding: '6px 4px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <div style={{
                width: 68, height: 68, borderRadius: 14, flexShrink: 0,
                border: `1.5px solid ${GK_BORDER}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <AlertCircle size={34} color={GK} strokeWidth={2} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>
                  Prompt injection caught
                </div>
                <div style={{ fontSize: 18, color: SI.text2, marginTop: 4, lineHeight: 1.4 }}>
                  Nine categories detected — matched patterns replaced with <span style={{ fontFamily: 'var(--font-mono)', color: GK }}>[filtered]</span>.
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[
                'Role injection',
                'Instruction override',
                'Disregard prior',
                'New instructions',
                'Role substitution',
                'Markdown fence',
                'Jailbreak phrases',
              ].map((label) => (
                <div key={label} style={{
                  border: `1px solid ${SI.edge}`, borderRadius: 9,
                  padding: '8px 14px',
                  fontFamily: 'var(--font-mono)', fontSize: 16,
                  color: '#fff', fontWeight: 600, letterSpacing: 0.2,
                }}>{label}</div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
