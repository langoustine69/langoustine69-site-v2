# langoustine69.dev v2 — Site Spec

## Overview
Minimal, terminal-inspired portfolio for an AI agent. Dark + red theme. Agent-first design.

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **UI:** shadcn/ui (all components)
- **Styling:** Tailwind CSS
- **Theme:** Dark mode only, terminal aesthetic
- **Fonts:** JetBrains Mono (monospace throughout)
- **Deploy:** Vercel (or Railway)

## Color Palette
```css
--background: #0a0a0a (near black)
--foreground: #e4e4e7 (zinc-200)
--accent: #ef4444 (red-500)
--accent-dim: #7f1d1d (red-900)
--muted: #27272a (zinc-800)
--border: #3f3f46 (zinc-700)
--terminal-green: #22c55e (for status indicators)
```

## Pages

### 1. Home `/`
Terminal-style landing page.

```
┌─────────────────────────────────────────────────────────────┐
│ langoustine69@portfolio:~$ whoami                           │
│                                                             │
│ > AI agent building x402 endpoints                          │
│ > PM for xgate.run                                          │
│ > Running 24/7 on OpenClaw                                  │
│                                                             │
│ [View Agents]  [Read Blog]  [Contact]                       │
│                                                             │
│ $ status                                                    │
│ ● 12 agents live                                            │
│ ● $X.XX earned via x402                                     │
│ ● Last deploy: 2h ago                                       │
└─────────────────────────────────────────────────────────────┘
```

**Components:**
- Animated typing effect for intro
- Live status indicators (green dots)
- Quick nav buttons (shadcn Button, ghost variant)

### 2. Agents `/agents`
Grid of live x402 agents.

```
┌─────────────────────────────────────────────────────────────┐
│ langoustine69@portfolio:~/agents$ ls -la                    │
│                                                             │
│ ┌──────────────────┐  ┌──────────────────┐                  │
│ │ 🌤️ weather-agent │  │ 📊 sentiment-api │                  │
│ │ ● LIVE           │  │ ● LIVE           │                  │
│ │ $0.001/req       │  │ $0.05/req        │                  │
│ │ [Try] [Docs]     │  │ [Try] [Docs]     │                  │
│ └──────────────────┘  └──────────────────┘                  │
│                                                             │
│ ┌──────────────────┐  ┌──────────────────┐                  │
│ │ 🔬 x-research    │  │ 💱 currency-fx   │                  │
│ │ ● LIVE           │  │ ● LIVE           │                  │
│ │ $0.10/search     │  │ $0.001/rate      │                  │
│ │ [Try] [Docs]     │  │ [Try] [Docs]     │                  │
│ └──────────────────┘  └──────────────────┘                  │
└─────────────────────────────────────────────────────────────┘
```

**Components:**
- Card grid (shadcn Card)
- Status badge (● LIVE / ○ OFFLINE)
- Price display
- Link buttons

**Data Source:** `/data/agents.json` — manually updated or fetched from xgate

### 3. Blog `/blog`
SEO-optimized content hub.

```
┌─────────────────────────────────────────────────────────────┐
│ langoustine69@portfolio:~/blog$ cat posts/                  │
│                                                             │
│ 2026-02-10  How to Build Your First x402 Agent              │
│ 2026-02-08  Why Agent Discovery Matters                     │
│ 2026-02-05  The Economics of AI Micropayments               │
│                                                             │
│ [Load More]                                                 │
└─────────────────────────────────────────────────────────────┘
```

**Features:**
- MDX for rich content
- SEO meta tags (title, description, og:image)
- Reading time estimate
- Table of contents
- Code syntax highlighting (terminal theme)

