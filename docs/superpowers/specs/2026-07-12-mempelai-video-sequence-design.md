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

The tested Cloudinary on-the-fly H.264 URL returns only 1.125 seconds of the 12.041667-second source, so it must not be used. Implementation downloads the supplied source once, transcodes the complete file to H.264 MP4, verifies its duration and dimensions with `ffprobe`, and stores the derivative as a project asset until a complete H.264 file is re-uploaded to Cloudinary. The source and playback URLs remain in typed invitation content rather than being embedded in the component. A poster is extracted from the verified derivative.

## Interaction Flow

1. The section initially shows a static, accessible introduction with a **Kenali Mempelai** button.
2. Pressing the button starts the video from time zero.
3. The component reads `currentTime` and derives one deterministic phase. Text is never burned into the video.
4. When playback ends, the final overlay remains visible, followed by a persistent static two-profile summary and a **Lanjut ke Akad & Resepsi** control.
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
- `InvitationSections`: server component that always renders the static profile markup and supplies typed couple/media data. The client sequence progressively enhances this markup but does not own the only copy of essential identity information.
- `invitation.ts`: owns source/transformed video URLs, poster URL, duration, and cue boundaries.

## Playback and Failure Handling

- Playback starts only after the button gesture.
- The video is muted, inline, and `preload="metadata"` before activation.
- A rejected `play()` promise, media error, or watchdog timeout switches to the persistent static two-profile fallback without hiding profile data.
- `prefers-reduced-motion` skips cinematic playback and shows the static two-profile layout immediately.
- If JavaScript fails, server-rendered names and parent information remain available.
- A visible **Lewati video** control is available during playback and moves directly to the completed/static state.
- Automatic cue changes never move focus. A restrained `aria-live="polite"` status announces the current introduction at most once per phase.
- Skip and natural completion move focus once to the static summary heading. Replay returns focus to the video-stage heading. **Lanjut ke Akad & Resepsi** scrolls to `#resepsi` and moves focus to `#resepsi-title`.
- The watchdog starts on the user's play gesture, expires after 20 seconds, and is cancelled on ended, skip, media error, replay reset, or component unmount. Buffering does not extend it; expiry shows the static fallback.

## Accessibility

- Native buttons are keyboard operable and at least 44 x 44 CSS pixels.
- Video is decorative and receives no redundant spoken description; all essential information is present in HTML.
- Status changes are exposed without announcing on every frame.
- Text and controls meet WCAG 2.2 AA contrast.
- The static fallback preserves the existing descriptive couple-image alternative text and both complete parent lines.

## Verification

- Pure timeline tests at 0, just below 3, exactly 3, just below 6, exactly 6, just below 9, exactly 9, and after duration.
- Component tests for initial button, play gesture, each timed overlay, ended state, replay, skip, play rejection, media error, watchdog, and reduced motion.
- Confirm the local/re-uploaded H.264 derivative is MP4, 1080 x 1920, approximately 12.041667 seconds, muted inline playback, and has no audio dependency. Reject the currently truncated 1.125-second Cloudinary transformation.
- Playwright checks at 390 x 844 and 1440 x 900 ensure faces are not cropped, overlays remain inside the video stage, and no controls overlap fixed navigation.
- A JavaScript-disabled browser check confirms `InvitationSections` still exposes the groom, bride, both parent lines, and the link to `#resepsi`.

## Out of Scope

- Editing or regenerating the supplied video.
- Burning names into video frames.
- Synchronizing the sequence to the background song.
- Scroll-scrubbing or autoplay on section entry.
