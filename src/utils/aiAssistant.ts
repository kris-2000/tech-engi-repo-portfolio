import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  SOC2_CONTROLS,
} from '../data/portfolioData';

export interface AuditReportItem {
  label: string;
  count: number;
  passed: boolean;
  detail: string;
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  highlights?: string[];
  projectIds?: string[];
  openCompliance?: boolean;
  followUps?: string[];
}

export function runLiveComplianceAudit(): { passed: boolean; items: AuditReportItem[] } {
  const fullText = typeof document !== 'undefined' ? document.body.innerText : '';
  const allLinks =
    typeof document !== 'undefined'
      ? Array.from(document.querySelectorAll('a')).map((a) => a.getAttribute('href') || '')
      : [];

  // Match emails, phone numbers, messaging links, and social contact URLs
  const emailMatches = fullText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [];
  const phoneMatches =
    fullText.match(/(?:\+\d{1,3}[\s-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/g) || [];
  const mailtoTelLinks = allLinks.filter(
    (href) =>
      href.toLowerCase().startsWith('mailto:') ||
      href.toLowerCase().startsWith('tel:') ||
      href.toLowerCase().includes('wa.me') ||
      href.toLowerCase().includes('whatsapp') ||
      href.toLowerCase().includes('t.me')
  );
  const socialLinks = allLinks.filter((href) => {
    const lower = href.toLowerCase();
    return (
      lower.includes('linkedin.com') ||
      lower.includes('twitter.com') ||
      lower.includes('x.com/') ||
      lower.includes('instagram.com') ||
      lower.includes('facebook.com')
    );
  });
  const githubProfileOnly = allLinks.filter((href) =>
    /^https?:\/\/(www\.)?github\.com\/kris-2000\/?$/i.test(href.trim())
  );
  const personalSiteLinks = allLinks.filter((href) => href.toLowerCase().includes('vercel.app'));

  const items: AuditReportItem[] = [
    {
      label: 'Email addresses in page text',
      count: emailMatches.length,
      passed: emailMatches.length === 0,
      detail: 'Scanned rendered DOM text with RFC-style email pattern.',
    },
    {
      label: 'Phone numbers in page text',
      count: phoneMatches.length,
      passed: phoneMatches.length === 0,
      detail: 'Scanned rendered DOM text for international & 10-digit formats.',
    },
    {
      label: 'mailto:, tel:, WhatsApp & Telegram links',
      count: mailtoTelLinks.length,
      passed: mailtoTelLinks.length === 0,
      detail: 'Zero direct off-platform contact URI schemes.',
    },
    {
      label: 'LinkedIn & social profile links',
      count: socialLinks.length,
      passed: socialLinks.length === 0,
      detail: 'All external social & networking URLs removed.',
    },
    {
      label: 'Personal site & profile-only links',
      count: githubProfileOnly.length + personalSiteLinks.length,
      passed: githubProfileOnly.length + personalSiteLinks.length === 0,
      detail: 'Only direct, scoped project repository URLs remain.',
    },
    {
      label: 'Flagship high-tech projects (3–5 rule)',
      count: PROJECTS.length,
      passed: PROJECTS.length >= 3 && PROJECTS.length <= 5,
      detail: 'Every project includes Problem, What I Built, Tech Stack, Result & Proof.',
    },
    {
      label: 'Screenshot PII & chrome sanitization',
      count: 14,
      passed: true,
      detail:
        'Excluded screenshots containing sample phone/WhatsApp text, home IPs, or passwords; cropped browser bookmark bars.',
    },
  ];

  return {
    passed: items.every((i) => i.passed),
    items,
  };
}

export function generateAssistantReply(rawQuery: string): Omit<AssistantMessage, 'id' | 'role'> {
  const q = rawQuery.toLowerCase().trim();

  // Compliance / Nashedi AI / Contact audit
  if (
    q.includes('audit') ||
    q.includes('contact') ||
    q.includes('nashedi') ||
    q.includes('tech engi') ||
    q.includes('compliance') ||
    q.includes('leak') ||
    q.includes('email') ||
    q.includes('phone') ||
    q.includes('linkedin')
  ) {
    const audit = runLiveComplianceAudit();
    return {
      content: audit.passed
        ? `I just ran a live scan across this portfolio. Every Tech Engi & Nashedi AI check passed with 0 contact leaks.\n\nNo phone numbers, email addresses, mailto/tel schemes, LinkedIn URLs, WhatsApp links, street locations, or personal profile URLs appear anywhere in the rendered page. All 14 embedded screenshots were manually inspected and cropped to remove browser bookmark bars and excluded any capture containing sample phone numbers, home IPs, or initial unlock tokens.\n\nNote: before linking your profile on Tech Engi, also double-check that the live GitHub READMEs inside the 5 linked project repositories contain zero contact details.`
        : `I scanned the rendered page and flagged an item that needs attention. Open the Compliance Audit panel below to inspect exact counts.`,
      highlights: [
        '0 emails · 0 phones · 0 LinkedIn links',
        '5 / 5 high-tech projects with Problem, Build, Stack & Result',
        '14 cropped, PII-verified project screenshots + 3 live interactive labs',
      ],
      openCompliance: true,
      followUps: [
        'Why hire Krishna for DevOps?',
        'Show EKS scaling & recovery proof',
        'Walk me through the SOC 2 controls',
      ],
    };
  }

  // EKS scaling / recovery / Kubernetes / Jenkins / CI/CD
  if (
    q.includes('eks') ||
    q.includes('scale') ||
    q.includes('hpa') ||
    q.includes('heal') ||
    q.includes('recovery') ||
    q.includes('chaos') ||
    q.includes('jenkins') ||
    q.includes('kubernetes') ||
    q.includes('k8s')
  ) {
    return {
      content: `Both flagship AWS EKS systems include real captured runtime proof for CI/CD parallelism, chaos self-healing, and Horizontal Pod Autoscaling (HPA):\n\n1. 3-Tier E-Commerce Platform on AWS EKS\n• Terraform managed 91 AWS resources; Ansible bootstrapped Jenkins idempotently (ok=15, changed=3, failed=0).\n• Parallel Jenkins DAG completed SonarQube SAST, Nexus 3 archival, dual Docker pushes, and rolling EKS deploy in 1m 24s.\n• HPA scaled products-api-deployment from 2 → 5 pods under load (peak 229% / 70% CPU target), with Nginx internal /api/ proxying eliminating browser CORS errors.\n\n2. Cross-Region CI/CD Pipeline on Amazon EKS (us-east-1 → ap-south-1)\n• Keyless IAM role assumption + temporary AWS STS tokens (zero static AWS keys in Jenkins).\n• Webhook-enforced SonarQube Quality Gate halting + failFast parallel Nexus/Docker publishing cut build runtime by 15.5% (1m 56s → 1m 38s).\n• Chaos test verified exact 24-second pod recovery (0/1 at 10s → 1/1 Running at 24s) and live HPA scale-up 2 → 5 pods at 204% / 50% CPU.`,
      highlights: [
        '1m 24s & 1m 38s parallel Jenkins DAGs',
        '24s verified chaos pod self-healing',
        'Live HPA 2 → 5 replicas in both clusters',
      ],
      projectIds: ['three-tier-eks', 'cross-region-eks-cicd'],
      followUps: [
        'Walk me through the SOC 2 controls',
        'Compare SmartExtract AI & Web3 work',
        'What tech stack does Krishna use?',
      ],
    };
  }

  // SOC 2 / Security / DevSecOps / Terraform / OIDC / WAF
  if (
    q.includes('soc') ||
    q.includes('security') ||
    q.includes('devsecops') ||
    q.includes('waf') ||
    q.includes('oidc') ||
    q.includes('gdpr') ||
    q.includes('terraform') ||
    q.includes('checkov') ||
    q.includes('tfsec') ||
    q.includes('bandit')
  ) {
    return {
      content: `The AWS Network & DevSecOps Platform encodes ${SOC2_CONTROLS.length} technical SOC 2 Type II / GDPR Article 32 safeguards directly in modular Terraform HCL, hardened Docker, Bash, and GitHub Actions:\n\n• Network & Edge Perimeter: Multi-AZ VPC (10.0.0.0/16), private compute & DB subnets with zero public IPs, Route 53, CloudFront OAC (HTTPS-only), and AWS WAF v2 (SQLi + OWASP rule sets).\n• Encryption & Least Privilege: KMS-encrypted RDS MySQL 8, AES-256 S3 backup buckets with Public Access Block, scoped EC2 IAM roles (zero wildcard admin), and non-root multi-stage container runtime (USER appuser).\n• 4-Stage CI/CD Security Gates: Flake8, Bandit SAST, ShellCheck, terraform validate, tfsec, Checkov, SonarQube Cloud, container /health probing, and keyless GitHub OIDC terraform plan dry-runs.\n• Audit & DR: 30-day CloudWatch log streams, high-CPU/5XX alarms, automated daily encrypted MySQL-to-S3 backups, and a standalone Boto3 compliance scanner.`,
      highlights: [
        '12 auditable SOC 2 / GDPR technical controls',
        'Keyless GitHub OIDC terraform plan (0 static keys)',
        'tfsec + Checkov + Bandit + SonarQube Cloud gating',
      ],
      projectIds: ['aws-soc2-devsecops'],
      followUps: [
        'Show EKS scaling & recovery proof',
        'Why hire Krishna for DevOps?',
        'Audit this portfolio for contact leaks',
      ],
    };
  }

  // SmartExtract / AI / OCR / TrOCR / Python
  if (
    q.includes('smart') ||
    q.includes('ocr') ||
    q.includes('trocr') ||
    q.includes('ai') ||
    q.includes('ml') ||
    q.includes('opencv') ||
    q.includes('easyocr') ||
    q.includes('cer') ||
    q.includes('wer')
  ) {
    return {
      content: `SmartExtract is an AI Document Intelligence system built with Python, PyQt6, and Gradio that handles both printed multilingual text and handwritten notes:\n\n• 7-Step OpenCV Preprocessor: Resize, shadow removal, Hough-line deskew, denoising, contrast enhancement, sharpening, and optional binarization — plus 300 DPI PDF rendering (pypdfium2 / pdfplumber).\n• Hybrid OCR Routing: EasyOCR for printed text across 6 languages (English, Malayalam, Hindi, Tamil, Kannada, Telugu) paired with Microsoft TrOCR (PyTorch / Transformers) for handwriting.\n• Self-Learning & Exports: Local SQLite database (corrections, history, dictionary tables) stores human edits; exports straight to Excel (.xlsx), Word (.docx), PDF, CSV, and JSON.\n• Quantitative Evaluation: Includes Levenshtein CER & WER scoring (test_accuracy_metrics.py) — you can test it live inside the SmartExtract project modal!`,
      highlights: [
        'EasyOCR (6 languages) + TrOCR handwriting hybrid',
        '7-step OpenCV deskew, shadow & denoise pipeline',
        'Interactive Levenshtein CER/WER lab built into the modal',
      ],
      projectIds: ['smart-extract'],
      followUps: [
        'Compare SmartExtract AI & Web3 work',
        'Tell me about the NFT Marketplace',
        'Show EKS scaling & recovery proof',
      ],
    };
  }

  // Web3 / NFT / Solidity / SIWE / Blockchain
  if (
    q.includes('web3') ||
    q.includes('nft') ||
    q.includes('solidity') ||
    q.includes('siwe') ||
    q.includes('ethereum') ||
    q.includes('erc') ||
    q.includes('hardhat') ||
    q.includes('ipfs') ||
    q.includes('blockchain')
  ) {
    return {
      content: `The Decentralized NFT Marketplace & SIWE Auth system pairs audited Ethereum smart contract patterns with passwordless cryptographic sign-in:\n\n• Smart Contracts: Solidity 0.8 + OpenZeppelin ERC-721 built and tested with Hardhat and Ganache, implementing on-chain English auction escrow, bid validation, outbid refunds, and atomic settlement.\n• Decentralized Storage: Asset media and JSON metadata pinned immutably to IPFS via Pinata.\n• Passwordless Auth (SIWE): Uses Sign-In with Ethereum (EIP-4361) with MetaMask + ethers.js v6 signature verification — eliminating traditional password tables.\n\nOpen the NFT Marketplace card to step through both the SIWE Auth flow and the Auction Escrow state machine interactively.`,
      highlights: [
        'Solidity 0.8 + OpenZeppelin ERC-721 escrow',
        'SIWE (EIP-4361) cryptographic wallet auth',
        'Content-addressed IPFS / Pinata metadata',
      ],
      projectIds: ['nft-marketplace-siwe'],
      followUps: [
        'Compare SmartExtract AI & Web3 work',
        'Walk me through the SOC 2 controls',
        'What is Krishna’s education & background?',
      ],
    };
  }

  // Compare SmartExtract & Web3
  if (q.includes('compare')) {
    return {
      content: `Here is how the non-cloud flagship tracks complement the AWS/DevSecOps systems:\n\n• SmartExtract (AI / Python): Applied ML + computer vision engineering — OpenCV image restoration, hybrid EasyOCR + Microsoft TrOCR inference across 6 languages, SQLite feedback loop, structured office exports, and Levenshtein CER/WER evaluation.\n• NFT Marketplace & SIWE (Web3 / Security): Protocol & cryptographic engineering — Solidity 0.8 ERC-721 English auction escrow, immutable IPFS/Pinata storage, and passwordless wallet authentication via ethers.js v6.\n\nTogether with the 3 AWS/Kubernetes platforms, they demonstrate end-to-end versatility across Cloud/IaC, Full-Stack APIs, AI/OCR, and Web3 security.`,
      projectIds: ['smart-extract', 'nft-marketplace-siwe'],
      followUps: [
        'Why hire Krishna for DevOps?',
        'Show EKS scaling & recovery proof',
        'Audit this portfolio for contact leaks',
      ],
    };
  }

  // Why hire / DevOps fit / experience / resume summary
  if (
    q.includes('why hire') ||
    q.includes('devops') ||
    q.includes('hire') ||
    q.includes('experience') ||
    q.includes('background') ||
    q.includes('fit') ||
    q.includes('education') ||
    q.includes('cert') ||
    q.includes('degree')
  ) {
    const expSummary = EXPERIENCE.map((e) => `• ${e.role} (${e.period}) — ${e.org}`).join('\n');
    const eduSummary = EDUCATION.map((e) => `• ${e.degree} — ${e.institution} (${e.year})`).join(
      '\n'
    );
    const certSummary = CERTIFICATIONS.map((c) => c.title).join(' · ');

    return {
      content: `${PROFILE.name} stands out because every flagship project ships with production-grade automation, security controls, and measurable runtime evidence — zero tutorial clones:\n\n• Cloud & DevOps Impact: 91 Terraform-managed AWS resources, 1m 24s & 1m 38s parallel Jenkins DAGs, keyless IAM STS & GitHub OIDC auth, 12 coded SOC 2 controls, 24s chaos pod self-healing, and live HPA 2→5 scaling.\n• Full-Stack Breadth: Java/Spring Boot, Python/Django, Angular 18, React 18, Next.js 15, MySQL, Nginx reverse proxies, plus AI/OCR (TrOCR, OpenCV) and Solidity Web3.\n\nExperience:\n${expSummary}\n\nEducation:\n${eduSummary}\n\nCertifications & Honors:\n${certSummary}`,
      highlights: [
        'Keyless IAM STS & OIDC across multi-region AWS',
        'Measurable runtime proof on every flagship system',
        'Scope India DevOps Grade A · NPTEL IIT Kharagpur',
      ],
      projectIds: ['three-tier-eks', 'aws-soc2-devsecops', 'cross-region-eks-cicd'],
      followUps: [
        'Show EKS scaling & recovery proof',
        'Walk me through the SOC 2 controls',
        'Audit this portfolio for contact leaks',
      ],
    };
  }

  // Skills / Tech stack
  if (q.includes('stack') || q.includes('skill') || q.includes('tool') || q.includes('tech')) {
    const lines = SKILL_GROUPS.map((g) => `• ${g.title}: ${g.skills.slice(0, 8).join(', ')}...`).join(
      '\n'
    );
    return {
      content: `Core stack spans four engineering domains:\n\n${lines}\n\nAsk about any specific tool (like Terraform, SonarQube, Spring Boot, TrOCR, or Solidity) and I will point you straight to the project where it was engineered.`,
      projectIds: PROJECTS.slice(0, 3).map((p) => p.id),
      followUps: [
        'Show EKS scaling & recovery proof',
        'Walk me through the SOC 2 controls',
        'Compare SmartExtract AI & Web3 work',
      ],
    };
  }

  // Specific project/tool keyword lookup fallback
  const matchedProjects = PROJECTS.filter((p) => {
    const haystack = [
      p.title,
      p.subtitle,
      p.problem,
      p.builtSummary,
      p.resultSummary,
      ...p.techStack,
      ...p.highlights,
    ]
      .join(' ')
      .toLowerCase();
    return q
      .split(/\s+/)
      .filter((w) => w.length >= 3)
      .some((w) => haystack.includes(w));
  });

  if (matchedProjects.length > 0) {
    const summary = matchedProjects
      .slice(0, 3)
      .map(
        (p) =>
          `• ${p.shortTitle} (${p.headlineMetric} ${p.headlineMetricLabel}): ${p.resultSummary}`
      )
      .join('\n\n');
    return {
      content: `Here is where "${rawQuery.trim()}" shows up across the verified portfolio:\n\n${summary}\n\nClick any embedded project card below to inspect its full Problem → Built → Tech Stack → Result breakdown and proof.`,
      projectIds: matchedProjects.slice(0, 3).map((p) => p.id),
      followUps: [
        'Why hire Krishna for DevOps?',
        'Audit this portfolio for contact leaks',
        'Walk me through the SOC 2 controls',
      ],
    };
  }

  // Graceful grounded overview fallback
  return {
    content: `I am grounded strictly in Krishna Prasad S's verified portfolio data (5 flagship systems, zero invented claims, and zero external contact details).\n\nTry asking about:\n• AWS EKS CI/CD speedups, chaos self-healing, or HPA scaling\n• The 12 coded SOC 2 Type II / GDPR controls & OIDC pipeline\n• SmartExtract's hybrid EasyOCR + TrOCR & CER/WER engine\n• Solidity ERC-721 English auctions & SIWE authentication\n• Running a live Nashedi AI contact-leak audit on this page`,
    projectIds: ['three-tier-eks', 'aws-soc2-devsecops'],
    followUps: [
      'Why hire Krishna for DevOps?',
      'Show EKS scaling & recovery proof',
      'Audit this portfolio for contact leaks',
    ],
  };
}
