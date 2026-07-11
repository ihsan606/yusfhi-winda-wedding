# Yushfi & Winda Wedding Invitation Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and verify a production-ready, mobile-first Next.js wedding invitation using the approved Mbukak Gapura concept, generated raster ornaments, personalized guest names, and moderated Google Sheets RSVP/wishes.

**Architecture:** A single App Router page renders typed event content as accessible server HTML, then client islands add the opening gate, audio, countdown, navigation, gift copy actions, and RSVP. A Google Apps Script Web App owns Sheet validation, moderation, rate limits, and public wish pagination; the frontend treats it as an optional service so failures never block event content.

**Tech Stack:** Next.js App Router, React, TypeScript, CSS Modules/global CSS, Vitest + Testing Library, Playwright, Google Apps Script, Google Sheets, Vercel, generated PNG/WebP/AVIF assets.

**Source spec:** `docs/superpowers/specs/2026-07-11-yushfi-winda-wedding-invitation-design.md`

---

## File Map

- `app/layout.tsx`: metadata, fonts, root language, global shell.
- `app/page.tsx`: server-rendered section composition and guest-name handoff.
- `app/globals.css`: tokens, resets, responsive layout, reduced-motion rules; no decorative drawings.
- `src/content/invitation.ts`: all names, dates, addresses, maps, verses, prayers, accounts, and menu labels.
- `src/lib/guest-name.ts`: safe `to` query parsing and fallback.
- `src/lib/countdown.ts`: deterministic countdown calculation.
- `src/lib/rsvp-schema.ts`: shared client validation and normalization.
- `src/lib/rsvp-client.ts`: timeout-aware Apps Script transport.
- `src/components/opening/*`: progressively enhanced opening and generated gate layers.
- `src/components/sections/*`: ten focused invitation sections.
- `src/components/navigation/*`: section menu and active-section behavior.
- `src/components/audio/*`: user-gesture playback and stateful controls.
- `src/components/rsvp/*`: form, status, wishes list, and pagination.
- `src/components/gift/*`: disclosure, clipboard actions, and fallback.
- `public/images/reference/couple.png`: approved supplied couple artwork.
- `public/images/generated/*`: generated decorative raster assets only.
- `public/audio/README.md`: licensing requirement; no copyrighted track committed without approval.
- `apps-script/src/*.ts`: testable service, validation, cursor, moderation, cleanup, and Apps Script adapters.
- `apps-script/Code.gs`: generated Apps Script-compatible bundle; do not hand-edit.
- `apps-script/appsscript.json`: Apps Script manifest.
- `tests/unit/*`: deterministic content and behavior tests.
- `tests/e2e/invitation.spec.ts`: complete mobile interaction flow.

## Chunk 1: Foundation and Content

### Task 1: Scaffold the Tested Next.js Project

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `vitest.config.ts`, `playwright.config.ts`, `eslint.config.mjs`
- Create: `app/layout.tsx`, `app/page.tsx`, `app/globals.css`
- Create: `tests/setup.ts`
- Create: `tests/unit/page.test.tsx`
- Modify: `.gitignore`

- [ ] **Step 1: Consult current official Next.js, Vitest, and Playwright setup documentation using the `find-docs` skill.**

- [ ] **Step 2: Scaffold Next.js with TypeScript and App Router in the existing repository without overwriting `docs/`.**

Run: `npm install next react react-dom && npm install -D typescript @types/node @types/react @types/react-dom vitest jsdom @testing-library/react @testing-library/jest-dom @playwright/test eslint eslint-config-next`

- [ ] **Step 3: Add `test`, `test:watch`, `test:e2e`, `lint`, `typecheck`, and `build` scripts.**

- [ ] **Step 4: Add a smoke test that renders the page heading, then run it and confirm the initial placeholder fails.**

Run: `npm test -- tests/unit/page.test.tsx`
Expected: FAIL because the wedding page does not exist yet.

- [ ] **Step 5: Add the minimal accessible page shell and make the smoke test pass. Keep `layout.tsx` and `page.tsx` as Server Components with no `"use client"`; follow the current documented async `searchParams` prop shape and await the page in tests when required.**

- [ ] **Step 6: Run baseline checks.**

