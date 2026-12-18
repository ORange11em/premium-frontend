# SwiftUI

Use the host platform's native lists, controls and toolbar placement. Keep one owner for the model. Use local `State` for temporary view state and `Binding` to edit parent-owned values. Check deployment targets before using newer navigation or animation APIs.

## Example — motion-aware detail

```swift
import SwiftUI

struct CostDetails: View {
    @State private var open = false
    @Environment(\.accessibilityReduceMotion) private var reduced

    var body: some View {
        DisclosureGroup(isExpanded: $open) {
            Text("รวมค่าจัดส่งแล้ว")
        } label: {
            Text("รายละเอียดราคา")
        }
        .animation(reduced ? nil : .easeOut(duration: 0.2), value: open)
    }
}
```

This snippet uses the value-scoped animation API from iOS 15 and macOS 12 onward. Keep native expansion semantics. Avoid stacking a second transition if the platform already animates the disclosure adequately. Use localised resources for user-facing strings.

## Verify

Inspect a compact device and an enlarged Dynamic Type preview. Toggle while VoiceOver is active, check expanded content in reading order, and test Reduce Motion on the target OS. Confirm async updates preserve the same view identity and expansion state. Preview rendering cannot confirm native keyboard or haptic behaviour.
