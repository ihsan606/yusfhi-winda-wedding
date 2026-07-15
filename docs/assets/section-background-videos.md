# Section Background Videos

Same truncation risk as `docs/assets/mempelai-video.md`: Cloudinary's on-the-fly
`vc_h264` transform is not used for playback. Each source was downloaded once,
transcoded to a verified local H.264 derivative, and stored as a project asset.

## Salam

- Source: `https://res.cloudinary.com/dwgmbcmi5/video/upload/v1783802437/weddings/yusfhi/output-salam_zb5tpt.mp4`
- Verified source: HEVC, 1080x1920, 24fps, 7.041667s, no audio track.
- Derivative: `public/assets/bg-salam.mp4` (H.264, 1080x1920, 7.041667s, 1,087,544 bytes).
- Poster: `public/assets/bg-salam-poster.jpg` (frame 0).

## Quote

- Source: `https://res.cloudinary.com/dwgmbcmi5/video/upload/v1783802427/weddings/yusfhi/output-quote-nosound_xtmush.mp4`
- Verified source: HEVC, 1080x1920, 24fps, 7.041667s, no audio track.
- Derivative: `public/assets/bg-quote.mp4` (H.264, 1080x1920, 7.041667s, 1,435,848 bytes).
- Poster: `public/assets/bg-quote-poster.jpg` (frame 0).

## Akad Nikah

- Source: `https://res.cloudinary.com/dwgmbcmi5/video/upload/v1783857669/weddings/yusfhi/output-akad-nikah_xvex6z.mp4`
- Verified source: HEVC, 1080x1920, 24fps, 8.041667s, no audio track.
- Derivative: `public/assets/bg-akad-nikah.mp4` (H.264, 1080x1920, 8.041667s, 1,361,335 bytes).
- Poster: `public/assets/bg-akad-nikah-poster.jpg` (frame 0).

## Resepsi

- Source: `https://res.cloudinary.com/dwgmbcmi5/video/upload/v1783857383/weddings/yusfhi/output-resepsi-nosound_jqgtyv.mp4`
- Verified source: HEVC, 1080x1920, 30fps, 17.966667s, no audio track.
- Derivative: `public/assets/bg-resepsi.mp4` (H.264, 1080x1920, 17.966667s, 5,292,141 bytes).
- Poster: `public/assets/bg-resepsi-poster.jpg` (frame 0).

## Terima Kasih

- Source: `https://res.cloudinary.com/dwgmbcmi5/video/upload/v1783875622/weddings/yusfhi/output-ending-nosound_fojyev.mp4`
- Verified source: HEVC, 720x1280, 24fps, 6.120036s, no audio track.
- Derivative: `public/assets/bg-terima-kasih.mp4` (H.264, 720x1280, 6.125s, 777,718 bytes).
- Poster: `public/assets/bg-terima-kasih-poster.jpg` (frame 0).

Superseded: the original combined "Resepsi (akad source)" background
(`output-akad-nosound_cavtmd.mp4`, `bg-akad.mp4`) was replaced once dedicated
Akad Nikah and Resepsi footage became available and the single "Akad &
Resepsi" section was split into separate `#akad` and `#resepsi` sections.

All background videos are used as muted, looping, autoplaying video layered
over the section's existing static artwork, which remains the poster/no-JS/
reduced-motion/error fallback.
