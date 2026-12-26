export const GUIDES = [
  {
    slug: 'free-local-ai-developer-tools',
    title: 'Free Local AI Developer Tools (Zero Cloud, Open Source) | Zoth',
    h1: 'Free Local AI Developer Tools (Zero Cloud, Open Source)',
    eyebrow: 'Compact Developer Guide · OpenAzoth & 88 Local Tools',
    description:
      'Run 88 free open-source AI developer, security, WebGPU, and MCP tools directly on your own machine or browser with zero cloud lock-in, zero signups, and zero paywalls.',
    datePublished: '2026-12-26',
    readTime: '4 min read',
    lead:
      'Zoth ships 88 open-access developer, AI, security, and creative tools that execute locally in your browser or on your own machine — including OpenAzoth local agents, a free Bolt.diy fork, Ghidra MCP, AEO schema compilers, and Core Web Vitals diagnostics with zero cloud subscriptions.',
    featuredTools: [
      { id: 'azoth-local-agent', label: 'OpenAzoth Local Agent' },
      { id: 'zoth-webgen', label: 'Zoth Bolt (Local Bolt.diy Fork)' },
      { id: 'pwa-manifest-builder', label: 'PWA Manifest & SW Builder' },
      { id: 'zoth-autobot', label: 'Zoth AutoBot (:8192)' },
      { id: 'ghidra-mcp-bridge', label: 'Ghidra MCP & RPC Bridge' },
      { id: 'aeo-graph-engine', label: 'AEO Schema.org @graph Engine' },
    ],
    sections: [
      {
        heading: 'Why Local-First Developer Tooling Matters',
        paragraphs: [
          'Cloud developer playgrounds routinely gate exports behind $20–$60/month seats, upload proprietary source files to remote servers, and stop working offline. Every tool in Zoth runs client-side in your browser or locally via Node/Go/Python daemons with zero mandatory telemetry.',
          'The unified registry pairs 43 zero-egress browser and WebGPU studios with 45 CLI, MCP, and ZothOS daemon binaries — all inspectable and forkable under NullAI and Neal Frazier Tech repositories.',
        ],
      },
      {
        heading: 'Core Categories Inside the 88-Tool Registry',
        bullets: [
          'Local AI Agents & MCP Bridges: OpenAzoth local agent (/tools/azoth-local-agent), Zoth AutoBot (:8192), Sovereign Agent Bridge (:8102), Neuro-Memory STDP (:8094), and MCP Lens.',
          'Full-Stack & Web Engineering: Zoth Bolt local Bolt.diy fork (/tools/zoth-webgen), PWA Manifest Builder (/tools/pwa-manifest-builder), Core Web Vitals Speed Engine (/tools/cwv-speed-engine), and AEO Schema.org @graph Engine (/tools/aeo-graph-engine).',
          'Binary, Network & AppSec Labs: Ghidra MCP & RPC Bridge (/tools/ghidra-mcp-bridge), YARA/Sigma Forge, JWT Inspector Guard, EnvGuard Secrets Vault, and Agent Prompt Firewall.',
          'Local OS & Mesh Infrastructure: ZothOS Debian 13 workstation (/os), ZothOS-Lite RAM-only amnesic USB (/lite), and ZothNet 3-hop Sphinx P2P mixnet in Go (/net).',
        ],
      },
      {
        heading: 'Quickstart: Run Locally in 60 Seconds',
        paragraphs: [
          'Launch any browser tool directly from the registry with zero install, or start the full local Zoth Studio workspace on your workstation with one command:',
        ],
        code: `npx @nullaitech/zoth studio\n# Or check your local Ollama + MCP stack:\nollama list && zoth-autobot status`,
      },
    ],
    faq: [
      {
        question: 'Are all 88 Zoth developer tools really free and open source?',
        answer:
          'Yes. Every browser studio, CLI utility, and MCP bridge in Zoth is 100% open-access with zero paywalls, zero blur locks, and zero account requirements. Optional support is accepted via Buy Us a Coffee.',
      },
      {
        question: 'What is OpenAzoth and how does it relate to Zoth?',
        answer:
          'OpenAzoth (azoth-local-agent) is Zoth’s local-first autonomous agent runtime built to run coding, research, and MCP tool workflows against local Ollama or BYOK models without sending workspace state to a hosted SaaS.',
      },
      {
        question: 'Do Zoth browser tools send my source code or JSON to external servers?',
        answer:
          'No. Browser tools such as the PWA Manifest Builder, AEO Graph Engine, JWT Inspector, and Core Web Vitals optimizer execute locally inside your browser with zero server-side storage.',
      },
    ],
  },
  {
    slug: 'bolt-diy-local-fork-ollama',
    title: 'Run a Free Local Bolt.diy Fork with Ollama & Open Models | Zoth',
    h1: 'Run a Free Local Bolt.diy Fork with Ollama & Open Models',
    eyebrow: 'Compact Developer Guide · Zoth Bolt & Local Ollama',
    description:
      'Step-by-step guide to running Zoth Bolt — a free local Bolt.diy fork wired for Ollama, Qwen2.5-Coder, DeepSeek, 19+ LLM providers, MCP tools, and 1-click Netlify deploys.',
    datePublished: '2026-12-26',
    readTime: '5 min read',
    lead:
      'If you want an open-source Bolt.diy fork that runs locally with Ollama models, zero token markups, and direct Netlify deployment, Zoth Bolt (/tools/zoth-webgen) gives you a full-stack AI workbench with 19+ provider connectors and built-in MCP tool hooks.',
    featuredTools: [
      { id: 'zoth-webgen', label: 'Open Zoth Bolt (/tools/zoth-webgen)' },
      { id: 'zoth-swarm-multiplexer', label: 'Zoth Swarm Multiplexer' },
      { id: 'cwv-speed-engine', label: 'CWV Speed Engine' },
      { id: 'pwa-manifest-builder', label: 'PWA Manifest Builder' },
    ],
    sections: [
      {
        heading: '1. Pull a Local Coding Model in Ollama',
        paragraphs: [
          'Start Ollama locally and pull a fast coding model that fits your VRAM budget. Qwen2.5-Coder 7B runs smoothly on 8 GB GPUs, while 14B or 32B handles multi-file React and Vite scaffolding cleanly.',
        ],
        code: `# Install or start Ollama locally\nollama serve\n\n# Pull recommended local coding models\nollama pull qwen2.5-coder:7b\nollama pull qwen2.5-coder:14b`,
      },
      {
        heading: '2. Launch Zoth Bolt (Local Bolt.diy Fork)',
        paragraphs: [
          'Inspect the live tool specification at /tools/zoth-webgen and start the workbench locally. Select Ollama (http://127.0.0.1:11434) in the provider picker — or switch per task across 19+ supported APIs including Anthropic, Google Gemini, OpenRouter, Groq, and OpenAI-compatible local servers.',
        ],
        code: `# Launch Zoth Studio with Zoth Bolt wired on your machine\nnpx @nullaitech/zoth studio\n# Verify Ollama endpoint is reachable from your local host\ncurl -s http://127.0.0.1:11434/api/tags | head -c 240`,
      },
      {
        heading: '3. Verify Core Web Vitals & Ship to Netlify',
        bullets: [
          'Keep initial bundles lean by code-splitting secondary routes with React.lazy() so your generated app hits 98–100 Mobile Lighthouse.',
          'Run the generated site through Zoth’s CWV Speed Engine (/tools/cwv-speed-engine) and PWA Manifest Builder (/tools/pwa-manifest-builder) before publishing.',
          'Export the full clean repository or deploy straight to Netlify with SPA redirects and strict security headers — zero platform lock-in.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is Zoth Bolt free to run with local Ollama models?',
        answer:
          'Yes. Zoth Bolt (/tools/zoth-webgen) is 100% free and open-access. When connected to local Ollama models, inference runs on your own CPU/GPU with $0 API costs and zero cloud prompts leaving your machine.',
      },
      {
        question: 'Which Ollama models work best for a local Bolt.diy fork?',
        answer:
          'For 8–12 GB VRAM, qwen2.5-coder:7b provides fast file diffs and clean Tailwind/React output. On 16–24 GB VRAM or unified memory, qwen2.5-coder:14b or deepseek-coder-v2 improves multi-file consistency.',
      },
      {
        question: 'Can I switch between local Ollama and cloud frontier models in the same project?',
        answer:
          'Yes. Zoth Bolt supports 19+ providers so you can draft UI components locally via Ollama and switch to Gemini, Claude, or OpenRouter when you need larger context windows.',
      },
    ],
  },
  {
    slug: 'pwa-manifest-service-worker-checklist',
    title: 'Free PWA Manifest & Service Worker Checklist (100 Lighthouse) | Zoth',
    h1: 'Free PWA Manifest & Service Worker Checklist (100 Lighthouse)',
    eyebrow: 'Compact Developer Guide · PWA Manifest & Core Web Vitals',
    description:
      'Production checklist for manifest.webmanifest, maskable icons, offline Service Worker caching, and 100/100/100/100 Mobile Lighthouse — paired with Zoth’s free local PWA Manifest Builder.',
    datePublished: '2026-12-26',
    readTime: '4 min read',
    lead:
      'Shipping an installable Progressive Web App without hurting Core Web Vitals comes down to four concrete artifacts: a valid manifest.webmanifest, crisp 192px/512px maskable icons, a non-blocking Service Worker cache strategy, and zero layout shift. Generate the entire bundle locally in /tools/pwa-manifest-builder.',
    featuredTools: [
      { id: 'pwa-manifest-builder', label: 'Open PWA Manifest Builder (/tools/pwa-manifest-builder)' },
      { id: 'cwv-speed-engine', label: 'CWV Speed Engine' },
      { id: 'aeo-graph-engine', label: 'AEO Schema.org @graph Engine' },
      { id: 'wcag-contrast-guard', label: 'WCAG Contrast Guard' },
    ],
    sections: [
      {
        heading: '1. Minimum Valid manifest.webmanifest',
        paragraphs: [
          'Every installable PWA requires name, short_name, start_url, display: "standalone", background_color, theme_color, and at least 192x192 and 512x512 PNG icons (including a maskable icon for Android adaptive launchers).',
        ],
        code: `{\n  "name": "Your App Name",\n  "short_name": "YourApp",\n  "start_url": "/",\n  "display": "standalone",\n  "background_color": "#FAF8F3",\n  "theme_color": "#111111",\n  "icons": [\n    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },\n    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable" }\n  ]\n}`,
      },
      {
        heading: '2. Service Worker Caching Without Stale HTML',
        bullets: [
          'Use Network-First for HTML navigation requests so users always receive fresh deploys while still falling back to cache offline.',
          'Use Cache-First or Stale-While-Revalidate for content-hashed static assets (/assets/*.js, /assets/*.css, fonts, icons).',
          'Register the Service Worker on window "load" (never synchronously in <head>) so it adds 0 ms to First Contentful Paint and Largest Contentful Paint.',
          'Version your CACHE_NAME on every deploy and prune old cache keys inside the activate event.',
        ],
      },
      {
        heading: '3. 100/100/100/100 Mobile Lighthouse Verification Gate',
        bullets: [
          'Link <link rel="manifest" href="/manifest.webmanifest" /> and <link rel="apple-touch-icon" href="/icons/icon-192.png" /> in <head>.',
          'Set explicit width/height on images and non-blocking font loading so CLS stays at 0.00.',
          'Verify WCAG AA text contrast across both light and dark modes with /tools/wcag-contrast-guard.',
          'Generate your ready-to-drop manifest.webmanifest, sw.js, and offline.html ZIP locally inside /tools/pwa-manifest-builder with zero signups.',
        ],
      },
    ],
    faq: [
      {
        question: 'What icon sizes are required for a valid PWA manifest?',
        answer:
          'At minimum, provide 192x192 and 512x512 PNG icons in manifest.webmanifest (with purpose "any maskable" on the 512px asset) plus an apple-touch-icon link in HTML for iOS home screens.',
      },
      {
        question: 'Does adding a Service Worker slow down Lighthouse mobile performance?',
        answer:
          'No, provided you register navigator.serviceWorker.register("/sw.js") after the window load event and keep precache lists focused on the core app shell instead of large media files.',
      },
      {
        question: 'Where can I generate a PWA manifest and Service Worker for free locally?',
        answer:
          'Use Zoth’s PWA Manifest Builder at /tools/pwa-manifest-builder. It runs 100% locally in your browser and exports manifest.webmanifest, sw.js, and offline fallback files with zero paywalls.',
      },
    ],
  },
];

export const GUIDE_BY_SLUG = Object.fromEntries(GUIDES.map((g) => [g.slug, g]));
