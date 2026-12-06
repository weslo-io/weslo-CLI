/**
 * @weslo/mcp — the Model Context Protocol server that puts an AI coding agent
 * on a Weslo board (SPEC.md §13.4). `weslo mcp` runs it over stdio.
 */
export const PACKAGE_NAME = '@weslo/mcp' as const

export {
  type AuditEntry,
  createWesloMcpServer,
  type GitSettings,
  SERVER_NAME,
  TOOL_NAMES,
  type ToolName,
  type WesloMcpOptions,
} from './server.js'
export { type StdioOptions, serveStdio } from './stdio.js'
