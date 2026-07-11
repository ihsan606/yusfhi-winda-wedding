# Yushfi & Winda Wedding Invitation Design

## Objective

Build a mobile-first digital wedding invitation for Yushfi Nidaul Khoiri Erisyah Putra and Winda Kusuma Ayu. The experience should feel distinctly East Javanese, warm, elegant, gently Islamic, and visually memorable without using prewedding photography.

The approved concept is **Mbukak Gapura**: guests open the invitation by passing through an illustrated Javanese gateway, then scroll through the ceremony as if moving through a pendopo.

## Design Principles

- Use the supplied chibi couple illustration as the main portrait and visual anchor.
- Keep the illustration style elegant and adult, not excessively cartoonish.
- Use dusty blue, soft gold, warm cream, muted leaf green, and restrained dark accents.
- Express East Javanese identity through gunungan, gapura, floral carving, cloud, jasmine, janur, and pendopo imagery.
- Keep the Islamic tone gentle through the greeting, QS. Ar-Rum 21, wedding prayer, modest clothing, and respectful copy.
- Prioritize mobile use, readable text, fast loading, and simple navigation.
- Avoid ornamental HTML/CSS drawings. Every decorative gapura, gunungan, cloud, floral frame, jasmine, divider, and foreground layer must be a generated raster asset based on the supplied reference image.
- HTML/CSS may only compose content, controls, layout, and motion of those image assets.

## Visual Assets

The supplied couple illustration is used directly as the primary hero image. Image generation will create a coordinated asset family from that reference:

- opening gapura, split into left and right transparent layers;
- foreground gunungan and carved floral corners;
- pendopo and warm cream background plates;
- cloud, leaf, janur, and jasmine motion layers;
- section dividers and framing elements;
- a quiet closing background.

Assets should be generated without embedded text. Final delivery formats should favor transparent WebP or PNG for layered ornaments and optimized AVIF/WebP for full backgrounds. The image-generation prompts must preserve the reference palette and illustration treatment.

Decorative assets must not be recreated with CSS gradients, CSS pseudo-elements, inline SVG, canvas drawing, or HTML shapes. CSS color fills and shadows remain allowed for ordinary layout and controls, but not as visual ornamentation.

Asset delivery targets:

- provide mobile and desktop background variants at approximately 1080 x 1920 and 1920 x 1080 where composition differs;
- provide transparent ornaments at 2x their maximum rendered dimensions;
- preserve a safe central focal area for text and controls;
- keep the opening's initially loaded image payload at or below 1.2 MB compressed and all decorative images at or below 4 MB on first visit;
- use WebP/AVIF by default, retaining PNG only when transparency quality requires it;
- include non-decorative background-color fallbacks so missing images never hide content.

## Experience Flow

### 1. Opening

The screen begins with a closed illustrated gapura and gunungan composition. It contains the couple portrait, “The Wedding of Yushfi & Winda,” the personalized guest name from the `to` query parameter, and a **Buka Undangan** button.

After the button is pressed, the gate layers separate, the main page becomes scrollable, and audio may begin. The opening works without audio if playback is blocked or the user keeps it muted.

### 2. Salam

Show this greeting and invitation statement from both families. The visual setting resembles a calm pendopo interior.

> Assalamu'alaikum warahmatullahi wabarakatuh.
>
> Dengan memohon rahmat dan rida Allah SWT, tanpa mengurangi rasa hormat, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri rangkaian pernikahan putra-putri kami.

### 3. Quote

Show QS. Ar-Rum 21 in Arabic with the Indonesian translation below it:

> وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَّوَدَّةً وَّرَحْمَةًۗ اِنَّ فِيْ ذٰلِكَ لَاٰيٰتٍ لِّقَوْمٍ يَّتَفَكَّرُوْنَ

> “Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan pasangan-pasangan untukmu dari (jenis) dirimu sendiri agar kamu merasa tenteram kepadanya. Dia menjadikan di antaramu rasa cinta dan kasih sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.” (QS. Ar-Rum: 21)

Render the Arabic verse with `lang="ar"`, `dir="rtl"`, and the Noto Naskh Arabic font. Verify the final Arabic text and Indonesian translation against an authoritative Indonesian Quran source before production release.

