# Mempelai Video Sequence Design

## Objective

Replace the static Mempelai presentation with a user-triggered cinematic sequence that combines one full portrait video with accessible React overlays. The video supplies motion and character framing; React/HTML remains responsible for names, parents, controls, fallback content, and navigation.

## Source Media

- Source: `https://res.cloudinary.com/dwgmbcmi5/video/upload/v1783802234/weddings/yusfhi/output-mempelai-nosound_wjii70.mp4`
- Verified duration: 12.041667 seconds
- Resolution: 1080 x 1920 portrait
- Frame rate: 24 fps
- Source codec: HEVC
- Audio: none

Production playback must request a Cloudinary H.264 MP4 transformation for broad browser compatibility. A Cloudinary frame transformation supplies the poster. The source URL remains in typed invitation content rather than being embedded in the component.

## Interaction Flow

1. The section initially shows a static, accessible introduction with a **Kenali Mempelai** button.
2. Pressing the button starts the video from time zero.
3. The component reads `currentTime` and derives one deterministic phase. Text is never burned into the video.
4. When playback ends, the final overlay remains visible and a **Lanjut ke Akad & Resepsi** control scrolls to `#resepsi`.
5. Replaying resets the video and phase to the beginning.

The section does not autoplay on viewport entry.

## Timeline

| Time | Video scene | React presentation |
| --- | --- | --- |
| 0.00–3.00 s | Couple walking together | Small section label **Mempelai**; no profile card |
| 3.00–6.00 s | Groom zoom in/out | Groom overlay with **Yushfi Nidaul Khoiri Erisyah Putra** and **Putra dari Bapak Ismun dan Ibu Eny Rahmawati** |
| 6.00–9.00 s | Bride zoom in/out | Bride overlay with **Winda Kusuma Ayu** and **Putri dari Bapak Imam Basori dan Ibu Suprihatin** |
| 9.00–12.041667 s | Couple holding hands | Closing overlay **Yushfi & Winda** |

Boundary semantics are half-open: `0 <= t < 3`, `3 <= t < 6`, `6 <= t < 9`, and `t >= 9`. The ended event sets the completed state independently of the last `timeupdate` event.

## Overlay Design

- Overlay content is real HTML with semantic headings and paragraphs.
- Profile overlays use one restrained glass-like panel with warm cream translucency, dusty-blue text, and a thin antique-gold border.
- The panel enters from the lower safe area and never obscures the active face. Mobile placement follows the portrait composition; desktop constrains the video to a portrait stage rather than cropping faces to fill a wide screen.
- Overlay transitions use opacity and transform only.
- The final couple overlay is lighter than the profile panels and does not cover the walking scene.
- No decorative overlay is drawn with CSS shapes or SVG. Any ornament remains a raster asset.

## Component Boundaries

- `MempelaiSequence`: client state machine, video events, phase selection, play/replay, completion, and section navigation.
- `MempelaiOverlay`: presentational HTML for title, groom, bride, and couple phases.
- `mempelai-timeline`: pure phase function tested at every boundary.
- `InvitationSections`: supplies typed couple data and media configuration, but does not own playback state.
- `invitation.ts`: owns source/transformed video URLs, poster URL, duration, and cue boundaries.

## Playback and Failure Handling

- Playback starts only after the button gesture.
- The video is muted, inline, and `preload="metadata"` before activation.
- A rejected `play()` promise, media error, or watchdog timeout switches to the static fallback without hiding profile data.
- `prefers-reduced-motion` skips cinematic playback and shows the static two-profile layout immediately.
- If JavaScript fails, server-rendered names and parent information remain available.
- A visible **Lewati video** control is available during playback and moves directly to the completed/static state.
- Focus moves to the active profile heading when a profile overlay changes, but repeated `timeupdate` events must not repeatedly steal focus.

## Accessibility

- Native buttons are keyboard operable and at least 44 x 44 CSS pixels.
- Video is decorative and receives no redundant spoken description; all essential information is present in HTML.
- Status changes are exposed without announcing on every frame.
- Text and controls meet WCAG 2.2 AA contrast.
- The static fallback preserves the existing descriptive couple-image alternative text.

## Verification

- Pure timeline tests at 0, just below 3, exactly 3, just below 6, exactly 6, just below 9, exactly 9, and after duration.
- Component tests for initial button, play gesture, each timed overlay, ended state, replay, skip, play rejection, media error, watchdog, and reduced motion.
- Confirm transformed H.264 URL, 1080 x 1920 metadata, poster, muted inline playback, and no audio dependency.
- Playwright checks at 390 x 844 and 1440 x 900 ensure faces are not cropped, overlays remain inside the video stage, and no controls overlap fixed navigation.

## Out of Scope

- Editing or regenerating the supplied video.
- Burning names into video frames.
- Synchronizing the sequence to the background song.
- Scroll-scrubbing or autoplay on section entry.
