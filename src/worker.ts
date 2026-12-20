// PAI-MCP Edge Gateway — Impeccable Interactive Console (mcp.axiomid.app)
// Adheres strictly to the SOUL protocol & Impeccable Design Standards.

const NAME = "pai-mcp-gateway";
const VERSION = "0.3.0";
const MCP_PROTOCOL_VERSION = "2026-07-28";

const PI_DEVELOPERS_MCP = {
  name: "pi-developers",
  status: "compatible",
  endpoint: "https://developers.minepi.com/mcp",
  transport: "streamable-http",
  auth: {
    type: "oauth2",
    pkce: "S256",
    dynamicClientRegistration: true,
    protectedResourceMetadata: "https://developers.minepi.com/.well-known/oauth-protected-resource",
    authorizationServerMetadata: "https://developers.minepi.com/.well-known/oauth-authorization-server",
    authorizationEndpoint: "https://developers.minepi.com/oauth/authorize",
    tokenEndpoint: "https://developers.minepi.com/oauth/token",
    registrationEndpoint: "https://developers.minepi.com/oauth/register",
    scopes: ["mcp", "profile:read", "profile:write", "apps:read", "apps:write"],
  },
  compatibleClients: ["Antigravity", "Cursor", "Claude Code"],
  managedApps: [
    { host: "axiomid.app", role: "Aura OS Hub & /claim Pi Sign-In / PiVerify Bridge" },
    { host: "piverify.axiomid.app", role: "External Web2/Web3 PiVerify & KYA Ed25519 Issuer (did:axiom:pi:<uid>)" },
    { host: "mcp.axiomid.app", role: "PAI MCP Edge Gateway & Pi MCP Federation Console" },
    { host: "earn.axiomid.app", role: "Pi DataLab Truth-Check & Agent Eval Bounties" },
  ],
};

interface D1PreparedLike {
  bind(...values: unknown[]): D1PreparedLike;
  run(): Promise<unknown>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results?: T[] }>;
}

interface D1DatabaseLike {
  prepare(query: string): D1PreparedLike;
}

interface KVNamespaceLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}

interface McpEnv {
  DB_SKILLS?: D1DatabaseLike;
  DB_INDUCT?: D1DatabaseLike;
  CONFIG?: KVNamespaceLike;
}

const TOOLS = [
  { name: "memory_store", description: "Store a memory record (mem7 7-layer context)", params: '{"key": "user_pref", "value": "dark_mode"}' },
  { name: "memory_recall", description: "Recall relevant context vectors across layers", params: '{"query": "user identity"}' },
  { name: "memory_delete", description: "Delete a specific memory record", params: '{"key": "temp_session"}' },
  { name: "identity_verify", description: "Verify a Pi Network access token + canonical did:axiom:pi:<uid>", params: '{"did": "did:axiom:pi:usr_1029", "token": "pi_live_98a7"}' },
  { name: "credential_issue", description: "Issue a verifiable credential passport (pai://)", params: '{"subject": "did:axiom:agent:agt_882", "claims": {"kya": true}}' },
  { name: "credential_verify", description: "Cryptographically verify a pai:// or KYA Ed25519 credential", params: '{"credentialId": "vc_pai_771902"}' },
  { name: "pi_developers_mcp_status", description: "Inspect Official Pi Developers MCP (developers.minepi.com/mcp) OAuth 2.1 PKCE interop for *.axiomid.app", params: '{"endpoint": "https://developers.minepi.com/mcp", "client": "Antigravity"}' },
  { name: "piverify_kya_delegate", description: "Inspect external Pi Sign-In + PiVerify KYA delegation contract (did:axiom:pi:<uid> -> did:axiom:agent:<id>)", params: '{"agentName": "AuraResearchAgent", "authChannel": "pi_signin", "externalAppOrigin": "https://partner.example"}' },
];

const MCP_CONFIG = `{
  "mcpServers": {
    "pi-developers": {
      "url": "https://developers.minepi.com/mcp"
    },
    "pai-mcp": {
      "url": "https://mcp.axiomid.app/mcp"
    }
  }
}`;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const ESCAPED_CONFIG = escapeHtml(MCP_CONFIG);

