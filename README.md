# json-renderers-run-instructions

[![npm version](https://img.shields.io/npm/v/json-renderers-run-instructions.svg)](https://www.npmjs.com/package/json-renderers-run-instructions)
[![GitHub Pages](https://img.shields.io/badge/docs-GitHub%20Pages-0f52ba)](https://keshavsoft.github.io/json-renderers-run-instructions/)
[![GitHub](https://img.shields.io/badge/repo-GitHub-181717)](https://github.com/keshavsoft/json-renderers-run-instructions)

High-level runtime that turns a component definition from [`declarative-definitions`](https://www.npmjs.com/package/declarative-definitions), input `data`, and optional `options` into a completed JSON UI specification.

---

## Quick Links

- **Docs (GitHub Pages):** [https://keshavsoft.github.io/json-renderers-run-instructions/](https://keshavsoft.github.io/json-renderers-run-instructions/)
- **npm:** [https://www.npmjs.com/package/json-renderers-run-instructions](https://www.npmjs.com/package/json-renderers-run-instructions)
- **GitHub:** [https://github.com/keshavsoft/json-renderers-run-instructions](https://github.com/keshavsoft/json-renderers-run-instructions)
- **Documentation Pages:**
  - [The Story](./docs/pages/the-story.html)
  - [API Guide](./docs/pages/api-guide.html)
  - [Architecture](./docs/pages/architecture.html)
  - [Playground](./docs/pages/playground.html)
  - [Samples Showcase](./docs/pages/samples-showcase.html)

---

## The Story (`src/v25/` · `1.25.1`)

1. Look up `definitions[instructionMainKey]?.[instructionSubKey]` from [`declarative-definitions`](https://www.npmjs.com/package/declarative-definitions).
2. **`resolveBase(definition)`** — if `definition.baseFromSpec` is present, clone it from [`declarative-spec-base`](https://www.npmjs.com/package/declarative-spec-base); **if omitted (new in `v25`), start from `[]`**.
3. Merge `definition["instructions-type"]` with any option steps derived from `options`.
4. Delegate to [`json-renderers-run-instructions-steps`](https://www.npmjs.com/package/json-renderers-run-instructions-steps) and return the populated `base` (either a full component tree or a bare array such as `<tr>[]` for `table.bodyOnlyNoBase`).

This package returns pure JSON and does not touch the browser DOM; pair it with [`@keshavsoft/json-to-dom`](https://www.npmjs.com/package/@keshavsoft/json-to-dom) (browser) or [`json-to-html-zero`](https://www.npmjs.com/package/json-to-html-zero) (static HTML5).

---

## Install

```bash
npm install json-renderers-run-instructions
```

## Quick Start

```javascript
import renderFunc from "json-renderers-run-instructions";

// Full table spec (has baseFromSpec: "tableSimple")
const tableSpec = renderFunc({
  instructionMainKey: "table",
  instructionSubKey: "simple",
  data: { columns, data }
});

// Bare <tr>[] rows (v25 + declarative-definitions v13 + steps-single v5)
const rowSpecs = renderFunc({
  instructionMainKey: "table",
  instructionSubKey: "bodyOnlyNoBase",
  data: { columns, data }
});
```

## API

| Parameter | Purpose |
| :--- | :--- |
| `instructionMainKey` | Component family, e.g. `"table"` |
| `instructionSubKey` | Variant within that family, e.g. `"simple"`, `"withFooter"`, `"bodyOnlyNoBase"` |
| `data` | Input data passed to instructions |
| `options` | Optional nested feature choices |
| `showLog` | Optional logging flag (`false` by default) |

Browser global: `window.ks.jsonRenderers.runInstructions.render.renderFunc`.

## Samples

- [V25 `table.bodyOnlyNoBase`](./samples/v25/bodyOnlyNoBase/index.html) — mounts bare `<tr>[]` rows directly into `<tbody id="table-body-id">`
- [V24 samples](./samples/v24/optionsOnly/index.html)
- [V16 showcase](./samples/v16/index.html)

## Ecosystem

- [`declarative-definitions`](https://www.npmjs.com/package/declarative-definitions) — component recipes (`v13` adds `table.bodyOnlyNoBase`)
- [`declarative-spec-base`](https://www.npmjs.com/package/declarative-spec-base) — base canvas templates
- [`json-renderers-run-instructions-steps`](https://www.npmjs.com/package/json-renderers-run-instructions-steps) — step executor
- [`json-renderers-run-instructions-steps-single`](https://www.npmjs.com/package/json-renderers-run-instructions-steps-single) — atomic step worker (`v5` supports `base: []`)
- [`@keshavsoft/json-to-dom`](https://www.npmjs.com/package/@keshavsoft/json-to-dom) — mounts specs into browser DOM
- [`spec-to-dom`](https://www.npmjs.com/package/spec-to-dom) — native DOM mounter (`v3` clears containers on array `replace`)

## License

MIT © [KeshavSoft](https://github.com/keshavsoft)
