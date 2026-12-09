export const SITE_URL = "https://delentia.com"
export const SITE_NAME = "Delentia Labs"
export const SITE_DESCRIPTION = "Open-source agent runtime with a safety gate before tool calls, human-signed approvals and a signed audit log. Built by one person; no hosted service yet."
export const SITE_OG_IMAGE = `${SITE_URL}/opengraph-image`
export const SITE_VERSION = "2.4.5" // the newest delentia-os on PyPI (2026-11-22). scripts/version-lint.mjs fails the build if this is a version PyPI does not have
// Round 50: the private enterprise count (4,849) is not independently verifiable and was
// withdrawn (see /corrections). Every page that shows "verified tests" now shows the
// CI-verified public count below.
export const SITE_TEST_COUNT = 9912 // same suite as SITE_PUBLIC_SDK_TESTS: the public repository CI (the private suite is not counted anywhere)
export const SITE_PUBLIC_SDK_VERSION = "2.4.5" // the published release v2.4.5 (PyPI 2026-11-22); pyproject.toml on main may already name the next, unreleased number
export const SITE_PUBLIC_SDK_TESTS = 9912 // Delentia-OS CI run 43570824206 (commit 98b0688, 2026-11-14): 9912 passed · 62 skipped · 0 failed on Python 3.12, coverage 92.10%. Update from a real green CI run only.
// Compatibility evidence labels reused across public pages, metadata, and blog stat cards.
export const SITE_PUBLIC_SDK_EVIDENCE_LABEL = "Public SDK verification lane"
export const SITE_ENTERPRISE_EVIDENCE_LABEL = "CI-verified full suite" // was "Enterprise runtime snapshot" (withdrawn: not verifiable)
export const SITE_RESEARCH_EVIDENCE_LABEL = "Research evaluation lane"
export const SITE_PUBLIC_SDK_COVERAGE = "92.10%"
// Round 120M (item 3): where the public test count comes from, shown next to the number on every page
export const SITE_PUBLIC_SDK_RUN_ID = "43570824206"
export const SITE_PUBLIC_SDK_RUN_DATE = "2026-11-14"
export const SITE_PUBLIC_SDK_RUN_URL = `https://github.com/delentia-labs/Delentia-OS/actions/runs/${SITE_PUBLIC_SDK_RUN_ID}`
export const SITE_EVIDENCE_LAST_UPDATED = "2026-10-30"
export const SITE_MICROSERVICE_COUNT = 52 // measured 2026-10-12: 52 services of the private layer answered at the same time as containers on one machine (a 53rd cannot run yet); not a production figure. 62 was a count of folders and is withdrawn
export const SITE_ALGORITHM_COUNT = 41
export const SITE_LAYER_COUNT = 10 // Product layers L1-L10; L11 = CI/CD pipeline layer (internal only)
// The live MCP gateway (delentia-mcp-ecosystem, deployed on Cloudflare
// Workers) — the one part of the ecosystem installable and runnable today
// via `npx delentia-mcp`. Update these two only when the gateway's tool
// count or test suite actually changes; see TESTING_CANONICAL.md in that repo.
export const SITE_MCP_LIVE_TOOL_COUNT = 6 // evaluate_fdia, configure_policy, rct_think, compress_context, expand_context, orchestrate_swarm
export const SITE_MCP_TEST_COUNT = 286 // delentia-mcp ecosystem-ci run 36397567036 (2026-09-28), all passing
// Neither of these two is backed by an independent monitoring system or a
// published benchmark dataset/methodology yet — say so in the value itself so
// the caveat travels with the data to every consumer, not just this file.
export const SITE_UPTIME = "No SLA offered; uptime is not independently monitored"
export const SITE_HALLUCINATION_RATE = "not claimed"

export const SOCIAL_LINKS = {
  github: "https://github.com/delentia-labs",                         // org
  githubPersonal: "https://github.com/ittirit720",             // personal
  platformGithub: "https://github.com/delentia-labs/delentia-os",  // open-source SDK
  platformDocs: "https://delentia-labs.github.io/Delentia-OS/",    // GitHub Pages docs
  linkedin: "https://www.linkedin.com/in/ittirit-saengow/",   // personal LinkedIn
  twitter: "https://x.com/ittirit_rct",                       // personal X
  twitterHandle: "@ittirit_rct",
  biosite: "https://ittiritsaengow.link",                      // BIO / gravatar
  reddit: "https://www.reddit.com/user/WindLate5307/",        // Reddit
  discord: "https://discord.gg/delentia",
  kick: "https://kick.com/slumdog-arch",
  twitch: "https://www.twitch.tv/slumdog_arch",
  youtube: "https://www.youtube.com/@Slumdog_Arch",
} as const

