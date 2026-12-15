# PassVerse Website — Phase 0.5: Dependency Security Remediation Report

**Date:** 15 December 2026
**Status:** Complete — 0 vulnerabilities remaining. Awaiting approval before Phase 1A.
**Restrictions honored:** No `npm audit fix --force`, no downgrades, no framework migration, no design/APK/mobile-repo changes, nothing pushed/merged/deployed.

---

## 1. Vulnerability counts (before → after)

| Stage | Critical | High | Moderate | Total |
|-------|----------|------|----------|-------|
| Initial audit (per Phase 0.5 brief) | 2 | 9 | 10 | **21** |
| Start of this session (prior partial within-range lockfile update already uncommitted) | 1 | 2 | 2 | **5** |
| Production only (`npm audit --omit=dev`) at session start | 1 | 2 | 0 | **3** |
| **After remediation (full, `npm audit`)** | **0** | **0** | **0** | **0** |
| **After remediation (production, `npm audit --omit=dev`)** | **0** | **0** | **0** | **0** |

`npm audit` output after remediation: `found 0 vulnerabilities` (both full and `--omit=dev`).

## 2. The critical vulnerabilities, explicitly

The critical package is **`next` 16.2.6** (direct dependency, was pinned exactly). npm reports it as one critical entry aggregating 25 advisories, including:

- Middleware/Proxy bypass in App Router apps using Turbopack (GHSA-6gpp-xcg3-4w24)
- Unauthenticated RCE in the Image Optimization API (AVIF: GHSA-2xp9-vwfh-vxw4; SVG: GHSA-2464-fhr4-w9xw)
- RCE in `next/og` ImageResponse (GHSA-vcvr-r3jv-pc5j)
- RCE in `use cache` functions returning typed arrays (GHSA-673q-mjm6-r5xr)
- SSRF in Server Actions on custom servers (GHSA-89xv-2m56-2m9x), in rewrites (GHSA-p9j2-gv94-2wf4), and in Image Optimization (GHSA-cjq9-62q9-8jv4)
- DoS in App Router Server Actions (GHSA-m99w-x7hq-7vfj; GHSA-p3m5-59mp-jv5r)
- Cache poisoning / cross-user cache disclosure in SSG/ISR and `use cache` (GHSA-4jqv-mc3x-m676, GHSA-mcj8-r9mp-w47p, GHSA-rhh4-g77r-r9qj, GHSA-vc7v-qv4w-wrv8)
- Cache confusion of response bodies (GHSA-68g3-v927-f742, GHSA-4633-3j49-mh5q), unbounded Server Action payload in Edge runtime (GHSA-4c39-4ccg-62r3)
- Information disclosure: internal Server Function endpoints (GHSA-955p-x3mx-jcvp), dev-server MCP endpoint (GHSA-39w2-rjm5-chcv), metadata image routes (GHSA-f87g-xv8r-7p7x), HttpOnly cookie exposure on Edge (GHSA-f3mh-rxg3-f5g2)
- Windows-hosted server RCE (GHSA-p293-qw3h-jr36), SVG rejection bypass in image optimization (GHSA-7qx7-33qx-rqx2), cross-client response injection in self-hosted apps (GHSA-pc58-hwjq-p385)

Plus, as transitive effects of `next`:
- **`postcss` 8.4.31 (bundled by Next)** — High: XSS via unescaped `</style>` (GHSA-qx2v-qp2m-jg93), arbitrary `.map` file read via attacker-controlled `sourceMappingURL` (GHSA-6g55-p6wh-862q, incomplete-fix GHSA-fxqj-rqcc-2cmp, path traversal GHSA-r28c-9q8g-f849). Range: `<=8.5.22`.
- **`sharp` 0.34.5 (optional dep of Next)** — High: libvips CVEs (GHSA-f88m-g3jw-g9cj), libheif (GHSA-rgj7-g3m4-5g8c), librsvg (GHSA-wq5f-xc86-pv6w). Range: `<=0.35.5-rc.1`.

Moderate (dev-only):
- **`postcss-selector-parser` 6.0.10** via `@tailwindcss/typography` — Quadratic-complexity CPU exhaustion in flat selector parsing (GHSA-rj75-hqrm-r3gf), range `<6.1.5`. `@tailwindcss/typography` pins this package exactly at `6.0.10`.

## 3. Remediation applied (targeted upgrades only)

