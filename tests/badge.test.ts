import { spawnSync } from "node:child_process";
import { expect, it } from "vitest";
import { scanRepository } from "../src/scanner.js";

const fixture = "examples/incomplete-repo";

function scan(...args: string[]) {
  return spawnSync(process.execPath, ["--import", "tsx", "src/cli.ts", "scan", fixture, ...args], { encoding: "utf8" });
}

it("outputs only the Shields endpoint data for the current repository score", async () => {
  const { score } = await scanRepository({ root: fixture });
  const result = scan("--badge");

  expect(result.status, result.stderr).toBe(0);
  expect(JSON.parse(result.stdout)).toEqual({
    schemaVersion: 1,
    label: "repo health",
    message: `${score}/100`,
    color: "blue"
  });
});

it.each(["--json", "--markdown", "--sarif"])("rejects --badge with %s without printing the report", (flag) => {
  const result = scan("--badge", flag);
  expect(result.status).toBe(1);
  expect(result.stderr).toContain("cannot be used with");
  expect(result.stdout).toBe("");
});
