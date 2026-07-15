# Mempelai Video Sequence Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the static Mempelai block with a user-triggered 12.04-second video sequence whose React overlays introduce the groom, bride, and couple while preserving complete static profile fallbacks.

**Architecture:** A pure timeline function maps `currentTime` to presentation phases. A client `MempelaiSequence` progressively enhances server-rendered profile markup, owns playback and fallback state, and delegates text rendering to `MempelaiOverlay`; the supplied HEVC source is transcoded once to a verified local H.264 MP4 and poster.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, native HTML video, CSS, FFmpeg/ffprobe, Vitest/Testing Library, Playwright.

**Source spec:** `docs/superpowers/specs/2026-07-12-mempelai-video-sequence-design.md`

---

## File Map

- `public/video/mempelai-h264.mp4`: complete browser-compatible 1080x1920 derivative.
- `public/images/generated/mempelai-poster.webp`: poster extracted from verified H.264 media.
- `scripts/prepare-mempelai-video.sh`: reproducible download/transcode/poster/metadata validation.
- `src/lib/mempelai-timeline.ts`: pure cue boundary mapping.
- `src/components/mempelai/MempelaiSequence.tsx`: playback state machine and progressive enhancement.
- `src/components/mempelai/MempelaiOverlay.tsx`: accessible phase-specific HTML overlays.
- `src/components/mempelai/MempelaiSequence.module.css`: portrait stage, overlays, controls, and fallback layout.
- `src/components/sections/InvitationSections.tsx`: server-rendered profile fallback and sequence integration.
- `src/content/invitation.ts`: source/playback/poster/duration/cue configuration.
- `tests/unit/mempelai-timeline.test.ts`: exact timeline boundaries.
- `tests/unit/mempelai-sequence.test.tsx`: interaction, failure, skip, and completion behavior.
- `tests/e2e/mempelai.spec.ts`: mobile/desktop framing and JavaScript-disabled fallback.

## Chunk 1: Media and Timeline

### Task 1: Prepare and Verify H.264 Media

**Files:**
- Create: `scripts/prepare-mempelai-video.sh`
- Create: `public/video/mempelai-h264.mp4`
- Create: `public/images/generated/mempelai-poster.webp`
- Modify: `src/content/invitation.ts`
- Test: `tests/unit/invitation-content.test.ts`

- [ ] **Step 1: Add failing exact-copy tests for source URL, local playback URL, poster URL, duration `12.041667`, and cues `[0, 3, 6, 9, 12.041667]`.**

Run: `npm test -- tests/unit/invitation-content.test.ts`
Expected: FAIL because `media.mempelai` does not exist.

- [ ] **Step 2: Create a reproducible FFmpeg script.**

The script downloads the supplied source, validates source completeness, transcodes only its first video stream using H.264/yuv420p/faststart with no audio/subtitles/data, validates the derivative, then extracts a poster near 0.5 seconds.

```bash
#!/usr/bin/env bash
set -euo pipefail

SOURCE='https://res.cloudinary.com/dwgmbcmi5/video/upload/v1783802234/weddings/yusfhi/output-mempelai-nosound_wjii70.mp4'
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUTPUT="$ROOT/public/video/mempelai-h264.mp4"
POSTER="$ROOT/public/images/generated/mempelai-poster.webp"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

mkdir -p "$(dirname "$OUTPUT")" "$(dirname "$POSTER")"
curl -fL --retry 3 --retry-delay 1 "$SOURCE" -o "$TMP/source.mp4"

source_duration="$(ffprobe -v error -show_entries format=duration -of default=nk=1:nw=1 "$TMP/source.mp4")"
source_size="$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=x "$TMP/source.mp4")"
awk -v d="$source_duration" 'BEGIN { exit !(d >= 12.0 && d <= 12.1) }'
test "$source_size" = '1080x1920'

ffmpeg -hide_banner -loglevel error -y -i "$TMP/source.mp4" \
  -map 0:v:0 -an -sn -dn -c:v libx264 -pix_fmt yuv420p \
  -movflags +faststart -crf 22 "$TMP/output.mp4"

codec="$(ffprobe -v error -select_streams v -show_entries stream=codec_name -of default=nk=1:nw=1 "$TMP/output.mp4")"
dimensions="$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=x "$TMP/output.mp4")"
duration="$(ffprobe -v error -show_entries format=duration -of default=nk=1:nw=1 "$TMP/output.mp4")"
container="$(ffprobe -v error -show_entries format=format_name -of default=nk=1:nw=1 "$TMP/output.mp4")"
video_count="$(ffprobe -v error -select_streams v -show_entries stream=index -of csv=p=0 "$TMP/output.mp4" | wc -l | tr -d ' ')"
audio_count="$(ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$TMP/output.mp4" | wc -l | tr -d ' ')"

test "$codec" = 'h264'
test "$dimensions" = '1080x1920'
test "$video_count" = '1'
test "$audio_count" = '0'
case "$container" in *mp4*) ;; *) exit 1 ;; esac
awk -v d="$duration" 'BEGIN { target=12.041667; diff=d-target; if (diff<0) diff=-diff; exit !(diff <= 0.08) }'

ffmpeg -hide_banner -loglevel error -y -ss 0.5 -i "$TMP/output.mp4" \
  -frames:v 1 -vf scale=1080:1920 -c:v libwebp "$TMP/poster.webp"
mv "$TMP/output.mp4" "$OUTPUT"
mv "$TMP/poster.webp" "$POSTER"
```