Run: `npm test && npm run lint && npm run typecheck && npm run build`
Expected: all commands exit 0.

- [ ] **Step 7: Commit.**

```bash
git add package.json package-lock.json tsconfig.json next.config.ts vitest.config.ts playwright.config.ts eslint.config.mjs app/layout.tsx app/page.tsx app/globals.css tests/setup.ts tests/unit/page.test.tsx .gitignore
git commit -m "chore: scaffold wedding invitation app"
```

### Task 2: Centralize and Test Invitation Content

**Files:**
- Create: `src/content/invitation.ts`
- Create: `tests/unit/invitation-content.test.ts`, `docs/content-sources.md`

- [ ] **Step 1: Write failing exact-copy tests for both partners/parents, all event labels and display dates, `endsAt: null` for akad, `endLabel: "Selesai"` for reception/ngunduh mantu, both full addresses/maps, shipping address, both account owners/numbers, ten menu IDs, salam, Quran Arabic/translation, prayer Arabic/meaning, closing copy, and `Asia/Jakarta`.**

- [ ] **Step 2: Run the content test and confirm it fails because the module is missing.**

Run: `npm test -- tests/unit/invitation-content.test.ts`

- [ ] **Step 3: Implement a readonly typed configuration.**

```ts
export const invitation = {
  couple: {
    groom: { name: "Yushfi Nidaul Khoiri Erisyah Putra", parents: "Bapak Ismun dan Ibu Eny Rahmawati" },
    bride: { name: "Winda Kusuma Ayu", parents: "Bapak Imam Basori dan Ibu Suprihatin" },
  },
  timezone: "Asia/Jakarta",
  events: {
    akad: { startsAt: "2026-08-02T07:00:00+07:00" },
    reception: { startsAt: "2026-08-02T12:00:00+07:00" },
    ngunduhMantu: { startsAt: "2026-08-16T10:00:00+07:00" },
  },
} as const;
```

- [ ] **Step 4: Verify and record source URL plus access date in `docs/content-sources.md`: Quran Kemenag (`quran.kemenag.go.id`) for QS. Ar-Rum 21 and an authoritative hadith edition/reference for the wedding prayer (Abu Dawud 2130). Complete verification before exact-copy tests are made green.**

- [ ] **Step 5: Run tests and commit.**

```bash
npm test -- tests/unit/invitation-content.test.ts
git add src/content/invitation.ts tests/unit/invitation-content.test.ts docs/content-sources.md
git commit -m "feat: add typed invitation content"
```

### Task 3: Implement Guest Personalization and Countdown

**Files:**
- Create: `src/lib/guest-name.ts`, `src/lib/countdown.ts`
- Create: `tests/unit/guest-name.test.ts`, `tests/unit/countdown.test.ts`
- Modify: `app/page.tsx`, `tests/unit/page.test.tsx`

- [ ] **Step 1: Write failing tests for `extractGuestParam(string | string[] | undefined)` and `normalizeGuestName`: missing, duplicate (first value wins), already URL-decoded Next.js values, whitespace-only, over-80-code-point, control-character, and malformed inputs.**

- [ ] **Step 2: Run the guest-name suite and verify failure before implementation.**

Run: `npm test -- tests/unit/guest-name.test.ts`
Expected: FAIL because the extractor and normalizer do not exist.

- [ ] **Step 3: Implement extraction separately from NFC/control/length normalization; do not call `decodeURIComponent` on values already decoded by Next.js.**

- [ ] **Step 4: Write failing countdown tests for one second before, exact target, one second after, and multi-day decomposition using the exact `2026-08-02T07:00:00+07:00` target.**

- [ ] **Step 5: Run the countdown suite and verify failure.**

Run: `npm test -- tests/unit/countdown.test.ts`
Expected: FAIL because `calculateCountdown` does not exist.

- [ ] **Step 6: Implement `calculateCountdown(targetEpochMs, nowEpochMs)` with `remainingMs = Math.max(0, target-now)`, floor decomposition into integer units, and `isComplete = remainingMs === 0`; never call `Date.now()` inside the pure function.**

- [ ] **Step 7: Update the Server Component to read `searchParams` and render the normalized guest name in a temporary semantic opening placeholder. Test this server handoff now; Task 6 replaces the placeholder with the client `OpeningGate` receiving the same serializable string prop. Run all three affected suites and commit.**