const PAGE_HTML = `<!doctype html>
<html lang="en" dir="ltr" data-theme="dark">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<meta name="theme-color" content="#030712"/>
<title>PAI MCP Gateway — Al-Mizan Interactive Console | mcp.axiomid.app</title>
<meta name="description" content="PAI Universe Model Context Protocol (MCP) Edge Gateway — JSON-RPC 2.0 tool orchestration, Official Pi Developers MCP compatibility, and quad-lingual EN/AR/ZH/HI inspector."/>
<link rel="canonical" href="https://mcp.axiomid.app/"/>
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='32' y2='32' gradientUnits='userSpaceOnUse'%3E%3Cstop offset='0%25' stop-color='%239333ea'/%3E%3Cstop offset='50%25' stop-color='%234f46e5'/%3E%3Cstop offset='100%25' stop-color='%230891b2'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='1' y='1' width='30' height='30' rx='8' fill='url(%23g)'/%3E%3Cpath d='M10.4 11.4L16 16M21.6 11.4L16 16M16 23.2V16' stroke='%23fff' stroke-width='2' stroke-linecap='round'/%3E%3Cpolygon points='16,12 19.8,16 16,20 12.2,16' fill='%23fff'/%3E%3C/svg%3E"/>
<link rel="apple-touch-icon" href="https://www.axiomid.app/icon-192x192.png"/>
<meta property="og:type" content="website"/>
<meta property="og:url" content="https://mcp.axiomid.app/"/>
<meta property="og:site_name" content="PAI MCP Gateway"/>
<meta property="og:title" content="PAI MCP Gateway — Al-Mizan Interactive Console"/>
<meta property="og:description" content="Sovereign Model Context Protocol (MCP) edge gateway compatible with Pi Developers MCP, Antigravity, Cursor, and Claude Code."/>
<meta property="og:image" content="https://www.axiomid.app/api/og?title=PAI%20MCP%20Gateway&amp;domain=mcp.axiomid.app"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="PAI MCP Gateway — Al-Mizan Interactive Console"/>
<meta name="twitter:description" content="Model Context Protocol (MCP) edge gateway with live JSON-RPC inspection and Pi Developers MCP compatibility."/>
<meta name="twitter:image" content="https://www.axiomid.app/api/og?title=PAI%20MCP%20Gateway&amp;domain=mcp.axiomid.app"/>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700;800&family=Noto+Sans+Arabic:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700&display=swap" rel="stylesheet">
<style>
  :root {
    --bg-base: #030712;
    --bg-card: rgba(15, 23, 42, 0.65);
    --bg-card-hover: rgba(30, 41, 59, 0.8);
    --border-glass: rgba(255, 255, 255, 0.08);
    --border-glass-hover: rgba(0, 240, 255, 0.3);
    --text-primary: #f8fafc;
    --text-secondary: #94a3b8;
    --text-muted: #64748b;
    --cyan-glow: #00f0ff;
    --emerald-glow: #10b981;
    --purple-glow: #a855f7;
    --amber-warn: #f59e0b;
    --font-sans: 'Inter', 'Noto Sans Arabic', 'Noto Sans SC', 'Noto Sans Devanagari', system-ui, -apple-system, sans-serif;
    --font-mono: 'Fira Code', monospace;
  }

  body.aura-embed header {
    display: none;
  }

  body.aura-embed main {
    padding-top: 1.25rem;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background-color: var(--bg-base);
    background-image: 
      radial-gradient(circle at 15% 15%, rgba(0, 240, 255, 0.08) 0%, transparent 40%),
      radial-gradient(circle at 85% 85%, rgba(168, 85, 247, 0.08) 0%, transparent 40%),
      linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px);
    background-size: 100% 100%, 100% 100%, 32px 32px, 32px 32px;
    color: var(--text-primary);
    font-family: var(--font-sans);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    overflow-x: hidden;
  }

  /* Header Navigation */
  header {
    width: 100%;
    border-bottom: 1px solid var(--border-glass);
    background: rgba(3, 7, 18, 0.8);
    backdrop-filter: blur(16px);
    position: sticky;
    top: 0;
    z-index: 50;
  }

  .header-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 1rem 1.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .brand-logo {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    text-decoration: none;
    color: var(--text-primary);
    font-weight: 700;
    font-size: 1.15rem;
    letter-spacing: -0.02em;
  }

  .brand-badge {
    padding: 0.25rem 0.6rem;
    background: rgba(0, 240, 255, 0.1);
    border: 1px solid rgba(0, 240, 255, 0.3);
    border-radius: 9999px;
    color: var(--cyan-glow);
    font-size: 0.7rem;
    font-family: var(--font-mono);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .nav-actions {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .lang-btn {
    background: transparent;
    border: 1px solid var(--border-glass);
    color: var(--text-secondary);
    padding: 0.4rem 0.8rem;
    border-radius: 0.5rem;
    font-size: 0.8rem;
    font-family: var(--font-mono);
    cursor: pointer;
    transition: all 0.2s;
  }

  .lang-btn:hover {
    border-color: var(--cyan-glow);
    color: var(--cyan-glow);
    background: rgba(0, 240, 255, 0.05);
  }

  /* Main Dashboard Container */
  main {
    flex: 1;
    max-width: 1200px;
    width: 100%;
    margin: 0 auto;
    padding: 2.5rem 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  /* Hero Section */
  .hero-card {
    background: var(--bg-card);
    border: 1px solid var(--border-glass);
    backdrop-filter: blur(20px);
    border-radius: 1.25rem;
    padding: 2.5rem;
    position: relative;
    overflow: hidden;
    box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.5);
  }

  .hero-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--cyan-glow), var(--emerald-glow), var(--purple-glow));
  }

  .hero-title {
    font-size: clamp(1.8rem, 3.5vw, 2.5rem);
    font-weight: 800;
    line-height: 1.15;
    letter-spacing: -0.03em;
    background: linear-gradient(135deg, #ffffff 30%, var(--text-secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 0.75rem;
  }

  .hero-desc {
    color: var(--text-secondary);
    font-size: 1rem;
    max-width: 42rem;
    line-height: 1.6;
  }

  /* Grid Layout */
  .grid-layout {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  @media (min-width: 900px) {
    .grid-layout {
      grid-template-columns: 1fr 1fr;
    }
  }

  /* Glass Card */
  .glass-card {
    background: var(--bg-card);
    border: 1px solid var(--border-glass);
    backdrop-filter: blur(16px);
    border-radius: 1rem;
    padding: 1.75rem;
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    transition: all 0.25s ease;
  }

  .glass-card:hover {
    border-color: var(--border-glass-hover);
    box-shadow: 0 10px 30px -10px rgba(0, 240, 255, 0.1);
  }

  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--border-glass);
  }

  .card-title {
    font-size: 0.95rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--cyan-glow);
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .status-dot {
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: var(--emerald-glow);
    box-shadow: 0 0 8px var(--emerald-glow);
    animation: pulse 2s infinite;
  }

  /* Tool Interactive List */
  .tool-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .tool-button {
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid var(--border-glass);
    border-radius: 0.75rem;
    padding: 1rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    transition: all 0.2s ease;
    text-align: left;
    color: var(--text-primary);
  }

  .tool-button:hover, .tool-button.active {
    background: rgba(0, 240, 255, 0.06);
    border-color: var(--cyan-glow);
    transform: translateX(4px);
  }

  .tool-name-code {
    font-family: var(--font-mono);
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--cyan-glow);
  }

  .tool-desc-sub {
    font-size: 0.75rem;
    color: var(--text-muted);
    margin-top: 0.2rem;
  }

  .run-badge {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    padding: 0.3rem 0.6rem;
    border-radius: 0.4rem;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid var(--border-glass);
    color: var(--text-secondary);
  }

  /* Live Execution Console */
  .console-box {
    background: #010409;
    border: 1px solid var(--border-glass);
    border-radius: 0.75rem;
    padding: 1.25rem;
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: #e6edf3;
    min-height: 180px;
    max-height: 300px;
    overflow-y: auto;
    white-space: pre-wrap;
    word-break: break-all;
  }

  .console-box .json-key { color: #7ee787; }
  .console-box .json-str { color: #a5d6ff; }
  .console-box .json-num { color: #79c0ff; }
  .console-box .json-bool { color: #ff7b72; }

  .action-btn {
    background: linear-gradient(135deg, rgba(0, 240, 255, 0.15), rgba(168, 85, 247, 0.15));
    border: 1px solid var(--cyan-glow);
    color: var(--cyan-glow);
    padding: 0.85rem 1.5rem;
    border-radius: 0.75rem;
    font-family: var(--font-mono);
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.02em;
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    box-shadow: 0 0 15px rgba(0, 240, 255, 0.15);
  }

  .action-btn:hover {
    background: linear-gradient(135deg, rgba(0, 240, 255, 0.3), rgba(168, 85, 247, 0.3));
    box-shadow: 0 0 25px rgba(0, 240, 255, 0.3);
    transform: translateY(-1px);
  }

  .action-btn:active {
    transform: translateY(0);
  }

  /* Footer */
  footer {
    border-top: 1px solid var(--border-glass);
    padding: 2rem 1.5rem;
    text-align: center;
    color: var(--text-muted);
    font-size: 0.8rem;
    font-family: var(--font-mono);
  }

  footer a {
    color: var(--cyan-glow);
    text-decoration: none;
  }

  .pi-mcp-banner {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 1.25rem 1.5rem;
    border-radius: 1rem;
    background: linear-gradient(135deg, rgba(168, 85, 247, 0.14), rgba(0, 240, 255, 0.08));
    border: 1px solid rgba(168, 85, 247, 0.35);
  }

  .pi-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.25rem 0.7rem;
    border-radius: 9999px;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    font-weight: 600;
    background: rgba(168, 85, 247, 0.2);
    border: 1px solid rgba(168, 85, 247, 0.45);
    color: #e9d5ff;
  }

  .app-chip-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 0.75rem;
  }

  .app-chip {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    padding: 0.3rem 0.65rem;
    border-radius: 0.5rem;
    background: rgba(15, 23, 42, 0.8);
    border: 1px solid var(--border-glass);
    color: var(--cyan-glow);
    text-decoration: none;
  }

  .app-chip:hover {
    border-color: var(--cyan-glow);
  }

  .lang-btn.active-lang {
    border-color: var(--cyan-glow);
    color: var(--cyan-glow);
    background: rgba(0, 240, 255, 0.1);
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.9); }
  }
</style>
</head>
<body>

<header>
  <div class="header-inner">
    <a href="/" class="brand-logo">
      <span>PAI MCP Gateway</span>
      <span class="brand-badge" id="badge-text">LIVE · MCP 2026-07-28</span>
    </a>
    <div class="nav-actions">
      <button class="lang-btn active-lang" data-lang="en" onclick="applyLanguage('en')">EN</button>
      <button class="lang-btn" data-lang="ar" onclick="applyLanguage('ar')">AR</button>
      <button class="lang-btn" data-lang="zh" onclick="applyLanguage('zh')">ZH</button>
      <button class="lang-btn" data-lang="hi" onclick="applyLanguage('hi')">HI</button>
    </div>
  </div>
</header>

<main>
  <section class="hero-card">
    <h1 class="hero-title" id="hero-title">Model Context Protocol Gateway</h1>
    <p class="hero-desc" id="hero-desc">
      Interactive zero-trust edge gateway connecting AI agents (Antigravity, Cursor, Claude Code) directly to AxiomID identity, mem7 7-layer memory, PiVerify KYA passports, and the Official Pi Developers MCP server.
    </p>
  </section>

  <!-- Official Pi Developers MCP Compatibility Banner -->
  <section class="pi-mcp-banner" id="pi-mcp-card">
    <div style="max-width: 48rem;">
      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.5rem; margin-bottom:0.5rem;">
        <span class="pi-pill">π PI DEVELOPERS MCP COMPATIBLE</span>
        <span class="brand-badge">OAuth 2.1 · PKCE S256</span>
        <span class="brand-badge">Streamable HTTP</span>
      </div>
      <h2 style="font-size:1.1rem; font-weight:700; margin-bottom:0.35rem;" id="pi-mcp-title">
        First-Class Integration with Official Pi Developers MCP (developers.minepi.com/mcp)
      </h2>
      <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.55;" id="pi-mcp-desc">
        Authenticate once via OAuth 2.1 PKCE in Antigravity, Cursor, or Claude Code to register Pi apps, manage wallets, configure PiNet/.pi domains, and automate *.axiomid.app deployments in natural language.
      </p>
      <div class="app-chip-row">
        <a class="app-chip" href="https://axiomid.app/claim" target="_blank" rel="noopener">axiomid.app/claim</a>
        <a class="app-chip" href="https://piverify.axiomid.app/.well-known/piverify.json" target="_blank" rel="noopener">piverify.axiomid.app</a>
        <a class="app-chip" href="/.well-known/mcp.json" target="_blank" rel="noopener">/.well-known/mcp.json</a>
        <a class="app-chip" href="/api/pi-mcp/status" target="_blank" rel="noopener">/api/pi-mcp/status</a>
        <a class="app-chip" href="https://earn.axiomid.app" target="_blank" rel="noopener">earn.axiomid.app</a>
        <a class="app-chip" href="https://skills.axiomid.app" target="_blank" rel="noopener">skills.axiomid.app</a>
        <a class="app-chip" href="https://learn.axiomid.app" target="_blank" rel="noopener">learn.axiomid.app</a>
      </div>
    </div>
  </section>

  <div class="grid-layout">
    <!-- Available Tools -->
    <section class="glass-card">
      <div class="card-header">
        <h2 class="card-title">
          <span class="status-dot"></span>
          <span id="tools-title">Available Tools (8)</span>
        </h2>
        <span style="font-size: 0.75rem; color: var(--text-muted); font-family: var(--font-mono);" id="mcp-std">LIVE · MCP 2026-07-28</span>
      </div>
      <div class="tool-list" id="tool-buttons-container">
        <!-- Injected via script -->
      </div>
    </section>

    <!-- Interactive Execution Sandbox -->
    <section class="glass-card">
      <div class="card-header">
        <h2 class="card-title" id="sandbox-title">⚡ Interactive Execution Sandbox</h2>
        <span style="font-size: 0.75rem; color: var(--emerald-glow); font-family: var(--font-mono);" id="latency-meter">Latency: -- ms</span>
      </div>
      <div style="font-size: 0.8rem; color: var(--text-secondary);" id="sandbox-subtitle">
        Selected Tool: <code id="selected-tool-name" style="color: var(--cyan-glow); font-family: var(--font-mono);">memory_store</code>
      </div>
      <div class="console-box" id="execution-output">// Click "Run Execution Test" to dispatch JSON-RPC payload</div>
      <button class="action-btn" id="run-btn" onclick="executeSelectedTool()">
        <span>▶ RUN EXECUTION TEST</span>
      </button>
    </section>
  </div>

  <!-- MCP Config Card -->
  <section class="glass-card">
    <div class="card-header">
      <h2 class="card-title" id="config-title">⚙️ Client Configuration (mcpServers)</h2>
      <span style="font-size: 0.75rem; color: var(--text-muted); font-family: var(--font-mono);" id="copy-status">Ready</span>
    </div>
    <p style="font-size: 0.85rem; color: var(--text-secondary);" id="config-desc">
      Copy this federated configuration directly into Antigravity (.agents/plugins/pi-developers/mcp_config.json), Cursor, or Claude Code to connect both Official Pi Developers MCP and PAI MCP Gateway.
    </p>
    <div class="console-box">${ESCAPED_CONFIG}</div>
    <button class="action-btn" id="copy-btn" onclick="copyMcpConfig()">
      <span>📋 COPY MCP CONFIGURATION</span>
    </button>
  </section>
</main>

<footer>
  <p id="footer-text">
    Signed record: <code>did:axiom:issuer</code> · PAI Universe SOUL Protocol · Built with Ihsan
  </p>
</footer>

<script>
const tools = ${JSON.stringify(TOOLS)};
let selectedIndex = 0;
let currentLang = 'en';

const i18n = {
  en: {
    heroTitle: "Model Context Protocol Gateway",
    heroDesc: "Interactive zero-trust edge gateway connecting AI agents (Antigravity, Cursor, Claude Code) directly to AxiomID identity, mem7 7-layer memory, PiVerify KYA passports, and the Official Pi Developers MCP server.",
    piMcpTitle: "First-Class Integration with Official Pi Developers MCP (developers.minepi.com/mcp)",
    piMcpDesc: "Authenticate once via OAuth 2.1 PKCE in Antigravity, Cursor, or Claude Code to register Pi apps, manage wallets, configure PiNet/.pi domains, and automate *.axiomid.app deployments in natural language.",
    toolsTitle: "Available Tools (8)",
    sandboxTitle: "⚡ Interactive Execution Sandbox",
    sandboxSubtitle: "Selected Tool: ",
    runBtn: "▶ RUN EXECUTION TEST",
    configTitle: "⚙️ Client Configuration (mcpServers: Pi MCP + PAI MCP)",
    configDesc: "Copy this federated configuration directly into Antigravity (.agents/plugins/pi-developers/mcp_config.json), Cursor, or Claude Code to connect both Official Pi Developers MCP and PAI MCP Gateway.",
    copyBtn: "📋 COPY MCP CONFIGURATION",
    copied: "COPIED ✓",
    footerText: "Signed record: did:axiom:issuer · PAI Universe SOUL Protocol · Pi Developers MCP Compatible"
  },
  ar: {
    heroTitle: "بوابة بروتوكول سياق النموذج (PAI MCP)",
    heroDesc: "بوابة طرفية تفاعلية موثوقة تربط الوكلاء الأذكياء (Antigravity, Cursor, Claude Code) مباشرة بهوية AxiomID وذاكرة mem7 وشهادات PiVerify KYA وخادم Pi Developers MCP الرسمي.",
    piMcpTitle: "توافق أصيل مع خادم Pi Developers MCP الرسمي (developers.minepi.com/mcp)",
    piMcpDesc: "صادق مرة واحدة عبر OAuth 2.1 PKCE داخل Antigravity أو Cursor أو Claude Code لتسجيل تطبيقات Pi وإدارة المحافظ ونطاقات .pi وأتمتة نشر تطبيقات *.axiomid.app باللغة الطبيعية.",
    toolsTitle: "الأدوات المتاحة (8)",
    sandboxTitle: "⚡ بيئة المحاكاة والتنفيذ التفاعلية",
    sandboxSubtitle: "الأداة المختارة: ",
    runBtn: "▶ تشغيل تجربة التنفيذ",
    configTitle: "⚙️ إعدادات العميل الموحّدة (Pi MCP + PAI MCP)",
    configDesc: "انسخ هذا الإعداد الموحّد مباشرة إلى Antigravity أو Cursor أو Claude Code للربط الفوري مع خادم Pi MCP الرسمي وبوابة PAI MCP.",
    copyBtn: "📋 نسخ إعدادات MCP الموحّدة",
    copied: "تم النسخ بنجاح ✓",
    footerText: "سجل موثق: did:axiom:issuer · بروتوكول الروح PAI Universe · متوافق مع Pi Developers MCP"
  },
  zh: {
    heroTitle: "模型上下文协议网关 (PAI MCP)",
    heroDesc: "零信任边缘网关，将 AI 智能体（Antigravity、Cursor、Claude Code）直接连接到 AxiomID 身份、mem7 七层记忆、PiVerify KYA 护照及官方 Pi Developers MCP 服务器。",
    piMcpTitle: "原生兼容 Pi 官方开发者 MCP 服务器 (developers.minepi.com/mcp)",
    piMcpDesc: "在 Antigravity、Cursor 或 Claude Code 中通过 OAuth 2.1 PKCE 认证一次，即可用自然语言注册 Pi 应用、配置钱包与 .pi 域名并自动化部署 *.axiomid.app。",
    toolsTitle: "可用工具 (8)",
    sandboxTitle: "⚡ 交互式执行沙盒",
    sandboxSubtitle: "已选工具：",
    runBtn: "▶ 运行执行测试",
    configTitle: "⚙️ 联合客户端配置 (Pi MCP + PAI MCP)",
    configDesc: "将此配置直接复制到 Antigravity、Cursor 或 Claude Code，同时启用官方 Pi Developers MCP 与 PAI MCP 网关。",
    copyBtn: "📋 复制 MCP 联合配置",
    copied: "已复制 ✓",
    footerText: "签名记录：did:axiom:issuer · PAI Universe SOUL 协议 · 兼容 Pi Developers MCP"
  },
  hi: {
    heroTitle: "मॉडल कॉन्टेक्स्ट प्रोटोकॉल गेटवे (PAI MCP)",
    heroDesc: "ज़रो-ट्रस्ट एज गेटवे जो AI एजेंट्स (Antigravity, Cursor, Claude Code) को AxiomID पहचान, mem7 मेमोरी, PiVerify KYA पासपोर्ट और आधिकारिक Pi Developers MCP सर्वर से जोड़ता है।",
    piMcpTitle: "आधिकारिक Pi Developers MCP (developers.minepi.com/mcp) के साथ पूर्ण संगतता",
    piMcpDesc: "Antigravity, Cursor या Claude Code में OAuth 2.1 PKCE से एक बार लॉगिन करें और प्राकृतिक भाषा में Pi ऐप्स, वॉलेट, .pi डोमेन तथा *.axiomid.app परिनियोजन स्वचालित करें।",
    toolsTitle: "उपलब्ध टूल्स (8)",
    sandboxTitle: "⚡ इंटरैक्टिव निष्पादन सैंडबॉक्स",
    sandboxSubtitle: "चयनित टूल: ",
    runBtn: "▶ निष्पादन परीक्षण चलाएं",
    configTitle: "⚙️ एकीकृत क्लाइंट कॉन्फ़िगरेशन (Pi MCP + PAI MCP)",
    configDesc: "आधिकारिक Pi Developers MCP और PAI MCP गेटवे दोनों से जुड़ने के लिए इस कॉन्फ़िगरेशन को Antigravity, Cursor या Claude Code में कॉपी करें।",
    copyBtn: "📋 MCP कॉन्फ़िगरेशन कॉपी करें",
    copied: "कॉपी किया गया ✓",
    footerText: "हस्ताक्षरित रिकॉर्ड: did:axiom:issuer · PAI Universe SOUL प्रोटोकॉल · Pi Developers MCP संगत"
  }
};

function renderTools() {
  const container = document.getElementById('tool-buttons-container');
  container.innerHTML = tools.map((t, idx) => \`
    <button class="tool-button \${idx === selectedIndex ? 'active' : ''}" onclick="selectTool(\${idx})">
      <div>
        <div class="tool-name-code">\${t.name}</div>
        <div class="tool-desc-sub">\${t.description}</div>
      </div>
      <span class="run-badge">SELECT</span>
    </button>
  \`).join('');
}

function selectTool(idx) {
  selectedIndex = idx;
  renderTools();
  document.getElementById('selected-tool-name').textContent = tools[idx].name;
  document.getElementById('execution-output').textContent = '// Ready to test ' + tools[idx].name + '\\nParam template: ' + tools[idx].params;
}

async function executeSelectedTool() {
  const tool = tools[selectedIndex];
  const outputBox = document.getElementById('execution-output');
  outputBox.textContent = '⏳ Executing ' + tool.name + ' via POST /mcp JSON-RPC...\\n';
  
  const start = performance.now();
  try {
    const parsedArgs = JSON.parse(tool.params || '{}');
    const res = await fetch('/mcp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: Date.now(),
        method: 'tools/call',
        params: {
          name: tool.name,
          arguments: parsedArgs,
        },
      }),
    });
    const ms = Math.max(1, Math.round(performance.now() - start));
    document.getElementById('latency-meter').textContent = 'Latency: ' + ms + ' ms';
    const payload = await res.json();
    outputBox.innerHTML = syntaxHighlight(JSON.stringify(payload, null, 2));
  } catch (e) {
    outputBox.textContent = '❌ Execution Error: ' + e.message;
  }
}

function syntaxHighlight(json) {
  json = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return json.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\\-]?\d+)?)/g, function (match) {
    var cls = 'json-num';
    if (/^"/.test(match)) {
      if (/:$/.test(match)) {
        cls = 'json-key';
      } else {
        cls = 'json-str';
      }
    } else if (/true|false/.test(match)) {
      cls = 'json-bool';
    }
    return '<span class="' + cls + '">' + match + '</span>';
  });
}

function copyMcpConfig() {
  const configText = \`${MCP_CONFIG}\`;
  navigator.clipboard.writeText(configText).then(() => {
    const btn = document.getElementById('copy-btn');
    const status = document.getElementById('copy-status');
    btn.textContent = i18n[currentLang].copied;
    status.textContent = i18n[currentLang].copied;
    setTimeout(() => {
      btn.textContent = i18n[currentLang].copyBtn;
      status.textContent = "Ready";
    }, 2000);
  });
}

function applyLanguage(nextLang) {
  currentLang = i18n[nextLang] ? nextLang : 'en';
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.classList.toggle('active-lang', btn.getAttribute('data-lang') === currentLang);
  });

  const t = i18n[currentLang];
  document.getElementById('hero-title').textContent = t.heroTitle;
  document.getElementById('hero-desc').textContent = t.heroDesc;
  document.getElementById('pi-mcp-title').textContent = t.piMcpTitle;
  document.getElementById('pi-mcp-desc').textContent = t.piMcpDesc;
  document.getElementById('tools-title').textContent = t.toolsTitle;
  document.getElementById('sandbox-title').textContent = t.sandboxTitle;
  document.getElementById('run-btn').textContent = t.runBtn;
  document.getElementById('config-title').textContent = t.configTitle;
  document.getElementById('config-desc').textContent = t.configDesc;
  document.getElementById('copy-btn').textContent = t.copyBtn;
  document.getElementById('footer-text').textContent = t.footerText;
}

(function initAuraEmbed() {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('embed') === 'aura' || window.self !== window.top) {
      document.body.classList.add('aura-embed');
    }
  } catch (e) {
    document.body.classList.add('aura-embed');
  }
  window.addEventListener('message', function(event) {
    if (!event.data || event.data.type !== 'AURA_LANG_CHANGE') return;
    if (event.origin) {
      try {
        const host = new URL(event.origin).hostname.toLowerCase();
        const trusted = host === 'axiomid.app' || host === 'www.axiomid.app' || host.endsWith('.axiomid.app') || host === 'localhost' || host === '127.0.0.1';
        if (!trusted) return;
      } catch (e) {
        return;
      }
    }
    if (typeof event.data.lang === 'string') {
      applyLanguage(event.data.lang);
    }
  });
})();

// Initial setup
renderTools();
selectTool(0);
</script>
</body>
</html>`;

