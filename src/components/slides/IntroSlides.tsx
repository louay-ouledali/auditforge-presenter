import { motion } from 'framer-motion';
import {
  BookOpen, SlidersHorizontal, GitBranch, Building2, KeyRound, Scale,
  BarChart3, AlertTriangle, Layers, CalendarClock, FileInput, Terminal,
  Radar, Database, Wrench, RefreshCw, ArrowRight,
  Crosshair, Filter, DollarSign, Lock, Check, X,
  Sparkles, Flag, Zap, ShieldCheck, Award, Package,
} from 'lucide-react';
import type { ComponentType } from 'react';
import auditforgeLogo from '../../assets/auditforge_logo.png';
import eyLogo from '../../assets/ey_logo.png';
import eyBuilding from '../../assets/EY_Building.png';
import NodeMap from '../NodeMap';
import nessusLogo from '../../assets/logos/nessus.png';
import qualysLogo from '../../assets/logos/qualys.svg';
import nipperLogo from '../../assets/logos/nipper.png';
import isticLogo from '../../assets/logo_istic_w.png';
import ucarLogo from '../../assets/logo_ucar_w.png';

const stagger = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: 0.15 + i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

/* Shared idiom (matches the service slides) */
const iFade = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  }),
};
const Y = '#FFE600';
const Y_BORDER = 'rgba(255,230,0,0.5)';
const RED = '#FF5A52';
const RED_BORDER = 'rgba(255,90,82,0.55)';
const GREEN = '#34D399';
const EDGE = 'rgba(255,255,255,0.22)';
const EDGE2 = 'rgba(255,255,255,0.14)';
const TEXT2 = 'rgba(255,255,255,0.96)';
const TEXT3 = 'rgba(255,255,255,0.90)';

type LIcon = ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;

function SlideShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="slide" style={{ padding: 0, alignItems: 'stretch', justifyContent: 'flex-start' }}>
      <div style={{
        width: '100%', height: '100%', padding: '40px 64px',
        display: 'flex', flexDirection: 'column', boxSizing: 'border-box',
      }}>
        {children}
      </div>
    </div>
  );
}