export const PUBLIC_ROUTE_PRIORITIES: Record<string, number> = {
  "/": 1,
  "/pricing": 0.95,
  "/solutions": 0.9,
  "/products": 0.9,
  "/about": 0.85,
  "/company": 0.85,
  "/core-systems": 0.85,
  "/architecture": 0.8,
  "/research": 0.8,
  "/blog": 0.8,
  "/evaluation": 0.76,
  "/evaluation/enterprise-ai-governance-vs-generic-copilots": 0.7,
  "/evaluation/enterprise-ai-memory-vs-large-context-windows": 0.7,
  "/evaluation/dynamic-ai-routing-vs-static-orchestration": 0.7,
  "/evaluation/build-vs-buy-governed-ai-systems": 0.7,
  "/evaluation/enterprise-ai-platform-evaluation-checklist": 0.69,
  "/methodology": 0.74,
  "/benchmark-summary": 0.74,
  "/thailand-enterprise-trust": 0.73,
  "/glossary": 0.72,
  "/editorial-policy": 0.72,
  "/corrections": 0.7,
  "/status": 0.6,
  "/roadmap": 0.75,
  "/contact": 0.75,
  "/docs": 0.7,
  "/press": 0.77,
  "/authors": 0.72,
  "/authors/ittirit-saengow": 0.78,
  "/authors/rct-research-desk": 0.65,
  "/case-studies/stardew-valley": 0.71,
  "/compare": 0.75,
  "/compare/delentia-vs-hermes-agent": 0.8,
  "/compare/constitutional-ai-vs-rag": 0.75,
  "/compare/delentia-labs-vs-llm-apis": 0.75,
  "/compare/verification-vs-prompt-engineering": 0.75,
  "/compare/delentiadb-vs-vector-databases": 0.75,
  "/solutions/regional-ai": 0.78,
  "/technology/constitutional-ai": 0.78,
  "/technology/jitna": 0.78,
  "/technology/rct-7": 0.78,
  "/technology/rct-7-thinking": 0.78,
  "/philosophy": 0.72,
  "/philosophy/fdia": 0.74,
  "/philosophy/jitna": 0.73,
  "/philosophy/rct-7": 0.72,
  "/philosophy/intent-os": 0.70,
  "/philosophy/vision": 0.74,
  "/philosophy/values": 0.72,
  "/philosophy/ethics": 0.72,
  "/philosophy/approach": 0.72,
  "/philosophy/impact": 0.71,
  "/open-protocol": 0.76,
  "/genome": 0.80,
  "/genome/architect": 0.80,
  "/genome/artent": 0.80,
  "/genome/jitna": 0.82,
  "/genome/codex": 0.80,
  "/genome/signed-ai": 0.81,
  "/genome/vault": 0.78,
  "/genome/rct-7": 0.80,
  "/algorithms": 0.79,
  "/fdia": 0.78,
  "/protocols": 0.77,
  // Entity pages — high-value original knowledge pages for AIO/entity search
  "/entity/fdia-equation": 0.82,
  "/entity/jitna-protocol": 0.82,
  "/entity/rct-kernel": 0.80,
  "/entity/intent-profiles": 0.78,
  "/entity/governance-layer": 0.78,
  "/entity/memory-architecture": 0.78,
  // High-traffic routes without explicit priority (previously falling back to 0.65)
  "/benchmark": 0.78,
  "/whitepaper": 0.77,
  "/whitepaper/fdia-equation-v2": 0.82,
  "/whitepaper/jitna-rfc-001": 0.82,
  "/demo/fdia": 0.75,
  "/faq": 0.73,
  "/changelog": 0.72,
  "/use-cases": 0.70,
  "/integration": 0.70,
  "/platform": 0.68,
  "/community": 0.68,
  "/community/events": 0.62,
  "/community/forums": 0.62,
  "/community/members": 0.60,
  // Ecosystem Platform Hub — new developer-facing routes
  "/ecosystem": 0.80,
  "/ecosystem/github": 0.78,
  "/ecosystem/github/delentia-os": 0.77,
  "/ecosystem/github/infra": 0.72,
  "/packages": 0.80,
  "/packages/npm": 0.76,
  "/packages/pypi": 0.76,
  "/models": 0.82,
  "/models/delentia-slm-v0.2.8-toon": 0.79,
  "/models/delentia-slm-v0.2.9-toon": 0.79,
  "/playground": 0.74,
  "/downloads": 0.74,
}

