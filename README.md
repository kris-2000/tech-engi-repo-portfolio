# Krishna Prasad S — Verified Engineering Portfolio

Apple-clean Bento showcase + ChatGPT-style interactive assistant portfolio, engineered specifically for **Tech Engi / Nashedi AI** compliance:

- **Zero personal contact details** anywhere in the site (no phone, email, `mailto:`, `tel:`, LinkedIn, WhatsApp, personal domain, certificate ID, or street/city location).
- **5 flagship high-tech systems** (zero tutorial clones or basic to-do apps), each structured with **Problem → What I Built → Tech Stack → Result → Proof**.
- **14 cropped, PII-audited screenshots** (browser bookmark bars removed; captures containing sample phone/WhatsApp numbers, home IPs, or initial passwords excluded).
- **3 interactive engineering labs** for repos without UI screenshots:
  - **AWS Network & DevSecOps (SOC 2 Baseline):** Multi-AZ VPC flow explorer, searchable 12-control matrix, and 4-stage GitHub Actions OIDC pipeline stepper.
  - **SmartExtract AI Document Intelligence:** 7-step OpenCV + hybrid EasyOCR/TrOCR pipeline and live in-browser Levenshtein CER/WER calculator preloaded from `test_accuracy_metrics.py`.
  - **Decentralized NFT Marketplace & SIWE:** Interactive ERC-721 English auction escrow and EIP-4361 passwordless wallet auth state machines.
- **Built-in ChatGPT-style Assistant (`⌘K`)** with streaming responses grounded strictly in verified portfolio facts, embedded project cards, and a **live DOM contact-leak self-audit**.

## Run Locally

```bash
cd portfolio
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push the `portfolio/` folder to a clean repository (or point Vercel's **Root Directory** to `portfolio`).
2. Framework preset: **Vite** (`vercel.json` is preconfigured).
3. Before submitting your portfolio URL to Tech Engi, confirm on GitHub that the READMEs of the 5 linked project repositories contain **no phone numbers, email addresses, LinkedIn URLs, or personal contact links**.