```bash
npm test -- tests/unit/guest-name.test.ts tests/unit/countdown.test.ts tests/unit/page.test.tsx
git add src/lib/guest-name.ts src/lib/countdown.ts tests/unit/guest-name.test.ts tests/unit/countdown.test.ts app/page.tsx tests/unit/page.test.tsx
git commit -m "feat: add guest and countdown utilities"
```

## Chunk 2: Generated Visual Experience

### Task 4: Generate and Optimize the Approved Asset Family

**Files:**
- Create: `public/images/reference/couple.png`
- Create: `public/images/generated/opening-gate-left@2x.png`, `opening-gate-right@2x.png`, `opening-gunungan@2x.png`
- Create: `public/images/generated/opening-mobile.webp` (1080x1920), `opening-desktop.webp` (1920x1080)
- Create: `public/images/generated/pendopo-mobile.webp` (1080x1920), `pendopo-desktop.webp` (1920x1080)
- Create: `public/images/generated/closing-mobile.webp` (1080x1920), `closing-desktop.webp` (1920x1080)
- Create: `public/images/generated/floral-frame@2x.png`, `gunungan-divider@2x.png`, `clouds@2x.png`, `jasmine@2x.png`, `janur@2x.png`, `leaves@2x.png`, `foreground@2x.png`
- Create: `docs/assets/image-prompts.md`
- Create: `scripts/check-image-assets.mjs`, `tests/unit/image-assets.test.ts`

- [ ] **Step 1: Copy the user-supplied illustration into the reference directory without altering faces, clothing, or embedded composition.**

- [ ] **Step 2: Use the `imagegen` skill with the reference image to create the full raster asset family.**

Prompt constraints to record and reuse:

```text
East Javanese wedding invitation ornament matching the supplied elegant chibi artwork; dusty blue, soft gold, warm cream, muted foliage; carved floral motifs, gunungan, jasmine and pendopo details; refined adult elegance; no people; no text; no logo; no watermark; isolated transparent layer where requested; generous empty focal area for readable content.
```

- [ ] **Step 3: Inspect every generated image for style consistency, unintended text, malformed ornament geometry, and safe text area. Regenerate failed assets rather than repairing ornaments in HTML/CSS.**

- [ ] **Step 4: Record an asset matrix with filename, section owner, mobile/desktop use, pixel dimensions, maximum rendered dimensions (transparent ornaments are at least 2x), focal safe area, transparency requirement, priority/lazy policy, and compressed byte target. Use PNG only for layers whose alpha edges do not survive WebP acceptably.**

- [ ] **Step 5: Write a failing metadata/budget test and `check-image-assets.mjs` that validates required filenames, dimensions, formats, alpha expectations, opening priority set, and cumulative byte budgets.**

- [ ] **Step 6: Produce optimized variants and make the automated check pass.**

Run: `node scripts/check-image-assets.mjs && du -ch public/images/generated/*`
Expected: opening initial set <= 1.2 MB; all first-visit decorative assets <= 4 MB.

- [ ] **Step 7: Document each source prompt, output filename, dimensions, focal area, and intended section.**

- [ ] **Step 8: Commit assets separately.**

```bash
git add public/images docs/assets/image-prompts.md scripts/check-image-assets.mjs tests/unit/image-assets.test.ts
git commit -m "feat: add generated Javanese invitation artwork"
```

### Task 5: Build the Ten Accessible Sections

**Files:**
- Create: `src/components/sections/SalamSection.tsx`, `QuoteSection.tsx`, `CoupleSection.tsx`, `ReceptionSection.tsx`, `MapSection.tsx`, `NgunduhMantuSection.tsx`, `RsvpSection.tsx`, `GiftSection.tsx`, `ThanksSection.tsx`
- Create: `src/components/sections/SectionFrame.tsx`
- Modify: `app/page.tsx`, `app/globals.css`
- Create: `tests/unit/sections.test.tsx`

- [ ] **Step 1: Write failing tests asserting semantic headings, exact event/address text, Arabic `lang/dir` plus Noto Naskh/system fallback, map safety attributes, all ten section IDs, descriptive couple portrait alt text, and empty alt text for every decorative image.**