function Header({ Icon, title, subtitle, size = 57, accent = Y, accentBorder = Y_BORDER }: { Icon: LIcon; title: string; subtitle: string; size?: number; accent?: string; accentBorder?: string }) {
  return (
    <motion.div custom={0} variants={iFade} initial="hidden" animate="visible"
      style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 18 }}>
      <div style={{
        width: 70, height: 70, borderRadius: 15, border: `1.5px solid ${accentBorder}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        <Icon size={33} color={accent} strokeWidth={2} />
      </div>
      <div>
        <div style={{ fontSize: size, fontWeight: 700, color: '#fff', letterSpacing: -0.5, lineHeight: 1.05 }}>{title}</div>
        <div style={{ fontSize: 20, color: TEXT2, marginTop: 5, fontWeight: 400 }}>{subtitle}</div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   SLIDE 1 — TITLE
   ═══════════════════════════════════════════ */
function CoverRole({ role, name, org, big }: { role: string; name: string; org?: string; big?: boolean }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, letterSpacing: 1.8, textTransform: 'uppercase', color: Y, fontWeight: 700 }}>{role}</div>
      <div style={{ fontSize: big ? 28 : 23, fontWeight: big ? 800 : 600, color: '#fff', letterSpacing: -0.2 }}>
        {name}{org && <span style={{ fontSize: 19, fontWeight: 400, color: TEXT3 }}> · {org}</span>}
      </div>
    </div>
  );
}

export function TitleSlide() {
  const inst: React.CSSProperties = {
    fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600,
    letterSpacing: 0.3, color: TEXT2, lineHeight: 1.42,
  };
  const card: React.CSSProperties = {
    border: `1.5px solid ${EDGE}`, borderRadius: 14, padding: '24px 32px',
    background: 'rgba(255,255,255,0.02)', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18,
  };
  const cardHead: React.CSSProperties = {
    fontFamily: 'var(--font-mono)', fontSize: 16, letterSpacing: 2.6,
    textTransform: 'uppercase', color: TEXT3, fontWeight: 700,
    display: 'flex', alignItems: 'center', gap: 10,
  };

  return (
    <div className="slide" style={{ padding: 0, alignItems: 'stretch', justifyContent: 'flex-start' }}>
      <div style={{
        width: '100%', height: '100%', padding: '44px 72px 38px',
        display: 'flex', flexDirection: 'column', boxSizing: 'border-box',
      }}>
        {/* ── TOP: institutional header ── */}
        <motion.div
          initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'grid', gridTemplateColumns: '260px 1fr 260px', alignItems: 'center', gap: 36 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start' }}>
            <img src={isticLogo} alt="ISTIC" style={{ height: 122, maxWidth: '100%', objectFit: 'contain' }} />
          </div>
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={inst}>Republic of Tunisia</div>
            <div style={inst}>Ministry of Higher Education and Scientific Research</div>
            <div style={{ ...inst, fontSize: 25, fontWeight: 700, color: Y }}>University of Carthage</div>
            <div style={{ ...inst, fontSize: 22, fontWeight: 700, color: '#fff' }}>Higher Institute of Information and Communication Technologies</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
            <img src={ucarLogo} alt="University of Carthage" style={{ height: 108, maxWidth: '100%', objectFit: 'contain' }} />
          </div>
        </motion.div>

        <div style={{ height: 2, background: 'linear-gradient(90deg, transparent, rgba(255,230,0,0.6), transparent)', marginTop: 22 }} />

        {/* ── MIDDLE: degree + product ── */}
        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase', color: '#fff' }}>
              End-of-Studies Project Defense
            </div>
          </motion.div>

          <motion.img
            src={auditforgeLogo} alt="AuditForge"
            style={{ height: 176, width: 176, objectFit: 'contain', margin: '42px 0 24px', filter: 'drop-shadow(0 0 60px rgba(255,230,0,0.38))' }}
            initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.7 }}
            style={{ textAlign: 'center' }}>
            <div className="text-gradient" style={{ fontFamily: 'var(--font-display)', fontSize: 88, fontWeight: 800, letterSpacing: -1.6, lineHeight: 1.08, paddingBottom: 8 }}>
              AuditForge
            </div>
            <div style={{ fontSize: 29, color: TEXT2, letterSpacing: 0.4, marginTop: 4 }}>Automated Configuration Review Platform</div>
            <div style={{ fontSize: 27, color: TEXT2, marginTop: 26 }}>
              Completed at{' '}
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#fff' }}>
                <span style={{ color: 'var(--ey-yellow)' }}>E</span>rnst &amp; <span style={{ color: 'var(--ey-yellow)' }}>Y</span>oung
              </span>{' '}Tunisia
            </div>
          </motion.div>
        </div>

        {/* ── BOTTOM: supervision + jury ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30 }}>
          <div style={card}>
            <div style={cardHead}><span style={{ width: 10, height: 10, background: Y, borderRadius: 2 }} />Candidate &amp; Supervision</div>
            <CoverRole role="Presented by" name="Mohamed Louay Ouled Ali" big />
            <CoverRole role="Academic Supervisor" name="Mr. Moez Attia" org="ISTIC" />
            <CoverRole role="Professional Supervisor" name="Mr. Mohamed Adib Boukthir" org="EY Tunisia" />
          </div>
          <div style={card}>
            <div style={cardHead}><span style={{ width: 10, height: 10, background: Y, borderRadius: 2 }} />Before the Jury</div>
            <CoverRole role="President of the Jury" name="Ms. Dhekra Hamdi" org="ISTIC" />
            <CoverRole role="Reporter" name="Mr. Hichem Arfa" org="ISTIC" />
          </div>
        </motion.div>

        <div style={{ textAlign: 'center', marginTop: 18, fontFamily: 'var(--font-mono)', fontSize: 17, letterSpacing: 1.4, color: TEXT3 }}>
          Publicly defended on June 5, 2026 · Academic Year 2025–2026
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SLIDE 2 — ERNST & YOUNG GLOBAL
   ═══════════════════════════════════════════ */
export function EYSlide() {
  const facts = [
    { label: 'Founded', value: '1989', sub: 'Arthur Young & Ernst & Whinney merger' },
    { label: 'Employees', value: '400,000+', sub: 'Across 150+ countries worldwide' },
    { label: 'Revenue', value: '$51.2B', sub: 'FY 2024 global revenue' },
    { label: 'Offices', value: '700+', sub: 'In over 150 countries' },
  ];

  return (
    <div className="slide" style={{ padding: '44px 64px', overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          top: '14%',
          right: '10%',
          width: 360,
          height: 360,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,230,0,0.12) 0%, rgba(255,230,0,0.03) 42%, transparent 74%)',
          filter: 'blur(10px)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '0.86fr 1.14fr', gap: 56, alignItems: 'center', width: '100%', maxWidth: 1520, height: '100%' }}>
        <motion.div
          style={{ position: 'relative', alignSelf: 'stretch', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div style={{ width: '100%', maxWidth: 770, height: 'min(64vh, 690px)', minHeight: 470, overflow: 'hidden', borderRadius: 22 }}>
            <img
              src={eyBuilding}
              alt="EY Building"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 18%', display: 'block' }}
            />
          </div>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 840 }}>
          <motion.div custom={0} variants={stagger} initial="hidden" animate="visible" style={{ display: 'flex', alignItems: 'center', minHeight: 104 }}>
            <img src={eyLogo} alt="EY" style={{ height: 104, width: 'auto', display: 'block', opacity: 0.96 }} />
          </motion.div>

          <motion.p custom={1} variants={stagger} initial="hidden" animate="visible" className="body-md"
            style={{ maxWidth: 780, fontSize: 23, color: 'rgba(255,255,255,0.91)', lineHeight: 1.6 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 60, fontWeight: 700, lineHeight: 1.05, color: '#fff', letterSpacing: -1.4, display: 'block', marginBottom: 16 }}>
              <span style={{ color: 'var(--ey-yellow)' }}>E</span>rnst & <span style={{ color: 'var(--ey-yellow)' }}>Y</span>oung
            </span>
            One of the <strong style={{ color: '#fff' }}>Big Four</strong> professional services networks, serving major organizations through
            assurance, tax, consulting, and strategy capabilities across a truly global footprint.
          </motion.p>

          <motion.div custom={2} variants={stagger} initial="hidden" animate="visible"
            style={{ fontSize: 19, color: 'rgba(255,255,255,0.93)', letterSpacing: 1.7, textTransform: 'uppercase', fontWeight: 600 }}>
            Building a better working world
          </motion.div>

          <motion.div custom={3} variants={stagger} initial="hidden" animate="visible"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {facts.map((f, i) => (
              <motion.div key={f.label}
                style={{
                  padding: '21px 24px', borderRadius: 16,
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.015))',
                  border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 14px 30px rgba(0,0,0,0.16)',
                }}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.08, duration: 0.4 }}>
                <div style={{ fontSize: 37, fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--ey-yellow)' }}>{f.value}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginTop: 7, textTransform: 'uppercase', letterSpacing: 1.2 }}>{f.label}</div>
                <div style={{ fontSize: 15.5, color: 'var(--dark-secondary)', marginTop: 6, lineHeight: 1.45 }}>{f.sub}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div custom={4} variants={stagger} initial="hidden" animate="visible" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {['Assurance', 'Consulting', 'Strategy & Transactions', 'Tax'].map((service) => (
              <span key={service} style={{ padding: '10px 16px', borderRadius: 999, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', fontSize: 18, fontWeight: 600, color: 'rgba(255,255,255,0.93)' }}>
                {service}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SLIDE 3 — WHAT IS CONFIGURATION REVIEW?
   (CIS rule is the hero object; minimal supporting text)
   ═══════════════════════════════════════════ */
export function WhatIsConfigReviewSlide() {
  const benchmarks = [
    { name: 'CIS', desc: 'Center for Internet Security' },
    { name: 'DISA STIG', desc: 'US DoD hardening guides' },
    { name: 'NIST 800-53', desc: 'US federal controls' },
    { name: 'ISO 27001', desc: 'international standard' },
    { name: 'PCI DSS', desc: 'payment-card security' },
  ];
  return (
    <SlideShell>
      <Header Icon={BookOpen} title="What Is Configuration Review?" subtitle="Checking a system's settings against a published secure standard." />

      {/* Main — definition + a real CIS recommendation */}
      <div style={{ flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: '0.82fr 1.18fr', gap: 60, alignItems: 'center', width: '100%' }}>
        {/* LEFT — defined on its own terms */}
        <motion.div custom={1} variants={iFade} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ fontSize: 33, fontWeight: 600, color: '#fff', lineHeight: 1.38, letterSpacing: -0.4 }}>
            A machine can be fully up to date — and still be wide open, because it was <span style={{ color: Y }}>set up insecurely.</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
            <SlidersHorizontal size={30} color={Y} strokeWidth={2} style={{ flexShrink: 0, marginTop: 4 }} />
            <div style={{ fontSize: 22, color: TEXT2, lineHeight: 1.5 }}>
              Every system carries <strong style={{ color: '#fff' }}>hundreds of settings</strong> — who may log in, how passwords behave, what gets logged, which services run.
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
            <BookOpen size={30} color={Y} strokeWidth={2} style={{ flexShrink: 0, marginTop: 4 }} />
            <div style={{ fontSize: 22, color: TEXT2, lineHeight: 1.5 }}>
              Configuration review checks each one against a published secure standard — a <strong style={{ color: '#fff' }}>benchmark.</strong>
            </div>
          </div>
        </motion.div>

        {/* RIGHT — a real CIS recommendation, verbatim style */}
        <motion.div custom={2} variants={iFade} initial="hidden" animate="visible"
          style={{ border: `1.5px solid ${EDGE}`, borderTop: `3px solid ${Y}`, borderRadius: 16, padding: '32px 38px', display: 'flex', flexDirection: 'column', gap: 17 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 17, letterSpacing: 2.4, textTransform: 'uppercase', color: Y, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 12, height: 12, background: Y, borderRadius: 2 }} />
            CIS Benchmark · Recommendation
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: '#fff', letterSpacing: -0.4, lineHeight: 1.2 }}>
            1.1.4 (L1) Ensure <span style={{ color: Y }}>“Minimum password length”</span> is set to “14 or more character(s)”
          </div>
          <div style={{ height: 1, background: EDGE2 }} />
          <RuleField label="Profile">Level 1 – Domain Controller · Level 1 – Member Server</RuleField>
          <RuleField label="Description">Determines the least number of characters that make up a password for a user account.</RuleField>
          <RuleField label="Rationale">Short passwords are far easier to crack; requiring 14+ characters greatly increases resistance to brute-force and guessing attacks.</RuleField>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, letterSpacing: 1.6, textTransform: 'uppercase', color: TEXT3, fontWeight: 700, marginBottom: 7 }}>Audit</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 17.5, color: TEXT2, lineHeight: 1.5, background: 'rgba(255,255,255,0.04)', border: `1px solid ${EDGE2}`, borderRadius: 8, padding: '12px 16px', wordBreak: 'break-word' }}>
              Computer Configuration\Policies\Windows Settings\Security Settings\Account Policies\Password Policy\Minimum password length
            </div>
          </div>
        </motion.div>
      </div>

      {/* Benchmark examples — uses the vertical space, teaches "what a benchmark is" */}
      <motion.div custom={3} variants={iFade} initial="hidden" animate="visible"
        style={{ marginTop: 30, display: 'flex', alignItems: 'center', gap: 26 }}>
        <div style={{ fontSize: 19, color: TEXT3, lineHeight: 1.4, maxWidth: 220, flexShrink: 0 }}>
          A <strong style={{ color: '#fff' }}>benchmark</strong> is a published standard — the best known are:
        </div>
        <div style={{ display: 'flex', gap: 16, flex: 1 }}>
          {benchmarks.map((b) => (
            <div key={b.name} style={{ flex: 1, border: `1.5px solid ${EDGE}`, borderRadius: 12, padding: '18px 22px' }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#fff', letterSpacing: -0.3 }}>{b.name}</div>
              <div style={{ fontSize: 17, color: TEXT3, marginTop: 5 }}>{b.desc}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </SlideShell>
  );
}

function RuleField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', gap: 20, alignItems: 'baseline' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, letterSpacing: 1.6, textTransform: 'uppercase', color: TEXT3, fontWeight: 700, minWidth: 132, flexShrink: 0 }}>{label}</div>
      <div style={{ fontSize: 18.5, color: TEXT2, lineHeight: 1.45 }}>{children}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SLIDE — THE TOOLS TEAMS RELY ON (introduce the commercial landscape)
   ═══════════════════════════════════════════ */
export function ToolsTodaySlide() {
  const tools = [
    {
      name: 'Nessus', by: 'by Tenable', logo: nessusLogo, lead: true,
      desc: 'The scanner most teams reach for — vulnerability and compliance checks.',
      pros: ['Huge, always-updated vulnerability database', 'Built-in CIS compliance checks'],
      cons: ['Floods you with false positives', 'Costly per-asset licensing'],
    },
    {
      name: 'Qualys', by: 'cloud platform', logo: qualysLogo,
      desc: 'Cloud-based vulnerability management and compliance at scale.',
      pros: ['Cloud-native — scales to big estates', 'Always current, no upkeep'],
      cons: ['Data leaves your environment (SaaS)', 'Cost climbs with assets'],
    },
    {
      name: 'Nipper', by: 'by Titania', logo: nipperLogo,
      desc: 'Config auditing for network devices — firewalls, routers, switches.',
      pros: ['Deep, accurate network-device audits', 'Very low false positives'],
      cons: ['Network gear only — no servers or DBs', 'Not a continuous platform'],
    },
  ];

  return (
    <SlideShell>
      <Header Icon={Crosshair} title="Commercial Configuration Review Tools" subtitle="The scanners most reviews rely on — what each does well, and where it doesn't." />

      <div style={{ flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26, alignItems: 'stretch' }}>
        {tools.map((t, i) => (
          <motion.div key={t.name} custom={i + 1} variants={iFade} initial="hidden" animate="visible"
            style={{
              display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 22, padding: '32px 34px',
              border: `1.5px solid ${t.lead ? Y_BORDER : EDGE}`, borderRadius: 16, position: 'relative',
            }}>
            {t.lead && (
              <div style={{ position: 'absolute', top: 18, right: 22, fontFamily: 'var(--font-mono)', fontSize: 15, letterSpacing: 1.5, textTransform: 'uppercase', color: Y, fontWeight: 700 }}>
                most widely used
              </div>
            )}
            {/* logo lockup */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <div style={{ width: 66, height: 66, borderRadius: 15, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 12, flexShrink: 0, boxShadow: '0 6px 18px rgba(0,0,0,0.35)' }}>
                <img src={t.logo} alt={`${t.name} logo`} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 800, color: '#fff', letterSpacing: -0.8, lineHeight: 1.05 }}>{t.name}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15.5, color: TEXT3, marginTop: 5, letterSpacing: 0.8, textTransform: 'uppercase' }}>{t.by}</div>
              </div>
            </div>

            {/* description */}
            <div style={{ fontSize: 18, color: TEXT2, lineHeight: 1.5 }}>{t.desc}</div>

            {/* strengths */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
              {t.pros.map((pr) => (
                <div key={pr} style={{ display: 'flex', alignItems: 'flex-start', gap: 13 }}>
                  <Check size={23} color={GREEN} strokeWidth={3} style={{ flexShrink: 0, marginTop: 1 }} />
                  <span style={{ fontSize: 19.5, color: '#fff', lineHeight: 1.35 }}>{pr}</span>
                </div>
              ))}
            </div>

            {/* the dividing line */}
            <div style={{ height: 1, background: EDGE2 }} />

            {/* limitations */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
              {t.cons.map((cn) => (
                <div key={cn} style={{ display: 'flex', alignItems: 'flex-start', gap: 13 }}>
                  <X size={23} color={RED} strokeWidth={3} style={{ flexShrink: 0, marginTop: 1 }} />
                  <span style={{ fontSize: 19.5, color: '#fff', lineHeight: 1.35 }}>{cn}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SlideShell>
  );
}

/* ═══════════════════════════════════════════
   SLIDE — THE CONFIGURATION REVIEW PROCESS
   (faithful workflow — no problems, no AuditForge traits)
   NOTE: component name kept as ConfigReviewTodaySlide for the App registry.
   ═══════════════════════════════════════════ */
const PROC_COLS = '1fr 40px 1fr 40px 1fr';

export function ConfigReviewTodaySlide() {
  const p = [
    { num: '01', Icon: Building2, name: 'Scope & Engage', brief: 'A client commissions the review; the systems in scope are agreed.' },
    { num: '02', Icon: BookOpen, name: 'Prepare Baselines', brief: 'Choose the benchmark for each platform — CIS, STIG, or internal policy.' },
    { num: '03', Icon: KeyRound, name: 'Access & Collect', brief: 'Obtain credentials, reach each target, pull its real configuration.' },
    { num: '04', Icon: Scale, name: 'Evaluate', brief: 'Compare actual settings to the baseline — pass or fail, rated by risk.' },
    { num: '05', Icon: BarChart3, name: 'Report', brief: 'Deliver the findings to the client as a formal report.' },
    { num: '06', Icon: RefreshCw, name: 'Re-check', brief: 'The client remediates; the review runs again on the next cycle.' },
  ];

  return (
    <SlideShell>
      <Header Icon={GitBranch} title="The Configuration Review Process" subtitle="How a review actually runs — from engagement to report." />

      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {/* top row, left → right: 01 → 02 → 03 */}
        <motion.div custom={1} variants={iFade} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: PROC_COLS, alignItems: 'stretch' }}>
          <BigPhaseCard {...p[0]} /><ArrowCell dir="right" /><BigPhaseCard {...p[1]} /><ArrowCell dir="right" /><BigPhaseCard {...p[2]} />
        </motion.div>

        {/* vertical connector under the right column: 03 turns down to 04 */}
        <motion.div custom={2} variants={iFade} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: PROC_COLS, height: 50 }}>
          <div /><div /><div /><div />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}><DownArrow /></div>
        </motion.div>

        {/* bottom row, right → left: 04 → 05 → 06 (a serpentine) */}
        <motion.div custom={3} variants={iFade} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: PROC_COLS, alignItems: 'stretch' }}>
          <BigPhaseCard {...p[5]} /><ArrowCell dir="left" /><BigPhaseCard {...p[4]} /><ArrowCell dir="left" /><BigPhaseCard {...p[3]} />
        </motion.div>
      </div>

      {/* slim footer: who runs it + the vocabulary */}
      <motion.div custom={4} variants={iFade} initial="hidden" animate="visible"
        style={{ marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 18, color: TEXT2 }}>
          <strong style={{ color: '#fff' }}>Run by</strong> an internal team — or an external firm, like EY.
        </span>
        <span style={{ width: 1, height: 18, background: EDGE }} />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 17.5, color: TEXT3, letterSpacing: 0.4 }}>
          client → mission → target → finding
        </span>
      </motion.div>
    </SlideShell>
  );
}

function BigPhaseCard({ num, Icon, name, brief }: { num: string; Icon: LIcon; name: string; brief: string }) {
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 13, padding: '22px 24px', border: `1.5px solid ${EDGE}`, borderRadius: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ width: 58, height: 58, borderRadius: 14, border: `1.5px solid ${Y_BORDER}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={29} color={Y} strokeWidth={2} />
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 32, fontWeight: 800, color: 'rgba(255,230,0,0.3)' }}>{num}</span>
      </div>
      <div style={{ fontSize: 24, fontWeight: 700, color: '#fff', letterSpacing: -0.3, lineHeight: 1.1 }}>{name}</div>
      <div style={{ fontSize: 18, color: TEXT2, lineHeight: 1.45 }}>{brief}</div>
    </div>
  );
}

