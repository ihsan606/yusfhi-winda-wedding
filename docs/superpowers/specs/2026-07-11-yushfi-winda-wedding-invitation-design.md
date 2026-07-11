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

## Experience Flow

### 1. Opening

The screen begins with a closed illustrated gapura and gunungan composition. It contains the couple portrait, “The Wedding of Yushfi & Winda,” the personalized guest name from the `to` query parameter, and a **Buka Undangan** button.

After the button is pressed, the gate layers separate, the main page becomes scrollable, and audio may begin. The opening works without audio if playback is blocked or the user keeps it muted.

### 2. Salam

Show an Islamic greeting and a concise invitation statement from both families. The visual setting resembles a calm pendopo interior.

### 3. Quote

Show QS. Ar-Rum 21 in Arabic with an Indonesian translation. Arabic text must remain readable and use an appropriate Arabic font and direction.

### 4. Mempelai

Present both partners and their parents:

- **Groom:** Yushfi Nidaul Khoiri Erisyah Putra
- **Groom's parents:** Bapak Ismun and Ibu Eny Rahmawati
- **Bride:** Winda Kusuma Ayu
- **Bride's parents:** Bapak Imam Basori and Ibu Suprihatin

### 5. Resepsi

Present the two events at the bride's family home:

- **Akad nikah:** Ahad, 2 August 2026, 07:00 WIB
- **Reception:** Ahad, 2 August 2026, 12:00 WIB until finished
- **Venue:** Rumah Mempelai Wanita, Ds. Kalipucung RT 01/RW 04, Kec. Sanankulon, Kab. Blitar

A countdown targets the akad time. Once the event has passed, it changes to a non-negative completed-state message rather than displaying negative values.

### 6. Map

Provide a location button for the bride's family home:

`https://maps.app.goo.gl/Km2ajgqAmCk6iRQk8`

### 7. Ngunduh Mantu

Present the second celebration:

- **Date:** Ahad, 16 August 2026
- **Time:** 10:00 WIB until finished
- **Venue:** Rumah Mempelai Pria, RT/RW 02/01 Tlogo, Ds. Duri, Kec. Slahung, Kab. Ponorogo
- **Map:** `https://maps.app.goo.gl/Lk1iaDbicXWCdTA76`

### 8. RSVP and Wishes

The RSVP form collects:

- guest name;
- attendance status;
- short message or prayer;
- submission timestamp.

Submissions are sent through a Google Apps Script endpoint and stored in Google Sheets. Public wishes are read back from a sanitized endpoint, sorted newest first, and loaded in limited batches with a **Muat Lagi** control.

The form must validate required fields and reasonable length limits, include a honeypot, prevent immediate repeat submission on the same device, and render all submitted content as plain text. Loading, success, empty, and retryable failure states must be visible. A Sheets outage must not break other invitation sections.

### 9. Gift

Show two bank accounts with copy controls:

- BRI `307901026072534`, a.n. Winda Kusuma Ayu
- BRI `811401004521536`, a.n. Yushfi Nidaul Khoiri Erisyah Putra

Also show the gift shipping address:

Jl. Raya Solo - Yogyakarta Km 11.5, RT/RW 05/02 Cupuwatu I, Purwomartani, Kec. Kalasan, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55571, Indonesia.

Sensitive gift details may be placed behind an explicit **Lihat Tanda Kasih** interaction so they are not the visual focus of the invitation.

### 10. Terima Kasih

Close with the couple illustration, a wedding prayer, a concise thank-you message, and both names. The closing composition visually returns to the opening motifs with a calmer layout.

## Navigation and Motion

- The main experience is a continuous vertical scroll.
- A compact gunungan-shaped image button opens section navigation.
- The audio control remains reachable but visually quiet.
- Decorative image layers may drift, sway, fade, or move with restrained parallax.
- Gate opening is the strongest motion moment; subsequent motion stays subtle.
- Motion must not block content or cause layout shifts.
- Honor `prefers-reduced-motion` and reduce effects on low-power/mobile conditions.
- Navigation, audio, RSVP, map, copy, and gift controls use accessible native controls with clear focus states and labels.

## Technical Architecture

- Build a single-page, mobile-first Next.js application suitable for Vercel hosting.
- Keep event and couple content in one typed configuration module rather than scattering copy through components.
- Divide the UI by section and keep shared behavior in focused modules: opening state, audio, countdown, navigation, asset layers, RSVP client, and wishes list.
- Read the guest name from `?to=`. Decode and normalize it safely, cap its length, and fall back to “Tamu Undangan.”
- Use a Google Apps Script web app as the controlled interface to Google Sheets. Do not place private Google credentials in browser code.
- Treat the Apps Script URL as environment configuration.
- Lazy-load below-the-fold decorative assets and provide stable dimensions to avoid layout shift.
- Use optimized responsive images and preserve transparent layers only where compositing requires them.

## Audio

The requested song is **Bermuara** by Rizky Febian and Mahalini. Playback starts only after a user gesture, with visible play/mute controls and a no-audio fallback.

The project must not bundle or publish a copyrighted recording unless the user supplies an appropriately licensed audio file or approved streaming/embed mechanism. Development may use a clearly marked placeholder audio asset.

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