- [ ] **Step 2: Implement focused section components using `invitation.ts` only.**

- [ ] **Step 3: Style the page with restrained full-width sections, stable image dimensions, 44px controls, visible focus, WCAG AA contrast, and plain color fallbacks. Do not create ornaments with CSS gradients, pseudo-elements, inline SVG, canvas, or HTML shapes.**

- [ ] **Step 4: Add responsive `sizes`/sources, priority loading only for the LCP portrait/opening background, lazy loading for all below-fold ornaments, fixed aspect ratios, and component tests proving text remains readable after image errors.**

- [ ] **Step 5: Add `prefers-reduced-motion` rules and a constrained-device policy: disable nonessential parallax on narrow/touch viewports or when reduced motion/data is requested; animate transform/opacity only and preserve stable geometry.**

- [ ] **Step 6: Run unit, type, and build checks; then commit.**

```bash
npm test -- tests/unit/sections.test.tsx
npm run typecheck && npm run build
git add app src/components/sections tests/unit/sections.test.tsx
git commit -m "feat: build invitation sections"
```

### Task 6: Implement Mbukak Gapura, Navigation, Audio, and Gift Controls

**Files:**
- Create: `src/components/opening/OpeningGate.tsx`, `OpeningGate.module.css`
- Create: `src/components/navigation/SectionNavigation.tsx`
- Create: `src/components/audio/AudioControl.tsx`
- Create: `src/components/gift/GiftDetails.tsx`
- Create: `tests/unit/opening.test.tsx`, `navigation.test.tsx`, `audio.test.tsx`, `gift.test.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Write failing opening tests for exact title, personalized/fallback guest, couple portrait alt, generated gunungan/gate layers, `Buka Undangan`, post-hydration overlay mounting, native button behavior, focus transfer, scroll unlock, reduced-motion immediate opening, server content visible without overlay, and animation cancel/error/2-second watchdog recovery.**

- [ ] **Step 2: Implement the progressively mounted gate using left/right generated images; animate only transform and opacity. Any animation end, cancellation, error, or 2-second watchdog must reach one idempotent open state and unlock scrolling.**

- [ ] **Step 3: Write and implement `navigation.test.tsx` for native trigger semantics, 44px target, accessible label, focus enter/restore, section activation, Escape, active-section updates, and continuous-scroll preservation. Use a generated gunungan image inside a native button.**

- [ ] **Step 4: Write and implement audio tests for paused initial state, conservative default volume, play after opening, mute, label changes, control reachability, in-page navigation continuity, no auto-resume after reload, media failure, and absent-source `Audio tidak tersedia` state. Add only `public/audio/README.md` until a licensed source exists.**

- [ ] **Step 5: Write and implement gift tests for exact `Lihat Tanda Kasih` disclosure, focus behavior, both accounts/owners, each copy result, clipboard rejection with visible manual-copy value, shipping address disclosure, and `aria-live` feedback.**

- [ ] **Step 6: Add focused browser verification that all motion uses transform/opacity, dimensions remain stable, nonessential parallax is disabled under constrained policies, and no decorative-motion long task exceeds 200 ms.**

- [ ] **Step 7: Run focused tests, typecheck, and commit.**

```bash
npm test -- tests/unit/opening.test.tsx tests/unit/navigation.test.tsx tests/unit/audio.test.tsx tests/unit/gift.test.tsx
npm run typecheck
git add src/components app/page.tsx public/audio tests/unit
git commit -m "feat: add invitation interactions"
```

## Chunk 3: RSVP, Sheets, and Production Verification

### Task 7: Build and Test the Google Apps Script Service

**Files:**
- Create: `apps-script/src/contracts.ts`, `normalize.ts`, `security.ts`, `cursor.ts`, `service.ts`, `adapters.ts`, `triggers.ts`
- Create: `apps-script/Code.gs`, `apps-script/appsscript.json`, `apps-script/README.md`, `apps-script/esbuild.mjs`
- Create: `tests/apps-script/normalize.test.ts`, `security.test.ts`, `cursor.test.ts`, `service.test.ts`, `triggers.test.ts`
- Create: `tests/fixtures/rsvp-contract.ts`

- [ ] **Step 1: Consult current official Apps Script Web App, ContentService, CacheService, PropertiesService, and LockService documentation using `find-docs`.**

- [ ] **Step 2: Create one shared contract fixture, then write failing unit tests for duplicate/unknown form keys, canonical booleans, attendance enums, decoded UTF-8 4 KB boundaries, CRLF/NFC/code-point boundaries, leading Unicode controls before formula prefixes, response code allowlisting, duplicate fingerprints, HMAC signature/expiry, snapshot cutoff, `(approvedAt,id)` ties, hidden/deleted rows, and public-field allowlisting.**

- [ ] **Step 3: Implement testable TypeScript services with injected clock, cache, properties, lock, and Sheet adapters. Rate-limit state stores attempt timestamps for a rolling 10-minute window; validation/honeypot/duplicate/success attempts consume quota, internal outages do not. Test boundary attempts, lock timeout, concurrency, and cache eviction; document enforcement as best-effort abuse reduction.**

- [ ] **Step 4: Implement `doPost` routing and Sheet writes with exact field allowlisting, 4 KB cap, NFC/code-point validation, honeypot, three-attempt rate limit, five-minute duplicates, immutable ID, `pending` moderation, audit rows, anonymous handling, formula safety, and generic JSON codes. Mock ContentService/Sheet failures and test malformed requests.**

- [ ] **Step 5: Implement `doGet` for rows where moderation is `approved` AND `publishConsent === true`, with 10-item signed snapshot cursors, malformed/expired `INVALID_CURSOR`, and zero leakage of private columns. Add a service test proving an unconsented but accidentally approved row remains private.**

- [ ] **Step 6: Implement an idempotent installable spreadsheet `onEdit` handler that acquires `LockService`, assigns immutable `approvedAt` when status first becomes `approved`, and restores/rejects later edits. Add `installTriggers()` and authorization instructions.**

- [ ] **Step 7: Implement audit schema/writes, 24-hour rate-record cleanup, one-year RSVP/audit export-or-delete with dry-run default, and `installCleanupTrigger()`. Test time boundaries and require explicit owner confirmation before destructive cleanup.**

- [ ] **Step 8: Bundle TypeScript into Apps Script-compatible `Code.gs` with esbuild, preserving global `doGet`, `doPost`, `installTriggers`, and cleanup functions.**

Run: `node apps-script/esbuild.mjs && npm test -- tests/apps-script`
Expected: bundle generated and all adapter/service/trigger tests pass.

- [ ] **Step 9: Document Sheet columns, Script Properties, `clasp` upload/deployment commands, permissions, trigger installation, moderation, cleanup dry run, and staging curl tests. Never commit spreadsheet IDs or secrets.**

- [ ] **Step 10: Run tests and commit source, generated bundle, manifest, and docs.**

```bash
npm test -- tests/apps-script
git add apps-script tests/apps-script tests/fixtures/rsvp-contract.ts
git commit -m "feat: add moderated Sheets RSVP service"
```

### Task 8: Implement the RSVP Client and Public Wishes

**Files:**
- Create: `src/lib/rsvp-schema.ts`, `src/lib/rsvp-client.ts`
- Create: `src/components/rsvp/RsvpForm.tsx`, `WishesList.tsx`
- Create: `tests/unit/rsvp-schema.test.ts`, `rsvp-client.test.ts`, `rsvp-form.test.tsx`, `wishes-list.test.tsx`
- Create: `.env.example`

- [ ] **Step 1: Import the shared contract fixture and write failing schema/transport tests for normalization, enum/boolean/length boundaries, malformed JSON, generic codes, timeout, network failure, unavailable service, and unknown public fields.**

- [ ] **Step 2: Implement URL-encoded transport with an 8-second `AbortController` timeout and `ok/code` JSON branching.**

- [ ] **Step 3: Write failing component tests for valid submit, preserved values after failure, 60-second client cooldown, consent/anonymous behavior, pending-moderation success copy, and `aria-live`.**

- [ ] **Step 4: Implement the form and public list with loading, empty, error, retry, invalid-cursor restart, load-more, and malformed-response states. Render wish strings as React text only and map only `id`, `displayName`, and `wish`.**

- [ ] **Step 5: Add only `NEXT_PUBLIC_RSVP_ENDPOINT=` to `.env.example`; keep real values local/deployment-only.**

- [ ] **Step 6: Run tests and commit.**

```bash
npm test -- tests/unit/rsvp-schema.test.ts tests/unit/rsvp-client.test.ts tests/unit/rsvp-form.test.tsx tests/unit/wishes-list.test.tsx
git add src/lib src/components/rsvp tests/unit .env.example
git commit -m "feat: connect RSVP and public wishes"
```

### Task 9: End-to-End Mobile QA and Production Readiness

**Files:**
- Create: `tests/e2e/invitation.spec.ts`
- Create: `tests/e2e/fixtures.ts`
- Create: `docs/operations/deployment.md`
- Create: `scripts/check-production-assets.mjs`, `scripts/run-lighthouse.mjs`, `lighthouse.config.cjs`
- Modify: app/components/styles as defects require

- [ ] **Step 1: Start the local server and write deterministic mocked Playwright tests for 320x568, 390x844, 768x1024, and 1440x900 viewports.**

Cover opening, `?to=`, all sections, countdown, maps, navigation, gift copy, audio fallback, RSVP success/failure, wishes pagination, reduced motion, keyboard flow, and no overlap.

- [ ] **Step 2: Run E2E tests and capture screenshots at opening, reception, RSVP, and closing for mobile and desktop.**

Run: `npm run test:e2e`
Expected: all tests pass; screenshots show no clipped or overlapping content.

- [ ] **Step 3: Use browser inspection and canvas/pixel checks to verify every raster ornament loads and the gate is nonblank at each viewport.**

- [ ] **Step 4: Add an exact Lighthouse mobile config and `run-lighthouse.mjs` that performs three sequential simulated-mobile runs, retains `.reports/lighthouse-1.json` through `-3.json`, sorts the three LCP and CLS values, and fails unless median LCP <= 2.5s and median CLS <= 0.1. Also assert opening images <= 1.2 MB, total first-visit decorative transfer <= 4 MB, and no decorative-motion long task over 200 ms.**

Run: `node scripts/run-lighthouse.mjs http://localhost:3000 && node scripts/check-production-assets.mjs`

