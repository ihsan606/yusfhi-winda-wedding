# Mempelai Video Sequence Asset

Source: `https://res.cloudinary.com/dwgmbcmi5/video/upload/v1783802234/weddings/yusfhi/output-mempelai-nosound_wjii70.mp4`

The on-the-fly Cloudinary H.264 transform (`f_mp4,vc_h264,q_auto`) for this
source was confirmed to return a truncated 1.125-second file instead of the
full 12.041667-second video, so it is not used for playback. See
`docs/superpowers/specs/2026-07-12-mempelai-video-sequence-design.md`.

## Verified source (downloaded 2026-07-12)

- Container/codec: MP4, HEVC
- Duration: 12.041667s (`ffprobe -show_entries format=duration`)
- Resolution: 1080 x 1920
- Frame rate: 24 fps
- Audio: none
- Size: 4,732,534 bytes

## Derivative stored as a project asset

- `public/assets/mempelai-sequence.mp4`: full source re-encoded with
  `ffmpeg -an -c:v libx264 -profile:v high -level 4.0 -preset slow -crf 28
  -pix_fmt yuv420p -movflags +faststart`.
- Verified with `ffprobe`: MP4, H.264, 1080 x 1920, duration 12.041667s,
  4,148,322 bytes.
- `public/assets/mempelai-sequence-poster.jpg`: frame 0 of the verified
  derivative, re-encoded as JPEG (`ffmpeg -q:v 4`), 380,066 bytes.

Replace `invitation.media.mempelai.videoUrl` /
`invitation.media.mempelai.posterUrl` with a re-uploaded, complete Cloudinary
asset once available, and re-verify duration/dimensions before switching.
