import type { ScanReport } from "../types.js";

export function renderBadge({ score }: Pick<ScanReport, "score">): string {
  const badge = { schemaVersion: 1, label: "repo health", message: `${score}/100`, color: "blue" };
  return `${JSON.stringify(badge, null, 2)}\n`;
}
