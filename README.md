# react-native-lottie-refresh

English | [中文](./README.zh-CN.md)

A pull-to-refresh layout for React Native built with **Reanimated**, **React Native Gesture Handler**, and **Lottie**, with a header animation and haptic feedback past the release threshold (`expo-haptics`).

> **Not published to npm yet.** Install from Git or a local path (see below). After release, use `bun add react-native-lottie-refresh` or `npm install react-native-lottie-refresh`.

## Peer dependencies

Install and configure these in your app before using this library:

| Package | Notes |
| --- | --- |
| `react` / `react-native` | Match your app versions |
| `lottie-react-native` | Lottie animations |
| `react-native-reanimated` | Animations; add **`react-native-reanimated/plugin` last** in Babel |
| `react-native-gesture-handler` | Gestures; **`import 'react-native-gesture-handler'` first** in the entry file |
| `expo-haptics` | Haptics (Expo or any host with Expo modules) |

This package also ships with `clsx` and `tailwind-merge` for `cn` and optional `className`.

## Install (Git / local, until npm)

Pick one in your app:

**From Git (recommended)**

```sh
bun add react-native-lottie-refresh@git+https://github.com/wangyi12358/react-native-lottie-refresh.git
```

Replace the URL with your fork if needed.

**Local path (monorepo)**

In the app `package.json`:

```json
{
  "dependencies": {
    "react-native-lottie-refresh": "file:../path/to/react-native-lottie-refresh"
  }
}
```

Then run `bun install` or `npm install`.

## Required setup

1. **Entry** (e.g. `index.js` next to `App.tsx`):

   ```js
   import 'react-native-gesture-handler';
   ```

2. **Babel** (`babel.config.js` — Reanimated plugin must be **last**):

   ```js
   module.exports = {
     presets: ['babel-preset-expo'], // or your RN preset
     plugins: [
       // ...other plugins
       'react-native-reanimated/plugin',
     ],
   };
   ```

## Usage

```tsx
import { useCallback, useState } from 'react';
import { Text, View } from 'react-native';
import { LottieRefreshLayout } from 'react-native-lottie-refresh';

export function Screen() {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // fetch data…
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  return (
    <LottieRefreshLayout
      refreshing={refreshing}
      onRefresh={onRefresh}
      source={require('./assets/refresh.json')}
    >
      <View>
        <Text>List content</Text>
      </View>
    </LottieRefreshLayout>
  );
}
```

`source` follows `lottie-react-native`: e.g. `require('./animation.json')` or a remote URL, depending on your Lottie version.

### Common props

| Prop | Type | Description |
| --- | --- | --- |
| `refreshing` | `boolean` | Refreshing state; when `true`, header stays expanded and Lottie plays |
| `onRefresh` | `() => void` | Called when refresh is triggered |
| `source` | `LottieViewProps['source']` | Lottie asset |
| `style` | `StyleProp<ViewStyle>` | Root (`GestureHandlerRootView`) styles |
| `contentStyle` | `StyleProp<ViewStyle>` | Extra styles for the scrollable content |
| `className` / `contentClassName` | `string` | Optional, with NativeWind / Uniwind |
| `showsVerticalScrollIndicator` | `boolean` | Vertical scroll indicator, default `true` |

Export **`cn`** from this package (`clsx` + `tailwind-merge`) when merging Tailwind-style class names.

## Example app

From the repo root:

```sh
bun install
bun run example
```

## Contributing

- [Development workflow](CONTRIBUTING.md#development-workflow)
- [Sending a pull request](CONTRIBUTING.md#sending-a-pull-request)
- [Code of conduct](CODE_OF_CONDUCT.md)

## License

MIT

---

Made with [create-react-native-library](https://github.com/callstack/react-native-builder-bob)
