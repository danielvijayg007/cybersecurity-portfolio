
import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, Check,
  ChevronDown, ChevronLeft, ChevronRight, ClipboardCheck, Copy, Download,
  ExternalLink, Eye, FileCheck2, FileDown, FileText, Filter, Github, Image as ImageIcon,
  Linkedin, Mail, MapPin, Menu, Moon, Printer, Send, ShieldCheck,
  Sun, UploadCloud, X
} from 'lucide-react';
import { portfolioConfig as profile } from './config';
import { evidence, findings, phases, projects, skillGroups, tools, workflow } from './data';
import { FeatureIcon } from './components/Icon';
import { NetworkVisual } from './components/NetworkVisual';
import type { Evidence, Project, ProjectCategory } from './types';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Capstone', href: '#capstone' },
  { label: 'Projects', href: '#projects' },
  { label: 'Evidence', href: '#evidence' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' }
];

const categories: Array<'All' | ProjectCategory> = [
  'All', 'Offensive', 'Defensive', 'Forensics', 'Network', 'Governance'
];

/** Public, redacted academic certificate. Keep original personal records private. */
const mcaDegree = {
  qualification: 'Master of Computer Applications (MCA)',
  title: 'Master of Computer Applications',
  university: 'Karnatak University, Dharwad',
  year: '2026',
  examination: 'October 2024',
  classification: 'First Class',
  conferralDate: '23 April 2026',
  image: '/credentials/mca-degree-public.webp',
  pdf: '/credentials/mca-degree-public.pdf',
} as const;

/** Optional public credential fields supported by the Education section. */
type PortfolioCertification = {
  title: string;
  issuer?: string;
  year?: string;
  kind?: string;
  image?: string;
  file?: string;
  pdf?: string;
  url?: string;
};

