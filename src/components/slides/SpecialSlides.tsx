import { motion } from 'framer-motion';
import {
  Bell, Radio, MessageSquare, AlertTriangle, TrendingUp,
  GitBranch, ShieldCheck, Package, Bot, UserCheck, Users, Code, Database, Container, Monitor,
  RefreshCw, CalendarClock, Mail, Repeat, FlaskConical, Radar, X
} from 'lucide-react';
import {
  SiReact, SiTypescript, SiVite, SiFramer, SiFastapi, SiOllama, SiPostgresql, SiSqlite,
  SiPython, SiDocker, SiNginx, SiTailwindcss, SiLinux, SiPydantic, SiSwagger,
  SiOpenai, SiRedis, SiGithub, SiAnthropic, SiKalilinux, SiUbuntu, SiSlack
} from 'react-icons/si';
import { FaWindows, FaMicrosoft, FaNetworkWired } from 'react-icons/fa6';
import auditforgeLogo from '../../assets/auditforge_logo.png';
import eyLogo from '../../assets/ey_logo.png';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

/* ═══════════════════════════════════════════
   FORGE SENTINEL — 60-second heartbeat hub
   ═══════════════════════════════════════════ */
const SN_Y       = '#FFE600';
const SN_BORDER  = 'rgba(255,230,0,0.55)';
const SN_EDGE    = 'rgba(255,255,255,0.22)';
const SN_TEXT2   = 'rgba(255,255,255,0.96)';
const SN_TEXT3   = 'rgba(255,255,255,0.90)';

type SnIcon = React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;