function ArrowCell({ dir }: { dir: 'right' | 'left' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width="30" height="14" viewBox="0 0 30 14" fill="none" style={{ transform: dir === 'left' ? 'rotate(180deg)' : 'none' }}>
        <line x1="1" y1="7" x2="22" y2="7" stroke="rgba(255,230,0,0.5)" strokeWidth="2" />
        <path d="M17 2.5 L26 7 L17 11.5" stroke="rgba(255,230,0,0.85)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function DownArrow() {
  return (
    <svg width="14" height="46" viewBox="0 0 14 46" fill="none">
      <line x1="7" y1="2" x2="7" y2="33" stroke="rgba(255,230,0,0.5)" strokeWidth="2" />
      <path d="M2.5 28 L7 38 L11.5 28" stroke="rgba(255,230,0,0.85)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ═══════════════════════════════════════════
   SLIDE 5 — WHERE TODAY'S APPROACH FALLS SHORT (the problematic)
   (a few honest gaps — NOT framed as AuditForge's traits)
   NOTE: component name kept as CommercialToolsSlide for the App registry.
   ═══════════════════════════════════════════ */
export function CommercialToolsSlide() {
  const gaps: { Icon: LIcon; title: string; body: string; lead?: boolean }[] = [
    { Icon: Filter, title: 'False positives', body: 'Scanners flag huge numbers of issues — and many are noise. A senior auditor still has to triage every one by hand.', lead: true },
    { Icon: DollarSign, title: 'Cost', body: 'Per-asset, per-scan licensing that climbs steeply with the size of the estate.' },
    { Icon: Layers, title: 'The weight of scale', body: 'Hundreds of rules across dozens of systems — thousands of checks to keep consistent.' },
    { Icon: CalendarClock, title: 'Point-in-time, no memory', body: 'A one-off snapshot; results sit in exported files, hard to revisit or compare later.' },
    { Icon: Lock, title: 'Rigid & closed', body: "Proprietary tools that don't bend to the engagement — air-gapped sites, script-only clients, third-party results." },
  ];

  return (
    <SlideShell>
      <Header Icon={AlertTriangle} title="Where They Fall Short" subtitle="Five gaps an internal review keeps hitting — starting with the one that began this project." accent={RED} accentBorder={RED_BORDER} />

      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
        {gaps.map((g, i) => (
          <motion.div key={g.title} custom={i + 1} variants={iFade} initial="hidden" animate="visible"
            style={{
              display: 'flex', alignItems: 'center', gap: 26, padding: '20px 30px', borderRadius: 14,
              border: `1.5px solid ${g.lead ? RED_BORDER : EDGE}`,
              borderLeft: `${g.lead ? 6 : 4}px solid ${RED}`,
              background: g.lead ? 'rgba(255,90,82,0.07)' : 'rgba(255,90,82,0.02)',
            }}>
            <div style={{ position: 'relative', width: 62, height: 62, borderRadius: 14, flexShrink: 0, border: `1.5px solid ${RED_BORDER}`, background: 'rgba(255,90,82,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <g.Icon size={30} color={RED} strokeWidth={2} />
            </div>
            <div style={{ width: 320, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 12, fontSize: 27, fontWeight: 700, color: '#fff', letterSpacing: -0.3, lineHeight: 1.1 }}>
              <span style={{ color: RED, fontSize: 22, lineHeight: 1, marginTop: -2 }}>✕</span>
              <span>{g.title}</span>
            </div>
            <div style={{ flex: 1, fontSize: 18, color: TEXT2, lineHeight: 1.45 }}>{g.body}</div>
            {g.lead && (
              <span style={{ flexShrink: 0, padding: '5px 11px', borderRadius: 999, background: 'rgba(255,90,82,0.14)', border: `1px solid ${RED_BORDER}`, fontFamily: 'var(--font-mono)', fontSize: 15, letterSpacing: 1.5, textTransform: 'uppercase', color: RED, fontWeight: 700 }}>the origin</span>
            )}
          </motion.div>
        ))}
      </div>
    </SlideShell>
  );
}

/* ═══════════════════════════════════════════
   SLIDE 6 — INTRODUCING AUDITFORGE (the solution + its traits)
   logo + wordmark settle, lift, reveal the journey + traits
   ═══════════════════════════════════════════ */
export function AuditForgeIntroSlide() {
  const journey: { Icon: LIcon; label: string; sub: string }[] = [
    { Icon: FileInput, label: 'Ingest', sub: 'any benchmark' },
    { Icon: Terminal, label: 'Generate', sub: 'the checks' },
    { Icon: Radar, label: 'Review', sub: 'the systems' },
    { Icon: Database, label: 'Remember', sub: 'the history' },
    { Icon: BarChart3, label: 'Report', sub: '& explain' },
    { Icon: Wrench, label: 'Remediate', sub: '& re-check' },
  ];
  const traits = [
    'Open source',
    'Offline-first — data stays in-house',
    'Import & export anything — benchmarks, rulesets, scripts',
    'Keeps a memory',
    'Continuous, not one-shot',
    'Secure & client-isolated',
  ];

  return (
    <div className="slide" style={{ flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
      {/* Lockup: centered, then lifts */}
      <motion.div
        initial={{ y: 0, opacity: 0, scale: 0.9 }}
        animate={{ y: [0, 0, -196], opacity: [0, 1, 1], scale: [0.9, 1, 1] }}
        transition={{ duration: 2.0, times: [0, 0.34, 1], ease: [0.16, 1, 0.3, 1] }}
        style={{ position: 'absolute', inset: 0, zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14 }}
      >
        <img src={auditforgeLogo} alt="AuditForge" style={{ width: 104, height: 104, objectFit: 'contain', filter: 'drop-shadow(0 0 46px rgba(255,230,0,0.34))' }} />
        <div className="text-gradient" style={{ fontFamily: 'var(--font-display)', fontSize: 76, fontWeight: 800, letterSpacing: -1.5, lineHeight: 1.18, paddingBottom: 8 }}>AuditForge</div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1] }} transition={{ duration: 2.0, times: [0, 0.34, 0.6] }}
          style={{ fontSize: 16, fontWeight: 600, letterSpacing: 3, textTransform: 'uppercase', color: TEXT3 }}>
          The Configuration Review Platform
        </motion.div>
      </motion.div>

      {/* Revealed content under the lifted lockup */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.55, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: 'absolute', left: 0, right: 0, bottom: '7%', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36, padding: '0 56px' }}
      >
        <div style={{ fontSize: 23, color: TEXT2, textAlign: 'center', maxWidth: 1000, lineHeight: 1.5 }}>
          One platform that turns configuration review into an <strong style={{ color: '#fff' }}>automated, continuous, end-to-end</strong> workflow.
        </div>

        {/* journey pipeline */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
          {journey.map((s, i) => (
            <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.85 + i * 0.1, duration: 0.4, type: 'spring' }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 11, width: 150 }}>
                <div style={{ width: 80, height: 80, borderRadius: 20, border: `1.5px solid ${Y_BORDER}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <s.Icon size={36} color={Y} strokeWidth={2} />
                </div>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#fff' }}>{s.label}</div>
                <div style={{ fontSize: 17.5, color: TEXT3 }}>{s.sub}</div>
              </motion.div>
              {i < journey.length - 1 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.95 + i * 0.1, duration: 0.3 }}>
                  <ArrowRight size={24} color={`${Y}88`} />
                </motion.div>
              )}
            </div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.55, duration: 0.5 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 9, fontSize: 17, color: TEXT3, marginTop: -18 }}>
          <RefreshCw size={15} color={`${Y}aa`} /><span>…and it keeps watching</span>
        </motion.div>

        {/* trait chips */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.65, duration: 0.5 }}
          style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 1120 }}>
          {traits.map((t) => (
            <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 11, padding: '12px 22px', borderRadius: 999, border: `1px solid ${Y_BORDER}`, fontSize: 18.5, fontWeight: 600, color: '#fff' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: Y }} />{t}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SLIDE 7 — ECOSYSTEM
   ═══════════════════════════════════════════ */
export function EcosystemSlide() {
  return (
    <div className="slide" style={{ flexDirection: 'column' }}>
      <motion.div style={{ textAlign: 'center', marginBottom: 40 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <h2 className="heading-lg">
          The AuditForge <span className="text-gradient">Ecosystem</span>
        </h2>
        <p className="body-md" style={{ marginTop: 8 }}>
          One orchestrator · three hubs · 14 branded services
        </p>
      </motion.div>

      <motion.div style={{ display: 'flex', justifyContent: 'center', gap: 48, marginBottom: 20 }} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
        {[
          { value: '84,500', label: 'Lines of Code' },
          { value: '234', label: 'API Endpoints' },
          { value: '42', label: 'Benchmark Packs' },
          { value: '5,644', label: 'Audit Rules' },
          { value: '14', label: 'Services' },
        ].map((s, i) => (
          <motion.div key={s.label} style={{ textAlign: 'center' }} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.08, duration: 0.4 }}>
            <div className="stats-bar__value text-gradient">{s.value}</div>
            <div className="stats-bar__label">{s.label}</div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div style={{ width: '100%', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 0.6 }}>
        <NodeMap activeNodeIndex={8} previousNodeIndex={8} phase="paused" embedded={true} />
      </motion.div>

      <motion.div style={{ textAlign: 'center', marginTop: 10 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }}>
        <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--ey-yellow)', letterSpacing: 2, textTransform: 'uppercase' }}>
          ★ Connected by Forge Sentinel — The Orchestrator ★
        </span>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   AGENDA — presentation roadmap
   ═══════════════════════════════════════════ */
type RoadStopData = { num: string; Icon: LIcon; title: string; desc: string; color: string };

function RoadStop({ stop, side }: { stop: RoadStopData; side: 'left' | 'right' }) {
  const right = side === 'right';
  const accent = `4px solid ${stop.color}`;
  return (
    <div style={{
      maxWidth: 830, width: '100%',
      border: `1.5px solid ${EDGE}`,
      borderLeft: right ? accent : undefined,
      borderRight: right ? undefined : accent,
      borderRadius: 16, background: 'rgba(255,255,255,0.025)',
      padding: '28px 38px', textAlign: right ? 'left' : 'right',
    }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, justifyContent: right ? 'flex-start' : 'flex-end' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 40, fontWeight: 800, color: stop.color, lineHeight: 1 }}>{stop.num}</span>
        <span style={{ fontSize: 36, fontWeight: 700, color: '#fff', letterSpacing: -0.4 }}>{stop.title}</span>
      </div>
      <div style={{ fontSize: 22, color: TEXT2, lineHeight: 1.4, marginTop: 10 }}>{stop.desc}</div>
    </div>
  );
}

export function AgendaSlide() {
  const stops: RoadStopData[] = [
    { num: '01', Icon: Building2,     title: 'Context',             desc: 'EY Tunisia — and the field this project lives in.',            color: '#FFE600' },
    { num: '02', Icon: BookOpen,      title: 'Foundations',         desc: 'What configuration review is, how it runs, and today’s tools.', color: '#FBBF24' },
    { num: '03', Icon: AlertTriangle, title: 'The Problem',         desc: 'Where commercial scanners fall short for an internal review.',  color: '#FF5A52' },
    { num: '04', Icon: Sparkles,      title: 'The Solution',        desc: 'AuditForge — one platform of fourteen connected services.',     color: '#34D399' },
    { num: '05', Icon: Layers,        title: 'Inside the Platform', desc: 'A guided tour of the services, with three live demos.',         color: '#A78BFA' },
    { num: '06', Icon: Flag,          title: 'Engineering & Close', desc: 'Architecture, testing, deployment — and what we delivered.',    color: '#38BDF8' },
  ];
  return (
    <SlideShell>
      <Header Icon={GitBranch} title="Presentation Roadmap" subtitle="Six stops — from the problem to the platform and the engineering behind it." />

      <div style={{ position: 'relative', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        {/* central rail */}
        <div style={{ position: 'absolute', left: '50%', top: 16, bottom: 16, width: 2, transform: 'translateX(-50%)',
          background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.30) 6%, rgba(255,255,255,0.30) 94%, transparent)' }} />
        {stops.map((s, i) => {
          const left = i % 2 === 0;
          return (
            <motion.div key={s.num} custom={i + 1} variants={iFade} initial="hidden" animate="visible"
              style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 116px 1fr', alignItems: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>{left && <RoadStop stop={s} side="left" />}</div>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', height: 2, width: 58,
                  background: s.color, opacity: 0.6, left: left ? undefined : '50%', right: left ? '50%' : undefined }} />
                <div style={{ width: 82, height: 82, borderRadius: '50%', border: `2.5px solid ${s.color}`, background: '#0a0a0d',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 30px ${s.color}55`, zIndex: 2 }}>
                  <s.Icon size={36} color={s.color} strokeWidth={2} />
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>{!left && <RoadStop stop={s} side="right" />}</div>
            </motion.div>
          );
        })}
      </div>
    </SlideShell>
  );
}

/* ═══════════════════════════════════════════
   CONCLUSION — AuditForge as a finished, shippable product
   ═══════════════════════════════════════════ */
export function ConclusionSlide() {
  const cols: { Icon: LIcon; color: string; title: string; points: string[] }[] = [
    {
      Icon: Zap, color: '#FFE600', title: 'What it does',
      points: [
        'Turns any benchmark into a real, runnable audit',
        'Scans servers, network gear, databases & cloud',
        'Evaluates, fixes and reports — end to end',
      ],
    },
    {
      Icon: ShieldCheck, color: '#34D399', title: 'What it fixes',
      points: [
        'Ends triaging scanner false positives by hand',
        'No per-asset licensing, no blind spots',
        'Works where closed tools can’t — even air-gapped',
      ],
    },
    {
      Icon: Award, color: '#38BDF8', title: 'Why it stands out',
      points: [
        'Infinitely scalable — one host or a whole estate',
        'Customer-data isolation by design',
        'Flexible — bends to any benchmark or environment',
      ],
    },
  ];

  return (
    <SlideShell>
      <Header Icon={Package} title="Conclusion" subtitle="The bottom line: AuditForge is a finished, shippable product." />

      {/* Centered headline — no container */}
      <motion.div custom={1} variants={iFade} initial="hidden" animate="visible"
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, marginBottom: 30 }}>
        <img src={auditforgeLogo} alt="AuditForge" style={{ height: 74, width: 74, objectFit: 'contain', filter: 'drop-shadow(0 0 34px rgba(255,230,0,0.34))' }} />
        <div style={{ fontSize: 38, fontWeight: 800, color: '#fff', letterSpacing: -0.6, textAlign: 'center', lineHeight: 1.12 }}>
          A <span style={{ color: Y }}>ready-to-ship</span> configuration-review platform — not a prototype.
        </div>
      </motion.div>

      {/* Three centered headings, each line in its own pill — no outer containers */}
      <div style={{ flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 34 }}>
        {cols.map((c, i) => (
          <motion.div key={c.title} custom={i + 2} variants={iFade} initial="hidden" animate="visible"
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, marginBottom: 26 }}>
              <c.Icon size={38} color={c.color} strokeWidth={2} />
              <div style={{ fontSize: 31, fontWeight: 800, color: c.color, letterSpacing: -0.3, textAlign: 'center' }}>{c.title}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {c.points.map((pt) => (
                <div key={pt} style={{ border: `1.5px solid ${c.color}55`, background: `${c.color}12`, borderRadius: 14, padding: '26px 26px', textAlign: 'center', minHeight: 104, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: 24, fontWeight: 600, color: '#fff', lineHeight: 1.3 }}>{pt}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SlideShell>
  );
}