### 4. Mempelai

Present both partners and their parents:

- **Groom:** Yushfi Nidaul Khoiri Erisyah Putra
- **Groom's parents:** Bapak Ismun and Ibu Eny Rahmawati
- **Bride:** Winda Kusuma Ayu
- **Bride's parents:** Bapak Imam Basori and Ibu Suprihatin

### 5. Resepsi

Present the two events at the bride's family home:

- **Akad nikah:** Ahad, 2 August 2026, 07:00 WIB; no end time was supplied, so the interface must not invent one
- **Reception:** Ahad, 2 August 2026, 12:00 WIB until finished
- **Venue:** Rumah Mempelai Wanita, Ds. Kalipucung, RT 01/RW 04, Kec. Sanankulon, Kab. Blitar

A countdown targets `2026-08-02T07:00:00+07:00` (`Asia/Jakarta`). Once the event has passed, it changes to a non-negative completed-state message rather than displaying negative values.

### 6. Map

Provide a location button for the bride's family home and keep the full readable address visible as a fallback:

`https://maps.app.goo.gl/Km2ajgqAmCk6iRQk8`

### 7. Ngunduh Mantu

Present the second celebration:

- **Date and machine time:** Ahad, 16 August 2026; `2026-08-16T10:00:00+07:00` (`Asia/Jakarta`)
- **Time:** 10:00 WIB until finished
- **Venue:** Rumah Mempelai Pria, Tlogo, Ds. Duri, RT 02/RW 01, Kec. Slahung, Kab. Ponorogo
- **Map:** `https://maps.app.goo.gl/Lk1iaDbicXWCdTA76`

### 8. RSVP and Wishes

The RSVP form collects:

- guest name;
- attendance status;
- short message or prayer;
- submission timestamp.
- explicit consent to publish the submitted name and wish;
- an optional **Tampilkan sebagai anonim** choice.

Submissions are sent through a Google Apps Script endpoint and stored in Google Sheets. Public wishes are read back from a sanitized endpoint, sorted newest first, and loaded 10 at a time with a cursor-based **Muat Lagi** control.

The form accepts a name string of 2-80 Unicode code points, an attendance enum of `hadir`, `tidak_hadir`, or `ragu`, a wish string of 1-500 Unicode code points, `publishConsent` and `anonymous` encoded canonically as the strings `true` or `false`, and an empty honeypot string. Normalize name and wish to Unicode NFC, convert CRLF to LF, trim outer Unicode whitespace, then validate the normalized unsanitized length; preserve internal whitespace and line breaks. Client controls include required-field validation, a hidden honeypot, and a 60-second same-device cooldown, but these are convenience measures rather than the security boundary. The Apps Script endpoint must repeat normalization, type, enum, and length validation and reject unknown fields. Before writing any user-controlled value to any Sheet cell, remove leading control/whitespace characters for prefix inspection and prefix a single quote when the first meaningful character is `=`, `+`, `-`, or `@`. It must enforce a server-side rate limit and return generic errors without spreadsheet or implementation details.

Only a consented display name (or “Anonim”) and wish can become public. Consented submissions start with moderation status `pending`; only `approved` rows are returned. The family can set `hidden` or `deleted` in the Sheet. Publication consent is required for public eligibility, and anonymous raw names remain admin-only. Attendance status, raw names for anonymous posts, timestamps, rate-limit identifiers, and moderation metadata are never returned by the public endpoint. Unconsented wishes remain admin-only. RSVP rows and audit logs are retained until one year after the event, then exported or deleted by the owner. Expired rate-limit records are deleted automatically after 24 hours.

Loading, success, empty, rate-limited, and retryable failure states must be visible. A Sheets outage must not break other invitation sections. Form status and copy feedback use an `aria-live="polite"` region.

### Google Apps Script Contract

