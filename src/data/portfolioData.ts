export type ProjectCategory = 'All' | 'Cloud & DevOps' | 'Full-Stack' | 'AI / OCR' | 'Web3';

export interface ProjectScreenshot {
  src: string;
  label: string;
  caption: string;
  tag: string;
}

export interface ProjectRepoLink {
  label: string;
  url: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  year: string;
  subtitle: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  accent: 'blue' | 'emerald' | 'indigo' | 'violet' | 'amber';
  headlineMetric: string;
  headlineMetricLabel: string;
  problem: string;
  built: string[];
  builtSummary: string;
  techStack: string[];
  result: string[];
  resultSummary: string;
  metrics: ProjectMetric[];
  repos: ProjectRepoLink[];
  screenshots?: ProjectScreenshot[];
  explorerType?: 'soc2' | 'smartextract' | 'web3';
  gridSpan: string;
  highlights: string[];
}

export const PROFILE = {
  name: 'Krishna Prasad S',
  initials: 'KP',
  role: 'Software, Cloud/DevOps, AI & Web3 Engineer',
  headline: 'Engineering systems that ship, scale, and stay secure.',
  summary:
    'Building production-style AWS & Kubernetes automation, DevSecOps CI/CD pipelines, full-stack Java/Python platforms, Transformer OCR document intelligence, and audited Ethereum smart contracts.',
  statusLabel: 'Verified Engineer · Tech Engi Workspace',
  heroMetrics: [
    { value: '5', label: 'Flagship Systems' },
    { value: '1m 24s', label: 'Parallel EKS CI/CD' },
    { value: '24s', label: 'Pod Self-Healing' },
    { value: '0', label: 'External Contact Leaks' },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'three-tier-eks',
    title: '3-Tier E-Commerce Platform on AWS EKS',
    shortTitle: '3-Tier EKS E-Commerce',
    year: '2026',
    subtitle: 'Automated Multi-Tier Infrastructure, Parallel CI/CD & Auto-Scaling Storefront',
    categories: ['Cloud & DevOps', 'Full-Stack'],
    accent: 'blue',
    headlineMetric: '1m 24s',
    headlineMetricLabel: 'end-to-end parallel CI/CD',
    problem:
      'Deploying a multi-tier Angular + Spring Boot + MySQL storefront manually creates CORS failures, hardcoded database credentials, slow sequential builds, and fragile infrastructure that cannot self-heal or auto-scale under traffic spikes.',
    builtSummary:
      'Provisioned VPC, EKS, RDS MySQL 8, and CI/CD hosts with modular Terraform and Ansible, then delivered both tiers via a parallel Jenkins pipeline with Nginx internal /api/ reverse proxying, Kubernetes Secrets, and HPA.',
    built: [
      'Provisioned a custom multi-AZ VPC (10.0.0.0/16), managed Amazon EKS cluster, Amazon RDS MySQL 8, NAT Gateway, and dedicated CI/CD EC2 hosts via modular Terraform (91 managed AWS resources).',
      'Bootstrapped Jenkins idempotently with Ansible (setup-jenkins.yml: ok=15, changed=3, failed=0), configuring OpenJDK, Maven, Docker, AWS CLI, and IAM-role EKS kubeconfig access.',
      'Engineered a parallel Jenkins Declarative Pipeline running SonarQube SAST alongside Nexus 3 JAR publishing, and concurrent multi-stage Docker builds for Spring Boot and Angular 18/Nginx.',
      'Eliminated browser CORS errors via internal Nginx /api/ reverse proxying to ClusterIP products-api-svc, injected DB credentials with Kubernetes Secrets (rds-db-secret), and verified a 6-point AWS CLI zero-billing teardown.',
    ],
    techStack: [
      'AWS EKS',
      'Terraform',
      'Ansible',
      'Jenkins',
      'SonarQube',
      'Nexus 3',
      'Docker',
      'Kubernetes HPA',
      'RDS MySQL 8',
      'Spring Boot',
      'Java 17',
      'Angular 18',
      'Nginx',
    ],
    resultSummary:
      '1m 24s full-stack pipeline delivery, zero-CORS reverse proxying, 24s self-healing pod recovery, HPA scaling from 2 to 5 pods at 70% CPU, and clean zero-billing teardown.',
    result: [
      'Executed complete checkout, Maven build, SonarQube SAST, Nexus archival, dual Docker pushes, and EKS rolling deployment in 1m 24s.',
      'Verified automatic Kubernetes HPA scale-up from 2 to 5 backend replicas under simulated load (peak 229% / 70% CPU target).',
      'Validated zero-downtime self-healing recovery after forced pod termination with active readiness/liveness probes.',
      'Completed ordered LoadBalancer cleanup and terraform destroy verified via a 6-point AWS CLI zero-billing audit.',
    ],
    metrics: [
      { value: '1m 24s', label: 'Pipeline Runtime' },
      { value: '91', label: 'Terraform Resources' },
      { value: '2 → 5', label: 'HPA Pod Scale' },
      { value: '15 / 0', label: 'Ansible OK / Failed' },
    ],
    repos: [
      { label: 'Backend Repo', url: 'https://github.com/kris-2000/01_products_api' },
      { label: 'Frontend Repo', url: 'https://github.com/kris-2000/vinodses_ecomm_store' },
    ],
    screenshots: [
      {
        src: '/screenshots/ecomm-jenkins-dag.webp',
        label: 'Parallel CI/CD DAG',
        tag: 'Jenkins · 1m 24s',
        caption:
          'Concurrent Jenkins stages running SonarQube SAST + Nexus 3 JAR upload and parallel Backend/Frontend Docker builds prior to EKS rollout.',
      },
      {
        src: '/screenshots/ecomm-hpa-scale.webp',
        label: 'HPA Auto-Scaling',
        tag: 'Kubernetes · 2→5 pods',
        caption:
          'Live kubectl get hpa -w trace showing products-api-deployment scaling smoothly from 2 to 5 replicas as CPU surged past the 70% target.',
      },
      {
        src: '/screenshots/ecomm-sonarqube-gate.webp',
        label: 'SonarQube Gate',
        tag: 'SAST · Passed',
        caption:
          'Automated static analysis passing the Quality Gate with Grade A security (0 issues) and 0.0% duplications on products-api.',
      },
      {
        src: '/screenshots/ecomm-nexus-jar.webp',
        label: 'Nexus 3 Artifact',
        tag: 'Artifact Store',
        caption:
          'Versioned Spring Boot release artifact (products-api-1.0.1.jar) archived inside Sonatype Nexus Repository for auditability and rollback.',
      },
      {
        src: '/screenshots/ecomm-storefront.webp',
        label: 'Live Storefront',
        tag: 'Angular 18 + Nginx',
        caption:
          'Production Angular 18 storefront served from Nginx Alpine pods behind AWS Elastic Load Balancer.',
      },
      {
        src: '/screenshots/ecomm-api-proxy.webp',
        label: 'Zero-CORS API Proxy',
        tag: 'Nginx → ClusterIP',
        caption:
          'Live JSON payload returned through Nginx internal /api/products reverse proxy routing to Spring Boot ClusterIP service.',
      },
      {
        src: '/screenshots/ecomm-self-heal.webp',
        label: 'Pod Self-Healing',
        tag: 'Chaos Test',
        caption:
          'Forced pod deletion immediately rescheduled by ReplicaSet with readiness probes guarding traffic cutover until healthy.',
      },
      {
        src: '/screenshots/ecomm-terraform-state.webp',
        label: 'Terraform State',
        tag: '91 AWS Resources',
        caption:
          'Terraform outputs and resource graph covering VPC, EKS, RDS MySQL, IAM roles, security groups, and CI/CD hosts.',
      },
    ],
    gridSpan: 'lg:col-span-7',
    highlights: ['Zero-CORS Nginx Proxy', 'Kubernetes Secrets', 'HPA 2→5 @ 70% CPU'],
  },
  {
    id: 'aws-soc2-devsecops',
    title: 'AWS Network & DevSecOps Platform (SOC 2 Baseline)',
    shortTitle: 'SOC 2 DevSecOps Platform',
    year: '2026',
    subtitle: 'Policy-as-Code AWS Architecture, WAF v2 Edge Security & Keyless OIDC CI/CD',
    categories: ['Cloud & DevOps'],
    accent: 'emerald',
    headlineMetric: '12',
    headlineMetricLabel: 'SOC 2 & GDPR controls coded',
    problem:
      'Regulated cloud workloads fail audits when databases sit in public subnets, CI pipelines store long-lived AWS keys, containers run as root, and security misconfigurations only surface after deployment.',
    builtSummary:
      'Architected a multi-AZ zero-exposure AWS stack in layered Terraform HCL paired with a 4-stage GitHub Actions DevSecOps pipeline (Flake8, Bandit, ShellCheck, tfsec, Checkov, SonarQube Cloud, keyless OIDC plan) and a Boto3 audit scanner.',
    built: [
      'Isolated compute and KMS-encrypted RDS MySQL 8 inside private subnets across 2 AZs (10.0.0.0/16 VPC), fronting traffic with Route 53, CloudFront OAC (HTTPS-only), AWS WAF v2 (SQLi + OWASP rule sets), and ALB.',
      'Scoped least-privilege IAM roles (zero wildcard admin access), AES-256 S3 backup buckets with Public Access Block, 30-day CloudWatch audit logs, and automated high-CPU / 5XX alarms.',
      'Hardened a Python Healthcare Management API into a multi-stage non-root Docker runtime (USER appuser) with automated /health container probing inside CI.',
      'Built a 4-stage GitHub Actions pipeline combining static linting, SAST, IaC policy gates, SonarQube Cloud, and keyless GitHub OIDC terraform plan dry-runs, plus a Python Boto3 compliance scanner.',
    ],
    techStack: [
      'Terraform 1.6+',
      'GitHub Actions',
      'OIDC',
      'AWS VPC',
      'CloudFront OAC',
      'AWS WAF v2',
      'KMS / RDS',
      'S3',
      'CloudWatch',
      'IAM',
      'tfsec',
      'Checkov',
      'Bandit',
      'SonarQube Cloud',
      'Docker',
      'Python / Boto3',
    ],
    resultSummary:
      '12 technical SOC 2 Type II / GDPR Article 32 controls encoded in versioned IaC, zero static AWS keys in CI, automated pre-merge SAST + IaC gating, and repeatable Boto3 drift auditing.',
    result: [
      'Mapped 12 SOC 2 Trust Services Criteria (CC6.1–CC7.2, A1.1–A1.3) directly to auditable Terraform, Dockerfile, Bash, and workflow files.',
      'Blocked vulnerable Python code, unsafe shell scripts, and IaC drift before deployment using Bandit, ShellCheck, tfsec, Checkov, and SonarQube Cloud.',
      'Eliminated static AWS access keys from CI/CD via short-lived GitHub OpenID Connect (OIDC) dry-run terraform plan execution.',
      'Added automated encrypted daily MySQL-to-S3 snapshots (7-day retention) and a standalone Boto3 encryption/port compliance scanner.',
    ],
    metrics: [
      { value: '12', label: 'SOC 2 Controls' },
      { value: '4', label: 'Gated CI Stages' },
      { value: '0', label: 'Static AWS Keys' },
      { value: '30d', label: 'Audit Log Retention' },
    ],
    repos: [
      {
        label: 'Project Repo',
        url: 'https://github.com/kris-2000/aws-terraform-soc2-devops-platform',
      },
    ],
    explorerType: 'soc2',
    gridSpan: 'lg:col-span-5',
    highlights: ['Keyless OIDC Plan', '12 SOC 2 Controls', 'tfsec + Checkov + Bandit'],
  },
  {
    id: 'cross-region-eks-cicd',
    title: 'Cross-Region CI/CD Pipeline on Amazon EKS',
    shortTitle: 'Cross-Region EKS CI/CD',
    year: '2026',
    subtitle: 'Keyless STS Auth Across us-east-1 → ap-south-1 with Webhook Quality Gates',
    categories: ['Cloud & DevOps'],
    accent: 'indigo',
    headlineMetric: '15.5%',
    headlineMetricLabel: 'faster parallel build runtime',
    problem:
      'Running CI/CD runners in one AWS region and deploying to managed EKS in another often introduces static IAM key sprawl, broken artifacts slipping past quality scans, and slow sequential publishing.',
    builtSummary:
      'Connected Jenkins/Tools EC2 hosts in us-east-1 to Amazon EKS in ap-south-1 using IAM role assumption (short-lived STS tokens), webhook-enforced SonarQube Quality Gate halting, and failFast parallel Nexus/Docker Hub publishing.',
    built: [
      'Configured keyless cross-region EKS authentication using global IAM role assumption (eks-ops-admin-role) and temporary AWS STS tokens—zero static keys stored in Jenkins.',
      'Implemented webhook-based SonarQube Quality Gate enforcement (waitForQualityGate with abortPipeline: true) to halt bad builds automatically before artifact promotion.',
      'Parallelized Nexus 3 .war archival and multi-tag Docker Hub image pushes under failFast: true, cutting total pipeline runtime from 1m 56s to 1m 38s.',
      'Packaged the Java servlet as ROOT.war on Tomcat 9 (JRE 17) with HTTP probes, chaos-tested pod recovery, and live HPA scaling behind an AWS ELB.',
    ],
    techStack: [
      'AWS EKS',
      'IAM / STS',
      'Jenkins',
      'Maven',
      'SonarQube Webhooks',
      'Nexus 3',
      'Docker Hub',
      'Tomcat 9',
      'Kubernetes HPA',
      'AWS ELB',
    ],
    resultSummary:
      'Cut pipeline runtime 15.5% (1m 56s → 1m 38s), achieved keyless cross-region security, verified 24-second chaos recovery, and scaled live from 2 to 5 replicas.',
    result: [
      'Reduced total build-to-deploy duration by 15.5% (1m 56s down to 1m 38s) via failFast parallel artifact publishing.',
      'Validated exact 24-second zero-downtime pod replacement following chaos termination of a running EKS pod.',
      'Confirmed live HPA autoscaling from 2 to 5 pods at 204% / 50% CPU under busybox concurrent HTTP load testing.',
      'Enforced 0 open security issues and 0.0% duplications on SonarQube Quality Gate before EKS rollout.',
    ],
    metrics: [
      { value: '1m 38s', label: 'Optimized Runtime' },
      { value: '15.5%', label: 'Build Speedup' },
      { value: '24s', label: 'Chaos Recovery' },
      { value: '2 → 5', label: 'HPA Scale-Up' },
    ],
    repos: [{ label: 'Project Repo', url: 'https://github.com/kris-2000/maven-web-app' }],
    screenshots: [
      {
        src: '/screenshots/xregion-jenkins-dag.webp',
        label: '7-Stage Parallel DAG',
        tag: 'Jenkins · 1m 38s',
        caption:
          'Complete 7-stage pipeline with webhook Quality Gate check and failFast parallel Nexus WAR + Docker Hub publishing.',
      },
      {
        src: '/screenshots/xregion-self-heal.webp',
        label: '24s Self-Healing',
        tag: 'Chaos Verification',
        caption:
          'Deleting a live EKS pod triggered immediate rescheduling: 0/1 Running at 10s, fully healthy 1/1 Running at 24s.',
      },
      {
        src: '/screenshots/xregion-hpa-watch.webp',
        label: 'Live HPA Watch',
        tag: '204% / 50% CPU',
        caption:
          'BusyBox concurrent load pushed CPU to 204% of target, driving automated scale-up from 2 → 4 → 5 replicas.',
      },
      {
        src: '/screenshots/xregion-hpa-events.webp',
        label: 'HPA Rescale Events',
        tag: 'kubectl describe',
        caption:
          'Kubernetes controller audit events confirming SuccessfulRescale decisions to 4 and 5 desired replicas.',
      },
      {
        src: '/screenshots/xregion-sonarqube-gate.webp',
        label: 'SonarQube Gate',
        tag: '0 Security Issues',
        caption:
          'Passed Quality Gate callback with Grade A security (0 open issues), Grade A maintainability, and 0.0% duplications.',
      },
      {
        src: '/screenshots/xregion-nexus-war.webp',
        label: 'Nexus WAR Snapshot',
        tag: 'Artifact Archival',
        caption:
          'Immutable snapshot WAR artifact and MD5/SHA1 checksums uploaded in parallel to Sonatype Nexus 3.',
      },
    ],
    gridSpan: 'lg:col-span-4',
    highlights: ['Keyless Cross-Region STS', '15.5% Speedup', '24s Chaos Recovery'],
  },
  {
    id: 'smart-extract',
    title: 'SmartExtract — AI Document Intelligence',
    shortTitle: 'SmartExtract AI OCR',
    year: '2026',
    subtitle: 'Hybrid TrOCR + EasyOCR Digitizer with OpenCV Pipeline & CER/WER Benchmarking',
    categories: ['AI / OCR', 'Full-Stack'],
    accent: 'violet',
    headlineMetric: '6',
    headlineMetricLabel: 'supported OCR languages',
    problem:
      'Real-world scanned forms, receipts, and handwritten letters suffer from skew, shadows, noise, and mixed scripts—causing standard single-engine OCR tools to fail silently without measurable error tracking.',
    builtSummary:
      'Built a Python desktop (PyQt6) and Gradio web OCR system combining a 7-step OpenCV preprocessor, hybrid EasyOCR (printed, 6 languages) + Microsoft TrOCR (handwriting) inference, SQLite self-learning corrections, structured exports, and Levenshtein CER/WER evaluation.',
    built: [
      'Engineered a configurable 7-step OpenCV preprocessing engine: cubic resize, shadow removal, Hough-line deskew, denoising, contrast enhancement, sharpening, and optional binarization, with 300 DPI PDF rendering (pypdfium2 / pdfplumber).',
      'Designed hybrid OCR routing using EasyOCR for printed multilingual documents (English, Malayalam, Hindi, Tamil, Kannada, Telugu) and Microsoft TrOCR (PyTorch / Transformers) for handwritten text recognition.',
      'Implemented a local SQLite self-learning schema (corrections, history, and custom dictionary tables) to retain user edits and track confidence scores across document batches.',
      'Added multi-format structured export (.xlsx via openpyxl, .docx via python-docx, PDF, CSV, JSON) plus automated Levenshtein Character Error Rate (CER) and Word Error Rate (WER) test suites.',
    ],
    techStack: [
      'Python',
      'Microsoft TrOCR',
      'PyTorch',
      'Transformers',
      'EasyOCR',
      'OpenCV',
      'PyQt6',
      'Gradio',
      'SQLite',
      'pypdfium2',
      'openpyxl',
      'python-docx',
    ],
    resultSummary:
      'End-to-end multilingual OCR pipeline supporting printed + handwritten documents with persistent correction memory, structured office exports, and reproducible CER/WER accuracy auditing.',
    result: [
      'Unifies 6-language printed extraction and Transformer-based handwriting recognition behind a single desktop/web workflow.',
      'Eliminates manual re-typing by exporting structured outputs directly into Excel (.xlsx), Word (.docx), PDF, CSV, and JSON.',
      'Provides transparent, quantitative Levenshtein CER/WER verification against ground-truth transcripts inside test_accuracy_metrics.py.',
      'Preserves human-in-the-loop corrections in SQLite to build a growing domain dictionary without retraining foundation models.',
    ],
    metrics: [
      { value: '6', label: 'Languages' },
      { value: '7-Step', label: 'OpenCV Pipeline' },
      { value: '2', label: 'Hybrid OCR Engines' },
      { value: 'CER/WER', label: 'Live Evaluation' },
    ],
    repos: [{ label: 'Project Repo', url: 'https://github.com/kris-2000/smart-extract' }],
    explorerType: 'smartextract',
    gridSpan: 'lg:col-span-4',
    highlights: ['TrOCR + EasyOCR Hybrid', '6 Languages', 'Live CER/WER Lab'],
  },
  {
    id: 'nft-marketplace-siwe',
    title: 'Decentralized NFT Marketplace & SIWE Auth',
    shortTitle: 'NFT Marketplace & SIWE',
    year: '2026',
    subtitle: 'Solidity ERC-721 English Auction Escrow & Passwordless Ethereum Sign-In',
    categories: ['Web3', 'Full-Stack'],
    accent: 'amber',
    headlineMetric: 'ERC-721',
    headlineMetricLabel: 'on-chain auction escrow',
    problem:
      'Centralized marketplaces and password-based logins expose users to credential breaches, custody risk, and off-chain settlement disputes when buying, bidding on, or transferring unique digital assets.',
    builtSummary:
      'Developed Solidity 0.8 smart contracts using Hardhat and OpenZeppelin (ERC-721) with on-chain English auction escrow, IPFS/Pinata decentralized metadata pinning, and passwordless Sign-In with Ethereum (SIWE) wallet authentication via ethers.js v6 and MetaMask.',
    built: [
      'Authored Solidity 0.8 ERC-721 marketplace and English auction contracts leveraging audited OpenZeppelin standards for minting, escrow custody, bidding, outbid refunds, and atomic settlement.',
      'Pinned asset payloads and immutable JSON metadata off-chain to IPFS via Pinata, keeping on-chain storage lean and verifiable.',
      'Implemented passwordless authentication using Sign-In with Ethereum (SIWE), verifying cryptographic MetaMask signatures via ethers.js v6 instead of storing passwords.',
      'Orchestrated local compilation, testing, and contract deployment workflows with Hardhat and Ganache alongside a modern Web3 client interface.',
    ],
    techStack: [
      'Solidity 0.8',
      'Hardhat',
      'OpenZeppelin',
      'ERC-721',
      'ethers.js v6',
      'SIWE',
      'IPFS / Pinata',
      'MetaMask',
      'Ganache',
    ],
    resultSummary:
      'Non-custodial mint-to-settle auction lifecycle backed by OpenZeppelin ERC-721 primitives, immutable IPFS metadata, and zero-password cryptographic SIWE authentication.',
    result: [
      'Replaces email/password login tables with cryptographic wallet-signature verification via Sign-In with Ethereum (SIWE).',
      'Enforces trustless auction custody, bid validation, and settlement rules directly inside immutable Solidity 0.8 contract logic.',
      'Decouples heavy media from on-chain state through content-addressed IPFS/Pinata URIs for deterministic provenance.',
      'Provides reproducible local blockchain testing workflows using Hardhat and Ganache prior to network deployment.',
    ],
    metrics: [
      { value: 'Sol 0.8', label: 'Smart Contracts' },
      { value: 'ERC-721', label: 'OpenZeppelin Base' },
      { value: 'SIWE', label: 'Zero-Password Auth' },
      { value: 'IPFS', label: 'Decentralized Media' },
    ],
    repos: [{ label: 'Project Repo', url: 'https://github.com/kris-2000/nft-marketplace' }],
    explorerType: 'web3',
    gridSpan: 'lg:col-span-4',
    highlights: ['English Auction Escrow', 'Passwordless SIWE', 'IPFS / Pinata'],
  },
];