- [ ] **Step 5: Manually resolve both shortened Google Maps links and confirm the markers represent the intended residential entrances. Record confirmation in `docs/operations/deployment.md`.**

- [ ] **Step 6: Run a staging Apps Script smoke suite: submit consented and unconsented dummy RSVPs, verify both `pending` rows are private, approve both through the installed trigger, verify only the consented sanitized wish becomes public, exercise pagination/invalid cursor, and assert attendance/raw name/timestamps/audit fields never leak. Record results.**

- [ ] **Step 7: Run the cleanup dry-run, confirm installed onEdit/time triggers, verify deployment environment configuration, and record results.**

- [ ] **Step 8: Document Vercel env setup, Apps Script deployment, Sheet moderation, licensed audio requirement, and rollback steps.**

- [ ] **Step 9: Add a production asset assertion that fails if placeholder audio or any unapproved recording is bundled, then run the complete verification suite.**

```bash
npm test
npm run typecheck
npm run lint
npm run build
npm run test:e2e
node scripts/run-lighthouse.mjs http://localhost:3000
node scripts/check-production-assets.mjs
git diff --check
```

Expected: all commands exit 0 and the worktree is clean except intentional artifacts.

- [ ] **Step 10: Request code review using `superpowers:requesting-code-review`, address findings, and rerun the full suite.**

- [ ] **Step 11: Commit production readiness changes.**

```bash
git add tests docs app src public scripts/check-production-assets.mjs scripts/run-lighthouse.mjs lighthouse.config.cjs
git commit -m "test: verify wedding invitation experience"
```

## Execution Notes

- Use `superpowers:subagent-driven-development` to execute this plan because subagents are available.
- Use `imagegen` only for raster artwork and preserve the supplied couple illustration as the visual reference.
- Use `find-docs` before framework or Apps Script implementation so code follows current official behavior.
- Do not add a real recording of “Bermuara” until the user provides a licensed file or approved embed mechanism.
- Do not deploy publicly without explicit approval and without the real Apps Script endpoint, map verification, and final audio decision.
