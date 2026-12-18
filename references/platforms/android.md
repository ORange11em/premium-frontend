# Android

Follow the app's Material version and navigation conventions. Use a bottom bar for a few peer destinations on compact windows and a rail or drawer where space permits. Preserve each destination's state. Back should first dismiss temporary UI, then move through the appropriate navigation history. Respect system gesture areas.

## Shape the screen

Use dp for layout and sp for text. Give frequent controls roughly 48 × 48 dp touch targets with space between neighbours. Apply system bar and keyboard insets once. Let lists scroll the focused field into view. Prefer semantic surface and foreground roles, including the selected state. Test contrast after dynamic colours are applied.

For a two-pane inbox, keep the active message highlighted and expose selection to accessibility services. On smaller windows, show the detail with a clear way back to the same row. Avoid deploying two independent selection stores.

## Verify

Test gesture and button navigation, TalkBack reading order, large fonts, keyboard opening, rotation, window resizing and a failed save with the draft intact. Check configuration changes separately from process recreation. If only an emulator is available, record untested haptics, device-specific gestures and sustained performance.