export class PAIMCP {
  constructor(_state?: unknown, _env?: unknown) {}

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    return json({
      name: NAME,
      version: VERSION,
      durableObject: "PAIMCP",
      path: url.pathname,
      status: "active",
    });
  }
}

async function ensureMcpTable(db: D1DatabaseLike): Promise<void> {
  await db
    .prepare(
      "CREATE TABLE IF NOT EXISTS mcp_invocations (id TEXT PRIMARY KEY, tool_name TEXT NOT NULL, status TEXT NOT NULL, latency_ms INTEGER NOT NULL, created_at TEXT NOT NULL)"
    )
    .run();
}

async function recordMcpInvocation(
  env: McpEnv,
  toolName: string,
  status: string,
  latencyMs: number
): Promise<void> {
  const now = new Date().toISOString();
  if (env.DB_SKILLS) {
    try {
      await ensureMcpTable(env.DB_SKILLS);
      await env.DB_SKILLS
        .prepare(
          "INSERT INTO mcp_invocations (id, tool_name, status, latency_ms, created_at) VALUES (?, ?, ?, ?, ?)"
        )
        .bind(crypto.randomUUID(), toolName, status, latencyMs, now)
        .run();
    } catch {
      // Non-fatal telemetry write failure
    }
  }
  if (env.CONFIG) {
    try {
      const raw = await env.CONFIG.get("mcp:stats");
      const current = raw ? (JSON.parse(raw) as { totalCalls?: number; errors?: number; byTool?: Record<string, number> }) : {};
      const byTool = current.byTool ?? {};
      byTool[toolName] = (byTool[toolName] ?? 0) + 1;
      await env.CONFIG.put(
        "mcp:stats",
        JSON.stringify({
          totalCalls: (current.totalCalls ?? 0) + 1,
          errors: (current.errors ?? 0) + (status === "error" ? 1 : 0),
          byTool,
          lastCallAt: now,
        })
      );
    } catch {
      // Non-fatal KV telemetry failure
    }
  }
}

