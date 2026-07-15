# Wedding Artwork Generation Record

Generated with the built-in `imagegen` workflow on 2026-07-12. The approved couple artwork was used as the original style and palette reference. Generated outputs contain no text and no people. All decorative visuals remain raster assets; the interface must not redraw them with HTML, CSS shapes, SVG, or canvas.

## Shared Direction

- East Javanese wedding illustration with elegant storybook rendering.
- Dusty blue, soft antique gold, warm cream, muted sage foliage.
- Carved floral motifs, gunungan, jasmine, janur, pendopo details, and Javanese cloud forms.
- Refined adult atmosphere rather than childish cartoon styling.
- Clear focal areas for readable interface content.
- No text, letters, logos, watermarks, photography, purple, or additional people.

## Scene Assets

| Scene | Files | Chapters | Composition and prompt focus | Loading |
| --- | --- | --- | --- | --- |
| Opening gateway | `opening-{mobile,desktop}.webp` | Opening fallback | Ornate carved gapura, symmetrical gunungan, jasmine and floral frame, large empty center. | Mobile variant is priority; desktop responsive source. Opening video may replace this fallback when supplied. |
| Dawn pendopo | `salam-{mobile,desktop}.webp` | Salam, Quote | Quiet open pendopo at sunrise, rice fields and thin mist, cream center for long religious copy. | Lazy after opening. |
| Jasmine garden | `couple-garden-{mobile,desktop}.webp` | Mempelai | Botanical courtyard with twin carved focal zones, jasmine arches, lantern details, balanced center. | Lazy. |
| Ceremonial pendopo | `pendopo-{mobile,desktop}.webp` | Akad, Resepsi | Warm midday gebyok and pendopo, restrained janur and jasmine, broad central event panel. | Lazy. |
| East Java journey | `journey-{mobile,desktop}.webp` | Map, Ngunduh Mantu | Winding path through rice terraces and hills from Blitar toward Ponorogo, limasan house in distance. | Lazy. |
| Blue-hour courtyard | `evening-{mobile,desktop}.webp` | Gift | Dusty-blue evening courtyard, warm lanterns and carved screens, quiet central form area. | Lazy. |
| Golden-hour pendopo table | `rsvp-{mobile,desktop}.webp` | RSVP, Ucapan | User-supplied illustration: sunlit open pendopo interior, sheer curtains, floral table setting, distant hills and a limasan house through the arches. Not AI-generated; supplied directly by the user on 2026-07-12 and processed the same as generated scenes. | Lazy. |
| Moonlit closing | `closing-{mobile,desktop}.webp` | Terima Kasih | Crescent moon, distant pendopo, gold cloud lines, jasmine and gunungan lower frame. | Lazy. |

Mobile sources are 1080x1920. Desktop sources are 1920x1080 center crops. Generated scenes were made with `scripts/process-image-assets.mjs`; the user-supplied `rsvp` scene was processed the same way from `tmp/imagegen/sources/rsvp-pendopo.jpeg` (source 720x1280, no crop needed — same aspect ratio). Backgrounds use WebP quality 72 and stable dimensions.

## Motion Overlays

### Clouds

Prompt: one wide cluster of dusty-blue Javanese clouds with antique-gold outlines and curved tails, isolated on perfectly flat `#ff00ff`, no shadows or text. The built-in source was processed by the installed imagegen chroma-removal helper and saved as `clouds@2x.png` at 1024x512.

Use as a slow horizontal drift layer. It must be decorative (`alt=""`), pointer-inert, and disabled under reduced motion.

### Jasmine Foreground

Prompt: asymmetric jasmine clusters, loose petals, slender janur curves, sage leaves, and gunungan accents, isolated on perfectly flat `#ff00ff`, no shadows or text. The source was processed by the installed imagegen chroma-removal helper and saved as `foreground@2x.png` at 1536x864.

Use as a restrained lower-edge foreground and falling-petal source. Keep the center clear and disable petal motion under reduced motion.

## Couple Reference

`public/images/reference/couple.png` currently preserves the existing project chibi artwork unchanged. The original temporary user upload expired before it could be copied into the repository. Before production sign-off, replace this fallback only with the user's reattached approved file and rerun `node scripts/check-image-assets.mjs`. Do not regenerate the couple merely to fill this slot.

## Verification

Run:

```bash
node scripts/process-image-assets.mjs
node scripts/check-image-assets.mjs
npm test -- tests/unit/image-assets.test.ts
```

The checker enforces dimensions, alpha channels, transparent corners, visible coverage, opening transfer budget, and the 4 MB generated-family budget.
