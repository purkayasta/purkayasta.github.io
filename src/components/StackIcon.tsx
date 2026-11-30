import { siBlazor, siBootstrap, siClaudecode, siDocker, siDotnet, siGithubactions, siGithubcopilot, siJavascript, siMongodb, siModelcontextprotocol, siOllama, siPostgresql, siReact, siRedis, siTailwindcss } from 'simple-icons'

const icons: Record<string, { path: string; hex: string }> = {
  '.NET': siDotnet, JavaScript: siJavascript, 'Blazor (WASM & Server)': siBlazor,
  React: siReact, 'Tailwind CSS': siTailwindcss, Bootstrap: siBootstrap,
  'Claude Code': siClaudecode, 'GitHub Copilot': siGithubcopilot, Ollama: siOllama,
  PostgreSQL: siPostgresql, MongoDB: siMongodb, Redis: siRedis,
  Docker: siDocker, 'GitHub Actions': siGithubactions, MCP: siModelcontextprotocol,
}

export function StackIcon({ name }: { name: string }) {
  const localIcon = name === 'C#' ? 'csharp' : name === 'EF Core' ? 'entity-framework' : name === 'Azure DevOps' ? 'azure-devops' : name === 'SQL Server' ? 'sql-server' : name === 'Cosmos DB' || name === 'Application Insights' || name.startsWith('Azure') ? 'azure' : null
  if (localIcon) return <img className="stack-icon" src={`/icons/${localIcon}.svg`} alt="" />
  const icon = icons[name]
  if (!icon) return <svg className="stack-icon stack-icon-generic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="m9 9-3 3 3 3m6-6 3 3-3 3" /></svg>
  return <svg className="stack-icon" viewBox="0 0 24 24" aria-hidden="true" style={{ color: `color-mix(in srgb, #${icon.hex} 55%, white)` }}><path fill="currentColor" d={icon.path} /></svg>
}