| Package | Before (HEAD) | After | Why / how |
|---------|---------------|-------|-----------|
| `next` | 16.2.6 (exact pin) | **16.5.1** (exact pin preserved) | `latest` dist-tag; fixes the critical `next` entry and, via its own pinned deps, PostCSS 8.4.31→**8.5.23** (patched, >8.5.22) and Sharp `^0.35.6` (patched, ≥0.35.5) |
| `eslint-config-next` | 16.2.6 (exact pin) | **16.5.1** (exact pin preserved) | Must match `next` version; peer range `eslint >=9`, `typescript >=4.8.4 <6.1.0` — satisfied (eslint ^9, typescript ^5) |
| `postcss-selector-parser` | 6.0.10 | **6.1.6** | npm `overrides` scoped to `@tailwindcss/typography` only (see §4) |
| `@tailwindcss/typography` | 0.5.19 (declared `^0.5.19`) | 0.5.20 (lockfile) | Within-range refresh from the earlier partial update; kept — **not** downgraded |

Commands used (no `--force`): `npm install --save-exact next@16.5.1`, `npm install --save-dev --save-exact eslint-config-next@16.5.1`, then `npm install` to apply the override. Each step re-audited: after Next → 2 moderate left; after override → **0**.

### Next.js 16.2.6 → 16.5.1 compatibility evaluation

- Official 16.5 release notes (nextjs.org/blog/next-16-5, 2 Dec 2026): additive features (Turbopack build speed/cache, bundle reports, disk-cache GC by default, per-link prefetch, experimental Go routes, experimental safe image optimization). No breaking changes announced for 16.5 itself; the documented breaking changes for major 16.x surface were in 15→16 (already satisfied — the site builds on 16.2.6).
- Peer deps unchanged between 16.2.6 and 16.5.1 (`react ^19`, Node `>=20.9.0`); local Node is v22.24.0. Project React stays 19.2.4.
- Audited the codebase for APIs removed/changed in 16.x (`revalidateTag` single-arg, `unstable_` prefixes, `experimental_ppr`, `next/legacy/image`, `images.domains`, `serverRuntimeConfig`, middleware file, sync `params`/`cookies()`/`headers()`): **none present** (only `unstable_retry` in `app/error.tsx`, a current 16.x API). `next.config.ts` unchanged (APK redirect intact).
- One behavioral note from the 16.x upgrade guide: 16.5's automatic Turbopack disk-cache cleanup is on by default — harmless for this project.

### Within-range lockfile refresh (already uncommitted at session start, retained and validated)

The lockfile carried a prior within-semver-range update (no `package.json` range changes). Notable version moves now in the final lockfile, all inside declared ranges: `typescript-eslint`/`@typescript-eslint/*` 8.60.0→8.76.0, top-level `postcss` 8.5.15→8.5.35 (via Tailwind), `source-map-js` 1.2.1→1.3.0, `zod` 4.4.3→4.6.7, `dompurify` 3.4.7→3.5.1, `js-yaml` 4.1.1→4.3.3, `gray-matter`'s js-yaml 3.14.2→3.15.3, `nanoid` 3.3.12→3.3.20, `minimatch` (nested) 10.2.5→11.0.13. Full HEAD→final lockfile delta: 73 changed, 16 added (incl. `@next/safe-image-optimization`, sharp 0.35.6 platform packages), 1 removed (`cssesc`). This refresh is what took the count 21→5; the Next upgrade + parser override took 5→0.

## 4. Override documentation (required by brief)

```json
"overrides": {
  "@tailwindcss/typography": {
    "postcss-selector-parser": "6.1.6"
  }
}
```