export const PUBLIC_ROUTES = [
  "/",
  "/about",
  "/pricing",
  "/products",
  "/products/signed-ai",
  "/solutions",
  "/solutions/ai-hallucination-prevention",
  "/solutions/enterprise-ai-memory",
  "/solutions/dynamic-ai-routing",
  "/solutions/regional-ai",
  "/core-systems",
  "/architecture",
  "/genome",
  "/genome/architect",
  "/genome/artent",
  "/genome/jitna",
  "/genome/codex",
  "/genome/signed-ai",
  "/genome/vault",
  "/genome/rct-7",
  "/fdia",
  "/algorithms",
  "/benchmark",
  "/integration",
  "/protocols",
  "/protocols/jitna-rfc-001",
  "/protocols/fdia-equation",
  "/protocols/rct-7-mental-model",
  "/technology/constitutional-ai",
  "/technology/jitna",
  "/technology/rct-7",
  "/technology/rct-7-thinking",
  "/whitepaper",
  "/whitepaper/fdia-equation-v2",
  "/whitepaper/jitna-rfc-001",
  "/demo/fdia",
  "/use-cases",
  "/faq",
  "/changelog",
  "/company",
  "/company/careers",
  "/company/partners",
  "/research",
  "/docs",
  "/platform",
  "/community",
  "/community/events",
  "/community/forums",
  "/community/members",
  "/blog",
  "/methodology",
  "/editorial-policy",
  "/corrections",
  "/status",
  "/glossary",
  "/evaluation",
  "/evaluation/enterprise-ai-governance-vs-generic-copilots",
  "/evaluation/enterprise-ai-memory-vs-large-context-windows",
  "/evaluation/dynamic-ai-routing-vs-static-orchestration",
  "/evaluation/build-vs-buy-governed-ai-systems",
  "/evaluation/enterprise-ai-platform-evaluation-checklist",
  "/benchmark-summary",
  "/thailand-enterprise-trust",
  "/contact",
  "/press",
  "/privacy",
  "/terms",
  "/roadmap",
  "/authors",
  "/authors/ittirit-saengow",
  "/authors/rct-research-desk",
  "/case-studies/stardew-valley",
  "/compare",
  "/compare/delentia-vs-hermes-agent",
  "/compare/constitutional-ai-vs-rag",
  "/compare/delentia-labs-vs-llm-apis",
  "/compare/verification-vs-prompt-engineering",
  "/compare/delentiadb-vs-vector-databases",
  "/philosophy",
  "/philosophy/fdia",
  "/philosophy/jitna",
  "/philosophy/rct-7",
  "/philosophy/intent-os",
  "/philosophy/values",
  "/philosophy/vision",
  "/philosophy/ethics",
  "/philosophy/approach",
  "/philosophy/impact",
  "/open-protocol",
  // Entity pages — knowledge graph nodes for AI-optimized search
  "/entity/fdia-equation",
  "/entity/jitna-protocol",
  "/entity/rct-kernel",
  "/entity/intent-profiles",
  "/entity/governance-layer",
  "/entity/memory-architecture",
  // Ecosystem Platform Hub
  "/ecosystem",
  "/ecosystem/github",
  "/ecosystem/github/delentia-os",
  "/ecosystem/github/infra",
  "/packages",
  "/packages/npm",
  "/packages/pypi",
  "/models",
  "/models/delentia-slm-v0.2.8-toon",
  "/models/delentia-slm-v0.2.9-toon",
  "/playground",
  "/downloads",
] as const

export const NOINDEX_ROUTE_PREFIXES = [
  "/admin",
  "/analytics",
  "/monitor",
  "/owner",
  "/studio",
  "/test-console",
  "/websocket",
  "/api",
] as const