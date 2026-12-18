# React Native

Use platform-aware controls and a safe-area provider already present in the app. Keep screen content scrollable when the keyboard is visible. Use `useWindowDimensions` for a window-level layout change, and local measurement for reusable pieces. Preserve font scaling.

## Example — toggle with press feedback

```jsx
import { Pressable, Text } from 'react-native'

export function Alerts({ enabled, onChange }) {
  return (
    <Pressable accessibilityRole="switch"
      accessibilityState={{ checked: enabled }}
      accessibilityLabel="การแจ้งเตือน"
      onPress={() => onChange(!enabled)}
      style={({ pressed }) => ({
        minHeight: 48, justifyContent: 'center',
        paddingHorizontal: 16, opacity: pressed ? 0.8 : 1
      })}>
      <Text>การแจ้งเตือน · {enabled ? 'เปิด' : 'ปิด'}</Text>
    </Pressable>
  )
}
```

Prefer a native `Switch` where its layout fits. Use actual theme colours, ensure readable contrast even while pressed, and distinguish app preferences from operating-system permissions.

## Verify

Exercise the switch with VoiceOver and TalkBack. Verify checked state, readable Thai labels, large text, and orientation changes. Ensure controls within scrollable rows can be scrolled past without accidental activation. Test gesture performance in a release build and respect reduced motion.