function SectionHeading({ index, eyebrow, title, description, align = 'left' }: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={`section-head ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <div className={`mb-5 flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="section-index">{index}</span>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function Reveal({ children, className = '', delay = 0 }: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: .12 }}
      transition={{ duration: .54, delay, ease: [.2, .7, .3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function IconBox({ name, large = false }: { name: string; large?: boolean }) {
  return (
    <div className={`icon-box ${large ? 'h-13 w-13' : 'h-11 w-11'}`}>
      <FeatureIcon name={name} size={large ? 24 : 20} />
    </div>
  );
}

function MissingLink({ title, children }: { title: string; children: ReactNode }) {
  return (
    <span
      title={`${title} — add your real URL in src/config.ts`}
      className="inline-flex cursor-not-allowed items-center gap-2 opacity-50"
      aria-label={`${title} not configured`}
    >
      {children}
    </span>
  );
}

function Social({ platform, url, icon = false }: {
  platform: 'LinkedIn' | 'GitHub';
  url: string;
  icon?: boolean;
}) {
  const Icon = platform === 'LinkedIn' ? Linkedin : Github;

  if (!url) {
    return (
      <MissingLink title={platform}>
        <span className={`social-link ${icon ? 'social-icon' : ''}`}>
          <Icon size={17} />
          {!icon && platform}
          <span className="sr-only">unconfigured</span>
        </span>
      </MissingLink>
    );
  }

  return (
    <a
      className={`social-link ${icon ? 'social-icon' : ''}`}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={platform}
    >
      <Icon size={17} />
      {!icon && platform}
      {!icon && <ArrowUpRight size={13} />}
    </a>
  );
}

function Header({ theme, toggleTheme }: {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/92 backdrop-blur-xl dark:border-slate-700/70 dark:bg-[#0c161d]/92">
      <div className="container-wide flex h-[74px] items-center justify-between gap-4">
        <a href="#home" aria-label="Back to top" className="flex shrink-0 items-center gap-2.5 focus-ring">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0d9488] text-white shadow-[0_8px_20px_-10px_#0d9488]">
            <ShieldCheck size={21} strokeWidth={2.15} />
          </span>
          <span className="flex flex-col leading-tight">
            <strong className="text-[15px] font-extrabold tracking-[.025em] text-slate-900 dark:text-white">
              {profile.shortName}
            </strong>
            <span className="mt-1 font-mono text-[9px] uppercase tracking-[.13em] text-slate-500 dark:text-slate-400">
              Security portfolio
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {links.map(l => (
            <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="icon-button"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <a href="#contact" className="button button-primary hidden px-4 py-2.5 text-xs sm:inline-flex">
            Let's connect <ArrowUpRight size={15} />
          </a>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="icon-button lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: .18 }}
            className="overflow-hidden border-t border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-950 lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="container-wide flex flex-col py-3">
              {links.map(l => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-slate-200 bg-[#f8fafc] dark:border-slate-800 dark:bg-[#0b141b]">
      <div className="absolute left-0 top-0 h-[590px] w-[600px] rounded-full bg-teal-200/25 blur-[120px] pointer-events-none dark:bg-teal-900/10" />

      <div className="container-wide relative grid min-h-[695px] items-center gap-12 pb-18 pt-18 lg:grid-cols-[1.05fr_.95fr] lg:gap-14 lg:pb-24 lg:pt-22">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-2 text-[10px] font-bold tracking-[.12em] text-teal-800 dark:border-teal-900 dark:bg-teal-950/60 dark:text-teal-300 sm:text-[11px]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-40" />
              <span className="relative h-2 w-2 rounded-full bg-teal-600" />
            </span>
            OPEN TO ENTRY-LEVEL CYBERSECURITY ROLES
          </div>

          <p className="mt-9 font-mono text-[11px] font-semibold uppercase tracking-[.2em] text-teal-700 dark:text-teal-400">
            Hello, I'm
          </p>

          <h1 className="hero-name mt-4 max-w-[780px] text-slate-950 dark:text-white">
            {profile.fullName}
          </h1>

          <div className="mt-6 h-1 w-20 rounded-full bg-teal-600" aria-hidden="true" />

          <h2 className="mt-7 max-w-[700px] text-[clamp(1.7rem,3vw,3rem)] font-extrabold leading-[1.15] tracking-[-.05em] text-slate-900 dark:text-slate-50">
            Cybersecurity <span className="text-teal-600 dark:text-teal-400">&amp; VAPT Practitioner</span>
          </h2>

          <p className="mt-4 max-w-[590px] text-[12px] font-bold tracking-wide text-slate-500 dark:text-slate-400 sm:text-[13px]">
            {profile.subtitle}
          </p>

          <p className="mt-6 max-w-[590px] text-[15px] leading-[1.9] text-slate-600 dark:text-slate-300 sm:text-[16px]">
            Building practical expertise through vulnerability assessment, penetration testing, digital forensics, security monitoring and evidence-based defensive analysis.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#capstone" className="button button-primary">
              Explore capstone <ArrowRight size={17} />
            </a>
            <a href={profile.resumePdf} download className="button button-outline">
              <Download size={17} /> Download resume
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <Social platform="LinkedIn" url={profile.linkedIn} />
            <Social platform="GitHub" url={profile.github} />
          </div>
        </Reveal>

        <Reveal delay={.1} className="relative">
          <NetworkVisual />
        </Reveal>
      </div>

      <div className="container-wide grid border-t border-slate-200 dark:border-slate-800 sm:grid-cols-3">
        <div className="hero-stat"><strong>09</strong><span>Documented assessment phases</span></div>
        <div className="hero-stat"><strong>07</strong><span>Focused lab practice projects</span></div>
        <div className="hero-stat"><strong>01</strong><span>Evidence-led capstone case study</span></div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-pad bg-white dark:bg-[#0d1920]">
      <div className="container-wide grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-22">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="About / Approach"
            title={<>Curiosity backed by <span className="accent-underline">method.</span></>}
            description="A practical foundation built in controlled environments—not a substitute for paid industry experience."
          />
          <div className="mt-8 flex flex-wrap gap-2">
            <span className="tag">Ethical testing</span>
            <span className="tag">Reproducible evidence</span>
            <span className="tag">Risk-based thinking</span>
          </div>
        </Reveal>

        <Reveal delay={.1}>
          <div className="relative border-l-2 border-teal-200 pl-7 dark:border-teal-900 sm:pl-9">
            <p className="text-[17px] font-semibold leading-[1.85] text-slate-800 dark:text-slate-100">
              I am an aspiring cybersecurity professional developing hands-on capability through a comprehensive VAPT capstone and structured laboratory exercises.
            </p>
            <p className="mt-5 text-[15px] leading-[1.95] text-slate-600 dark:text-slate-300">
              My work spans network enumeration, controlled exploitation, intentionally vulnerable web applications, Windows security reviews, packet inspection, memory-forensics practice, local security event analysis, and evidence-integrity checks. The common thread is a methodical approach: define scope, examine systems, verify what the evidence supports, and recommend actionable improvements.
            </p>
            <p className="mt-5 text-[15px] leading-[1.95] text-slate-600 dark:text-slate-300">
              I place equal emphasis on responsible testing and technical communication. Findings in this portfolio distinguish verified outcomes from configuration reviews, simulations, or investigations where full validation was not achieved.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="mini-value"><ClipboardCheck size={20} className="text-teal-600" /><span>Structured assessment methodology</span></div>
            <div className="mini-value"><FileCheck2 size={20} className="text-teal-600" /><span>Clear findings & remediation notes</span></div>
            <div className="mini-value"><ShieldCheck size={20} className="text-teal-600" /><span>Authorized and isolated lab testing</span></div>
            <div className="mini-value"><BookOpen size={20} className="text-teal-600" /><span>Continuous technical learning</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section id="expertise" className="section-pad bg-[#f8fafc] dark:bg-[#0a151c]">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Core competencies"
            title={<>Practical skills across the <span className="text-teal-600">security lifecycle.</span></>}
            description="Hands-on lab exposure and foundational knowledge, presented without inflated proficiency claims."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={Math.min(i * .06, .2)}>
              <article className="skill-card h-full">
                <div className="flex items-start justify-between">
                  <IconBox name={g.icon} />
                  <span className="font-mono text-[11px] text-slate-400">0{i + 1} / 05</span>
                </div>
                <h3 className="mt-7 text-[18px] font-extrabold tracking-tight text-slate-900 dark:text-white">{g.title}</h3>
                <p className="mt-2 min-h-11 text-[12px] leading-6 text-slate-500 dark:text-slate-400">{g.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {g.skills.map(s => <span className="skill-pill" key={s}>{s}</span>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <ShieldCheck size={15} className="text-teal-600" />
          Skill levels reflect coursework and laboratory practice.
        </div>
      </div>
    </section>
  );
}

function Tools() {
  return (
    <section className="section-pad bg-white dark:bg-[#0d1920]">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Technical toolkit"
            title={<>Tools used in the <span className="text-teal-600">lab.</span></>}
            description="Platforms and utilities exercised in assessment, monitoring, analysis and reporting workflows."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {tools.map((tool, i) => (
            <Reveal key={tool.name} delay={Math.min(i * .018, .16)}>
              <div className="tool-card group">
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:bg-teal-50 group-hover:text-teal-700 dark:bg-slate-800 dark:text-slate-300 dark:group-hover:bg-teal-950 dark:group-hover:text-teal-300">
                    <FeatureIcon name={tool.icon} size={20} />
                  </div>
                  {tool.note && <span className="rounded-full bg-amber-50 px-2 py-1 text-[9px] font-bold text-amber-800 dark:bg-amber-900/25 dark:text-amber-300">{tool.note}</span>}
                </div>
                <div className="mt-5 text-[13px] font-bold text-slate-900 dark:text-white">{tool.name}</div>
                <p className="mt-1 text-[11px] leading-5 text-slate-500 dark:text-slate-400">{tool.group}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkflowTimeline() {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-12 rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-[#14232c] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-[17px] font-extrabold text-slate-900 dark:text-white">Assessment workflow</h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Select a step to explore the methodology</p>
        </div>
        <span className="font-mono text-[11px] text-teal-700 dark:text-teal-400">
          STEP {String(active + 1).padStart(2, '0')} / 07
        </span>
      </div>

      <div role="group" aria-label="Assessment methodology stages" className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {workflow.map((step, i) => (
          <button
            key={step.title}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={active === i}
            className={`timeline-step group relative text-left ${active === i ? 'is-active' : ''}`}
          >
            <span className="mb-4 flex items-center gap-2">
              <span className="timeline-dot">{i + 1}</span>
              {i < workflow.length - 1 && <span className="hidden h-px flex-1 bg-slate-200 dark:bg-slate-700 lg:block" />}
            </span>
            <span className="block text-[12px] font-extrabold leading-5">{step.title}</span>
            <span className="mt-1 block text-[10px] leading-4 text-slate-500 dark:text-slate-400">{step.subtitle}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 7 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: .17 }}
          role="status"
          className="mt-7 flex gap-4 rounded-2xl border border-teal-100 bg-teal-50/55 p-5 dark:border-teal-900 dark:bg-teal-950/25"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-100 font-mono text-xs font-bold text-teal-800 dark:bg-teal-900 dark:text-teal-200">
            {String(active + 1).padStart(2, '0')}
          </div>
          <div>
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">{workflow[active].title}</h4>
            <p className="mt-1.5 text-sm leading-7 text-slate-600 dark:text-slate-300">{workflow[active].description}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Phases() {
  const [expanded, setExpanded] = useState<string | null>('01');

  return (
    <div className="mt-18">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="eyebrow">Technical deep dive</div>
          <h3 className="mt-3 text-[27px] font-extrabold tracking-[-.04em] text-slate-900 dark:text-white sm:text-[33px]">
            Nine phases. One documented assessment.
          </h3>
        </div>
        <p className="max-w-[350px] text-xs leading-6 text-slate-500 dark:text-slate-400">
          Expand a phase to review the work performed and the extent of validation.
        </p>
      </div>

      <div className="mt-7 grid gap-3 lg:grid-cols-2">
        {phases.map(p => (
          <div
            key={p.number}
            className={`overflow-hidden rounded-2xl border bg-white transition dark:bg-[#14232c] ${
              expanded === p.number
                ? 'border-teal-300 shadow-[0_12px_30px_-20px_rgba(13,148,136,.4)] dark:border-teal-800'
                : 'border-slate-200 dark:border-slate-700'
            }`}
          >
            <button
              type="button"
              onClick={() => setExpanded(expanded === p.number ? null : p.number)}
              aria-expanded={expanded === p.number}
              className="flex w-full items-start gap-4 p-5 text-left focus-ring sm:p-6"
            >
              <span className="rounded-lg bg-slate-100 px-2.5 py-2 font-mono text-[11px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                {p.number}
              </span>
              <span className="flex-1">
                <span className="block text-sm font-extrabold leading-6 text-slate-900 dark:text-white">{p.title}</span>
                <span className="mt-1 block text-xs leading-6 text-slate-500 dark:text-slate-400">{p.summary}</span>
              </span>
              <ChevronDown size={18} className={`mt-2 shrink-0 text-slate-500 transition-transform ${expanded === p.number ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence initial={false}>
              {expanded === p.number && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: .2 }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-slate-100 px-6 pb-6 pt-5 dark:border-slate-700">
                    <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                      Methods / activities
                    </div>
                    <ul className="space-y-2">
                      {p.methods.map(item => (
                        <li key={item} className="flex items-start gap-2.5 text-xs leading-6 text-slate-600 dark:text-slate-300">
                          <Check size={14} className="mt-1 shrink-0 text-teal-600" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 rounded-xl bg-slate-50 p-4 dark:bg-slate-900/60">
                      <span className="block text-[10px] font-bold uppercase tracking-[.12em] text-slate-500">
                        Evidence-based outcome
                      </span>
                      <p className="mt-2 text-xs leading-6 text-slate-700 dark:text-slate-300">{p.outcome}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}

function SeverityBadge({ severity }: { severity: string }) {
  const klass =
    severity === 'Critical' ? 'severity-critical'
      : severity === 'High' ? 'severity-high'
        : severity === 'Needs verification' ? 'severity-verify'
          : 'severity-variable';

  return <span className={`severity ${klass}`}>{severity}</span>;
}

function Findings() {
  const [expanded, setExpanded] = useState<string | null>('F-01');

  return (
    <div className="mt-18">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="eyebrow">Risk register</div>
          <h3 className="mt-3 text-[27px] font-extrabold tracking-[-.04em] text-slate-900 dark:text-white sm:text-[33px]">
            Findings, not inflated numbers.
          </h3>
        </div>
        <p className="max-w-[350px] text-xs leading-6 text-slate-500 dark:text-slate-400">
          Severity is qualified by the demonstrated impact. Conditional and unverified items are explicitly identified.
        </p>
      </div>

      <div className="mt-7 space-y-3">
        {findings.map(f => (
          <article key={f.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-[#14232c]">
            <button
              type="button"
              aria-expanded={expanded === f.id}
              onClick={() => setExpanded(expanded === f.id ? null : f.id)}
              className="flex w-full flex-wrap items-center gap-4 p-5 text-left focus-ring sm:p-6"
            >
              <span className="font-mono text-[11px] font-semibold text-slate-400">{f.id}</span>
              <div className="min-w-0 flex-1">
                <h4 className="text-[14px] font-extrabold text-slate-900 dark:text-white sm:text-[15px]">{f.name}</h4>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{f.component}</p>
              </div>
              <SeverityBadge severity={f.severity} />
              <ChevronDown size={17} className={`text-slate-400 transition-transform ${expanded === f.id ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence initial={false}>
              {expanded === f.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: .22 }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-5 border-t border-slate-100 px-5 py-6 dark:border-slate-700 sm:grid-cols-2 sm:px-6">
                    <div>
                      <div className="detail-label">Validation status</div>
                      <p className="detail-text font-semibold text-teal-700 dark:text-teal-400">{f.status}</p>
                    </div>
                    <div>
                      <div className="detail-label">Relevant references</div>
                      <p className="detail-text">{f.reference}</p>
                    </div>
                    <div>
                      <div className="detail-label">Evidence summary</div>
                      <p className="detail-text">{f.evidence}</p>
                    </div>
                    <div>
                      <div className="detail-label">Potential security impact</div>
                      <p className="detail-text">{f.impact}</p>
                    </div>
                    <div className="sm:col-span-2">
                      <div className="detail-label">Recommended remediation</div>
                      <p className="detail-text">{f.remediation}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </article>
        ))}
      </div>

      <p className="mt-5 text-xs leading-6 text-slate-500 dark:text-slate-400">
        No CVSS scores, unverified exploit chains or remediation verification are asserted. This is a training-lab finding register, not a production risk attestation.
      </p>
    </div>
  );
}

function Capstone() {
  return (
    <section id="capstone" className="section-pad bg-[#f8fafc] dark:bg-[#0a151c]">
      <div className="container-wide">
        <Reveal>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[.12em] text-teal-700 dark:border-teal-900 dark:bg-slate-900 dark:text-teal-300">
            <ShieldCheck size={13} /> Flagship case study
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <SectionHeading
                index="04"
                eyebrow="Featured capstone"
                title={<>Vulnerability Assessment <span className="text-teal-600">& Penetration Testing.</span></>}
                description="A multi-phase, authorized cybersecurity assessment covering virtual infrastructure, deliberately vulnerable services, web applications, endpoint security, forensics, monitoring and reporting."
              />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#14232c]">
              <div className="eyebrow">Assessment at a glance</div>
              <div className="mt-5 grid grid-cols-3 gap-3">
                <div><strong className="block text-[30px] font-extrabold tracking-tight text-slate-900 dark:text-white">09</strong><span className="text-[10px] uppercase tracking-wide text-slate-500">Phases</span></div>
                <div><strong className="block text-[30px] font-extrabold tracking-tight text-slate-900 dark:text-white">07</strong><span className="text-[10px] uppercase tracking-wide text-slate-500">Finding topics</span></div>
                <div><strong className="block text-[30px] font-extrabold tracking-tight text-slate-900 dark:text-white">03</strong><span className="text-[10px] uppercase tracking-wide text-slate-500">Core VMs</span></div>
              </div>
              <div className="mt-5 border-t border-slate-100 pt-5 text-xs leading-6 text-slate-600 dark:border-slate-700 dark:text-slate-300">
                Scope: Kali Linux, Windows 7, Metasploitable 2, DVWA, Mutillidae and associated lab tooling. These are portfolio scope counts, not scan results.
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.05fr_.95fr]">
          <Reveal>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-[#14232c] sm:p-7">
              <h3 className="text-[17px] font-extrabold text-slate-900 dark:text-white">Project objectives</h3>
              <ul className="mt-5 grid gap-3">
                {[
                  'Identify exposed services and security weaknesses',
                  'Assess legacy operating system security',
                  'Validate selected flaws through controlled tests',
                  'Evaluate intentionally vulnerable web applications',
                  'Examine memory, packet and log evidence',
                  'Review monitoring and response workflows',
                  'Document risk-based remediation guidance'
                ].map(x => (
                  <li key={x} className="flex gap-3 text-[13px] leading-6 text-slate-600 dark:text-slate-300">
                    <Check size={17} className="mt-1 shrink-0 text-teal-600" />{x}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={.08}>
            <div className="h-full rounded-2xl border border-teal-200 bg-[#e9f7f4] p-6 dark:border-teal-900 dark:bg-[#102d2d] sm:p-7">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-teal-700 dark:bg-teal-950 dark:text-teal-400">
                <ShieldCheck size={21} />
              </div>
              <h3 className="text-[17px] font-extrabold text-slate-900 dark:text-white">Scope & professional ethics</h3>
              <p className="mt-3 text-[13px] leading-7 text-slate-600 dark:text-slate-300">
                All exploitation and security validation were performed within intentionally vulnerable systems in an authorized virtual laboratory. The work does not represent client engagements, production compromise or professional employment.
              </p>
              <div className="mt-6 rounded-xl border border-teal-200 bg-white/65 p-4 text-xs leading-6 text-teal-900 dark:border-teal-800 dark:bg-teal-950/30 dark:text-teal-200">
                <strong>Evidence policy:</strong> Confirmed observations are separated from potential impact and incomplete validation; sensitive target details should be removed before screenshots are published.
              </div>
            </div>
          </Reveal>
        </div>

        <WorkflowTimeline />
        <Phases />
        <Findings />

        <div className="mt-9 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-[#14232c] sm:p-6">
          <div className="flex items-center gap-3">
            <IconBox name="file-text" />
            <div>
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">Complete VAPT report</h4>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Attach a redacted, publication-safe PDF in the project configuration.</p>
            </div>
          </div>

          {profile.vaptReportPdf
            ? <a href={profile.vaptReportPdf} target="_blank" rel="noopener noreferrer" className="button button-outline"><FileText size={16} /> View full report</a>
            : <span title="Add vaptReportPdf in src/config.ts" className="button button-muted cursor-not-allowed" aria-disabled="true"><FileText size={16} /> Report not uploaded</span>}
        </div>
      </div>
    </section>
  );
}

function ProjectModal({ project, onClose, onEvidence }: {
  project: Project;
  onClose: () => void;
  onEvidence: (id: string) => void;
}) {
  return (
    <Modal title={project.title} onClose={onClose}>
      <div className="flex items-center gap-3">
        <IconBox name={project.icon} />
        <div>
          <p className="eyebrow">Practical exercise {project.id} / {project.category}</p>
          <h3 className="mt-1 text-[23px] font-extrabold tracking-tight text-slate-900 dark:text-white">{project.title}</h3>
        </div>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Detail title="Problem statement" content={project.problem} />
        <Detail title="Objective" content={project.objective} />
        <Detail
          title="Methodology"
          content={
            <ul className="space-y-2">
              {project.methods.map(m => (
                <li key={m} className="flex gap-2">
                  <Check size={14} className="mt-1 shrink-0 text-teal-600" />{m}
                </li>
              ))}
            </ul>
          }
        />
        <Detail title="Verified outcome & limits" content={project.outcome} />
      </div>

      <div className="mt-7">
        <div className="detail-label">Tools used</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {project.tools.map(t => <span key={t} className="tag">{t}</span>)}
        </div>
      </div>

      <div className="mt-6">
        <div className="detail-label">Skills demonstrated</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {project.skills.map(t => <span key={t} className="skill-pill">{t}</span>)}
        </div>
      </div>

      <div className="mt-7 border-t border-slate-200 pt-6 dark:border-slate-700">
        <div className="detail-label">Screenshot evidence</div>
        {project.evidenceIds.length
          ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {project.evidenceIds.map(id => (
                <button
                  key={id}
                  onClick={() => { onClose(); onEvidence(id); }}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-teal-700 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800 dark:text-teal-400"
                >
                  {id} <ArrowUpRight size={12} className="ml-1 inline" />
                </button>
              ))}
            </div>
          )
          : <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">No verified public screenshots attached. A simulated workflow outline is documented above.</p>}
      </div>
    </Modal>
  );
}

function Detail({ title, content }: { title: string; content: ReactNode }) {
  return (
    <div>
      <div className="detail-label">{title}</div>
      <div className="detail-text mt-2">{content}</div>
    </div>
  );
}

function Projects({ openEvidence }: { openEvidence: (id: string) => void }) {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = useMemo(
    () => filter === 'All' ? projects : projects.filter(p => p.category === filter),
    [filter]
  );

  return (
    <section id="projects" className="section-pad bg-white dark:bg-[#0d1920]">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Selected practical work"
            title={<>Applied learning, <span className="text-teal-600">documented.</span></>}
            description="Seven focused lab exercises that show methodology, tool familiarity, observed results and honest limitations."
          />
        </Reveal>

        <div className="mt-9 flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects">
          <Filter size={16} className="mr-2 text-slate-400" />
          {categories.map(c => (
            <button
              type="button"
              aria-pressed={filter === c}
              key={c}
              onClick={() => setFilter(c)}
              className={`filter-chip ${filter === c ? 'filter-active' : ''}`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map(p => (
              <motion.article
                key={p.id}
                layout
                initial={{ opacity: 0, scale: .97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: .96 }}
                transition={{ duration: .2 }}
                className="project-card"
              >
                <div className="flex items-start justify-between">
                  <IconBox name={p.icon} />
                  <span className="font-mono text-[11px] text-slate-400">PRJ / {p.id}</span>
                </div>

                <div className="mt-7 text-[10px] font-bold uppercase tracking-[.13em] text-teal-700 dark:text-teal-400">{p.kicker}</div>
                <h3 className="mt-2 text-[19px] font-extrabold tracking-tight text-slate-900 dark:text-white">{p.title}</h3>
                <p className="mt-3 line-clamp-3 min-h-[75px] text-[12px] leading-[1.9] text-slate-600 dark:text-slate-300">{p.outcome}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.tools.slice(0, 3).map(t => <span key={t} className="skill-pill">{t}</span>)}
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-700">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">{p.category} / Lab</span>
                  <button
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:gap-2.5 dark:text-teal-400"
                    onClick={() => setSelected(p)}
                  >
                    View case study <ArrowUpRight size={15} />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-6 text-xs text-slate-500 dark:text-slate-400">
          Showing {visible.length} of {projects.length} projects. Open a card for problem, objective, methodology, outcome, skills and available evidence.
        </p>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} onEvidence={openEvidence} />}
    </section>
  );
}

function Modal({ children, title, onClose, wide = false }: {
  children: ReactNode;
  title: string;
  onClose: () => void;
  wide?: boolean;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const oldOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const listener = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();

      if (e.key === 'Tab') {
        const dialog = closeRef.current?.closest('[role="dialog"]');
        if (!dialog) return;

        const focusable = [...dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled])'
        )];

        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', listener);

    return () => {
      window.removeEventListener('keydown', listener);
      document.body.style.overflow = oldOverflow;
      previous?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        initial={{ opacity: 0, y: 20, scale: .985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: .985 }}
        transition={{ duration: .2 }}
        className={`relative max-h-[min(91vh,900px)] w-full overflow-y-auto overscroll-contain rounded-[24px] border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-[#13222b] sm:p-9 ${wide ? 'max-w-5xl' : 'max-w-3xl'}`}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          aria-label="Close dialog"
        >
          <X size={19} />
        </button>
        <div className="pr-6">{children}</div>
      </motion.div>
    </motion.div>
  );
}

function EvidenceGallery({ selectedId, setSelectedId }: {
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
}) {
  const [overrides, setOverrides] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [category, setCategory] = useState('All');
  const fileInput = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState('');

  const categoriesAvailable = ['All', ...Array.from(new Set(evidence.map(e => e.category)))];
  const visible = category === 'All' ? evidence : evidence.filter(e => e.category === category);
  const selected = evidence.find(e => e.id === selectedId);

  const src = (item: Evidence) => overrides[item.id] || item.file;

  const upload = (id: string) => {
    setUploading(id);
    setError('');
    fileInput.current?.click();
  };

  const onFile = (f: File | undefined) => {
    if (!f) return;

    if (!['image/png', 'image/jpeg', 'image/webp'].includes(f.type)) {
      setError('Use a PNG, JPG or WebP image.');
      return;
    }

    if (f.size > 8_000_000) {
      setError('Image is too large. Use a file under 8 MB.');
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setOverrides(prev => ({ ...prev, [uploading]: reader.result as string }));
        setError('');
      }
    };

    reader.readAsDataURL(f);
  };

  const selectedIndex = selected ? evidence.findIndex(e => e.id === selected.id) : -1;
  const move = (delta: number) => {
    if (selectedIndex >= 0) {
      setSelectedId(evidence[(selectedIndex + delta + evidence.length) % evidence.length].id);
    }
  };

  useEffect(() => {
    if (!selectedId) return;

    const key = (ev: KeyboardEvent) => {
      if (ev.key === 'ArrowRight') move(1);
      if (ev.key === 'ArrowLeft') move(-1);
    };

    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });

  return (
    <section id="evidence" className="section-pad bg-[#f8fafc] dark:bg-[#0a151c]">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            index="06"
            eyebrow="Evidence archive"
            title={<>Proof over <span className="text-teal-600">presentation.</span></>}
            description="A publication-ready structure for technical screenshots. Empty slots are labeled honestly; nothing here is a fabricated scan or terminal result."
          />
        </Reveal>

        <div className="mt-9 flex flex-wrap gap-2" role="group" aria-label="Filter evidence by category">
          {categoriesAvailable.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`filter-chip ${category === c ? 'filter-active' : ''}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((item, i) => (
            <Reveal key={item.id} delay={Math.min(i * .025, .15)}>
              <article className="evidence-card">
                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className="group block w-full text-left"
                  aria-label={`Open ${item.title} preview`}
                >
                  <div className="evidence-visual">
                    {src(item)
                      ? (
                        <img
                          src={src(item)}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      )
                      : (
                        <div className="flex h-full flex-col items-center justify-center gap-3 text-slate-400 dark:text-slate-500">
                          <span className="flex h-13 w-13 items-center justify-center rounded-2xl border border-slate-200 bg-white/85 text-teal-600 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-teal-400">
                            <FeatureIcon name={item.icon} size={24} />
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[.16em]">Evidence placeholder</span>
                        </div>
                      )}

                    <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white/95 text-slate-600 opacity-0 shadow-sm transition group-hover:opacity-100 group-focus-visible:opacity-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                      <Eye size={16} />
                    </span>
                  </div>

                  <div className="p-4">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-teal-700 dark:text-teal-400">{item.id}</span>
                      <span className="text-[10px] text-slate-400">{item.category}</span>
                    </div>
                    <h3 className="text-[12px] font-extrabold leading-5 text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="mt-1.5 line-clamp-2 min-h-10 text-[11px] leading-5 text-slate-500 dark:text-slate-400">{item.description}</p>
                  </div>
                </button>

                <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 dark:border-slate-700">
                  <span className={`text-[10px] font-semibold ${src(item) ? 'text-teal-700 dark:text-teal-400' : 'text-slate-400'}`}>
                    {src(item) ? 'Preview available' : 'Image needed'}
                  </span>
                  <button
                    onClick={() => upload(item.id)}
                    className="flex items-center gap-1 text-[10px] font-bold text-teal-700 hover:underline dark:text-teal-400"
                  >
                    <UploadCloud size={13} /> Preview locally
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <input
          ref={fileInput}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="sr-only"
          aria-label="Choose screenshot for local preview"
          onChange={e => {
            onFile(e.target.files?.[0]);
            e.target.value = '';
          }}
        />

        {error && <p role="alert" className="mt-3 text-xs font-semibold text-rose-600">{error}</p>}

        <div className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-white/70 p-5 text-xs leading-6 text-slate-600 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-white">Publishing note:</strong> “Preview locally” displays a screenshot only in your current browser session—it is not uploaded, hosted or saved. To publish real evidence, add sanitized files under <code>public/evidence/</code> and set the matching <code>file</code> paths in <code>src/data.ts</code>. Remove credentials, personal information and routable private details first.
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <Modal title={`Evidence ${selected.id}: ${selected.title}`} onClose={() => setSelectedId(null)} wide>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] font-bold text-teal-700 dark:text-teal-400">{selected.id} / {selected.category}</span>
            </div>
            <h3 className="mt-2 text-[22px] font-extrabold tracking-tight text-slate-900 dark:text-white">{selected.title}</h3>
            <p className="mt-2 text-[13px] leading-6 text-slate-600 dark:text-slate-300">{selected.description}</p>

            <div className="mt-6 flex min-h-[270px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-950/40">
              {src(selected)
                ? <img src={src(selected)} alt={`${selected.title} enlarged evidence preview`} className="max-h-[56vh] w-full object-contain" />
                : (
                  <div className="flex flex-col items-center gap-3 p-10 text-center">
                    <ImageIcon size={33} className="text-slate-400" />
                    <strong className="text-sm text-slate-700 dark:text-slate-200">Awaiting verified screenshot</strong>
                    <p className="max-w-sm text-xs leading-6 text-slate-500 dark:text-slate-400">
                      No source image is attached to this evidence item. This is an intentional placeholder, not a reconstruction.
                    </p>
                    <button onClick={() => upload(selected.id)} className="button button-outline mt-2 text-xs">
                      <UploadCloud size={15} /> Preview an image locally
                    </button>
                  </div>
                )}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <button onClick={() => move(-1)} className="button button-outline text-xs">
                <ChevronLeft size={16} /> Previous
              </button>
              <span className="font-mono text-[10px] text-slate-400">{selectedIndex + 1} / {evidence.length}</span>
              <button onClick={() => move(1)} className="button button-outline text-xs">
                Next <ChevronRight size={16} />
              </button>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}

/** Updated education and credentials section with image, PDF and verification support. */
function Education() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const certifications = profile.certifications as PortfolioCertification[];

  useEffect(() => {
    if (!previewOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const oldOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPreviewOpen(false);

      if (event.key === 'Tab') {
        const modal = document.getElementById('degree-preview-dialog');
        const items = Array.from(modal?.querySelectorAll<HTMLElement>('button, a[href]') || []);

        if (!items.length) return;

        const first = items[0];
        const last = items[items.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = oldOverflow;
      previouslyFocused?.focus();
    };
  }, [previewOpen]);

  const credential = mcaDegree;

  return (
    <section id="education" className="section-pad bg-white dark:bg-[#0d1920]">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            index="07"
            eyebrow="Background / Credentials"
            title={<>Education & <span className="text-teal-600">verification.</span></>}
            description="A documented academic qualification and a separate area for professional credentials. Only earned certifications are listed."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-[24px] border border-slate-200 bg-white p-7 dark:border-slate-700 dark:bg-[#14232c]">
              <div className="flex items-center gap-3">
                <IconBox name="book" />
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Education</h3>
              </div>

              <div className="mt-7 space-y-5">
                <div>
                  <div className="detail-label">Qualification</div>
                  <p className="mt-1 text-sm font-bold text-slate-800 dark:text-white">{mcaDegree.qualification}</p>
                </div>

                <div>
                  <div className="detail-label">University</div>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{mcaDegree.university}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <div className="detail-label">Degree awarded</div>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{credential.conferralDate}</p>
                  </div>
                  <div>
                    <div className="detail-label">Academic result</div>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{credential.classification}</p>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-5 dark:border-slate-700">
                  <div className="detail-label">Cybersecurity training</div>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{profile.education.training}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={.08}>
            <div className="h-full rounded-[24px] border border-slate-200 bg-white p-7 dark:border-slate-700 dark:bg-[#14232c]">
              <div className="flex items-center gap-3">
                <IconBox name="shield-check" />
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Professional certifications</h3>
              </div>

              {certifications.length ? (
                <div className="mt-7 grid gap-4">
                  {certifications.map((c, i) => {
                    const documentUrl = c.file || c.pdf;

                    return (
                      <article
                        key={`${c.title}-${i}`}
                        className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/40"
                      >
                        <div className="flex flex-col gap-4 sm:flex-row">
                          {c.image ? (
                            <a
                              href={c.image}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block h-28 w-full shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white sm:w-36"
                              aria-label={`Open image for ${c.title}`}
                            >
                              <img
                                src={c.image}
                                alt={`${c.title} certificate or badge`}
                                className="h-full w-full object-contain"
                                loading="lazy"
                                decoding="async"
                              />
                            </a>
                          ) : (
                            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-white text-teal-600 dark:bg-slate-800 dark:text-teal-400">
                              <FileCheck2 size={30} />
                            </div>
                          )}

                          <div className="min-w-0 flex-1">
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                              {c.title}
                            </h4>

                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                              {[c.issuer || 'Issuer not specified', c.kind, c.year]
                                .filter(Boolean)
                                .join(' · ')}
                            </p>

                            <div className="mt-4 flex flex-wrap gap-2">
                              {documentUrl && (
                                <a
                                  href={documentUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="button button-outline text-xs"
                                >
                                  <FileText size={15} />
                                  View certificate
                                </a>
                              )}

                              {c.url && (
                                <a
                                  href={c.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="button button-outline text-xs"
                                >
                                  <ExternalLink size={15} />
                                  Verify credential
                                </a>
                              )}
                            </div>

                            {!documentUrl && !c.url && (
                              <p className="mt-3 text-[11px] leading-5 text-slate-500 dark:text-slate-400">
                                Certificate file or verification link has not been added yet.
                              </p>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-7 flex min-h-49 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-7 text-center dark:border-slate-700 dark:bg-slate-900/50">
                  <FileCheck2 size={28} className="text-slate-400" />
                  <p className="mt-4 text-sm font-bold text-slate-700 dark:text-slate-200">
                    No professional certifications listed yet
                  </p>
                  <p className="mt-2 text-xs leading-6 text-slate-500 dark:text-slate-400">
                    Add only earned, verifiable credentials to <code>src/config.ts</code>. The MCA is an academic degree, not a cybersecurity certification.
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delay={.1}>
          <article className="mt-6 grid items-center gap-7 rounded-[24px] border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-[#14232c] sm:p-7 lg:grid-cols-[220px_1fr] lg:gap-10">
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              aria-label="Enlarge redacted MCA degree certificate image"
              className="group relative mx-auto w-full max-w-[260px] overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg focus-ring dark:border-slate-700"
            >
              <img
                src={credential.image}
                alt="Public redacted preview of MCA degree certificate issued by Karnatak University"
                className="h-[290px] w-full rounded-lg object-contain"
                loading="lazy"
                decoding="async"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-2 text-xs font-semibold text-slate-900 shadow-md">
                <Eye size={15} /> Enlarge
              </span>
            </button>

            <div>
              <span className="inline-flex rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.1em] text-teal-800 dark:border-teal-900 dark:bg-teal-950 dark:text-teal-300">
                Academic degree · document preview
              </span>

              <h3 className="mt-4 text-xl font-extrabold leading-tight text-slate-900 dark:text-white sm:text-2xl">
                {credential.title} (MCA)
              </h3>

              <p className="mt-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
                {credential.university}
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
                Examination: {credential.examination} · {credential.classification} · Conferred: {credential.conferralDate}.
              </p>

              <p className="mt-3 text-xs leading-6 text-slate-500 dark:text-slate-400">
                This public copy redacts registration numbers, family details, document identifiers and security markings. The original certificate is not published.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a href={credential.pdf} target="_blank" rel="noopener noreferrer" className="button button-primary">
                  <FileText size={17} /> View certificate PDF <ExternalLink size={14} />
                </a>
                <a href={credential.pdf} download="MCA-Degree-Public-Redacted.pdf" className="button button-outline">
                  <Download size={17} /> Download public copy
                </a>
              </div>
            </div>
          </article>
        </Reveal>
      </div>

      <AnimatePresence>
        {previewOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={e => {
              if (e.target === e.currentTarget) setPreviewOpen(false);
            }}
          >
            <div
              id="degree-preview-dialog"
              role="dialog"
              aria-modal="true"
              aria-label="Redacted MCA degree certificate preview"
              className="relative flex max-h-[96vh] w-full max-w-[760px] flex-col items-center rounded-2xl bg-white p-4 shadow-2xl dark:bg-[#14232c] sm:p-6"
            >
              <div className="mb-3 flex w-full items-center justify-between gap-4">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  MCA degree · Public redacted preview
                </p>
                <button
                  ref={closeButton}
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close certificate preview"
                  className="icon-button"
                >
                  <X size={19} />
                </button>
              </div>

              <img
                src={credential.image}
                alt="Enlarged public redacted MCA certificate"
                className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain"
              />

              <a
                href={credential.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-teal-700 hover:underline dark:text-teal-400"
              >
                <FileText size={15} /> Open PDF copy <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Resume() {
  return (
    <section className="bg-[#102d36] py-18 text-white dark:bg-[#10272d]">
      <div className="container-wide grid items-center gap-8 lg:grid-cols-[1fr_auto]">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[.16em] text-teal-300">
            <FileText size={15} /> Career profile
          </div>
          <h2 className="max-w-[780px] text-[clamp(1.7rem,3.3vw,2.75rem)] font-extrabold tracking-[-.045em]">
            A concise resume for security-focused opportunities.
          </h2>
          <p className="mt-4 max-w-[760px] text-sm leading-7 text-slate-300">
            Professional summary, assessment methods, hands-on lab projects, technical skills, education and contact placeholders—prepared for verification before submission.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a href={profile.resumePdf} download className="button bg-teal-500 text-white hover:bg-teal-600">
            <FileDown size={17} /> Download PDF draft
          </a>
          <a href="?view=resume" target="_blank" rel="noopener noreferrer" className="button border border-white/20 text-white hover:bg-white/10">
            <Printer size={17} /> Print-friendly view
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: ''
  });

  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'demo' | 'mailto' | 'error'>('idle');
  const [copyState, setCopyState] = useState(false);

  const body = `Name: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (form.website) return;

    setState('sending');

    if (profile.contactFormEndpoint) {
      try {
        const resp = await fetch(profile.contactFormEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            subject: form.subject,
            message: form.message
          })
        });

        if (!resp.ok) throw new Error('Request failed');

        setState('sent');
        setForm({ name: '', email: '', subject: '', message: '', website: '' });
      } catch {
        setState('error');
      }
    } else if (profile.email) {
      window.location.href = `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
      setState('mailto');
    } else {
      setState('demo');
    }
  };

  return (
    <section id="contact" className="section-pad bg-[#f8fafc] dark:bg-[#0a151c]">
      <div className="container-wide grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            index="08"
            eyebrow="Let's connect"
            title={<>Working toward <span className="text-teal-600">what's next.</span></>}
            description="Open to opportunities in cybersecurity, vulnerability assessment, penetration testing, SOC analysis and security operations."
          />

          <div className="mt-9 space-y-6">
            <div className="contact-row">
              <span className="icon-box"><Mail size={18} /></span>
              <div>
                <div className="detail-label">Professional email</div>
                {profile.email
                  ? <a href={`mailto:${profile.email}`} className="mt-1 block text-sm font-bold text-slate-900 hover:text-teal-700 dark:text-white">{profile.email}</a>
                  : <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">[Professional Email]</p>}
              </div>
            </div>

            <div className="contact-row">
              <span className="icon-box"><MapPin size={18} /></span>
              <div>
                <div className="detail-label">Location</div>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{profile.location}</p>
              </div>
            </div>

            <div className="contact-row">
              <span className="icon-box"><BriefcaseBusiness size={18} /></span>
              <div>
                <div className="detail-label">Professional profiles</div>
                <div className="mt-2 flex gap-5">
                  <Social platform="LinkedIn" url={profile.linkedIn} />
                  <Social platform="GitHub" url={profile.github} />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-9 rounded-xl border border-teal-200 bg-teal-50 p-4 text-xs leading-6 text-teal-900 dark:border-teal-900 dark:bg-teal-950/30 dark:text-teal-200">
            <strong>Contact status:</strong> {profile.contactFormEndpoint
              ? 'Form delivery configured.'
              : profile.email
                ? 'The form will open your email application; sending remains your choice.'
                : 'Demo mode — no message will be sent until a contact email or form endpoint is configured.'}
          </div>
        </Reveal>

        <Reveal delay={.1}>
          <form
            onSubmit={onSubmit}
            className="rounded-[25px] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_-45px_rgba(15,23,42,.3)] dark:border-slate-700 dark:bg-[#14232c] sm:p-8"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Send an inquiry</h3>
              <Send size={20} className="text-teal-600" />
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <label className="form-field">
                Your name
                <input
                  required
                  maxLength={100}
                  autoComplete="name"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="Full name"
                />
              </label>

              <label className="form-field">
                Your email
                <input
                  required
                  type="email"
                  maxLength={160}
                  autoComplete="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                />
              </label>
            </div>

            <label className="form-field mt-5">
              Subject
              <input
                required
                maxLength={120}
                value={form.subject}
                onChange={e => setForm({ ...form, subject: e.target.value })}
                placeholder="Opportunity / project inquiry"
              />
            </label>

            <label className="form-field mt-5">
              Message
              <textarea
                required
                minLength={10}
                maxLength={3000}
                rows={5}
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me a little about the opportunity..."
              />
            </label>

            <label className="sr-only" aria-hidden="true">
              Website
              <input
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={e => setForm({ ...form, website: e.target.value })}
              />
            </label>

            <button type="submit" disabled={state === 'sending'} className="button button-primary mt-5 w-full justify-center">
              {state === 'sending'
                ? 'Processing…'
                : profile.contactFormEndpoint
                  ? 'Send inquiry'
                  : profile.email
                    ? 'Open email draft'
                    : 'Preview inquiry (demo)'}
              <ArrowRight size={16} />
            </button>

            <p className="mt-3 text-center text-[10px] leading-5 text-slate-500 dark:text-slate-400">
              {profile.contactFormEndpoint
                ? 'Configured contact endpoint'
                : 'No server-side delivery is enabled in this demo.'}
            </p>

            {state === 'sent' && (
              <p role="status" className="mt-4 rounded-xl bg-teal-50 p-4 text-xs font-semibold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                The configured form endpoint accepted your message.
              </p>
            )}

            {state === 'error' && (
              <p role="alert" className="mt-4 rounded-xl bg-rose-50 p-4 text-xs font-semibold text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                Delivery was not confirmed. Please use a verified contact channel.
              </p>
            )}

            {state === 'mailto' && (
              <p role="status" className="mt-4 rounded-xl bg-slate-100 p-4 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                Your email app was requested. Sending is not confirmed.
              </p>
            )}

            {state === 'demo' && (
              <div role="status" className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-4 text-xs dark:border-teal-900 dark:bg-teal-950/30">
                <strong className="text-teal-800 dark:text-teal-300">Demo preview only — nothing was sent.</strong>
                <pre className="mt-3 max-h-44 overflow-auto whitespace-pre-wrap break-words font-sans leading-6 text-slate-600 dark:text-slate-300">
                  {body}
                </pre>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(body);
                      setCopyState(true);
                    } catch {
                      setCopyState(false);
                    }
                  }}
                  className="mt-3 flex items-center gap-2 font-semibold text-teal-700 dark:text-teal-400"
                >
                  <Copy size={14} />{copyState ? 'Copied' : 'Copy message'}
                </button>
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-9 dark:border-slate-800 dark:bg-[#0d1920]">
      <div className="container-wide flex flex-wrap items-center justify-between gap-5">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">
            <ShieldCheck size={18} />
          </span>
          <div>
            <strong className="block text-[12px] font-extrabold text-slate-900 dark:text-white">{profile.shortName}</strong>
            <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">Evidence. Integrity. Security.</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-slate-500 dark:text-slate-400">
          <a href="#home" className="hover:text-teal-600">Back to top ↑</a>
          <span>© {new Date().getFullYear()} {profile.fullName}</span>
          <span>Lab work · No production claims</span>
        </div>
      </div>
    </footer>
  );
}

function PrintableResume() {
  return (
    <div className="resume-page min-h-screen bg-slate-100 py-10 text-slate-900 print:bg-white print:py-0">
      <div className="resume-actions mx-auto mb-5 flex max-w-[850px] justify-between px-4 print:hidden">
        <a href="/" className="button button-outline"><ArrowDown size={15} className="rotate-90" /> Back to portfolio</a>
        <button className="button button-primary" onClick={() => window.print()}>
          <Printer size={16} /> Print / Save as PDF
        </button>
      </div>

      <main className="resume-paper mx-auto max-w-[850px] bg-white p-9 shadow-lg print:shadow-none sm:p-14">
        <header className="border-b-2 border-teal-600 pb-6">
          <div className="text-[29px] font-extrabold tracking-tight">{profile.fullName}</div>
          <div className="mt-2 text-sm font-bold text-teal-700">Cybersecurity & VAPT Practitioner</div>
          <div className="mt-3 text-xs text-slate-600">
            {profile.location} · {profile.email || '[Professional Email]'} · {profile.linkedIn || '[LinkedIn URL]'} · {profile.github || '[GitHub URL]'}
          </div>
        </header>

        <ResumeSection title="Professional summary">
          <p>
            Aspiring cybersecurity practitioner with documented hands-on experience in an authorized virtual lab, covering vulnerability assessment, controlled penetration testing, web application security, Windows security reviews, memory forensics, packet analysis, endpoint event monitoring and VAPT reporting. Emphasis on evidence integrity, ethical testing and impact-aware remediation.
          </p>
        </ResumeSection>

        <ResumeSection title="Technical skills">
          <p><strong>Offensive:</strong> Nmap, Nessus, Metasploit lab testing, DVWA, Mutillidae, SQLmap, network enumeration, SQLi/LFI validation.</p>
          <p className="mt-1"><strong>Defensive:</strong> Windows Event Viewer, Wazuh agent configuration/troubleshooting, Avast/EICAR detection, security hardening concepts.</p>
          <p className="mt-1"><strong>Forensics / Network:</strong> Volatility, Wireshark, SHA-256 verification, TCP/IP, Hyper-V, GNS3, Linux CLI.</p>
          <p className="mt-1"><strong>Frameworks:</strong> NIST CSF/SP 800-53, CIS Controls, OWASP WSTG, ISO/IEC 27001 and MITRE ATT&CK familiarity.</p>
        </ResumeSection>

        <ResumeSection title="Featured capstone">
          <div className="font-bold">Vulnerability Assessment & Penetration Testing — Comprehensive Cybersecurity Lab Assessment</div>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Configured Kali Linux, Windows 7 and Metasploitable 2 in a constrained Hyper-V lab.</li>
            <li>Reviewed exposed services; validated an intentionally exposed root bind shell on TCP 1524.</li>
            <li>Tested DVWA LFI and Mutillidae SQLi behavior; recorded baseline/time-delay evidence.</li>
            <li>Examined Practice_1.vmem and Wireshark packet evidence; verified SHA-256 integrity.</li>
            <li>Reviewed Windows Event ID 4625 locally; configured/troubleshot Wazuh without claiming verified centralized ingestion.</li>
            <li>Documented risk classifications, evidence limitations and remediation priorities.</li>
          </ul>
        </ResumeSection>

        <ResumeSection title="Practical projects">
          <p>
            Wireless WEP capture analysis · Network vulnerability scanning · Web application testing · Windows endpoint assessment · Memory-forensics exercises · SIEM agent troubleshooting · Simulated phishing-response playbook (INC-001)
          </p>
        </ResumeSection>

        <ResumeSection title="Education">
          <p>{mcaDegree.qualification} · {mcaDegree.university} · {mcaDegree.year}</p>
          <p className="mt-1">{profile.education.training}</p>
        </ResumeSection>

        <ResumeSection title="Certifications">
          {certificationsForResume().length
            ? certificationsForResume().map((c, i) => (
              <p key={i}>
                {c.title} — {c.issuer || 'Issuer to confirm'}
                {c.kind ? ` (${c.kind})` : ''}
                {c.year ? ` · ${c.year}` : ''}
              </p>
            ))
            : <p>[Add verified certifications only]</p>}
        </ResumeSection>

        <div className="mt-7 border-t border-slate-200 pt-3 text-[10px] leading-5 text-slate-500">
          All cited technical work is from authorized training environments. Update placeholders and verify every claim before sharing.
        </div>
      </main>
    </div>
  );
}

function certificationsForResume(): PortfolioCertification[] {
  return profile.certifications as PortfolioCertification[];
}

function ResumeSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-6 text-[12px] leading-[1.7]">
      <h2 className="mb-2 border-b border-slate-200 pb-1 text-[13px] font-extrabold uppercase tracking-[.08em] text-teal-700">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const stored = window.localStorage.getItem('portfolio-theme');
      return stored === 'dark' || stored === 'light' ? stored : 'light';
    } catch {
      return 'light';
    }
  });

  const [selectedEvidence, setSelectedEvidence] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;

    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  if (new URLSearchParams(window.location.search).get('view') === 'resume') {
    return <PrintableResume />;
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header theme={theme} toggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main id="main">
        <Hero />
        <About />
        <Expertise />
        <Tools />
        <Capstone />
        <Projects openEvidence={setSelectedEvidence} />
        <EvidenceGallery selectedId={selectedEvidence} setSelectedId={setSelectedEvidence} />
        <Education />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
