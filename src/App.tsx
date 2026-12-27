import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  Award,
  Briefcase,
  Cloud,
  Code2,
  GraduationCap,
  Lock,
  Shield,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  Project,
  ProjectCategory,
  QUICK_PROMPTS,
  SKILL_GROUPS,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { ProjectCard } from './components/ProjectCard';
import { CaseStudyModal } from './components/CaseStudyModal';
import { AiAssistantDrawer } from './components/AiAssistantDrawer';
import { ComplianceModal } from './components/ComplianceModal';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Cloud & DevOps',
  'Full-Stack',
  'AI / OCR',
  'Web3',
];

function SkillIcon({ icon }: { icon: string }) {
  if (icon === 'cloud') return <Cloud className="w-4 h-4" />;
  if (icon === 'shield') return <Shield className="w-4 h-4" />;
  if (icon === 'code') return <Code2 className="w-4 h-4" />;
  return <Sparkles className="w-4 h-4" />;
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('kp-theme');
    return saved === 'dark';
  });
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [aiOpen, setAiOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);
  const [heroPrompt, setHeroPrompt] = useState('');
  const [complianceOpen, setComplianceOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
    window.localStorage.setItem('kp-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Global Cmd/Ctrl + K opens ChatGPT-style Assistant
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setAiOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const openAi = (prompt?: string) => {
    if (prompt) setPendingPrompt(prompt);
    setAiOpen(true);
  };

  return (
    <div id="top" className="min-h-screen relative overflow-x-clip ambient-mesh">
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        onOpenAi={openAi}
        onOpenCompliance={() => setComplianceOpen(true)}
      />

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20 space-y-24 sm:space-y-32">
        {/* Hero Section */}
        <section className="text-center max-w-4xl mx-auto space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-white/[0.06] hairline shadow-soft text-xs font-medium"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-soft" />
            <span>{PROFILE.statusLabel}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="space-y-4"
          >
            <p className="text-sm sm:text-base font-medium text-apple-blue tracking-tight">
              {PROFILE.name} · {PROFILE.role}
            </p>
            <h1 className="text-4xl sm:text-6xl lg:text-[66px] font-semibold tracking-[-0.035em] leading-[1.05]">
              {PROFILE.headline}
            </h1>
            <p className="text-base sm:text-lg text-apple-muted dark:text-apple-darkMuted max-w-2xl mx-auto leading-relaxed">
              {PROFILE.summary}
            </p>
          </motion.div>

          {/* Built-in ChatGPT-Style Interactive Prompt Capsule */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="max-w-2xl mx-auto space-y-3.5 pt-2"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!heroPrompt.trim()) return;
                openAi(heroPrompt.trim());
                setHeroPrompt('');
              }}
              className="group flex items-center gap-2 pl-5 pr-2 py-2.5 rounded-full bg-white/90 dark:bg-apple-darkSurface/90 glass-surface hairline shadow-card focus-within:shadow-glow focus-within:border-apple-blue/40 transition-all"
            >
              <Sparkles className="w-4 h-4 text-emerald-500 shrink-0" />
              <input
                type="text"
                value={heroPrompt}
                onChange={(e) => setHeroPrompt(e.target.value)}
                placeholder="Ask anything about my EKS pipelines, SOC 2 controls, OCR AI, or Web3..."
                className="flex-1 bg-transparent text-sm sm:text-[15px] focus:outline-none placeholder:text-apple-muted dark:placeholder:text-apple-darkMuted"
              />
              <button
                type="submit"
                aria-label="Ask portfolio assistant"
                className="w-9 h-9 rounded-full bg-apple-ink text-white dark:bg-white dark:text-apple-ink flex items-center justify-center hover:opacity-90 active:scale-95 transition-all shrink-0"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </form>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => openAi(prompt)}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/75 dark:bg-white/[0.05] hairline hover:bg-white dark:hover:bg-white/[0.1] hover:border-apple-blue/30 text-apple-muted dark:text-apple-darkMuted hover:text-apple-ink dark:hover:text-white transition-all shadow-sm"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Compact 4-Metric Proof Ribbon */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-3xl mx-auto"
          >
            {PROFILE.heroMetrics.map((m) => (
              <div
                key={m.label}
                className="p-4 rounded-2xl bg-white/80 dark:bg-apple-darkSurface/80 hairline shadow-soft"
              >
                <p className="text-2xl sm:text-[26px] font-semibold tracking-tight tabular-nums">
                  {m.value}
                </p>
                <p className="text-xs text-apple-muted dark:text-apple-darkMuted mt-0.5">
                  {m.label}
                </p>
              </div>
            ))}
          </motion.div>
        </section>

        {/* Flagship 5 Projects — Apple Bento Showcase */}
        <section id="projects" className="scroll-mt-28 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-apple-blue">
                Selected Work · 5 Flagship Systems
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em]">
                Built for production. Proven with evidence.
              </h2>
              <p className="text-sm text-apple-muted dark:text-apple-darkMuted max-w-xl">
                Every case study documents the problem, architecture built, tech stack, measurable
                result, and PII-audited screenshots or interactive labs. Zero tutorial clones.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-full bg-black/[0.045] dark:bg-white/[0.06] self-start">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      active
                        ? 'text-apple-ink dark:text-white'
                        : 'text-apple-muted dark:text-apple-darkMuted hover:text-apple-ink dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="category-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                        className="absolute inset-0 rounded-full bg-white dark:bg-white/15 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={
              activeCategory === 'All'
                ? 'grid grid-cols-1 lg:grid-cols-12 gap-5'
                : 'grid grid-cols-1 md:grid-cols-2 gap-5'
            }
          >
            {filteredProjects.map((project, idx) => {
              const isWide = activeCategory === 'All' && idx < 2;
              return (
                <div
                  key={project.id}
                  className={activeCategory === 'All' ? project.gridSpan : ''}
                >
                  <ProjectCard
                    project={project}
                    isWide={isWide}
                    onSelect={setSelectedProject}
                  />
                </div>
              );
            })}
          </div>
        </section>

        {/* Interactive Technical Stack Bento */}
        <section id="stack" className="scroll-mt-28 space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-400">
              Core Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em]">
              Full-lifecycle engineering stack.
            </h2>
            <p className="text-sm text-apple-muted dark:text-apple-darkMuted max-w-xl">
              Click any technology pill to ask the AI assistant where it was engineered and verified.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="p-6 rounded-[28px] bg-white dark:bg-apple-darkSurface hairline shadow-card dark:shadow-darkCard space-y-4"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-apple-bg dark:bg-white/[0.08] hairline flex items-center justify-center shrink-0 text-apple-ink dark:text-white">
                    <SkillIcon icon={group.icon} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold tracking-tight">{group.title}</h3>
                    <p className="text-xs text-apple-muted dark:text-apple-darkMuted mt-0.5 leading-relaxed">
                      {group.description}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {group.skills.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => openAi(`Where was ${skill} used in Krishna's projects?`)}
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-apple-bg dark:bg-white/[0.05] hairline hover:bg-apple-ink hover:text-white dark:hover:bg-white dark:hover:text-apple-ink transition-colors"
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Timeline */}
        <section id="experience" className="scroll-mt-28 space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400">
              Engineering Background
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em]">
              Hands-on roles across DevOps, backend & hardware.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {EXPERIENCE.map((item) => (
              <div
                key={item.role}
                className="p-6 rounded-[28px] bg-white dark:bg-apple-darkSurface hairline shadow-card dark:shadow-darkCard flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-9 h-9 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                      <Briefcase className="w-4 h-4" />
                    </span>
                    <div className="flex items-center gap-1.5">
                      {item.badge && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                          {item.badge}
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-black/[0.04] dark:bg-white/[0.07] text-apple-muted dark:text-apple-darkMuted">
                        {item.period}
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold tracking-tight">{item.role}</h3>
                    <p className="text-xs font-medium text-apple-muted dark:text-apple-darkMuted mt-0.5">
                      {item.org}
                    </p>
                  </div>
                  <ul className="space-y-2 pt-1">
                    {item.bullets.map((b) => (
                      <li
                        key={b}
                        className="text-[13px] leading-relaxed text-apple-muted dark:text-apple-darkMuted flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/70 mt-2 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certifications Bento */}
        <section id="credentials" className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 p-6 sm:p-7 rounded-[28px] bg-white dark:bg-apple-darkSurface hairline shadow-card dark:shadow-darkCard space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl bg-blue-500/10 text-apple-blue flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-xl font-semibold tracking-tight">Education</h2>
                <p className="text-xs text-apple-muted dark:text-apple-darkMuted">
                  Academic foundation in computing & physics
                </p>
              </div>
            </div>
            <div className="divide-y divide-black/[0.06] dark:divide-white/[0.07]">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="py-4 first:pt-1 last:pb-0 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-semibold">{edu.degree}</p>
                    <p className="text-xs text-apple-muted dark:text-apple-darkMuted mt-0.5">
                      {edu.institution}
                    </p>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.07] text-apple-muted dark:text-apple-darkMuted shrink-0">
                    {edu.year}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-7 rounded-[28px] bg-white dark:bg-apple-darkSurface hairline shadow-card dark:shadow-darkCard space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl bg-amber-500/12 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <Award className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-xl font-semibold tracking-tight">
                  Certifications & Recognition
                </h2>
                <p className="text-xs text-apple-muted dark:text-apple-darkMuted">
                  Verified credentials & honors
                </p>
              </div>
            </div>
            <div className="space-y-2.5">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-apple-bg/80 dark:bg-white/[0.04] hairline"
                >
                  <p className="text-sm font-medium">{cert.title}</p>
                  <span className="text-xs text-apple-muted dark:text-apple-darkMuted shrink-0">
                    {cert.issuer}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Engi Protected Workspace Footer */}
        <footer className="pt-4">
          <div className="p-6 sm:p-8 rounded-[32px] bg-white/90 dark:bg-apple-darkSurface hairline shadow-card dark:shadow-darkCard flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <Lock className="w-3.5 h-3.5" />
                <span>Tech Engi Protected Workspace · Zero Off-Platform Contact</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
                Ready to collaborate under SOW & milestone escrow.
              </h2>
              <p className="text-xs sm:text-sm text-apple-muted dark:text-apple-darkMuted leading-relaxed">
                This portfolio intentionally omits phone numbers, email addresses, LinkedIn links,
                messaging handles, and street locations so all project communication stays protected
                inside Tech Engi.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                onClick={() => setComplianceOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium bg-emerald-500/12 hover:bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 border border-emerald-500/25 transition-colors"
              >
                <ShieldCheck className="w-4 h-4" />
                Run Compliance Audit
              </button>
              <button
                onClick={() => openAi('Why hire Krishna for DevOps?')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium bg-apple-ink text-white dark:bg-white dark:text-apple-ink hover:opacity-90 transition-opacity"
              >
                <Sparkles className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
                Ask AI Summary
              </button>
            </div>
          </div>

          <p className="text-center text-[11px] text-apple-muted dark:text-apple-darkMuted mt-6">
            {PROFILE.name} · Engineered for Nashedi AI / Tech Engi Verification
          </p>
        </footer>
      </main>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onAskAbout={openAi}
      />

      <AiAssistantDrawer
        open={aiOpen}
        initialPrompt={pendingPrompt}
        onConsumeInitialPrompt={() => setPendingPrompt(null)}
        onClose={() => setAiOpen(false)}
        onSelectProject={setSelectedProject}
        onOpenCompliance={() => setComplianceOpen(true)}
      />

      <ComplianceModal open={complianceOpen} onClose={() => setComplianceOpen(false)} />
    </div>
  );
}
