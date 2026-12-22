/**
 * Real tool -> Zoth Agent & Pantheon specialist mappings.
 * Core agent links resolve to real /tools/:id routes in src/data/tools.json.
 * Pantheon specialists match /mnt/zoth-dev/zoth-studio-v2/src/data/pantheon.js.
 */

export const CORE_AGENTS = {
  autobot: { id: 'zoth-autobot', name: 'Zoth AutoBot', role: 'Task routing & continuity' },
  botos: { id: 'zoth-bot-os', name: 'Zoth Bot OS', role: 'Multi-runtime orchestration' },
  chronicle: { id: 'zoth-memory-vault', name: 'Chronicle Vault', role: 'Session memory & recall' },
  neuromem: { id: 'neuro-memory-daemon', name: 'Neuro-Memory', role: 'STDP engram knowledge' },
  bolt: { id: 'zoth-webgen', name: 'Zoth Bolt', role: 'Local app builder' },
  cursorz: { id: 'vision-gesture-control', name: 'Zoth Cursorz', role: 'Computer-use automation' },
};

export const PANTHEON = {
  AZOTH: { name: 'Azoth', cadre: 'Architects', role: 'Prime Architect' },
  NEXUS: { name: 'Nexus', cadre: 'Architects', role: 'Lead Architect' },
  VIGIL: { name: 'Vigil', cadre: 'Architects', role: 'AST Arbiter' },
  MERCURY: { name: 'Mercury', cadre: 'Architects', role: 'Tool Executor' },
  GHOSTBYTE: { name: 'Ghostbyte', cadre: 'Architects', role: 'Vault Sentinel' },
  ATHENA: { name: 'Athena', cadre: 'Architects', role: 'AEO Architect' },
  CHRONOS: { name: 'Chronos', cadre: 'Code', role: 'DAG & Git Navigator' },
  DRACO: { name: 'Draco', cadre: 'Code', role: 'Consensus Arbiter' },
  IGNIS: { name: 'Ignis', cadre: 'Code', role: 'Pipeline Finisher' },
  KAI: { name: 'Kai', cadre: 'Code', role: 'Static Analysis' },
  LYCAN: { name: 'Lycan', cadre: 'Security', role: 'OWASP Sentinel' },
  ONYX: { name: 'Onyx', cadre: 'Security', role: 'Red-Team Auditor' },
  SCORPIUS: { name: 'Scorpius', cadre: 'Security', role: 'Zero-Day Gatekeeper' },
  KITSUNE: { name: 'Kitsune', cadre: 'Creative', role: 'Motion & Accessibility' },
  LEVIATHAN: { name: 'Leviathan', cadre: 'Creative', role: 'Vector Memory Recall' },
  AQUILA: { name: 'Aquila', cadre: 'Creative', role: 'Edge Dispatcher' },
  KRAKEN: { name: 'Kraken', cadre: 'Swarm', role: 'Serial & Packet Bridge' },
  AETHER: { name: 'Aether', cadre: 'Swarm', role: 'Swarm Overlord' },
};