- `POST` sends `application/x-www-form-urlencoded;charset=UTF-8` so the Apps Script Web App can receive a simple cross-origin request without a JSON preflight. It accepts exactly `name`, `attendance`, `wish`, `publishConsent`, `anonymous`, `website` (honeypot), and `clientToken`; decoded payload is capped at 4 KB.
- Apps Script responds with `ContentService` JSON and a JSON-compatible content type. Success returns `{ "ok": true }`; failures return `{ "ok": false, "code": "VALIDATION|RATE_LIMIT|UNAVAILABLE" }`. Because Apps Script Web Apps do not reliably expose custom HTTP statuses or configurable CORS headers, the frontend always parses the response body and branches primarily on `ok` and `code`, treating parse/network failures as `UNAVAILABLE`.
- Rate limiting uses a hashed key derived from normalized guest name plus a random persistent `clientToken`; no IP address is assumed to be available. Permit at most three POST attempts per key per rolling 10-minute window. Validation, honeypot, duplicate, and successful attempts consume quota; requests that fail before endpoint parsing or fail due to an internal service outage do not. `CacheService` stores counters with a 10-minute expiry and `PropertiesService` stores the five-minute duplicate fingerprint. All read-check-write operations run inside `LockService` to prevent concurrent bypass. This is abuse reduction rather than strong identity enforcement.
- `GET?action=wishes&cursor=<opaque>&limit=10` returns `{ "items": [{ "id", "displayName", "wish" }], "nextCursor": "..." | null }`.
- The public list returns approved rows only and never accepts arbitrary sheet names, ranges, or sort expressions.
- Duplicate submissions with the same normalized name and wish inside five minutes are rejected server-side.
- Requests time out in the frontend after 8 seconds and expose retry without clearing form state.
- Each row receives a unique immutable server-generated `id`; entering `approved` assigns an immutable server-generated `approvedAt`. The cursor is an HMAC-signed, base64url payload containing `issuedAt`, a 30-minute `expiresAt`, the snapshot's maximum approval time, and the last `(approvedAt, id)` pair. Results sort by `approvedAt DESC, id DESC`. A snapshot cutoff prevents newly approved rows from creating duplicates between pages; they appear on a fresh first-page load. Rows hidden or deleted during pagination are omitted, so a page may contain fewer than 10 items, but already-returned rows are never repeated. Invalid, modified, or expired cursors return `INVALID_CURSOR`, prompting the client to restart from page one.
- Origin checks are applied where Apps Script exposes the request context, but they are not treated as the primary security control. The client uses only simple requests supported by Apps Script Web Apps.
- Spreadsheet ID, sheet names, moderation settings, and server secrets are stored in Apps Script Properties, never browser code or public repository files.

### 9. Gift

Show two bank accounts with copy controls:

- BRI `307901026072534`, a.n. Winda Kusuma Ayu
- BRI `811401004521536`, a.n. Yushfi Nidaul Khoiri Erisyah Putra

Also show the gift shipping address:

Jl. Raya Solo - Yogyakarta Km 11.5, RT/RW 05/02 Cupuwatu I, Purwomartani, Kec. Kalasan, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55571, Indonesia.

Sensitive gift details may be placed behind an explicit **Lihat Tanda Kasih** interaction so they are not the visual focus of the invitation.

### 10. Terima Kasih

Close with the couple illustration, this wedding prayer and thank-you message, and both names. The closing composition visually returns to the opening motifs with a calmer layout.

> بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
>
> Semoga Allah memberi keberkahan kepadamu dan atasmu serta mengumpulkan kalian berdua dalam kebaikan.

> Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Matur nuwun.

Render the Arabic prayer with `lang="ar"`, `dir="rtl"`, and Noto Naskh Arabic with a suitable system Arabic fallback. Verify both Arabic prayers/verses and their Indonesian meanings against authoritative sources before production release.

## Navigation and Motion