function SnSpoke({
  centerX, centerY, icon: Icon, title, brief,
}: {
  centerX: number; centerY: number; icon: SnIcon; title: string; brief: string;
}) {
  return (
    <div style={{
      position: 'absolute', left: centerX, top: centerY,
      transform: 'translate(-50%, -50%)',
      width: 230, height: 96,
      border: `1.5px solid ${SN_EDGE}`, borderRadius: 14,
      background: 'transparent',
      padding: '14px 18px',
      display: 'flex', alignItems: 'center', gap: 14,
      zIndex: 3,
    }}>
      <div style={{
        width: 54, height: 54, borderRadius: 12,
        border: `1.5px solid ${SN_BORDER}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <Icon size={27} color={SN_Y} strokeWidth={2} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>{title}</div>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 15.5,
          color: SN_TEXT3, marginTop: 3, letterSpacing: 0.2,
        }}>{brief}</div>
      </div>
    </div>
  );
}

export function SentinelSlide() {
  // hub geometry
  const W = 920, H = 580;
  const cx = W / 2;        // 460
  const cy = H / 2;        // 290
  const hubR = 112;

  const spokes = [
    { x: cx,        y: 64,         icon: Radio,         title: 'Trigger scans',   brief: 'schedules due now' },
    { x: 770,       y: cy,         icon: TrendingUp,    title: 'Compare runs',    brief: 'PASS ↔ FAIL diffs' },
    { x: cx,        y: H - 64,     icon: AlertTriangle, title: 'Dispatch alerts', brief: 'in-app · email · Slack' },
    { x: 150,       y: cy,         icon: RefreshCw,     title: 'Auto-recover',    brief: 'orphans reset on restart' },
  ];

  // 12 tick marks; skip the 4 cardinals (0/90/180/270) where spokes live
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30).filter(deg => deg % 90 !== 0);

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
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 12 }}>
          <div style={{
            width: 70, height: 70, borderRadius: 15,
            background: 'transparent', border: `1.5px solid ${SN_BORDER}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Bell size={33} color={SN_Y} strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 57, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>
              Forge Sentinel
            </div>
            <div style={{ fontSize: 21, color: SN_TEXT2, marginTop: 5, fontWeight: 400 }}>
              The orchestrator — wakes every 60 seconds, runs the schedule, raises the alarm.
            </div>
          </div>
        </motion.div>

        {/* HUB DIAGRAM — centered */}
        <motion.div custom={1} variants={fadeUp} initial="hidden" animate="visible"
          style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: W, height: H }}>
            <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}
                 style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="sn-glow">
                  <stop offset="0%"   stopColor="rgba(255,230,0,0.14)" />
                  <stop offset="100%" stopColor="rgba(255,230,0,0)" />
                </radialGradient>
              </defs>

              {/* ambient glow */}
              <circle cx={cx} cy={cy} r={180} fill="url(#sn-glow)" />

              {/* pulse rings */}
              <circle cx={cx} cy={cy} r={155} fill="none"
                stroke="rgba(255,230,0,0.15)" strokeWidth="1.5" strokeDasharray="3 5" />
              <circle cx={cx} cy={cy} r={140} fill="none"
                stroke="rgba(255,230,0,0.25)" strokeWidth="1.5" strokeDasharray="3 5" />
              <circle cx={cx} cy={cy} r={125} fill="none"
                stroke="rgba(255,230,0,0.4)" strokeWidth="1.5" />

              {/* hub fill */}
              <circle cx={cx} cy={cy} r={hubR}
                fill="rgba(255,230,0,0.04)" stroke={SN_Y} strokeWidth="2" />

              {/* clock-face ticks at r ≈ 165 */}
              {ticks.map((deg) => {
                const a = (deg - 90) * Math.PI / 180;
                const isMajor = deg % 90 === 0;
                const r1 = isMajor ? 158 : 162;
                const r2 = isMajor ? 174 : 168;
                return (
                  <line key={deg}
                    x1={cx + r1 * Math.cos(a)} y1={cy + r1 * Math.sin(a)}
                    x2={cx + r2 * Math.cos(a)} y2={cy + r2 * Math.sin(a)}
                    stroke={isMajor ? SN_Y : 'rgba(255,230,0,0.35)'}
                    strokeWidth={isMajor ? 2.6 : 1.5}
                    strokeLinecap="round" />
                );
              })}

              {/* connecting lines from hub edge to each spoke's nearer edge */}
              {/* top */}
              <line x1={cx} y1={cy - hubR} x2={cx} y2={spokes[0].y + 48}
                stroke={SN_Y} strokeWidth="2" />
              {/* right */}
              <line x1={cx + hubR} y1={cy} x2={spokes[1].x - 115} y2={cy}
                stroke={SN_Y} strokeWidth="2" />
              {/* bottom */}
              <line x1={cx} y1={cy + hubR} x2={cx} y2={spokes[2].y - 48}
                stroke={SN_Y} strokeWidth="2" />
              {/* left */}
              <line x1={cx - hubR} y1={cy} x2={spokes[3].x + 115} y2={cy}
                stroke={SN_Y} strokeWidth="2" />
            </svg>

            {/* center hub content — Bell + 60s + heartbeat */}
            <div style={{
              position: 'absolute', left: cx, top: cy,
              transform: 'translate(-50%, -50%)',
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: 6, textAlign: 'center', zIndex: 2,
            }}>
              <Bell size={40} color={SN_Y} strokeWidth={1.8} />
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 44, fontWeight: 800,
                color: SN_Y, letterSpacing: -1.5, lineHeight: 1,
              }}>60s</div>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 14,
                color: SN_TEXT3, letterSpacing: 2.5, textTransform: 'uppercase',
              }}>heartbeat</div>
            </div>

            {/* 4 spoke cards */}
            {spokes.map((s, i) => (
              <SnSpoke key={i} centerX={s.x} centerY={s.y}
                icon={s.icon} title={s.title} brief={s.brief} />
            ))}
          </div>
        </motion.div>

        {/* CALLOUTS — richer two-column with frequency + channel chips */}
        <motion.div custom={2} variants={fadeUp} initial="hidden" animate="visible"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: 14 }}>

          {/* LEFT — Configurable schedules */}
          <div style={{
            padding: '8px 6px',
            display: 'flex', flexDirection: 'column', gap: 12,
          }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{
                width: 52, height: 52, borderRadius: 12, flexShrink: 0,
                border: `1.5px solid ${SN_BORDER}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <CalendarClock size={26} color={SN_Y} strokeWidth={2} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>
                  Configurable schedules
                </div>
                <div style={{ fontSize: 16.5, color: SN_TEXT2, marginTop: 2, lineHeight: 1.4 }}>
                  Each mission runs when its own tick falls due.
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[
                { icon: CalendarClock, label: 'Daily',   cron: '0 2 * * *' },
                { icon: CalendarClock, label: 'Weekly',  cron: '0 3 * * 1' },
                { icon: CalendarClock, label: 'Monthly', cron: '0 4 1 * *' },
                { icon: Repeat,        label: 'Custom',  cron: 'every N min' },
              ].map((f) => (
                <div key={f.label} style={{
                  flex: '1 1 calc(50% - 4px)',
                  border: `1px solid ${SN_EDGE}`, borderRadius: 9,
                  padding: '8px 12px',
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <f.icon size={16} color={SN_Y} strokeWidth={2} />
                  <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                    <div style={{ fontSize: 16.5, fontWeight: 700, color: '#fff' }}>{f.label}</div>
                    <div style={{
                      fontFamily: 'var(--font-mono)', fontSize: 15,
                      color: SN_TEXT3, letterSpacing: 0.2,
                    }}>{f.cron}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Multi-channel alerts */}
          <div style={{
            padding: '8px 6px',
            display: 'flex', flexDirection: 'column', gap: 12,
          }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{
                width: 52, height: 52, borderRadius: 12, flexShrink: 0,
                border: `1.5px solid ${SN_BORDER}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <MessageSquare size={26} color={SN_Y} strokeWidth={2} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#fff', letterSpacing: -0.2 }}>
                  Multi-channel alerts
                </div>
                <div style={{ fontSize: 16.5, color: SN_TEXT2, marginTop: 2, lineHeight: 1.4 }}>
                  Routed by severity — three independent transports.
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {[
                { Icon: Bell,    label: 'In-app',  hint: 'real-time toast' },
                { Icon: Mail,    label: 'Email',   hint: 'SMTP · stats summary' },
                { Icon: SiSlack, label: 'Slack',   hint: 'webhook · Block Kit' },
              ].map((c) => (
                <div key={c.label} style={{
                  flex: 1,
                  border: `1px solid ${SN_EDGE}`, borderRadius: 9,
                  padding: '10px 12px',
                  display: 'flex', flexDirection: 'column', gap: 6,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <c.Icon size={16} color={SN_Y} />
                    <div style={{ fontSize: 16.5, fontWeight: 700, color: '#fff' }}>{c.label}</div>
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-mono)', fontSize: 15,
                    color: SN_TEXT3, letterSpacing: 0.2,
                  }}>{c.hint}</div>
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
   ARCHITECTURE OVERVIEW
   ═══════════════════════════════════════════ */
export function ArchitectureSlide() {
  const layers = [
    {
      label: 'Frontend', color: '#38BDF8',
      items: ['React 19', 'TypeScript', 'Vite 7', 'Framer Motion', 'Recharts'],
    },
    {
      label: 'API Layer', color: '#FFE600',
      items: ['FastAPI', '25 Routers', '234 Endpoints', '3 WebSocket'],
    },
    {
      label: 'Core Services', color: '#A78BFA',
      items: ['Scan Engine', 'Report Gen', 'Sentinel', 'Config Audit'],
    },
    {
      label: 'AI / LLM', color: '#F59E0B',
      items: ['Copilot', 'Lens', 'Insights', 'Ollama + 5 cloud'],
    },
    {
      label: 'Connectors', color: '#34D399',
      items: ['SSH', 'WinRM', 'Netmiko', 'LDAP', 'SQL (5 DBs)'],
    },
    {
      label: 'Storage', color: '#EF4444',
      items: ['PostgreSQL', 'SQLite', '38 Models', '31 Migrations'],
    },
  ];

  const techLogos = [
    { Icon: SiReact, color: '#61DAFB', name: 'React' },
    { Icon: SiTypescript, color: '#3178C6', name: 'TypeScript' },
    { Icon: SiTailwindcss, color: '#06B6D4', name: 'Tailwind' },
    { Icon: SiVite, color: '#646CFF', name: 'Vite' },
    { Icon: SiFramer, color: '#0055FF', name: 'Framer' },
    { Icon: SiPython, color: '#3776AB', name: 'Python' },
    { Icon: SiFastapi, color: '#009688', name: 'FastAPI' },
    { Icon: SiPydantic, color: '#E92063', name: 'Pydantic' },
    { Icon: SiSwagger, color: '#85EA2D', name: 'OpenAPI' },
    { Icon: SiOpenai, color: '#10A37F', name: 'OpenAI' },
    { Icon: SiAnthropic, color: '#F4DFCD', name: 'Anthropic' },
    { Icon: SiOllama, color: '#FFFFFF', name: 'Ollama' },
    { Icon: SiPostgresql, color: '#4169E1', name: 'PostgreSQL' },
    { Icon: SiSqlite, color: '#003B57', name: 'SQLite' },
    { Icon: SiRedis, color: '#DC382D', name: 'Redis' },
    { Icon: SiDocker, color: '#2496ED', name: 'Docker' },
    { Icon: SiNginx, color: '#009639', name: 'NGINX' },
    { Icon: SiKalilinux, color: '#557C94', name: 'Kali Linux' },
    { Icon: SiUbuntu, color: '#E95420', name: 'Ubuntu' },
    { Icon: SiLinux, color: '#FCC624', name: 'Linux' },
    { Icon: FaWindows, color: '#0078D6', name: 'Windows' },
    { Icon: FaMicrosoft, color: '#00A4EF', name: 'Active Directory' },
    { Icon: FaNetworkWired, color: '#336699', name: 'Nmap' },
    { Icon: SiGithub, color: '#FFFFFF', name: 'GitHub' }
  ];

  const marqueeItems = [...techLogos, ...techLogos, ...techLogos];

  return (
    <div className="slide" style={{ flexDirection: 'column', padding: '60px 80px' }}>
      <motion.h2
        className="heading-lg" style={{ textAlign: 'center', marginBottom: 48 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Architecture <span className="text-gradient">Overview</span>
      </motion.h2>

      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 16, maxWidth: 900, margin: '0 auto', width: '100%',
      }}>
        {layers.map((layer, i) => (
          <motion.div
            key={layer.label}
            className="glass-card"
            style={{ padding: 20, borderColor: `${layer.color}20` }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.08, duration: 0.5 }}
          >
            <div style={{
              fontSize: 16, fontWeight: 600, color: layer.color, textTransform: 'uppercase',
              letterSpacing: 1.5, marginBottom: 12,
            }}>
              {layer.label}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {layer.items.map(item => (
                <span key={item} style={{
                  padding: '4px 10px', borderRadius: 6,
                  background: `${layer.color}10`, border: `1px solid ${layer.color}20`,
                  fontSize: 15, color: 'rgba(255,255,255,0.93)', fontWeight: 500,
                }}>
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tech Logos Marquee */}
      <motion.div
        style={{
          width: '100%', overflow: 'hidden', marginTop: 42, marginBottom: 8,
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <div className="tech-marquee-track">
          {marqueeItems.map((tech, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: 0.85, width: 72 }}>
              <tech.Icon size={40} color={tech.color} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 15, color: 'var(--dark-secondary)', fontWeight: 600 }}>{tech.name}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        style={{ marginTop: 20, textAlign: 'center' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <div className="stats-bar" style={{ justifyContent: 'center', gap: 48 }}>
          {[
            { value: '84,500', label: 'Lines of Code' },
            { value: '295', label: 'Files' },
            { value: '21', label: 'Platform Types' },
            { value: '53', label: 'UI Components' },
          ].map(s => (
            <div key={s.label} className="stats-bar__item">
              <div className="stats-bar__value" style={{ fontSize: 28 }}>{s.value}</div>
              <div className="stats-bar__label">{s.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   METHODOLOGY & PHASES
   ═══════════════════════════════════════════ */
export function MethodologySlide() {
  const phases = [
    {
      month: 'Month 1',
      color: '#A78BFA',
      title: 'Research & Scaffolding',
      items: [
        'Competitive analysis (Nessus, Nipper, Qualys, OpenSCAP)',
        'Tech-stack selection — FastAPI, SQLAlchemy, React 19, Vite',
        'First schema cut — clients, missions, targets, rules, findings',
        'Alembic bootstrap · repository scaffolding',
      ],
    },
    {
      month: 'Month 2',
      color: '#34D399',
      title: 'Core Engine',
      items: [
        'Benchmark Studio 3-phase pipeline (Parse → Enrich → Validate)',
        'Smart Import — first parsers (Nessus, CIS, STIG)',
        'Scan Engine + first connectors (SSH, WinRM, PostgreSQL)',
        'Mission Control hierarchy wiring',
      ],
    },
    {
      month: 'Month 3',
      color: '#38BDF8',
      title: 'AI & Automation',
      items: [
        'Copilot — 30-tool agentic loop, anti-hallucination guardrails',
        'Insights — summaries, delta, business-impact themes',
        'Lens — cross-mission analysis engine',
        'Sentinel — scheduler, polling, alert dispatch',
        'Dual-mode LLM — Ollama + 5 cloud providers',
      ],
    },
    {
      month: 'Month 4',
      color: '#EF4444',
      title: 'Hardening, Packaging & Delivery',
      items: [
        'Gatekeeper full hardening — PBKDF2, Fernet, prompt sanitizer, SQL guard',
        'Resolve remediation engine (air-gap / live / agent)',
        'Quality System + differential CI testing',
        'Docker stack · Windows 85 MB installer · CLI',
        '42-pack preloaded library · GitHub publication · defense deck',
      ],
    },
  ];

  const stack = [
    'FastAPI', 'SQLAlchemy', 'Alembic', 'React 19', 'TypeScript', 'Vite 7',
    'Framer Motion', 'Recharts', 'Docker', 'Nginx', 'Uvicorn',
    'Ollama', 'OpenAI', 'Anthropic', 'Mistral', 'Groq', 'OpenRouter',
    'WeasyPrint', 'Paramiko', 'Netmiko', 'ldap3', 'GitHub',
  ];

  return (
    <div className="slide" style={{ flexDirection: 'column', padding: '48px 72px' }}>
      <motion.div
        style={{ marginBottom: 22 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <GitBranch size={22} color="#FFE600" />
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600, color: '#FFE600', textTransform: 'uppercase', letterSpacing: 2 }}>
            Methodology
          </span>
        </div>
        <h2 className="heading-lg" style={{ lineHeight: 1.15 }}>
          Four Months. <span className="text-gradient">Built Solo.</span> End-to-End.
        </h2>
        <p className="body-md" style={{ marginTop: 4, maxWidth: 800 }}>
          Designed, coded, tested, and packaged end-to-end over a four-month internship at EY Tunisia.
        </p>
      </motion.div>

      {/* 2x2 grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24, flex: 1, alignItems: 'stretch' }}>
        {phases.map((p, i) => (
          <motion.div
            key={p.month}
            className="glass-card"
            style={{
              padding: '24px 28px 28px',
              display: 'flex', flexDirection: 'column', gap: 14,
              borderColor: `${p.color}22`,
              position: 'relative',
              overflow: 'hidden',
              boxShadow: `0 16px 40px ${p.color}15`,
            }}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.12, duration: 0.5 }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: p.color }} />
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, color: p.color, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase' }}>
              Phase {i + 1} · {p.month}
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#fff', fontFamily: 'var(--font-display)', lineHeight: 1.25 }}>
              {p.title}
            </div>
            <div style={{ height: 1, background: 'var(--dark-border)', margin: '4px 0' }} />
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {p.items.map((item, j) => (
                <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, fontSize: 18, color: 'var(--dark-secondary)', lineHeight: 1.5 }}>
                  <span style={{ flexShrink: 0, width: 6, height: 6, borderRadius: '50%', background: p.color, marginTop: 9 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <motion.div
        style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        {stack.map(t => (
          <span key={t} style={{
            padding: '4px 10px', borderRadius: 6,
            background: 'var(--ey-yellow-5)', border: '1px solid var(--ey-yellow-20)',
            fontSize: 14, color: 'rgba(255,255,255,0.93)', fontWeight: 500, fontFamily: 'var(--font-mono)',
          }}>
            {t}
          </span>
        ))}
      </motion.div>

      <motion.div
        style={{ marginTop: 18, textAlign: 'center' }}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.15, duration: 0.5 }}
      >
        <span style={{ fontSize: 17, fontWeight: 600, color: '#FFE600', fontStyle: 'italic' }}>
          ~85 400 LOC · 25 routers · 234 endpoints · 42 packs · 13 services — shipped end-to-end in 4 months.
        </span>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   TESTING & VALIDATION
   ═══════════════════════════════════════════ */
export function TestingSlide() {
  const tracks = [
    {
      icon: Bot,
      color: '#A78BFA',
      title: 'MCP-Automated',
      subtitle: 'Autonomous AI agent',
      items: [
        'Custom <strong>MCP server</strong> exposed the platform surface (benchmarks, scans, reports, copilot, resolve) as structured tools',
        '<strong>Specialized AI agent</strong> consumed the MCP server and ran autonomous end-to-end scenarios: import → scan → report → remediate → re-scan',
        'All <strong>25 routers</strong> and every canonical user journey hit in CI-like loops',
        'Regression detection on findings counts, command-generation confidence, and Phase 3 correction rates',
      ],
    },
    {
      icon: UserCheck,
      color: '#EF4444',
      title: 'Adversarial at EY',
      subtitle: 'Security hardening reviews',
      items: [
        'EY Tunisia team assisted with <strong>endpoint hardening reviews</strong> — auth flows, credential storage, JWT handling, injection surfaces',
        "Gatekeeper's <strong>prompt-injection sanitizer</strong> exercised against benchmark parsing and copilot surfaces",
        '<strong>SQL-injection guard</strong> validated across every DB connector (PostgreSQL, MSSQL, MySQL, Oracle, MongoDB)',
        'Rate-limiting, token revocation, session-expiry probed end-to-end',
      ],
    },
    {
      icon: Users,
      color: '#34D399',
      title: 'Manual In-the-Loop',
      subtitle: 'Auditor-driven testing',
      items: [
        'Runs against real <strong>CIS benchmarks</strong> on real Windows, Linux, and network-device lab targets',
        '<strong>Smart-Import round-trips</strong> against actual Nessus and Qualys exports to verify migration fidelity',
        'Report Builder output reviewed for formatting, risk grades, chart accuracy (PDF/HTML/Excel/CSV)',
        '<strong>Forge Connect agent</strong> tested on firewalled Windows and Linux hosts with real enrollment codes',
      ],
    },
  ];

  return (
    <div className="slide" style={{ flexDirection: 'column', padding: '48px 72px' }}>
      <motion.div
        style={{ marginBottom: 22 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <ShieldCheck size={22} color="#FFE600" />
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600, color: '#FFE600', textTransform: 'uppercase', letterSpacing: 2 }}>
            Testing & Validation
          </span>
        </div>
        <h2 className="heading-lg" style={{ lineHeight: 1.15 }}>
          How We Know AuditForge <span className="text-gradient">Actually Works</span>
        </h2>
        <p className="body-md" style={{ marginTop: 4, maxWidth: 820 }}>
          Three complementary test tracks — one automated, one adversarial, one in-the-loop.
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, flex: 1 }}>
        {tracks.map((t, i) => (
          <motion.div
            key={t.title}
            className="glass-card"
            style={{
              padding: '40px 32px 48px',
              display: 'flex', flexDirection: 'column', gap: 24,
              borderColor: `${t.color}25`,
              position: 'relative',
              overflow: 'hidden',
              boxShadow: `0 16px 40px ${t.color}15`,
            }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.14, duration: 0.55 }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: t.color }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{
                width: 56, height: 56, borderRadius: 14,
                background: `${t.color}14`, border: `1px solid ${t.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <t.icon size={28} color={t.color} />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, color: t.color, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase' }}>
                  Track {i + 1}
                </div>
                <div style={{ fontSize: 26, fontWeight: 700, color: '#fff', fontFamily: 'var(--font-display)', lineHeight: 1.2, marginTop: 4 }}>
                  {t.title}
                </div>
                <div style={{ fontSize: 18, color: 'var(--dark-secondary)', marginTop: 4 }}>{t.subtitle}</div>
              </div>
            </div>
            <div style={{ height: 1, background: 'var(--dark-border)' }} />
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 24, flex: 1 }}>
              {t.items.map((item, j) => (
                <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 14, fontSize: 18, color: 'var(--dark-secondary)', lineHeight: 1.65 }}>
                  <span style={{ flexShrink: 0, width: 8, height: 8, borderRadius: '50%', background: t.color, marginTop: 10 }} />
                  <span dangerouslySetInnerHTML={{ __html: item }} />
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <motion.div
        style={{ marginTop: 22, textAlign: 'center' }}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.55 }}
      >
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 14,
          padding: '14px 28px', borderRadius: 14,
          background: 'var(--ey-yellow-5)', border: '1px solid var(--ey-yellow-20)',
        }}>
          <span style={{ fontSize: 18, fontWeight: 600, color: '#FFE600', fontStyle: 'italic' }}>
            Three test tracks · 25 routers covered · real benchmarks, real targets, real auditor workflows
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   DEPLOYMENT & DISTRIBUTION
   ═══════════════════════════════════════════ */
export function DeploymentSlide() {
  const SUB = 'rgba(255,255,255,0.84)';
  const dockerStack = [
    { icon: Database, label: 'backend', sub: 'FastAPI · :8000' },
    { icon: Monitor, label: 'frontend', sub: 'Nginx · :443' },
    { icon: Radio, label: 'discovery-agent', sub: 'sidecar · :37120' },
  ];
  const Badge = ({ color, children }: { color: string; children: React.ReactNode }) => (
    <span style={{ alignSelf: 'flex-start', fontFamily: 'var(--font-mono)', fontSize: 14.5, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color, background: `${color}22`, border: `1px solid ${color}66`, borderRadius: 999, padding: '5px 15px' }}>{children}</span>
  );

  return (
    <div className="slide" style={{ flexDirection: 'column', padding: '40px 64px' }}>
      {/* HEADER */}
      <motion.div style={{ marginBottom: 14 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
          <Package size={22} color="#FFE600" />
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600, color: '#FFE600', textTransform: 'uppercase', letterSpacing: 2 }}>
            Deployment & Distribution
          </span>
        </div>
        <h2 className="heading-lg" style={{ lineHeight: 1.12 }}>
          Two Editions, <span className="text-gradient">One Trade-Off</span>
        </h2>
        <p style={{ marginTop: 6, fontSize: 21, color: SUB, lineHeight: 1.4 }}>
          Same codebase — Docker <strong style={{ color: '#fff' }}>validates commands</strong> the deepest; the installer <strong style={{ color: '#fff' }}>discovers the network</strong> the most accurately.
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, flex: 1, minHeight: 0 }}>
        {/* ── DOCKER ── */}
        <motion.div
          className="glass-card"
          style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 16, borderColor: '#38BDF820', position: 'relative', overflow: 'hidden', boxShadow: '0 16px 40px rgba(56, 189, 248, 0.1)' }}
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.55 }}
        >
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: '#38BDF8' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 60, height: 60, borderRadius: 15, background: '#38BDF814', border: '1px solid #38BDF830', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Container size={32} color="#38BDF8" />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, color: '#38BDF8', fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase' }}>Edition 1 · Docker</div>
              <div style={{ fontSize: 28, fontWeight: 700, color: '#fff', fontFamily: 'var(--font-display)', letterSpacing: -0.3 }}>Deepest command validation</div>
            </div>
          </div>

          {/* stack chips — readable */}
          <div style={{ display: 'flex', gap: 12 }}>
            {dockerStack.map(s => (
              <div key={s.label} style={{ flex: 1, minWidth: 0, padding: '13px 15px', borderRadius: 12, background: 'var(--dark-elevated)', border: '1px solid var(--dark-border)', display: 'flex', alignItems: 'center', gap: 11 }}>
                <s.icon size={24} color="#38BDF8" style={{ flexShrink: 0 }} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 18, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.label}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, color: SUB }}>{s.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* ADVANTAGE — highlighted */}
          <div style={{ flex: 1.45, minHeight: 0, borderRadius: 16, background: '#38BDF816', border: '1.5px solid #38BDF855', padding: '22px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
            <Badge color="#38BDF8">Only in Docker</Badge>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <FlaskConical size={36} color="#38BDF8" style={{ flexShrink: 0 }} />
              <div style={{ fontSize: 28, fontWeight: 800, color: '#fff', letterSpacing: -0.3, lineHeight: 1.1 }}>Dry-run validation pool</div>
            </div>
            <div style={{ fontSize: 21, color: SUB, lineHeight: 1.5 }}>
              21 platform containers — each in a <strong style={{ color: '#fff' }}>default and hardened</strong> state — run every self-healed command <strong style={{ color: '#fff' }}>before it ships</strong>, proving it works and tells pass from fail.
            </div>
          </div>

          {/* TRADE-OFF */}
          <div style={{ flex: 1, minHeight: 0, borderRadius: 16, background: 'rgba(255,90,82,0.10)', border: '1.5px solid rgba(255,90,82,0.4)', padding: '18px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 9 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <X size={26} color="#FF5A52" strokeWidth={3} style={{ flexShrink: 0 }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: '#FF5A52' }}>The catch</span>
            </div>
            <div style={{ fontSize: 21, color: SUB, lineHeight: 1.45 }}>
              On <strong style={{ color: '#fff' }}>Windows / macOS</strong>, Docker runs in a VM — no Layer-2 access, so <strong style={{ color: '#fff' }}>ARP &amp; MAC discovery degrade</strong>. Native discovery needs a Linux host.
            </div>
          </div>
        </motion.div>

        {/* ── WINDOWS INSTALLER ── */}
        <motion.div
          className="glass-card"
          style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 16, borderColor: '#FFE60020', position: 'relative', overflow: 'hidden', boxShadow: '0 16px 40px rgba(255, 230, 0, 0.1)' }}
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45, duration: 0.55 }}
        >
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: '#FFE600' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 60, height: 60, borderRadius: 15, background: '#FFE60010', border: '1px solid #FFE60020', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Package size={32} color="#FFE600" />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, color: '#FFE600', fontWeight: 700, letterSpacing: 1.4, textTransform: 'uppercase' }}>Edition 2 · Windows Installer</div>
              <div style={{ fontSize: 28, fontWeight: 700, color: '#fff', fontFamily: 'var(--font-display)', letterSpacing: -0.3 }}>Most accurate discovery</div>
            </div>
          </div>

          {/* exe chip — readable */}
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{ flex: 1, minWidth: 0, padding: '13px 16px', borderRadius: 12, background: 'var(--dark-elevated)', border: '1px solid var(--dark-border)', fontFamily: 'var(--font-mono)', fontSize: 18, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>AuditForge-Setup.exe</div>
            <div style={{ padding: '10px 16px', borderRadius: 20, background: '#FFE60010', border: '1px solid #FFE60020', fontSize: 17, color: '#FFE600', fontWeight: 700, flexShrink: 0 }}>~85 MB</div>
          </div>

          {/* ADVANTAGE — highlighted */}
          <div style={{ flex: 1.45, minHeight: 0, borderRadius: 16, background: '#FFE60014', border: '1.5px solid #FFE60055', padding: '22px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
            <Badge color="#FFE600">Only in the installer</Badge>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <Radar size={36} color="#FFE600" style={{ flexShrink: 0 }} />
              <div style={{ fontSize: 28, fontWeight: 800, color: '#fff', letterSpacing: -0.3, lineHeight: 1.1 }}>Native Nmap discovery</div>
            </div>
            <div style={{ fontSize: 21, color: SUB, lineHeight: 1.5 }}>
              Runs on the host’s real network — <strong style={{ color: '#fff' }}>true Layer-2 ARP, accurate MAC &amp; vendor, OS fingerprinting</strong>. Inherits domain trust for seamless WinRM.
            </div>
          </div>

          {/* TRADE-OFF */}
          <div style={{ flex: 1, minHeight: 0, borderRadius: 16, background: 'rgba(255,90,82,0.10)', border: '1.5px solid rgba(255,90,82,0.4)', padding: '18px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 9 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <X size={26} color="#FF5A52" strokeWidth={3} style={{ flexShrink: 0 }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: '#FF5A52' }}>The catch</span>
            </div>
            <div style={{ fontSize: 21, color: SUB, lineHeight: 1.45 }}>
              <strong style={{ color: '#fff' }}>No dry-run validation pool</strong> — self-healing falls back to pattern + LLM fixes, with no container to test them against.
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        style={{
          marginTop: 14, padding: '14px 24px', borderRadius: 12,
          background: 'var(--ey-yellow-5)', border: '1px solid var(--ey-yellow-20)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap',
        }}
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.55 }}
      >
        <InfoItem icon={GitBranch} label="One codebase" desc="Same features in both editions" />
        <InfoItem icon={Code} label="Open source" desc="On GitHub — clone, fork, contribute" />
        <InfoItem icon={Package} label="Installer bundles Docker" desc="Switch editions at any time" />
      </motion.div>
    </div>
  );
}

function InfoItem({ icon: Icon, label, desc }: { icon: React.ComponentType<{ size?: number; color?: string }>; label: string; desc: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
      <Icon size={24} color="#FFE600" />
      <div>
        <div style={{ fontSize: 19, fontWeight: 700, color: '#fff' }}>{label}</div>
        <div style={{ fontSize: 16.5, color: 'rgba(255,255,255,0.82)' }}>{desc}</div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   THANK YOU
   ═══════════════════════════════════════════ */
export function ThanksSlide() {
  return (
    <div className="slide thanks-slide">
      <motion.div
        className="thanks-slide__brand-lockup"
      >
        <div className="thanks-slide__logo-shell thanks-slide__logo-shell--ey">
          <motion.img 
            src={eyLogo} alt="EY" className="thanks-slide__logo thanks-slide__logo--ey" 
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        <motion.span 
          className="thanks-slide__divider" aria-hidden="true" 
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="thanks-slide__logo-shell thanks-slide__logo-shell--auditforge">
          <motion.img 
            layoutId="auditforge-magic-logo" 
            src={auditforgeLogo} alt="AuditForge" className="thanks-slide__logo thanks-slide__logo--auditforge" 
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </motion.div>
      <motion.h2
        className="heading-xl text-gradient"
        style={{ marginTop: 52, textAlign: 'center', fontSize: 132 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        Merci
      </motion.h2>
      <motion.p
        className="body-lg"
        style={{ textAlign: 'center', marginTop: 18, fontSize: 34 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.7 }}
      >
        Questions & Answers
      </motion.p>
      <motion.div
        className="thanks-slide__footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.7 }}
      >
        <span className="body-sm thanks-slide__footer-copy" style={{ fontSize: 18 }}>AuditForge — 2025/2026</span>
      </motion.div>
    </div>
  );
}
