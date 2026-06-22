<img src="https://github.com/rahuletto/manic/blob/main/demo/assets/wordmark.svg?raw=1" alt="Manic" width="300" />

[![npm version](https://img.shields.io/npm/v/%40manicjs%2Flint?logo=npm)](https://www.npmjs.com/package/@manicjs/lint)
[![Bun](https://img.shields.io/badge/runtime-Bun-black?logo=bun)](https://bun.sh)
[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](https://opensource.org/licenses/GPL-3.0)

Official Manic JS plugin for native Oxlint custom rules.

---

Manic is a high-performance React framework built exclusively for Bun.

It ships with a custom build pipeline, first-class plugin architecture, and production-ready DX for local development, deployment, and AI-native workflows.

## Features

Provides ESLint-compatible AST rules running natively within Oxlint:
- `manic/no-raw-img-element`: Banned raw `<img>` tag in favor of `<Image />` component.
- `manic/no-raw-anchor-element`: Banned raw `<a>` tag in favor of `<Link />` component.
- `manic/image-needs-dimensions`: Requirements for layout stability (both `width` and `height` properties) on `<Image />` component.

## Install

```bash
bun add @manicjs/lint
```

## Usage

Configure it inside `.oxlintrc.json`:

```json
{
  "jsPlugins": [
    "@manicjs/lint"
  ],
  "rules": {
    "manic/no-raw-img-element": "warn",
    "manic/no-raw-anchor-element": "warn",
    "manic/image-needs-dimensions": "warn"
  }
}
```

## License

GPL-3.0
