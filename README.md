# repo-health-cli

[![CI](https://github.com/TurkiAls/repo-health-cli/actions/workflows/ci.yml/badge.svg)](https://github.com/TurkiAls/repo-health-cli/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A TypeScript CLI for auditing open-source repository readiness.

`repo-health-cli` helps maintainers find the missing pieces that make a public repository easier to trust, contribute to, and maintain.

## Problem

Many repositories are published before they have the basics:

- no README
- no license
- no security policy
- no contributing path
- no CI
- no issue templates
- committed env files
- unclear maintainer quality gates

That makes the repo harder to evaluate and riskier to use.

## Solution

`repo-health-cli` scans a local repository and reports:

- repository health score
- maintainer-readiness score
- missing OSS files
- missing quality scripts
- suspicious env/secret patterns
- recommendations for maintainers

## Features

- Required-file checks: README, LICENSE, SECURITY, CONTRIBUTING, CODE_OF_CONDUCT, CHANGELOG, `.gitignore`, `package.json`
- GitHub workflow/template checks
- Build/test/lint script checks
- Basic committed env file detection
- Suspicious keyword scan for common provider and secret patterns
- Text, JSON, and Markdown output
- Shields endpoint JSON for the repository health score
- SARIF output for security-oriented tooling
- `repo-health.config.json` support
- TypeScript implementation
- Vitest test suite
- GitHub Actions CI

## Installation

This package is not published to npm yet. Use it locally:

```bash
git clone https://github.com/TurkiAls/repo-health-cli.git
cd repo-health-cli
npm install
npm run build
```

## Usage

```bash
npm run build
node dist/cli.js scan .
node dist/cli.js scan . --json
node dist/cli.js scan . --markdown
node dist/cli.js scan . --sarif
node dist/cli.js scan . --config repo-health.config.json
```

During local development:

```bash
npm run demo
```

### Repository score badge

```bash
node dist/cli.js scan . --badge > repo-health.json
```

Publish the JSON at a public URL and use it with a [Shields endpoint badge](https://shields.io/badges/endpoint-badge).
For example, a score of 72 produces this payload.

```json
{ "schemaVersion": 1, "label": "repo health", "message": "72/100", "color": "blue" }
```

The score reflects the scan at generation time. Regenerate it when the repository or its configuration changes.
The badge makes no certification claim. The CLI only writes the badge data to stdout and leaves out paths and findings.
Use `--badge` on its own or with `--config`. Combining it with another output format is an error.

## Example Output

```text
Repository health: 72/100
Maintainer readiness: 64/100
Passed: 10 | Failed: 2 | Warnings: 3

Missing files:
- SECURITY.md
- .github/pull_request_template.md

Recommendations:
- Add SECURITY.md to improve repository readiness.
- Add a test script so maintainers and CI have a clear quality gate.
```

## JSON Output Example

```json
{
  "score": 72,
  "maintainerReadinessScore": 64,
  "missingFiles": ["SECURITY.md"],
  "securityWarnings": [],
  "recommendations": ["Add SECURITY.md to improve repository readiness."]
}
```

## Markdown Output Example

```markdown
# Repository Health Report

Score: **72/100**
Maintainer readiness: **64/100**

## Missing Files

- `SECURITY.md`
```

More examples are available in [docs/output-examples.md](docs/output-examples.md).

## Configuration

Create `repo-health.config.json` in the repository root:

```json
{
  "ignorePaths": ["fixtures", "examples/incomplete-repo"],
  "requiredFiles": ["README.md", "LICENSE", "SECURITY.md", "package.json"],
  "requiredPaths": [".github/workflows"],
  "security": {
    "allowlistFiles": [],
    "additionalPatterns": [
      {
        "id": "internal-ticket",
        "label": "Internal ticket reference",
        "pattern": "INTERNAL-[0-9]+",
        "severity": "warning"
      }
    ]
  }
}
```

Run with:

```bash
node dist/cli.js scan . --config repo-health.config.json
```

## Roadmap

- npm package publication after maintainer npm token setup
- GitHub API integration
- monorepo support

## Contributing

Contributions are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md), then open a focused issue or pull request.

## Security

Do not paste secrets into issues or pull requests. See [SECURITY.md](SECURITY.md).

## License

MIT. See [LICENSE](LICENSE).

## Maintainer Note

This is an early-stage project. The goal is practical maintainer quality, not pretending a simple scanner replaces dedicated security tooling.
