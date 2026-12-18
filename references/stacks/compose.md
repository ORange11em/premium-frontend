# Jetpack Compose

Use the project's Material version. Hoist reusable state to the caller and keep events explicit. For screen state, follow the existing ViewModel and lifecycle pattern. Use stable keys for dynamic list items and avoid launching side effects during composition.

## Example — one accessible toggle target

```kotlin
@Composable
fun Alerts(enabled: Boolean, onChange: (Boolean) -> Unit) {
    Row(
        Modifier.fillMaxWidth()
            .toggleable(
                value = enabled,
                role = Role.Switch,
                onValueChange = onChange
            )
            .padding(horizontal = 16.dp, vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Text("การแจ้งเตือน", Modifier.weight(1f))
        Switch(checked = enabled, onCheckedChange = null)
    }
}
```

Use Compose foundation layout and selection imports, UI semantics `Role`, and Material 3 controls. The row handles input once. The switch reflects its state. Move the example text into localised string resources. Keep touch size and text wrapping flexible.

## Verify

Inspect the semantics tree and confirm one labelled switch with the expected checked state. Tap both label and thumb. Verify a single event per tap. Test font scaling, dark mode, TalkBack, rotation, and navigation away and back. Use lifecycle-aware collection for asynchronous preferences.
