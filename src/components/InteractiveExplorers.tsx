import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Cpu,
  Database,
  FileSpreadsheet,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Lock,
  ScanText,
  Search,
  Server,
  Shield,
  ShieldCheck,
  Wallet,
  RotateCcw,
} from 'lucide-react';
import { SMART_EXTRACT_SAMPLE, SOC2_CONTROLS } from '../data/portfolioData';

// ---------------------------------------------------------------------------
// 1. AWS Network & DevSecOps (SOC 2 Baseline) Interactive Explorer
// ---------------------------------------------------------------------------

const VPC_NODES = [
  {
    id: 'edge',
    label: 'Route 53 + CloudFront OAC',
    tier: 'Edge Perimeter',
    icon: Globe,
    file: 'terraform/edge_alb_waf.tf',
    detail:
      'HTTPS-only viewer policy (redirect-to-https) with Origin Access Control preventing direct public bypass to S3.',
  },
  {
    id: 'waf',
    label: 'AWS WAF v2 + Public ALB',
    tier: 'Public Subnets (AZ1 & AZ2)',
    icon: Shield,
    file: 'terraform/edge_alb_waf.tf',
    detail:
      'Web ACL blocks SQL injection (AWSManagedRulesSQLiRuleSet) and OWASP common exploits before terminating TLS at the ALB.',
  },
  {
    id: 'app',
    label: 'EC2 + Non-Root Docker API',
    tier: 'Private App Subnet',
    icon: Server,
    file: 'app/Dockerfile · terraform/compute_db.tf',
    detail:
      'No public IP assigned. Security group allows port 8000 strictly from ALB SG. Runs hardened multi-stage container as USER appuser.',
  },
  {
    id: 'db',
    label: 'RDS MySQL 8 (KMS)',
    tier: 'Isolated DB Subnet',
    icon: Database,
    file: 'terraform/compute_db.tf',
    detail:
      'Private isolated subnet with storage_encrypted = true (AWS KMS). Accepts port 3306 strictly from EC2 app security group.',
  },
  {
    id: 'ops',
    label: 'S3 Backups + CloudWatch',
    tier: 'Audit & Disaster Recovery',
    icon: Lock,
    file: 'terraform/iam_cloudwatch.tf',
    detail:
      'Scoped least-privilege IAM writes encrypted daily MySQL snapshots to AES-256 S3 (7d retention) and 30d audit logs + CPU/5XX alarms.',
  },
];

const GHA_STAGES = [
  {
    step: '01',
    title: 'Lint & Policy Scans',
    tools: ['Flake8', 'Bandit SAST', 'ShellCheck', 'terraform fmt', 'tfsec', 'Checkov'],
    detail:
      'Fails fast on syntax bugs, Python vulnerabilities, unsafe Bash scripts, or Terraform IAM/encryption misconfigurations before building.',
  },
  {
    step: '02',
    title: 'SonarQube Cloud Gate',
    tools: ['Static Analysis', 'OWASP Rules', 'Security Hotspots', 'Quality Gate'],
    detail:
      'Performs deep static code analysis tracking reliability, maintainability, vulnerabilities, and security hotspots across the codebase.',
  },
  {
    step: '03',
    title: 'Docker Build & /health',
    tools: ['Multi-Stage Build', 'Non-Root appuser', 'HTTP 200 Probe'],
    detail:
      'Builds the hardened container, launches it inside an isolated CI runner, verifies HTTP 200 OK on /health, and publishes tagged images.',
  },
  {
    step: '04',
    title: 'Keyless OIDC Plan',
    tools: ['GitHub OIDC', 'Short-Lived STS', 'terraform plan', 'No Auto-Apply'],
    detail:
      'Authenticates to AWS with zero long-lived access keys and runs a dry-run terraform plan to validate the resource dependency graph.',
  },
];

