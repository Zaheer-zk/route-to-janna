<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Dependencies

Runtime target is **Node 22** (Docker uses `node:22-alpine`). Local dev may run
Node 20; some Prisma 7 transitive packages print an `EBADENGINE` warning on
Node 20 — harmless, but treat Node 22 as the supported runtime.

Before upgrading any package, check whether the bump is major. Patch/minor
bumps within the current major are safe — apply them, then verify with
`npm run lint`, `npx tsc --noEmit`, and `npm run build`.

Major bumps need a breaking-change review first. As of 2026-05-18 these are
intentionally held back — do not upgrade them without revalidating:

- **`eslint` 9 -> 10** — v10 removes deprecated rule-context APIs and changes
  config lookup and JSX reference tracking. `eslint-config-next@16.2.6` only
  declares a loose `eslint >=9` peer and is not verified against v10's plugins.
- **`typescript` 5 -> 6** — v6 forces strict module interop, defaults `types`
  to `[]`, and removes `moduleResolution: classic`. Next.js 16.2.x ships its
  own TypeScript integration that is not confirmed for TS 6.
- **`@types/node` 20 -> 25** — keep `@types/node` aligned with the runtime
  (Node 22). Typing against Node 25 APIs that do not exist at runtime is unsafe.

Security: `npm audit fix` (without `--force`) is safe. **Never run
`npm audit fix --force`** — it downgrades `next` to patch a `postcss` advisory
bundled inside Next itself. The remaining moderate `postcss` advisories stay
until Next ships a patched release.

Record every dependency change in `docs/CHANGELOG.md`.
