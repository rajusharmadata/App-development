# React Native basics — my notes

- A screen is a component returning `View`/`Text` elements; there is no DOM,
  so `div`/`span` do not exist — layout is flexbox by default (column).
- State lives in `useState`; updating it re-renders the component.
- `Pressable` is the modern touch target (replaces `TouchableOpacity`).
- Styles are plain objects via `StyleSheet.create`; units are density-
  independent pixels, not CSS px/rem.
- With Expo: `npx create-expo-app`, then `npx expo start` and scan the QR
  code with Expo Go to run on a phone.
