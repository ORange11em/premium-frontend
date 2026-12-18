# Surface, lighting and texture

## Choose a depth model

Map hierarchy before adding effects. Flat design can distinguish groups with whitespace and tone. Use a boundary when a field needs definition, a small shadow for a raised menu and a scrim for modal separation. Keep one implied light direction. On dark surfaces, try a slightly lighter plane or an inner edge.

**Soft UI** uses diffused shadows and low-chroma surfaces. **Neumorphism** pairs opposing light and dark relief. **Skeuomorphism** borrows a physical object’s appearance. Provide clear text, boundaries and state changes independent of relief.

## Shadows and lighting

| Technique | Apply it to |
| --- | --- |
| Contact shadow | Tight grounding at an object’s foot |
| Ambient shadow | Broad soft falloff under a floating plane |
| Layered shadow | Combine the two to imply separation |
| Ambient occlusion | Darken tight creases where indirect light is blocked |
| Inset or inner shadow | A pressed control or carved track |
| Inner highlight or hairline border | A fine light-facing edge |
| Rim lighting | A subject’s outer contour against a similar backdrop |
| Specular highlight | A controlled reflection on polished material |
| Light bleed | Local colored glow around an emissive source |
| Surface tint | A trace of brand or environmental color on a plane |

For a light menu, try `0 1px 3px rgb(0 0 0 / .07), 0 10px 24px rgb(0 0 0 / .09)`. Inspect the actual background and reduce redundant layers.

## Glass and blur

Glassmorphism or frosted glass combines a translucent tint, backdrop blur and a defined edge. Backdrop blur filters pixels behind the surface. Background blur can instead soften an independent image layer. Progressive blur changes strength across space. Keep the content layer sharp.

Liquid glass adds refraction and distortion, bending the sampled backdrop near edges. Keep it away from critical labels. Supply an opaque version for reduced transparency, unsupported filters, forced colors and slow devices. Test the worst backdrop while scrolling.

## Texture, gradients and advanced effects

Use mesh gradients for local color pools, aurora gradients for flowing bands, grain or noise for subtle surface detail. Iridescence changes hue with viewing angle. Chromatic aberration separates color channels. Keep all three away from small glyphs.

For a justified interactive scene, prototype a static frame first. SVG filters or Canvas handle simple displacement. WebGL or WebGPU shaders can move a mesh in the vertex stage and color fragments with Perlin noise, Voronoi cells or refraction. Bloom, depth of field and other post-processing consume frame time. Profile on target hardware, pause hidden scenes, release GPU resources and retain a meaningful still.

**Before** — Every card blurs the content below.

**After** — Keep the reading surface solid and reserve translucency for a floating tool strip with an opaque fallback.