export interface Soc2Control {
  id: string;
  principle: string;
  criteria: string;
  mechanism: string;
  fileRef: string;
}

export const SOC2_CONTROLS: Soc2Control[] = [
  {
    id: 'db-enc',
    principle: 'Encryption at Rest (Database)',
    criteria: 'CC6.1, CC6.7',
    mechanism: 'AWS KMS customer-managed key encryption for RDS MySQL storage (storage_encrypted = true).',
    fileRef: 'terraform/compute_db.tf',
  },
  {
    id: 's3-enc',
    principle: 'Encryption at Rest (Storage)',
    criteria: 'CC6.1, CC6.7',
    mechanism: 'S3 server-side AES-256 encryption with strict Public Access Block enabled.',
    fileRef: 'terraform/edge_alb_waf.tf',
  },
  {
    id: 'transit',
    principle: 'Encryption in Transit',
    criteria: 'CC6.6, CC6.7',
    mechanism: 'CloudFront redirect-to-https viewer policy paired with ALB SSL/TLS termination.',
    fileRef: 'terraform/edge_alb_waf.tf',
  },
  {
    id: 'vpc',
    principle: 'Network Isolation & Segmentation',
    criteria: 'CC6.6',
    mechanism: 'Multi-AZ VPC (10.0.0.0/16) with app and database strictly inside private subnets (no public IPs).',
    fileRef: 'terraform/vpc.tf',
  },
  {
    id: 'sg',
    principle: 'Least-Privilege Security Groups',
    criteria: 'CC6.6',
    mechanism: 'Chained ingress: ALB 80/443 → EC2 8000 (ALB SG only) → RDS 3306 (EC2 SG only).',
    fileRef: 'terraform/vpc.tf',
  },
  {
    id: 'waf',
    principle: 'Layer 7 Threat Mitigation',
    criteria: 'CC6.6, CC7.1',
    mechanism: 'AWS WAF v2 Web ACL inspecting SQL injection and OWASP managed rule sets.',
    fileRef: 'terraform/edge_alb_waf.tf',
  },
  {
    id: 'iam',
    principle: 'Least-Privilege IAM Access',
    criteria: 'CC6.3',
    mechanism: 'EC2 IAM role scoped strictly to CloudWatch logs and encrypted S3 backup writes (zero * admin).',
    fileRef: 'terraform/iam_cloudwatch.tf',
  },
  {
    id: 'nonroot',
    principle: 'Non-Root Container Runtime',
    criteria: 'CC6.8',
    mechanism: 'Multi-stage hardened Dockerfile creating dedicated system group and running USER appuser.',
    fileRef: 'app/Dockerfile',
  },
  {
    id: 'logs',
    principle: 'Centralized Audit Logging',
    criteria: 'CC7.2',
    mechanism: '30-day CloudWatch log retention with RDS general, error, and slowquery export streams.',
    fileRef: 'terraform/iam_cloudwatch.tf',
  },
  {
    id: 'alarms',
    principle: 'Proactive Operational Monitoring',
    criteria: 'CC7.2, A1.1',
    mechanism: 'CloudWatch alarms triggering on high CPU (>80%) and ALB 5XX error spikes (>5/interval).',
    fileRef: 'terraform/iam_cloudwatch.tf',
  },
  {
    id: 'backup',
    principle: 'Disaster Recovery & Daily Backups',
    criteria: 'A1.2, A1.3',
    mechanism: 'Automated Bash snapshot script streaming encrypted MySQL dumps to S3 (7-day retention).',
    fileRef: 'scripts/linux_health_backup.sh',
  },
  {
    id: 'iac-scan',
    principle: 'Static Security & Policy as Code',
    criteria: 'CC7.1',
    mechanism: 'Pre-deploy CI scanning with tfsec, Checkov, Bandit SAST, Flake8, and ShellCheck.',
    fileRef: '.github/workflows/devops-pipeline.yml',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Cloud & Infrastructure',
    icon: 'cloud',
    description: 'Multi-AZ architectures, IaC automation, keyless IAM & container orchestration.',
    skills: [
      'AWS EKS',
      'EC2 / VPC',
      'RDS MySQL',
      'CloudFront OAC',
      'WAF v2',
      'IAM / STS',
      'S3 / KMS',
      'Lambda',
      'CloudWatch',
      'Microsoft Azure',
      'Terraform',
      'Ansible',
      'Docker',
      'Kubernetes HPA',
    ],
  },
  {
    title: 'CI/CD, Security & Observability',
    icon: 'shield',
    description: 'Parallel delivery pipelines, policy-as-code gating, SAST & telemetry stacks.',
    skills: [
      'Jenkins',
      'GitHub Actions',
      'OIDC',
      'SonarQube',
      'Nexus 3',
      'Maven',
      'tfsec',
      'Checkov',
      'Bandit',
      'Flake8',
      'ShellCheck',
      'Boto3',
      'Prometheus',
      'Grafana',
      'ELK / EFK',
    ],
  },
  {
    title: 'Backend & Full-Stack',
    icon: 'code',
    description: 'RESTful APIs, reverse proxies, multi-stage web clients & relational schemas.',
    skills: [
      'Java 17',
      'Spring Boot',
      'Python',
      'Django',
      'TypeScript',
      'JavaScript',
      'Angular 18',
      'React 18',
      'Next.js 15',
      'Node.js',
      'MySQL',
      'SQLite',
      'Nginx',
      'Tomcat 9',
      'Linux / Bash',
    ],
  },
  {
    title: 'AI / OCR & Web3',
    icon: 'sparkles',
    description: 'Hybrid Transformer document intelligence & non-custodial Ethereum contracts.',
    skills: [
      'Microsoft TrOCR',
      'PyTorch',
      'Transformers',
      'EasyOCR',
      'OpenCV',
      'PyQt6',
      'Gradio',
      'CER / WER',
      'Solidity 0.8',
      'Hardhat',
      'OpenZeppelin',
      'ERC-721',
      'ethers.js v6',
      'SIWE',
      'IPFS / Pinata',
    ],
  },
];