export function Soc2Explorer() {
  const [tab, setTab] = useState<'topology' | 'controls' | 'pipeline'>('topology');
  const [selectedNode, setSelectedNode] = useState(VPC_NODES[0]);
  const [selectedStage, setSelectedStage] = useState(0);
  const [search, setSearch] = useState('');

  const filteredControls = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SOC2_CONTROLS;
    return SOC2_CONTROLS.filter(
      (c) =>
        c.principle.toLowerCase().includes(q) ||
        c.criteria.toLowerCase().includes(q) ||
        c.mechanism.toLowerCase().includes(q) ||
        c.fileRef.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div className="rounded-2xl hairline bg-apple-bg/70 dark:bg-white/[0.03] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-black/[0.06] dark:border-white/[0.08] bg-white/60 dark:bg-white/[0.02]">
        <div className="flex items-center gap-1 p-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.07]">
          {[
            { id: 'topology', label: 'VPC Flow' },
            { id: 'controls', label: 'SOC 2 Matrix (12)' },
            { id: 'pipeline', label: 'OIDC CI/CD' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id as 'topology' | 'controls' | 'pipeline')}
              className={`relative px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                tab === item.id
                  ? 'text-apple-ink dark:text-white'
                  : 'text-apple-muted dark:text-apple-darkMuted hover:text-apple-ink dark:hover:text-white'
              }`}
            >
              {tab === item.id && (
                <motion.span
                  layoutId="soc2-tab"
                  transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  className="absolute inset-0 rounded-full bg-white dark:bg-white/15 shadow-sm"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          ))}
        </div>
        <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
          Interactive Explorer · Grounded in Repo HCL
        </span>
      </div>

      <div className="p-4 sm:p-5">
        {tab === 'topology' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
              {VPC_NODES.map((node, idx) => {
                const Icon = node.icon;
                const active = selectedNode.id === node.id;
                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    className={`group text-left p-3 rounded-2xl border transition-all ${
                      active
                        ? 'bg-white dark:bg-apple-darkElevated border-emerald-500/50 shadow-card ring-1 ring-emerald-500/20'
                        : 'bg-white/60 dark:bg-white/[0.03] border-black/[0.06] dark:border-white/[0.07] hover:bg-white dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                          active
                            ? 'bg-emerald-500 text-white'
                            : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-mono text-apple-muted dark:text-apple-darkMuted">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="text-xs font-semibold leading-snug">{node.label}</p>
                    <p className="text-[10px] text-apple-muted dark:text-apple-darkMuted mt-1">
                      {node.tier}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-apple-darkElevated hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <h4 className="text-sm font-semibold">{selectedNode.label}</h4>
                  <span className="text-[11px] text-apple-muted dark:text-apple-darkMuted">
                    · {selectedNode.tier}
                  </span>
                </div>
                <p className="text-xs text-apple-muted dark:text-apple-darkMuted leading-relaxed max-w-2xl">
                  {selectedNode.detail}
                </p>
              </div>
              <code className="text-[11px] font-mono px-3 py-1.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-emerald-700 dark:text-emerald-300 shrink-0 self-start sm:self-center">
                {selectedNode.file}
              </code>
            </div>
          </div>
        )}

        {tab === 'controls' && (
          <div className="space-y-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-apple-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter by SOC 2 criteria (e.g. CC6.6, WAF, KMS, IAM)..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white dark:bg-apple-darkElevated hairline focus:outline-none focus:ring-2 focus:ring-emerald-500/35"
              />
            </div>
            <div className="max-h-72 overflow-y-auto rounded-2xl hairline bg-white dark:bg-apple-darkElevated divide-y divide-black/[0.06] dark:divide-white/[0.06]">
              {filteredControls.map((ctrl) => (
                <div key={ctrl.id} className="p-3.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <div className="sm:w-52 shrink-0">
                    <p className="text-xs font-semibold">{ctrl.principle}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-mono rounded-full bg-emerald-500/12 text-emerald-700 dark:text-emerald-300">
                      {ctrl.criteria}
                    </span>
                  </div>
                  <p className="text-xs text-apple-muted dark:text-apple-darkMuted flex-1">
                    {ctrl.mechanism}
                  </p>
                  <code className="text-[10px] font-mono text-apple-muted dark:text-apple-darkMuted bg-black/[0.04] dark:bg-white/[0.06] px-2 py-1 rounded-lg shrink-0 self-start sm:self-center">
                    {ctrl.fileRef}
                  </code>
                </div>
              ))}
              {filteredControls.length === 0 && (
                <p className="p-4 text-xs text-center text-apple-muted">
                  No controls match "{search}".
                </p>
              )}
            </div>
          </div>
        )}

        {tab === 'pipeline' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {GHA_STAGES.map((stage, i) => {
                const active = selectedStage === i;
                return (
                  <button
                    key={stage.step}
                    onClick={() => setSelectedStage(i)}
                    className={`p-3 rounded-2xl text-left border transition-all ${
                      active
                        ? 'bg-white dark:bg-apple-darkElevated border-emerald-500/50 shadow-card'
                        : 'bg-white/60 dark:bg-white/[0.03] border-black/[0.06] dark:border-white/[0.07] hover:bg-white dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                        STAGE {stage.step}
                      </span>
                      <GitBranch className="w-3.5 h-3.5 text-apple-muted" />
                    </div>
                    <p className="text-xs font-semibold">{stage.title}</p>
                  </button>
                );
              })}
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-apple-darkElevated hairline space-y-2.5">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <h4 className="text-sm font-semibold">{GHA_STAGES[selectedStage].title}</h4>
              </div>
              <p className="text-xs text-apple-muted dark:text-apple-darkMuted leading-relaxed">
                {GHA_STAGES[selectedStage].detail}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {GHA_STAGES[selectedStage].tools.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/15"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. SmartExtract AI Document Intelligence Interactive Lab
// ---------------------------------------------------------------------------

function levenshtein<T>(a: T[], b: T[]): number {
  if (a.length < b.length) return levenshtein(b, a);
  if (b.length === 0) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 0; i < a.length; i++) {
    const curr = [i + 1];
    for (let j = 0; j < b.length; j++) {
      const ins = prev[j + 1] + 1;
      const del = curr[j] + 1;
      const sub = prev[j] + (a[i] === b[j] ? 0 : 1);
      curr.push(Math.min(ins, del, sub));
    }
    prev = curr;
  }
  return prev[prev.length - 1];
}

const OCR_STEPS = [
  {
    name: '1. Ingest PDF / Scan',
    module: 'preprocessor.py',
    desc: 'Converts PDF pages at 300 DPI via pypdfium2 (with pdfplumber fallback) or loads scans through OpenCV/PIL.',
  },
  {
    name: '2. 7-Step OpenCV Clean',
    module: 'preprocessor.py',
    desc: 'Resize → shadow removal → Hough-line deskew → denoising → contrast enhancement → sharpen → optional binarization.',
  },
  {
    name: '3. Hybrid OCR Routing',
    module: 'ocr_engine.py',
    desc: 'EasyOCR handles printed text across 6 languages (EN, ML, HI, TA, KN, TE); Microsoft TrOCR decodes handwriting.',
  },
  {
    name: '4. SQLite Memory',
    module: 'smartextract.db',
    desc: 'Stores corrections, batch history, confidence scores, and a custom learned dictionary for recurring domain terms.',
  },
  {
    name: '5. Structured Export',
    module: 'exporter.py',
    desc: 'Exports clean structured tables & text into Excel (.xlsx), Word (.docx), PDF, CSV, and JSON formats.',
  },
];

const SUPPORTED_LANGS = ['English', 'Malayalam', 'Hindi', 'Tamil', 'Kannada', 'Telugu'];

export function SmartExtractExplorer() {
  const [tab, setTab] = useState<'evaluator' | 'pipeline'>('evaluator');
  const [groundTruth, setGroundTruth] = useState(SMART_EXTRACT_SAMPLE.groundTruth);
  const [ocrOutput, setOcrOutput] = useState(SMART_EXTRACT_SAMPLE.ocrOutput);
  const [activeStep, setActiveStep] = useState(2);

  const metrics = useMemo(() => {
    const hypChars = Array.from(ocrOutput.replace(/\s+/g, ''));
    const refChars = Array.from(groundTruth.replace(/\s+/g, ''));
    const charDist = levenshtein(hypChars, refChars);
    const cer = charDist / Math.max(1, refChars.length);

    const hypWords = ocrOutput.trim().split(/\s+/).filter(Boolean);
    const refWords = groundTruth.trim().split(/\s+/).filter(Boolean);
    const wordDist = levenshtein(hypWords, refWords);
    const wer = wordDist / Math.max(1, refWords.length);

    return {
      cer: (cer * 100).toFixed(2),
      charAcc: Math.max(0, (1 - cer) * 100).toFixed(2),
      wer: (wer * 100).toFixed(2),
      wordAcc: Math.max(0, (1 - wer) * 100).toFixed(2),
      charDist,
      wordDist,
    };
  }, [groundTruth, ocrOutput]);

  return (
    <div className="rounded-2xl hairline bg-apple-bg/70 dark:bg-white/[0.03] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-black/[0.06] dark:border-white/[0.08] bg-white/60 dark:bg-white/[0.02]">
        <div className="flex items-center gap-1 p-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.07]">
          {[
            { id: 'evaluator', label: 'Live CER / WER Lab' },
            { id: 'pipeline', label: 'Hybrid OCR Pipeline' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id as 'evaluator' | 'pipeline')}
              className={`relative px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                tab === item.id
                  ? 'text-apple-ink dark:text-white'
                  : 'text-apple-muted dark:text-apple-darkMuted hover:text-apple-ink dark:hover:text-white'
              }`}
            >
              {tab === item.id && (
                <motion.span
                  layoutId="smart-tab"
                  transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  className="absolute inset-0 rounded-full bg-white dark:bg-white/15 shadow-sm"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          ))}
        </div>
        <span className="text-[11px] font-mono text-violet-700 dark:text-violet-300 bg-violet-500/10 px-2.5 py-0.5 rounded-full border border-violet-500/20">
          Preloaded from test_accuracy_metrics.py
        </span>
      </div>

      <div className="p-4 sm:p-5">
        {tab === 'evaluator' ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 rounded-2xl bg-white dark:bg-apple-darkElevated hairline">
                <p className="text-[10px] font-medium uppercase tracking-wider text-apple-muted dark:text-apple-darkMuted">
                  CER (Error)
                </p>
                <p className="text-xl font-semibold tabular-nums text-violet-600 dark:text-violet-400 mt-0.5">
                  {metrics.cer}%
                </p>
                <p className="text-[10px] text-apple-muted font-mono">
                  edit dist: {metrics.charDist}
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-white dark:bg-apple-darkElevated hairline">
                <p className="text-[10px] font-medium uppercase tracking-wider text-apple-muted dark:text-apple-darkMuted">
                  Char Accuracy
                </p>
                <p className="text-xl font-semibold tabular-nums text-emerald-600 dark:text-emerald-400 mt-0.5">
                  {metrics.charAcc}%
                </p>
                <p className="text-[10px] text-apple-muted">1 − CER</p>
              </div>
              <div className="p-3 rounded-2xl bg-white dark:bg-apple-darkElevated hairline">
                <p className="text-[10px] font-medium uppercase tracking-wider text-apple-muted dark:text-apple-darkMuted">
                  WER (Error)
                </p>
                <p className="text-xl font-semibold tabular-nums text-amber-600 dark:text-amber-400 mt-0.5">
                  {metrics.wer}%
                </p>
                <p className="text-[10px] text-apple-muted font-mono">
                  word dist: {metrics.wordDist}
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-white dark:bg-apple-darkElevated hairline">
                <p className="text-[10px] font-medium uppercase tracking-wider text-apple-muted dark:text-apple-darkMuted">
                  Word Accuracy
                </p>
                <p className="text-xl font-semibold tabular-nums text-apple-blue mt-0.5">
                  {metrics.wordAcc}%
                </p>
                <p className="text-[10px] text-apple-muted">1 − WER</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-apple-muted dark:text-apple-darkMuted">
                  Reference Ground Truth (editable)
                </label>
                <textarea
                  value={groundTruth}
                  onChange={(e) => setGroundTruth(e.target.value)}
                  rows={3}
                  className="w-full p-3 text-xs font-mono rounded-xl bg-white dark:bg-apple-darkElevated hairline focus:outline-none focus:ring-2 focus:ring-violet-500/35 resize-none"
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-medium text-apple-muted dark:text-apple-darkMuted">
                    TrOCR Sample Output (editable)
                  </label>
                  <button
                    onClick={() => {
                      setGroundTruth(SMART_EXTRACT_SAMPLE.groundTruth);
                      setOcrOutput(SMART_EXTRACT_SAMPLE.ocrOutput);
                    }}
                    className="inline-flex items-center gap-1 text-[10px] font-medium text-violet-600 dark:text-violet-400 hover:underline"
                  >
                    <RotateCcw className="w-3 h-3" /> Reset sample
                  </button>
                </div>
                <textarea
                  value={ocrOutput}
                  onChange={(e) => setOcrOutput(e.target.value)}
                  rows={3}
                  className="w-full p-3 text-xs font-mono rounded-xl bg-white dark:bg-apple-darkElevated hairline focus:outline-none focus:ring-2 focus:ring-violet-500/35 resize-none"
                />
              </div>
            </div>
            <p className="text-[11px] text-apple-muted dark:text-apple-darkMuted">
              Runs the exact Levenshtein distance formula from{' '}
              <code className="font-mono">test_accuracy_metrics.py</code> live in your browser on
              the repository's sample handwritten-letter test run.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
              {OCR_STEPS.map((s, idx) => (
                <button
                  key={s.name}
                  onClick={() => setActiveStep(idx)}
                  className={`p-3 rounded-2xl text-left border transition-all ${
                    activeStep === idx
                      ? 'bg-white dark:bg-apple-darkElevated border-violet-500/50 shadow-card'
                      : 'bg-white/60 dark:bg-white/[0.03] border-black/[0.06] dark:border-white/[0.07] hover:bg-white dark:hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="w-7 h-7 rounded-lg bg-violet-500/12 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-2">
                    {idx === 0 && <ScanText className="w-4 h-4" />}
                    {idx === 1 && <Layers className="w-4 h-4" />}
                    {idx === 2 && <Cpu className="w-4 h-4" />}
                    {idx === 3 && <Database className="w-4 h-4" />}
                    {idx === 4 && <FileSpreadsheet className="w-4 h-4" />}
                  </div>
                  <p className="text-xs font-semibold leading-snug">{s.name}</p>
                  <p className="text-[10px] font-mono text-apple-muted mt-1">{s.module}</p>
                </button>
              ))}
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-apple-darkElevated hairline space-y-2.5">
              <p className="text-xs leading-relaxed text-apple-muted dark:text-apple-darkMuted">
                <strong className="text-apple-ink dark:text-white">
                  {OCR_STEPS[activeStep].name}:
                </strong>{' '}
                {OCR_STEPS[activeStep].desc}
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] uppercase tracking-wider text-apple-muted mr-1">
                  Languages:
                </span>
                {SUPPORTED_LANGS.map((lang) => (
                  <span
                    key={lang}
                    className="px-2 py-0.5 rounded-full text-[11px] bg-violet-500/10 text-violet-700 dark:text-violet-300"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. Decentralized NFT Marketplace & SIWE Auth Interactive Explorer
// ---------------------------------------------------------------------------

const AUCTION_STEPS = [
  {
    phase: '01 · Mint & Pin',
    actor: 'Creator Wallet',
    state: 'METADATA_PINNED',
    desc: 'Uploads asset media & immutable JSON metadata to IPFS via Pinata; mints ERC-721 token pointing to content-addressed URI.',
  },
  {
    phase: '02 · Escrow List',
    actor: 'Solidity Contract',
    state: 'AUCTION_OPEN',
    desc: 'Locks NFT ownership inside the English auction escrow contract with reserve price and closing deadline enforced on-chain.',
  },
  {
    phase: '03 · Competitive Bid',
    actor: 'Bidder via MetaMask',
    state: 'HIGHEST_BID_LOCKED',
    desc: 'Validates bid > current highest; escrows ETH on-chain and refunds the previously outbid address safely via pull/release rules.',
  },
  {
    phase: '04 · Atomic Settle',
    actor: 'Escrow Finalization',
    state: 'SETTLED_ON_CHAIN',
    desc: 'Transfers ERC-721 NFT to winning bidder and releases escrowed funds to creator atomically once the auction window expires.',
  },
];

const SIWE_STEPS = [
  {
    phase: '01 · Connect Wallet',
    actor: 'Client + MetaMask',
    state: 'WALLET_READY',
    desc: 'Requests active Ethereum account address via ethers.js v6 BrowserProvider — no username, email, or password required.',
  },
  {
    phase: '02 · Issue Nonce',
    actor: 'Auth Verifier',
    state: 'CHALLENGE_ISSUED',
    desc: 'Generates a single-use cryptographic nonce and EIP-4361 Sign-In with Ethereum message bound to domain and timestamp.',
  },
  {
    phase: '03 · Sign Message',
    actor: 'Private Key (Local)',
    state: 'SIGNATURE_CREATED',
    desc: 'User signs the human-readable SIWE statement locally inside MetaMask. Private keys never leave the wallet.',
  },
  {
    phase: '04 · Verify Session',
    actor: 'Signature Recovery',
    state: 'AUTHENTICATED',
    desc: 'Recovers signer address from the ECDSA signature, matches the active nonce, and activates a passwordless session.',
  },
];

export function Web3Explorer() {
  const [mode, setMode] = useState<'auction' | 'siwe'>('auction');
  const [stepIndex, setStepIndex] = useState(0);
  const steps = mode === 'auction' ? AUCTION_STEPS : SIWE_STEPS;
  const active = steps[stepIndex];

  return (
    <div className="rounded-2xl hairline bg-apple-bg/70 dark:bg-white/[0.03] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-black/[0.06] dark:border-white/[0.08] bg-white/60 dark:bg-white/[0.02]">
        <div className="flex items-center gap-1 p-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.07]">
          {[
            { id: 'auction', label: 'ERC-721 Escrow Flow' },
            { id: 'siwe', label: 'SIWE Auth Flow' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setMode(item.id as 'auction' | 'siwe');
                setStepIndex(0);
              }}
              className={`relative px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                mode === item.id
                  ? 'text-apple-ink dark:text-white'
                  : 'text-apple-muted dark:text-apple-darkMuted hover:text-apple-ink dark:hover:text-white'
              }`}
            >
              {mode === item.id && (
                <motion.span
                  layoutId="web3-tab"
                  transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  className="absolute inset-0 rounded-full bg-white dark:bg-white/15 shadow-sm"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          ))}
        </div>
        <span className="text-[11px] font-mono text-amber-700 dark:text-amber-300 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
          Interactive State Machine
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {steps.map((s, idx) => {
            const isActive = idx === stepIndex;
            const isPast = idx < stepIndex;
            return (
              <button
                key={s.phase}
                onClick={() => setStepIndex(idx)}
                className={`p-3 rounded-2xl text-left border transition-all ${
                  isActive
                    ? 'bg-white dark:bg-apple-darkElevated border-amber-500/50 shadow-card'
                    : isPast
                      ? 'bg-amber-500/[0.06] border-amber-500/25'
                      : 'bg-white/60 dark:bg-white/[0.03] border-black/[0.06] dark:border-white/[0.07]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-7 h-7 rounded-lg bg-amber-500/12 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    {mode === 'auction' ? (
                      <ShieldCheck className="w-3.5 h-3.5" />
                    ) : idx % 2 === 0 ? (
                      <Wallet className="w-3.5 h-3.5" />
                    ) : (
                      <KeyRound className="w-3.5 h-3.5" />
                    )}
                  </div>
                  {isPast && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                </div>
                <p className="text-xs font-semibold">{s.phase}</p>
                <p className="text-[10px] text-apple-muted mt-0.5">{s.actor}</p>
              </button>
            );
          })}
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-apple-darkElevated hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-[10px] font-mono rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300">
                {active.state}
              </span>
              <span className="text-xs font-medium text-apple-muted dark:text-apple-darkMuted">
                {active.actor}
              </span>
            </div>
            <p className="text-xs text-apple-muted dark:text-apple-darkMuted leading-relaxed max-w-xl">
              {active.desc}
            </p>
          </div>
          <button
            onClick={() => setStepIndex((prev) => (prev + 1) % steps.length)}
            className="px-3.5 py-2 rounded-full text-xs font-medium bg-apple-ink text-white dark:bg-white dark:text-apple-ink hover:opacity-90 transition-opacity shrink-0 self-start sm:self-center"
          >
            {stepIndex < steps.length - 1 ? 'Next Step →' : 'Restart Flow'}
          </button>
        </div>
      </div>
    </div>
  );
}