const BY_CATEGORY = {
  'Memory & Brain': { core: ['chronicle', 'neuromem', 'autobot'], pantheon: ['LEVIATHAN', 'CHRONOS'] },
  'AI & Knowledge': { core: ['chronicle', 'neuromem', 'autobot'], pantheon: ['LEVIATHAN', 'VIGIL'] },
  'Swarm & Core': { core: ['autobot', 'botos', 'chronicle'], pantheon: ['AETHER', 'MERCURY', 'DRACO'] },
  'Autonomous Web': { core: ['bolt', 'autobot', 'cursorz'], pantheon: ['ATHENA', 'IGNIS'] },
  'Growth & SEO': { core: ['bolt', 'autobot'], pantheon: ['ATHENA', 'NEXUS'] },
  'Security & Recon': { core: ['autobot', 'botos'], pantheon: ['ONYX', 'LYCAN', 'SCORPIUS'] },
  'Security & OpSec': { core: ['autobot', 'botos'], pantheon: ['LYCAN', 'GHOSTBYTE'] },
  'Security & Network': { core: ['autobot', 'botos'], pantheon: ['KRAKEN', 'LYCAN'] },
  'Security & Enclave': { core: ['autobot', 'botos'], pantheon: ['GHOSTBYTE', 'SCORPIUS'] },
  'Media & 3D': { core: ['bolt', 'cursorz'], pantheon: ['KITSUNE', 'AQUILA'] },
  'Accessibility & UI': { core: ['bolt', 'cursorz'], pantheon: ['KITSUNE', 'VIGIL'] },
  'Voice & Real-Time': { core: ['botos', 'autobot'], pantheon: ['AQUILA', 'AETHER'] },
  'Hardware & OS': { core: ['botos', 'cursorz', 'autobot'], pantheon: ['KRAKEN', 'KAI'] },
  'System & Telemetry': { core: ['botos', 'autobot'], pantheon: ['KAI', 'AETHER'] },
  'Forensics & Telemetry': { core: ['chronicle', 'autobot'], pantheon: ['KAI', 'ONYX'] },
  'Automation': { core: ['autobot', 'cursorz', 'botos'], pantheon: ['MERCURY', 'IGNIS'] },
  'Planning': { core: ['chronicle', 'autobot'], pantheon: ['AZOTH', 'VIGIL'] },
  'Crypto & Ledger': { core: ['botos', 'autobot'], pantheon: ['GHOSTBYTE', 'DRACO'] },
  'Simulation & Testing': { core: ['autobot', 'botos'], pantheon: ['DRACO', 'ONYX'] },
  'Commerce & POD': { core: ['autobot', 'bolt'], pantheon: ['MERCURY', 'ATHENA'] },
  'Commerce & MCP': { core: ['autobot', 'botos'], pantheon: ['MERCURY', 'NEXUS'] },
  'Education & Growth': { core: ['chronicle', 'bolt'], pantheon: ['ATHENA', 'KITSUNE'] },
};

// Direct tool-specific overrides so flagship tools highlight exact pairings
const OVERRIDES = {
  'zoth-autobot': { core: ['botos', 'chronicle', 'neuromem'], pantheon: ['AETHER', 'CHRONOS', 'VIGIL'] },
  'zoth-bot-os': { core: ['autobot', 'chronicle', 'neuromem'], pantheon: ['NEXUS', 'AETHER', 'MERCURY'] },
  'zoth-memory-vault': { core: ['neuromem', 'autobot', 'botos'], pantheon: ['LEVIATHAN', 'CHRONOS'] },
  'neuro-memory-daemon': { core: ['chronicle', 'autobot', 'botos'], pantheon: ['LEVIATHAN', 'VIGIL'] },
  'zoth-webgen': { core: ['autobot', 'cursorz', 'chronicle'], pantheon: ['KITSUNE', 'IGNIS', 'NEXUS'] },
  'zoth-bolt': { core: ['autobot', 'cursorz', 'chronicle'], pantheon: ['KITSUNE', 'IGNIS', 'NEXUS'] },
  'vision-gesture-control': { core: ['autobot', 'botos'], pantheon: ['AQUILA', 'KITSUNE'] },
  'hexstrike-arsenal': { core: ['autobot', 'botos'], pantheon: ['ONYX', 'LYCAN', 'SCORPIUS'] },
};

export function getAgentsForTool(tool) {
  if (!tool) return { core: [], pantheon: [] };
  const rule = OVERRIDES[tool.id] || BY_CATEGORY[tool.category] || {
    core: ['autobot', 'botos'],
    pantheon: ['AZOTH', 'MERCURY'],
  };
  return {
    core: rule.core
      .map((k) => CORE_AGENTS[k])
      .filter((a) => a && a.id !== tool.id),
    pantheon: rule.pantheon.map((k) => PANTHEON[k]).filter(Boolean),
  };
}