- **Why:** `@tailwindcss/typography@0.5.20` depends on `postcss-selector-parser` **exactly** `6.0.10`, which is in the vulnerable range `<6.1.5`. npm's suggested fix — downgrading Typography to **0.5.4** (2022, pre-Tailwind-v4 peer range `>=3.0.0` only, different dependency set) — was rejected as an unnecessary downgrade with real compatibility risk against Tailwind CSS v4.
- **Compatibility:** 6.1.6 is a minor release within the same `6.x` major line as 6.0.10 (fix landed in 6.1.5). The override is **scoped** under `@tailwindcss/typography` only, so no other package is affected. Verified empirically: production build succeeds and blog `prose` styling is generated/rendered (Typography plugin loads on every page via `app/globals.css`).
- **Security implication:** removes GHSA-rj75-hqrm-r3gf. Exposure was dev/build-time only (build-time CSS parsing of this repo's own trusted stylesheets; not shipped to browsers and not reachable with attacker-controlled selectors in production), but eliminating it costs nothing measurable and leaves the tree at zero.
- **Maintenance note:** revisit/remove this override when `@tailwindcss/typography` ships a release permitting `postcss-selector-parser >=6.1.5` natively.

## 5. Remaining vulnerabilities & exposure

**None.** Full and production audits both report 0. No unresolved critical/high/moderate issues.

## 6. Validation results

| Check | Result |
|-------|--------|
| `npm audit` / `npm audit --omit=dev` | ✅ 0 vulnerabilities (both) |
| `npx tsc --noEmit` (TypeScript) | ✅ Pass (exit 0) |
| `npm run build` (Next 16.5.1, Turbopack) | ✅ Pass — 329 routes generated; compile 65s (vs 106s baseline on 16.2.6 measured pre-upgrade) |
| Baseline build on 16.2.6 (pre-upgrade) | ✅ Pass — confirms the upgrade delta is attributable to dependencies only |
| `npm run lint` | ⚠️ 6 errors, **pre-existing, unrelated**: `react-hooks/set-state-in-effect` in `app/about/page.tsx`, `components/countdown/ExamCountdown.tsx`, `components/layout/WhatsAppCTA.tsx`, `components/sections/StatsSection.tsx`, `components/ui/FloatingDownloadCTA.tsx` (+1 more instance). Same `eslint-plugin-react-hooks@7.1.1` at HEAD and after; source files untouched by this work. Recommended as a separate follow-up — not fixed here to keep Phase 0.5 dependency-only. |
| Automated tests | None exist in repo (no test script/files) — nothing to run |
| Dev server routes (HTTP) | ✅ 200: `/`, `/download`, `/practice`, `/pricing`, `/about`, `/blog`, `/blog/waec-biology-past-questions`, `/past-questions`, `/past-questions/jamb/mathematics/2025`, `/countdown`, `/score-predictor`, `/sitemap.xml`, `/robots.txt` |
| APK download route | ✅ `GET /apk/PassVerse.apk` → **307** to unchanged `https://github.com/Yemiklein/passverse-web/releases/latest/download/PassVerse.apk` |
| SEO metadata | ✅ Title/description/Open Graph present on `/`; `robots.txt` and dynamic `sitemap.xml` serve correctly |
| Navigation / desktop & mobile rendering | ✅ SSR HTML for all routes renders; no source or CSS files changed (zero diff under `app/`, `components/`, `lib/`), so responsive layout is byte-identical to before. Dev-server logs show no compile/runtime errors. (No headless-browser console/responsiveness pass was run — owner visual review at the preview URL below.) |
| Typography override check | ✅ Blog article renders `prose prose-lg …` classes and build passes with parser 6.1.6 |

## 7. Modified files

| File | Change |
|------|--------|
| `package.json` | `next` 16.2.6→16.5.1, `eslint-config-next` 16.2.6→16.5.1 (exact pins preserved); added scoped `overrides` for `postcss-selector-parser` 6.1.6 |
| `package-lock.json` | Regenerated: Next 16.5.1 tree (postcss 8.5.23, sharp 0.35.6, `@next/safe-image-optimization`), parser 6.1.6, plus the retained within-range refresh described in §3 |
| `AGENTS.md` | Auto-regenerated by `next dev` under 16.5.1 (expanded agent-rules block + upgrade-reminder block). The generated header itself advises committing it with the work to keep the tree clean; no manual edits |
| `PHASE_0_5_SECURITY_REPORT.md` | This report (new) |

No application source, design, config (`next.config.ts`), or content files were modified.

## 8. Local preview

Dev server maintained at **http://localhost:3000** (Next.js 16.5.1, persistent background process).

Note: a stale Next 16.2.6 dev server from the previous session was listening on port 3000 and returning HTTP 500 after the dependency swap; it was restarted on 16.5.1 (same port/URL for owner review).

## 9. Compatibility concerns / follow-ups (non-blocking)

1. **Lint debt (pre-existing):** 6 `react-hooks/set-state-in-effect` errors — fix in a dedicated change (refactor effects or adjust rules), not in this dependency-only phase.
2. **Override hygiene:** drop the `overrides` block once `@tailwindcss/typography` permits a patched parser natively (see §4).
3. **Exact pins:** `next`/`eslint-config-next` remain exact-pinned (existing project convention preserved). Security patches will now require deliberate bumps — consider `next upgrade --ci` (new in 16.5) or a caret range on the 16.x line at Phase 1 kickoff.
4. Deprecation watch (16.x guide): `middleware`→`proxy` (n/a — none used), `images.qualities` default now `[75]` and `minimumCacheTTL` default 4h (n/a — no `next/image` config in use), scroll-behavior override change (only matters if smooth-scroll CSS is set on `<html>`; review during Phase 1 hero work).

---

**Phase 0.5 complete. Stopping here for approval before Phase 1A, per brief.**
