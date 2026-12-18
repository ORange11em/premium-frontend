# Compose for the next decision

Read the section that matches the defect. Prefer existing tokens. Numeric examples are starting points for web UI.

## Visual hierarchy and composition

1. State the decision a visitor should be able to make here. Pick the content that answers it. For an analyst it may be a comparison, for a shopper a material photograph.
2. Sketch regions in reading order using the actual longest label and a realistic empty case. Establish a dominant region and subordinate controls. Keep related alternatives visible for comparison.
3. Set hierarchy with size, weight, contrast and placement. Use proximity to link a price to its unit, whitespace to separate groups. Put the strongest contrast on the current task. **Affordance** makes an action identifiable through form, label and feedback before a pointer enters.
4. Check visual balance by squinting at a screenshot. A dense table can counterbalance a much larger quiet image. Preserve the leading edge between heading, body and controls unless the composition calls for a deliberate exception.

## Grid, spacing and shape

- Use content constraints to choose columns. Try a reading measure for text, flexible tracks for products, or a fixed tool rail beside a resizable work area. Maintain logical source order. Change layout before the most important label collides with its action.
- A **4/8 unit scale** could allocate 4 to icon detail, 8 between label and field, 12–16 inside a control, 20–24 inside a group, 32–64 between sections. Increase outer gaps before adding borders. Repeat a small number of distances for visual rhythm.
- Align to shared guides, then apply optical alignment. A triangular Play icon may need a tiny horizontal nudge. Keep its hit area centered.
- Give shape a purpose. For a uniform inset, try inner radius = max(0, outer radius − inset) on concentric corners. For instance, 20 outer, 8 padding, 12 inner. Use a separate radius for controls with an independent role.

## Icons and imagery

Use one icon family with consistent optical weight and canvas. Add visible labels to unfamiliar symbols. Keep decorative icons hidden from assistive technology. Preserve image aspect ratio, subject and meaningful details at narrow widths. Supply alt text for the information the image contributes.

## Example revision

**Before** — Three equal statistic tiles, a tiny orders table and unrelated illustration compete on a dispatch screen.

**After** — Put late orders first in the table. Align deadlines to a common axis. Replace repeated tiles with a filter showing the late count. At narrow widths pair each order ID with deadline and status. Keep the dispatcher’s action reachable.

**Check** — At normal size and enlarged text, can someone identify the urgent order and act without guessing an icon or relying on color?
