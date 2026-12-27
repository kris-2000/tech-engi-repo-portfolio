import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Cpu,
  KeyRound,
  Lock,
  ScanText,
  ShieldCheck,
  Wallet,
  Globe,
  Database,
  Server,
} from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectCardProps {
  project: Project;
  isWide?: boolean;
  onSelect: (project: Project) => void;
}

const ACCENT_MAP = {
  blue: {
    pill: 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20',
    metric: 'text-blue-600 dark:text-blue-400',
    ring: 'hover:border-blue-500/35',
  },
  emerald: {
    pill: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20',
    metric: 'text-emerald-600 dark:text-emerald-400',
    ring: 'hover:border-emerald-500/35',
  },
  indigo: {
    pill: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/20',
    metric: 'text-indigo-600 dark:text-indigo-400',
    ring: 'hover:border-indigo-500/35',
  },
  violet: {
    pill: 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/20',
    metric: 'text-violet-600 dark:text-violet-400',
    ring: 'hover:border-violet-500/35',
  },
  amber: {
    pill: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20',
    metric: 'text-amber-600 dark:text-amber-400',
    ring: 'hover:border-amber-500/35',
  },
};

function CardVisual({ project, isWide }: { project: Project; isWide?: boolean }) {
  // Real cropped, PII-verified screenshot cover for Projects 1 & 3
  if (project.screenshots && project.screenshots.length > 0) {
    const cover = project.screenshots[0];
    return (
      <div
        className={`relative overflow-hidden rounded-2xl hairline bg-[#F4F6F9] dark:bg-[#101216] ${
          isWide ? 'h-56 sm:h-64' : 'h-44'
        }`}
      >
        <img
          src={cover.src}
          alt={cover.label}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 via-black/20 to-transparent pointer-events-none" />
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/55 backdrop-blur-md text-white border border-white/15">
            {cover.tag}
          </span>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/90 text-apple-ink shadow-sm">
            {project.screenshots.length} captures
          </span>
        </div>
      </div>
    );
  }

  // Interactive Lab Cover Previews (SOC 2, SmartExtract, Web3)
  if (project.explorerType === 'soc2') {
    return (
      <div className="relative overflow-hidden rounded-2xl hairline bg-gradient-to-br from-emerald-500/[0.08] via-white to-blue-500/[0.06] dark:from-emerald-500/[0.12] dark:via-[#14171A] dark:to-blue-500/[0.08] h-56 sm:h-64 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
            <ShieldCheck className="w-3.5 h-3.5" /> Interactive Lab
          </span>
          <span className="text-[10px] font-mono text-apple-muted">12 SOC 2 Controls</span>
        </div>
        <div className="grid grid-cols-5 gap-2 my-auto items-center">
          {[
            { icon: Globe, label: 'CF+OAC' },
            { icon: ShieldCheck, label: 'WAF v2' },
            { icon: Server, label: 'EC2' },
            { icon: Database, label: 'KMS RDS' },
            { icon: Lock, label: 'OIDC' },
          ].map((n, i) => {
            const Icon = n.icon;
            return (
              <div
                key={n.label}
                className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-white/85 dark:bg-white/[0.06] hairline shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5"
                style={{ transitionDelay: `${i * 35}ms` }}
              >
                <Icon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[9px] font-mono font-medium text-apple-ink dark:text-white/90 text-center">
                  {n.label}
                </span>
              </div>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['tfsec', 'Checkov', 'Bandit', 'SonarQube Cloud'].map((tool) => (
            <span
              key={tool}
              className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/80 dark:bg-white/[0.07] hairline text-apple-muted dark:text-apple-darkMuted"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (project.explorerType === 'smartextract') {
    return (
      <div className="relative overflow-hidden rounded-2xl hairline bg-gradient-to-br from-violet-500/[0.09] via-white to-indigo-500/[0.06] dark:from-violet-500/[0.14] dark:via-[#15131B] dark:to-indigo-500/[0.08] h-44 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-violet-500/12 text-violet-700 dark:text-violet-300 border border-violet-500/20">
            <ScanText className="w-3.5 h-3.5" /> Live CER/WER Lab
          </span>
          <span className="text-[10px] font-mono text-apple-muted">6 langs</span>
        </div>
        <div className="flex items-center gap-2 my-auto">
          <div className="flex-1 p-2.5 rounded-xl bg-white/85 dark:bg-white/[0.06] hairline">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-violet-600 dark:text-violet-400">
              <Cpu className="w-3.5 h-3.5" /> Hybrid OCR
            </div>
            <p className="text-[11px] font-semibold mt-1">EasyOCR + TrOCR</p>
          </div>
          <div className="p-2.5 rounded-xl bg-white/85 dark:bg-white/[0.06] hairline text-center shrink-0">
            <p className="text-[10px] font-mono text-apple-muted">OpenCV</p>
            <p className="text-[11px] font-semibold mt-0.5">7 Steps</p>
          </div>
        </div>
        <div className="flex gap-1.5">
          {['EN', 'ML', 'HI', 'TA', 'KN', 'TE'].map((code) => (
            <span
              key={code}
              className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/80 dark:bg-white/[0.07] hairline text-apple-muted dark:text-apple-darkMuted"
            >
              {code}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl hairline bg-gradient-to-br from-amber-500/[0.09] via-white to-orange-500/[0.06] dark:from-amber-500/[0.14] dark:via-[#171510] dark:to-orange-500/[0.08] h-44 p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-amber-500/12 text-amber-700 dark:text-amber-300 border border-amber-500/20">
          <Wallet className="w-3.5 h-3.5" /> State Machine Lab
        </span>
        <span className="text-[10px] font-mono text-apple-muted">Solidity 0.8</span>
      </div>
      <div className="grid grid-cols-2 gap-2 my-auto">
        <div className="p-2.5 rounded-xl bg-white/85 dark:bg-white/[0.06] hairline">
          <div className="flex items-center gap-1 text-[10px] font-mono text-amber-600 dark:text-amber-400">
            <ShieldCheck className="w-3.5 h-3.5" /> Escrow
          </div>
          <p className="text-[11px] font-semibold mt-1">ERC-721 Auction</p>
        </div>
        <div className="p-2.5 rounded-xl bg-white/85 dark:bg-white/[0.06] hairline">
          <div className="flex items-center gap-1 text-[10px] font-mono text-amber-600 dark:text-amber-400">
            <KeyRound className="w-3.5 h-3.5" /> EIP-4361
          </div>
          <p className="text-[11px] font-semibold mt-1">SIWE Login</p>
        </div>
      </div>
      <div className="flex gap-1.5">
        {['Hardhat', 'OpenZeppelin', 'IPFS / Pinata'].map((item) => (
          <span
            key={item}
            className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/80 dark:bg-white/[0.07] hairline text-apple-muted dark:text-apple-darkMuted"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProjectCard({ project, isWide = false, onSelect }: ProjectCardProps) {
  const accent = ACCENT_MAP[project.accent];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className={`group relative flex flex-col h-full p-5 sm:p-6 rounded-[28px] bg-white dark:bg-apple-darkSurface hairline shadow-card dark:shadow-darkCard hover:shadow-cardHover ${accent.ring} transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-apple-blue/40`}
    >
      <CardVisual project={project} isWide={isWide} />

      <div className="flex items-start justify-between gap-3 mt-5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.categories.map((cat) => (
              <span
                key={cat}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${accent.pill}`}
              >
                {cat}
              </span>
            ))}
            <span className="text-[11px] font-mono text-apple-muted dark:text-apple-darkMuted">
              {project.year}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-semibold tracking-tight leading-snug group-hover:text-apple-blue transition-colors">
            {project.title}
          </h3>
        </div>
        <div className="shrink-0 w-9 h-9 rounded-full bg-black/[0.04] dark:bg-white/[0.07] flex items-center justify-center group-hover:bg-apple-ink group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-apple-ink transition-colors">
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>

      {/* Explicit Tech Engi / Nashedi AI Problem → Built → Result Summary */}
      <div className="mt-4 space-y-2.5 text-[13px] leading-relaxed flex-1">
        <p className="text-apple-muted dark:text-apple-darkMuted line-clamp-2">
          <strong className="font-semibold text-apple-ink dark:text-white">Problem:</strong>{' '}
          {project.problem}
        </p>
        <p className="text-apple-muted dark:text-apple-darkMuted line-clamp-2">
          <strong className="font-semibold text-apple-ink dark:text-white">Result:</strong>{' '}
          {project.resultSummary}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-black/[0.06] dark:border-white/[0.07] flex items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 overflow-hidden max-h-[26px]">
          {project.techStack.slice(0, isWide ? 5 : 3).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-full text-[11px] bg-black/[0.04] dark:bg-white/[0.06] text-apple-muted dark:text-apple-darkMuted whitespace-nowrap"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > (isWide ? 5 : 3) && (
            <span className="px-2 py-0.5 rounded-full text-[11px] font-mono text-apple-muted dark:text-apple-darkMuted">
              +{project.techStack.length - (isWide ? 5 : 3)}
            </span>
          )}
        </div>
        <div className="text-right shrink-0">
          <span className={`text-sm font-semibold tabular-nums ${accent.metric}`}>
            {project.headlineMetric}
          </span>
          <span className="hidden sm:inline text-[11px] text-apple-muted dark:text-apple-darkMuted ml-1.5">
            {project.headlineMetricLabel}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
