# slizz

TypeScript helpers for Redux Toolkit, published to npm as `korimsoft-slizz`. Package manager: pnpm. Tests: `pnpm test` (Jest). Type check: `pnpm run typecheck`. Build: `pnpm run build` (`tsc`: one ES module per source file in `dist/`, with `.d.ts` files next to them).

The package is ES modules (`"type": "module"`) and must keep working in Node and in the browser. So relative imports end in `.ts`, naming the file even for a folder (`from './selectorFn.ts'`, `from '../src/index.ts'`): `tsc` copies import paths into `dist/`, and Node and browsers need the full file name. `rewriteRelativeImportExtensions` in `tsconfig.json` turns `.ts` into `.js` in the JavaScript output. Don't write imports without an ending, and don't add a bundler. `tsconfig.json` loads no Node types (`"types": []`), so code in `src/` can't use Node-only APIs such as `Buffer` or `node:fs`.

`tsconfig.json` also sets `erasableSyntaxOnly` and `verbatimModuleSyntax`: no `enum`, `namespace` or constructor parameter properties, and type-only imports written as `import type`, so every compiler only has to remove the types. Jest runs the tests as CommonJS: `jest.config.js` has SWC (`@swc/jest`) compile them, which removes the types without checking them, and it converts `korimsoft-tyfun`, which is ES modules too, the same way (`transformIgnorePatterns` lets Jest run it on that package). `pnpm run typecheck` checks the code and, through `tsconfig.test.json`, the tests (TypeScript 7); CI runs it before the tests.

`korimsoft-tyfun` is exempt from pnpm's minimum release age (`pnpm-workspace.yaml`), so a tyfun version released minutes ago can be installed and released with slizz right away. Every other dependency still has to be at least a day old.

## Releasing

Every pull request merged into `main` is released to npm automatically (`.github/workflows/publish-npm.yml`). Direct pushes to `main` are forbidden.

- Never bump `version` in `package.json`, create or push `v*` tags, or run `npm publish` / `pnpm publish` yourself. The workflow does all of that, and the version in `package.json` on `main` stays old on purpose.
- When you open a pull request, choose its release label. The label decides the next version:
  - no label: patch, for fixes, internal changes, docs and dependency updates
  - `release:minor`: a new export or new behaviour that existing code doesn't need to change for
  - `release:major`: a breaking change to the public API, such as a removed or renamed export or a changed signature. While the version is 0.x this jumps to 1.0.0, so ask the maintainer before using it.
- If you are unsure which label fits, say so in the pull request description and leave the choice to the maintainer.
- `skill/SKILL.md` is the `slizz-user` skill for coding agents. When a pull request adds, removes or changes an export, update that file in the same pull request. Korimsoft's agent tooling copies it from each release tag; never edit a copy of it elsewhere.
- The current released version is the newest `vX.Y.Z` git tag (`git tag --sort=-v:refname | head -1`) or the version on npm, not `package.json`.
