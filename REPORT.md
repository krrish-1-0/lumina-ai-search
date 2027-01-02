# Redesign Report — Lumina AI Search

**Date:** 2027-01-02
**Branch:** `redesign-2027` (backup preserved on `backup-before-redesign`)
**Design System:** `design-system/lumina-ai-search/MASTER.md` (`Web-App-Builder-Skills` — Deep Research Cyan-Teal & Citation Amber Studio, `Fira Sans` + `Newsreader` + `Fira Code`)

## Key Upgrades Delivered
- **Full 2027 Visual Redesign:** Replaced generic neutral grey/blue with **Deep Research Obsidian-Ink (`#0B0F14`/`#121820`) + Luminous Cyan (`#22D3EE` dark / `#0E7490` light) + Citation Amber (`#F59E0B` / `#B45309`)**, `Fira Sans` UI + `Fira Code` monospace + `Newsreader` editorial research prose.
- **OWASP AI Security Hardening:** Blocked arbitrary remote Markdown image beacons/exfiltration in `AnswerMarkdown` (`img` renderer), restricted Markdown link protocols to `http(s):` / `#` with `rel="noopener noreferrer"`, and added HSTS, `Permissions-Policy`, `X-Content-Type-Options`, and immutable `/assets/*` caching in `vercel.json`.
- **Accessibility (WCAG 2.2 AA):** Added skip-to-research-workspace link (`2.4.1`), `scroll-margin-top: 76px` (`2.4.11`), high-contrast muted tokens (`>= 4.5:1`), and `prefers-reduced-motion`.
- **Performance & SEO:** Non-blocking Google Fonts (`media="print" onload="this.media='all'"`), `public/robots.txt`, `public/sitemap.xml`, and `WebApplication` JSON-LD.
- **100% Feature Parity:** Preserved all `px_*` localStorage keys (`px_theme`, `px_provider`, `px_key`, `px_model`, `px_depth`, `px_history`), OpenRouter & Gemini providers, research focus modes, depth presets, citation hover pills, and Markdown export.