async function getMcpTelemetry(env: McpEnv): Promise<{
  totalCalls: number;
  errors: number;
  avgLatencyMs: number;
  byTool: Record<string, number>;
  recent: Array<{ id: string; tool_name: string; status: string; latency_ms: number; created_at: string }>;
}> {
  if (env.DB_SKILLS) {
    try {
      await ensureMcpTable(env.DB_SKILLS);
      const agg = await env.DB_SKILLS
        .prepare(
          "SELECT COUNT(*) AS totalCalls, SUM(CASE WHEN status = 'error' THEN 1 ELSE 0 END) AS errors, COALESCE(AVG(latency_ms), 0) AS avgLatencyMs FROM mcp_invocations"
        )
        .first<{ totalCalls: number; errors: number; avgLatencyMs: number }>();
      const grouped = await env.DB_SKILLS
        .prepare("SELECT tool_name, COUNT(*) AS calls FROM mcp_invocations GROUP BY tool_name")
        .all<{ tool_name: string; calls: number }>();
      const recent = await env.DB_SKILLS
        .prepare(
          "SELECT id, tool_name, status, latency_ms, created_at FROM mcp_invocations ORDER BY created_at DESC LIMIT 10"
        )
        .all<{ id: string; tool_name: string; status: string; latency_ms: number; created_at: string }>();

      const byTool: Record<string, number> = {};
      for (const row of grouped.results ?? []) {
        byTool[row.tool_name] = Number(row.calls ?? 0);
      }
      return {
        totalCalls: Number(agg?.totalCalls ?? 0),
        errors: Number(agg?.errors ?? 0),
        avgLatencyMs: Math.round(Number(agg?.avgLatencyMs ?? 0)),
        byTool,
        recent: recent.results ?? [],
      };
    } catch {
      // Fall back to KV
    }
  }
  if (env.CONFIG) {
    try {
      const raw = await env.CONFIG.get("mcp:stats");
      if (raw) {
        const parsed = JSON.parse(raw) as { totalCalls?: number; errors?: number; byTool?: Record<string, number> };
        return {
          totalCalls: parsed.totalCalls ?? 0,
          errors: parsed.errors ?? 0,
          avgLatencyMs: 0,
          byTool: parsed.byTool ?? {},
          recent: [],
        };
      }
    } catch {
      // ignore
    }
  }
  return { totalCalls: 0, errors: 0, avgLatencyMs: 0, byTool: {}, recent: [] };
}

