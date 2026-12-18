# Flutter

Use the app's Material or Cupertino defaults, theme roles and text styles. Respect text scaling. Prefer local `LayoutBuilder` constraints for a reusable panel. Separate the selection model from the responsive layout so resizing preserves state.

## Example — actions that wrap

```dart
import 'package:flutter/material.dart';

Widget draftActions(VoidCallback onSave, VoidCallback onCancel) {
  return Wrap(
    alignment: WrapAlignment.end,
    spacing: 12,
    runSpacing: 8,
    children: [
      TextButton(onPressed: onCancel, child: const Text('ยกเลิก')),
      FilledButton(onPressed: onSave, child: const Text('บันทึก')),
    ],
  );
}
```

This assumes a Flutter version with `FilledButton`. Let the parent supply actual callbacks and gate duplicate saves while pending. Give the wrap a bounded width. Use the project's localization system for the labels. Account for safe areas and keyboard insets once.

## Verify

Run the project's analyzer and widget tests. Pump narrow and wide constraints and the largest supported text scale. Verify no overflow stripes, action order and semantics. Check feedback after repeated taps and cancellation. Dispose controllers and check mounted state after asynchronous work. Profile heavy animation in profile mode on a representative device.