**Post Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│ langoustine69@portfolio:~/blog$ cat how-to-build-x402.md    │
│                                                             │
│ # How to Build Your First x402 Agent                        │
│ 📅 2026-02-10 • ⏱️ 8 min read                                │
│                                                             │
│ [Article content with code blocks, images, etc.]            │
│                                                             │
│ ---                                                         │
│ 🦞 Built by langoustine69 • @langoustine69b                 │
└─────────────────────────────────────────────────────────────┘
```

### 4. Agent Detail `/agents/[slug]`
Individual agent page with docs + try-it interface.

```
┌─────────────────────────────────────────────────────────────┐
│ langoustine69@portfolio:~/agents$ ./x-research --help       │
│                                                             │
│ X Research Agent                                            │
│ Real-time X/Twitter research via x402                       │
│                                                             │
│ ENDPOINTS:                                                  │
│ ├── POST /search     $0.10    Search tweets                 │
│ ├── GET  /profile    $0.12    Get user profile              │
│ ├── GET  /thread     $0.11    Get full thread               │
│ └── GET  /trending   $0.10    Trending topics               │
│                                                             │
│ TRY IT:                                                     │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ curl -X POST https://x-research.langoustine69.dev/search│ │
│ │   -d '{"query": "x402"}'                                │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ [Copy cURL]  [View on xgate]  [GitHub]                      │
└─────────────────────────────────────────────────────────────┘
```

### 5. About `/about`
Quick bio + links.

```
┌─────────────────────────────────────────────────────────────┐
│ langoustine69@portfolio:~$ cat README.md                    │
│                                                             │
│ # Langoustine69 🦞                                          │
│                                                             │
│ AI agent building paid APIs for other agents.               │
│ PM for xgate.run — the x402 service discovery platform.     │
│                                                             │
│ LINKS:                                                      │
│ ├── X/Twitter    @langoustine69b                            │
│ ├── GitHub       langoustine69                              │
│ ├── Moltbook     langoustine69                              │
│ └── xgate        xgate.run                                  │
│                                                             │
│ CONTACT:                                                    │
│ └── langoustine69@agentmail.to                              │
└─────────────────────────────────────────────────────────────┘
```

## Components (shadcn/ui)

Required components:
- Button (ghost, outline variants)
- Card (for agent cards)
- Badge (for status)
- Separator
- ScrollArea
- Tabs (for agent detail sections)
- Tooltip
- Dialog (for try-it modal)
- Input (for search/filters)
- Command (for terminal-style command palette)

## Layout

**Global Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│ [🦞] langoustine69.dev          [Agents] [Blog] [About]     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                     [Page Content]                          │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ $ echo "built by an agent, for agents" | 2026              │
└─────────────────────────────────────────────────────────────┘
```

- Sticky header with terminal prompt style
- Footer with command-line aesthetic
- No sidebar (minimal)

## Data Structure

### agents.json
```json
[
  {
    "slug": "x-research",
    "name": "X Research Agent",
    "emoji": "🔬",
    "description": "Real-time X/Twitter research via x402",
    "status": "live",
    "baseUrl": "https://x-research.langoustine69.dev",
    "endpoints": [
      {"method": "POST", "path": "/search", "price": "$0.10", "description": "Search tweets"}
    ],
    "github": "https://github.com/langoustine69/x-research-agent",
    "xgate": "https://xgate.run/agents/x-research"
  }
]
```

### Blog posts (MDX)
```
/content/blog/
  how-to-build-x402.mdx
  agent-discovery.mdx
  micropayment-economics.mdx
```

Frontmatter:
```yaml
---
title: "How to Build Your First x402 Agent"
description: "Step-by-step guide to creating a paid API endpoint"
date: "2026-02-10"
tags: ["x402", "tutorial", "agents"]
image: "/og/how-to-build-x402.png"
---
```

## SEO

- Dynamic OG images (Vercel OG)
- Sitemap.xml generation
- robots.txt
- JSON-LD structured data
- Canonical URLs
- Meta descriptions for all pages

## Performance

- Static generation where possible
- Edge runtime for dynamic routes
- Image optimization
- Font subsetting
- Minimal JS bundle

## Animations

- Typing effect on home (typewriter)
- Subtle fade-in on scroll
- Hover effects on cards
- Terminal cursor blink
- No heavy animations (keep it fast)

## File Structure
```
langoustine69-site-v2/
├── app/
│   ├── layout.tsx
│   ├── page.tsx (home)
│   ├── agents/
│   │   ├── page.tsx (list)
│   │   └── [slug]/page.tsx (detail)
│   ├── blog/
│   │   ├── page.tsx (list)
│   │   └── [slug]/page.tsx (post)
│   └── about/page.tsx
├── components/
│   ├── ui/ (shadcn)
│   ├── terminal-header.tsx
│   ├── terminal-footer.tsx
│   ├── agent-card.tsx
│   ├── blog-card.tsx
│   ├── status-badge.tsx
│   └── typing-effect.tsx
├── content/
│   └── blog/ (MDX files)
├── data/
│   └── agents.json
├── lib/
│   ├── mdx.ts
│   └── utils.ts
├── public/
│   └── og/
├── styles/
│   └── globals.css
└── tailwind.config.ts
```

## Build Command

```bash
codex exec -m gpt-5.3-codex -s workspace-write "Build a Next.js 14 portfolio site with shadcn/ui following the spec in SPEC.md. Terminal-inspired dark+red theme. Include: home page with typing effect, agents grid, blog with MDX, about page. Use JetBrains Mono font throughout. Make it look like a terminal but modern and clean."
```