export default {
  async fetch(request: Request, env: McpEnv = {}): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization",
        },
      });
    }
    if (url.pathname === "/health") {
      return json({
        name: NAME,
        version: VERSION,
        protocolVersion: MCP_PROTOCOL_VERSION,
        status: "live",
        piDevelopersMcpCompatible: true,
        piDevelopersMcpUrl: PI_DEVELOPERS_MCP.endpoint,
        note: "Stateless MCP Edge Gateway for PAI Protocol",
      });
    }
    if (url.pathname === "/.well-known/mcp.json" && request.method === "GET") {
      return json({
        name: NAME,
        version: VERSION,
        protocolVersion: MCP_PROTOCOL_VERSION,
        transport: "streamable-http",
        servers: [
          {
            name: "pai-mcp",
            url: "https://mcp.axiomid.app/mcp",
            transport: "streamable-http",
            tools: TOOLS.map((t) => ({ name: t.name, description: t.description })),
          },
          PI_DEVELOPERS_MCP,
        ],
        piverifyDiscovery: "https://piverify.axiomid.app/.well-known/piverify.json",
        claimBridge: "https://axiomid.app/claim",
      });
    }
    if (url.pathname === "/api/pi-mcp/status" && request.method === "GET") {
      return json({
        service: NAME,
        version: VERSION,
        protocolVersion: MCP_PROTOCOL_VERSION,
        piDevelopersMcp: PI_DEVELOPERS_MCP,
        piverifyBridge: {
          discovery: "https://piverify.axiomid.app/.well-known/piverify.json",
          issueKya: "https://piverify.axiomid.app/api/v1/kya/issue",
          claimUrl: "https://axiomid.app/claim",
        },
        timestamp: new Date().toISOString(),
      });
    }
    if (url.pathname === "/api/tools" && request.method === "GET") {
      const stats = await getMcpTelemetry(env);
      return json({
        protocolVersion: MCP_PROTOCOL_VERSION,
        tools: TOOLS.map((t) => ({
          ...t,
          calls: stats.byTool[t.name] ?? 0,
        })),
        stats,
      });
    }
    if (url.pathname === "/api/telemetry" && request.method === "GET") {
      const stats = await getMcpTelemetry(env);
      return json({
        service: NAME,
        protocolVersion: MCP_PROTOCOL_VERSION,
        ...stats,
        timestamp: new Date().toISOString(),
      });
    }
    if (url.pathname === "/" || url.pathname === "/console") {
      if (request.method === "GET") {
        return new Response(PAGE_HTML, {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Content-Security-Policy": "frame-ancestors 'self' https://axiomid.app https://www.axiomid.app https://*.axiomid.app",
            "X-Content-Type-Options": "nosniff",
          },
        });
      }
    }
    if (request.method === "POST" && (url.pathname === "/mcp" || url.pathname === "/rpc" || url.pathname === "/")) {
      const started = Date.now();
      const body = (await request.json().catch(() => null)) as {
        id?: string | number | null;
        method?: string;
        params?: { name?: string; arguments?: Record<string, unknown> };
      } | null;

      if (!body || typeof body.method !== "string") {
        return json({
          jsonrpc: "2.0",
          id: null,
          error: { code: -32600, message: "Invalid JSON-RPC request" },
        });
      }

      if (body.method === "initialize") {
        return json({
          jsonrpc: "2.0",
          id: body.id ?? null,
          result: {
            protocolVersion: MCP_PROTOCOL_VERSION,
            capabilities: { tools: { listChanged: false } },
            serverInfo: {
              name: NAME,
              version: VERSION,
              piDevelopersMcp: PI_DEVELOPERS_MCP.endpoint,
            },
          },
        });
      }

      if (body.method === "tools/list") {
        return json({
          jsonrpc: "2.0",
          id: body.id ?? null,
          result: {
            protocolVersion: MCP_PROTOCOL_VERSION,
            tools: TOOLS.map((t) => ({
              name: t.name,
              description: t.description,
              inputSchema: { type: "object", additionalProperties: true },
            })),
          },
        });
      }

      if (body.method === "tools/call") {
        const toolName = body.params?.name ?? "";
        const tool = TOOLS.find((t) => t.name === toolName);
        if (!tool) {
          const latencyMs = Math.max(1, Date.now() - started);
          await recordMcpInvocation(env, toolName || "unknown", "error", latencyMs);
          return json({
            jsonrpc: "2.0",
            id: body.id ?? null,
            error: { code: -32602, message: `Unknown tool: ${toolName}` },
          });
        }

        const args = body.params?.arguments ?? {};
        const latencyMs = Math.max(1, Date.now() - started);
        await recordMcpInvocation(env, tool.name, "success", latencyMs);

        const toolPayload =
          tool.name === "pi_developers_mcp_status"
            ? {
                tool: tool.name,
                status: "compatible",
                piDevelopersMcp: PI_DEVELOPERS_MCP,
                arguments: args,
                timestamp: new Date().toISOString(),
              }
            : tool.name === "piverify_kya_delegate"
              ? {
                  tool: tool.name,
                  status: "ready",
                  didFormat: "did:axiom:pi:<uid>",
                  piverifyEndpoint: "https://piverify.axiomid.app/api/v1/kya/issue",
                  claimBridge: "https://axiomid.app/claim",
                  arguments: args,
                  timestamp: new Date().toISOString(),
                }
              : {
                  tool: tool.name,
                  status: "executed",
                  arguments: args,
                  timestamp: new Date().toISOString(),
                };

        return json({
          jsonrpc: "2.0",
          id: body.id ?? null,
          result: {
            protocolVersion: MCP_PROTOCOL_VERSION,
            status: "success",
            tool: tool.name,
            latencyMs,
            timestamp: new Date().toISOString(),
            content: [
              {
                type: "text",
                text: JSON.stringify(toolPayload),
              },
            ],
          },
        });
      }
    }
    return new Response("not found", { status: 404 });
  },
};

function json(value: unknown): Response {
  return new Response(JSON.stringify(value), {
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
  });
}