export const EXPERIENCE = [
  {
    role: 'DevOps Trainee',
    org: 'Scope India & Suffix E Solutions Pvt. Ltd.',
    period: '2026',
    badge: 'Grade A',
    bullets: [
      'Completed intensive DevOps training and internship spanning AWS & Azure Cloud, Linux, Git, Terraform, Ansible, Docker, Kubernetes, and Python.',
      'Built end-to-end CI/CD workflows (Jenkins, Maven, SonarQube, Nexus, Tomcat), ELK/Prometheus/Grafana observability stacks, and Jira delivery tracking.',
    ],
  },
  {
    role: 'Software Development Trainee',
    org: 'Nyeste Venture Technologies',
    period: '2024',
    bullets: [
      'Engineered backend RESTful APIs, server-side business logic, and CRUD workflows using Python and Django.',
      'Designed MySQL relational database schemas and validated staging feature releases across Git feature-branch workflows.',
    ],
  },
  {
    role: 'Robotics and Embedded Systems Trainee',
    org: 'Acutro Technologies',
    period: '2023',
    bullets: [
      'Built C/C++ Arduino firmware integrating multi-sensor arrays and actuators for automated IoT prototypes.',
      'Authored wiring schematics and structured hardware-software integration documentation.',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'College of Engineering Chengannur',
    year: '2026',
  },
  {
    degree: 'Diploma in Computer Engineering',
    institution: 'Government Polytechnic College, Neyyattinkara',
    year: '2024',
  },
  {
    degree: 'Bachelor of Science in Physics',
    institution: 'VTM NSS College, Dhanuvachapuram',
    year: '2021',
  },
];

export const CERTIFICATIONS = [
  { title: 'Certified DevOps Professional', issuer: 'Scope India (Grade A)' },
  { title: 'Cloud Computing', issuer: 'NPTEL · IIT Kharagpur' },
  { title: 'Google Analytics Certification', issuer: 'Google' },
  { title: 'IEDC Idea Presentation Award', issuer: 'Honors & Recognition' },
  { title: 'Robotics Certification', issuer: 'Embedded & Automation' },
];

export const QUICK_PROMPTS = [
  'Why hire Krishna for DevOps?',
  'Show EKS scaling & recovery proof',
  'Walk me through the SOC 2 controls',
  'Compare SmartExtract AI & Web3 work',
  'Audit this portfolio for contact leaks',
];

// Ground truth & sample OCR transcript verbatim from kris-repos/smart-extract/test_accuracy_metrics.py
export const SMART_EXTRACT_SAMPLE = {
  groundTruth:
    'Dear Sir, I am writing to request a transfer of funds amounting to Rs. 25,000 from my savings account no. 4521 8976 3214. Thank you, Rahul',
  ocrOutput:
    'Dear Sir I am writing to request a transfer of funds amounting to Rs. 25,000 from my savings . account no.4521.89763214 . Thank you , Rahul',
};
