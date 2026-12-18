# Color systems and contrast

## Choose by function

Start with an existing brand swatch or a color sampled from a permitted asset. Define neutral backgrounds, raised surfaces, primary and secondary ink, action, text on action, boundaries, focus and semantic status roles. Separate the raw palette from semantic tokens. Map controls to those roles. For instance, an action may use brand 700 while its label uses an independently tested on-action ink.

## Build a ramp

- **Hue** identifies the color family. **Saturation** describes color intensity within a model. **Lightness** controls perceived light or dark. A tint adds white, a shade black and a tone gray. Muted colors reduce intensity. Temperature links warm and cool surfaces.
- Define a color ramp with named stops such as 50 to 950. In OKLCH, choose lightness first, chroma second and hue third. Try lightness 0.98, 0.93, 0.78, 0.60, 0.44, 0.29, 0.16 and reduce chroma near the extremes. Approximate perceptual uniformity helps tune steps. Verify contrast separately.
- Keep core colors in the sRGB gamut. Reduce chroma to avoid clipping. Use Display P3 as optional enhancement. Check the final rendered pair after gamut mapping.
- For harmony, choose monochromatic steps for focus, analogous neighbors for cohesion, complementary or split complementary hues for distinction, or a triadic scheme for three groups. Check color vision and add labels or patterns. Treat 60/30/10 as a rough area sketch, never a quota.

## Example palette seeds

| Mood | Canvas | Surface | Ink | Action | Action ink |
| --- | --- | --- | --- | --- | --- |
| Warm craft | #FAF9F6 | #FFFFFF | #191919 | #876438 | #FFFFFF |
| Modern SaaS | #F8FAFC | #FFFFFF | #0F172A | #4F46E5 | #FFFFFF |
| Dark studio | #0D0D10 | #17171C | #F4F4F5 | #A78BFA | #18181B |
| Organic | #F5F6F2 | #FFFEFA | #14241F | #14634F | #FFFFFF |

## Resolve real states

Adaptive themes remap roles. Dynamic color may derive them from wallpaper or artwork. Test both against the same checks. For dark mode elevation, distinguish raised surfaces by lightness plus a keyline where needed. Compose hover and press state layers over the actual surface before testing.

At WCAG AA, require 4.5:1 for ordinary text, 3:1 for large text (18pt regular or 14pt bold) and 3:1 for necessary component and state cues against adjacent colors. Inspect the weakest point of gradients, photos and translucent layers. Never round a failing value up.

**Before** — White text on #A78BFA reads at about 2.72:1.

**After** — Use #18181B ink on that fill for about 6.51:1. Check hover, focus and selected states too.