- The main experience is a continuous vertical scroll.
- A compact gunungan-shaped image button opens section navigation.
- The audio control remains reachable but visually quiet.
- Decorative image layers may drift, sway, fade, or move with restrained parallax.
- Gate opening is the strongest motion moment; subsequent motion stays subtle.
- Motion must not block content or cause layout shifts.
- Honor `prefers-reduced-motion` and reduce effects on low-power/mobile conditions.
- Navigation, audio, RSVP, map, copy, and gift controls use accessible native controls with clear focus states and labels.
- The opening uses a native button, is fully keyboard operable, never permanently locks scrolling, and moves focus to the invitation heading after opening.
- Reduced-motion users and failed animations receive the open state immediately.
- Server-rendered event content is visible by default. The closed-gate overlay is mounted only after JavaScript initializes successfully, so a no-JavaScript or hydration-failure visit can read and navigate the invitation without being trapped behind the opening.
- All interactive targets are at least 44 x 44 CSS pixels, meet WCAG 2.2 AA contrast, have visible focus, and follow semantic heading order.
- Decorative images use empty alternative text. The couple portrait receives concise descriptive alternative text.
- Core event text, addresses, and links remain available when JavaScript, audio, motion, or decorative images fail.

## Technical Architecture

- Build a single-page, mobile-first Next.js application suitable for Vercel hosting.
- Keep event and couple content in one typed configuration module rather than scattering copy through components.
- Divide the UI by section and keep shared behavior in focused modules: opening state, audio, countdown, navigation, asset layers, RSVP client, and wishes list.
- Read the guest name from `?to=`. Decode and normalize it safely, cap its length, and fall back to “Tamu Undangan.”
- Use a Google Apps Script web app as the controlled interface to Google Sheets. Do not place private Google credentials in browser code.
- Treat the Apps Script URL as environment configuration.
- Lazy-load below-the-fold decorative assets and provide stable dimensions to avoid layout shift.
- Use optimized responsive images and preserve transparent layers only where compositing requires them.
- Both shortened map URLs must be manually verified before release to resolve to the intended residential entrance. Open external map links in a safe new context and retain readable address text beside each link.

## Audio

The requested song is **Bermuara** by Rizky Febian and Mahalini. Initial state is paused. Playback may start only after the **Buka Undangan** gesture, at a conservative default volume, with a visible play/mute button whose accessible label reflects its current state. Audio continues during in-page navigation but does not auto-resume after a page reload.

The project must not bundle or publish a copyrighted recording unless the user supplies an appropriately licensed audio file or approved streaming/embed mechanism. Development may use a clearly marked placeholder audio asset.
Placeholder audio must be removed from the production build.

## Error Handling

- RSVP submission failures preserve the user's typed message and offer retry.
- Wishes loading failures show a compact fallback without hiding the RSVP form.
- Missing or malformed guest names fall back safely.
- Audio failure leaves the invitation fully usable.
- Failed decorative images should not obscure essential information.
- Clipboard failures expose the number for manual copying and provide feedback.

## Verification

Verify at minimum:

- representative small, medium, and wide mobile viewports plus desktop;
- opening gate interaction and scroll unlock;
- personalized and fallback guest names;
- Arabic typography and reading direction;
- countdown before and after the event time in Asia/Jakarta;
- map links and both event details;
- RSVP validation, submission, duplicate prevention, error recovery, and public wishes rendering;
- account copy controls and gift-address disclosure;
- audio gesture behavior, mute state, and failure fallback;
- reduced-motion behavior;
- no overlapping text or controls;
- image loading, stable layout, and acceptable performance on a throttled mobile connection.

Performance acceptance uses a mid-range mobile viewport under Lighthouse mobile throttling: LCP at or below 2.5 seconds, CLS at or below 0.1, no long task caused by decorative motion above 200 ms, opening payload at or below 1.2 MB, and total first-visit decorative image transfer at or below 4 MB.

## Out of Scope

- User accounts or an admin dashboard.
- Photo galleries or prewedding photography.
- Online payments or automatic gift confirmation.
- Editing Google Sheet data from the invitation.
- Complex 3D or canvas scenes.

## Approved Direction

The user approved:

- East Javanese natural-modern visual language;
- elegant chibi styling;
- softly Islamic content;
- the ten-section content structure;
- the **Mbukak Gapura** opening and flow;
- direct use of the supplied couple illustration;
- generated raster assets for every ornament instead of HTML/CSS-drawn ornaments;
- Google Sheets storage with public wishes displayed on the invitation;
- Next.js/Vercel as the proposed web architecture.