- [ ] **Step 3: Run the script and inspect the output.**

Run: `bash scripts/prepare-mempelai-video.sh`
Expected: H.264, 1080x1920, approximately 12.04 seconds; poster exists; no audio stream.

- [ ] **Step 4: Add typed media configuration and make content tests pass.**

- [ ] **Step 5: Commit media/config changes.**

```bash
git add scripts/prepare-mempelai-video.sh public/video/mempelai-h264.mp4 public/images/generated/mempelai-poster.webp src/content/invitation.ts tests/unit/invitation-content.test.ts
git commit -m "feat: prepare mempelai sequence media"
```

### Task 2: Implement the Pure Timeline

**Files:**
- Create: `src/lib/mempelai-timeline.ts`
- Create: `tests/unit/mempelai-timeline.test.ts`

- [ ] **Step 1: Write failing boundary tests at 0, 2.999, 3, 5.999, 6, 8.999, 9, 12.041667, and later values.**

Expected phases: `couple-intro`, `groom`, `bride`, `couple-final`; invalid/negative time clamps to intro.

- [ ] **Step 2: Run the test and verify module-not-found failure.**

Run: `npm test -- tests/unit/mempelai-timeline.test.ts`

- [ ] **Step 3: Implement `getMempelaiPhase(currentTime)` as a pure half-open boundary function.**

- [ ] **Step 4: Run tests and commit.**

```bash
npm test -- tests/unit/mempelai-timeline.test.ts
git add src/lib/mempelai-timeline.ts tests/unit/mempelai-timeline.test.ts
git commit -m "feat: add mempelai video timeline"
```

## Chunk 2: Sequence UI and Verification

### Task 3: Build the Progressive Video Sequence

**Files:**
- Create: `src/components/mempelai/MempelaiSequence.tsx`
- Create: `src/components/mempelai/MempelaiOverlay.tsx`
- Create: `src/components/mempelai/MempelaiSequence.module.css`
- Modify: `src/components/sections/InvitationSections.tsx`
- Modify: `app/globals.css`
- Create: `tests/unit/mempelai-sequence.test.tsx`
- Modify: `tests/unit/sections.test.tsx`

**State/event contract:**

| State | Event | Next state and effects |
| --- | --- | --- |
| `idle` | play click | `playing`; reset time/phase, create 20s watchdog, call `play()` |
| `playing` | `timeupdate` | remain `playing`; update phase once per boundary and announce once without moving focus |
| `playing` | `waiting` | remain `playing`; watchdog is unchanged |
| `playing` | `ended` or skip | `completed`; cancel watchdog, show fallback summary, focus summary heading once |
| `playing` | media error, active play rejection, timeout | `failed`; cancel watchdog, show fallback summary, focus summary heading once |
| any | stale play rejection from an older attempt | ignore using a monotonically increasing attempt token |
| `completed`/`failed` | replay | `playing`; increment token, reset phase/time, focus stage heading, create fresh watchdog |
| any | unmount | cancel watchdog and invalidate the active attempt token |
| `completed`/`failed` | continue | scroll to `#resepsi`, then focus `#resepsi-title` |

- [ ] **Step 1: Write a failing idle/play test.**

Assert **Kenali Mempelai** is visible, `play()` is not called on render, and pressing it calls `play()` once and enters `playing`.

- [ ] **Step 2: Run it and verify missing-component failure.**

Run: `npm test -- tests/unit/mempelai-sequence.test.tsx tests/unit/sections.test.tsx`

- [ ] **Step 3: Implement the minimal idle/playing shell and make the idle/play test pass.**

The component accepts server-rendered `fallback: ReactNode`, source/poster/duration/cues, and typed couple data. Before hydration, fallback remains visible.

- [ ] **Step 4: Write failing phase tests.**

Seek the video to 2, 3, 6, and 9 seconds, dispatch `timeupdate`, and assert intro/groom/bride/final overlays and only one polite announcement per phase.

- [ ] **Step 5: Implement `MempelaiOverlay` and phase updates.**

Use semantic HTML and typed couple data. Never burn text into the video or draw ornamental CSS shapes.

- [ ] **Step 6: Write failing completion, skip, replay, and navigation tests.**

Assert ended/skip expose the persistent summary, focus its heading once, replay resets phase and focuses the stage heading, and continuation scrolls/focuses `#resepsi-title`.

- [ ] **Step 7: Implement idempotent completion and controls.**

- [ ] **Step 8: Write failing failure/watchdog/reduced-motion tests.**

Use fake timers for the exact 20-second watchdog. Cover rejected/stale `play()` promises, media error, timeout, waiting without extension, cleanup on unmount, and reduced-motion immediate fallback.

- [ ] **Step 9: Implement failure and watchdog handling.**

Use muted/playsInline/preload metadata, `timeupdate`, ended/error/waiting events, idempotent completion, skip/replay, the 20-second watchdog, and the pure timeline helper. Do not move focus on automatic cue changes.

- [ ] **Step 10: Add the server fallback boundary and its failing integration test.**

`InvitationSections` renders a `StaticMempelaiProfiles` server component containing the preserved couple image alt text, both names, both complete parent lines, and a real `<a href="#resepsi">Lanjut ke Akad & Resepsi</a>`. It passes that server-rendered React node through the client boundary as `fallback`. Default CSS keeps it visible; only a hydrated `playing` state may hide it. Completed, skipped, failed, and reduced-motion states show it.

- [ ] **Step 11: Implement the server boundary and make integration tests pass.**

- [ ] **Step 12: Add responsive styling.**

On mobile the stage is 9:16 and full-width. On desktop it remains a centered portrait stage with side breathing room; overlays stay in safe lower areas. Reduced motion skips playback. Controls stay above fixed navigation.

- [ ] **Step 13: Run unit and complete verification.**

```bash
npm test
npm run typecheck
npm run lint
npm run build
git diff --check
```

- [ ] **Step 14: Commit the sequence UI.**

```bash
git add src/components/mempelai src/components/sections/InvitationSections.tsx src/lib/mempelai-timeline.ts app/globals.css tests/unit
git commit -m "feat: add cinematic mempelai sequence"
```

### Task 4: Browser Verification

**Files:**
- Create: `tests/e2e/mempelai.spec.ts`
- Modify implementation only for defects found by tests.

- [ ] **Step 1: Add deterministic Playwright coverage at 390x844 and 1440x900.**

Use `page.evaluate` to set `video.currentTime` and dispatch `timeupdate` at each cue rather than waiting in real time. Assert stage/overlay/control/fixed-navigation bounding boxes do not intersect and verify computed `object-fit: contain`.

- [ ] **Step 2: Add a JavaScript-disabled browser context.**

Assert both names, both complete parent lines, the descriptive couple image alt text, and an actual anchor whose `href` is `#resepsi`.

- [ ] **Step 3: Capture screenshots for intro, groom, bride, final, and static completion.**

- [ ] **Step 4: Run E2E plus the full suite and commit fixes/tests.**

```bash
npm run test:e2e -- tests/e2e/mempelai.spec.ts
npm test && npm run typecheck && npm run lint && npm run build
git add tests/e2e/mempelai.spec.ts src app
git commit -m "test: verify mempelai video sequence"
```
