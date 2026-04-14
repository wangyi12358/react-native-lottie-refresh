# react-native-lottie-refresh

[English](./README.md) | 中文

基于 **Reanimated**、**React Native Gesture Handler** 与 **Lottie** 的下拉刷新布局组件，带头部 Lottie 动画与越过阈值时的触觉反馈（`expo-haptics`）。

> **尚未发布到 npm**，请先用下方「Git / 本地」方式接入；正式发布后可使用 `bun add react-native-lottie-refresh` 或 `npm install react-native-lottie-refresh`。

## 依赖（peer）

安装本库前，请在你的应用里安装并配置好：

| 包 | 说明 |
| --- | --- |
| `react-native` / `react` | 与宿主项目版本一致 |
| `lottie-react-native` | Lottie 动画 |
| `react-native-reanimated` | 动画与手势；**Babel 末尾**需加 `react-native-reanimated/plugin` |
| `react-native-gesture-handler` | 手势；**入口文件第一行**需 `import 'react-native-gesture-handler'` |
| `expo-haptics` | 触觉反馈（Expo 或已集成 expo-modules 的宿主） |

本库自身还依赖 `clsx` 与 `tailwind-merge`（随包安装，用于 `cn` 与可选 `className`）。

## 安装（未发 npm：Git / 本地）

在应用目录中任选其一：

**Git（推荐）**

```sh
bun add react-native-lottie-refresh@git+https://github.com/wangyi12358/react-native-lottie-refresh.git
```

可将仓库地址换成你的 fork。

**本地路径（monorepo）**

在应用的 `package.json` 中：

```json
{
  "dependencies": {
    "react-native-lottie-refresh": "file:../path/to/react-native-lottie-refresh"
  }
}
```

然后执行 `bun install` 或 `npm install`。

## 必要配置

1. **入口**（如 `index.js` / `App.tsx` 同层入口）：

   ```js
   import 'react-native-gesture-handler';
   ```

2. **Babel**（`babel.config.js`，`react-native-reanimated/plugin` 放在**最后**）：

   ```js
   module.exports = {
     presets: ['babel-preset-expo'], // 或你的 RN preset
     plugins: [
       // ...其他插件
       'react-native-reanimated/plugin',
     ],
   };
   ```

## 用法

```tsx
import { useCallback, useState } from 'react';
import { Text, View } from 'react-native';
import { LottieRefreshLayout } from 'react-native-lottie-refresh';

export function Screen() {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // 拉取数据…
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  return (
    <LottieRefreshLayout
      refreshing={refreshing}
      onRefresh={onRefresh}
      source={require('./assets/refresh.json')}
    >
      <View>
        <Text>列表内容</Text>
      </View>
    </LottieRefreshLayout>
  );
}
```

`source` 与 `lottie-react-native` 一致：本地 `require('./animation.json')` 或远程 URL 等（以你项目的 Lottie 版本为准）。

### 常用 props

| Prop | 类型 | 说明 |
| --- | --- | --- |
| `refreshing` | `boolean` | 是否处于刷新中；为 `true` 时头部保持展开并播放 Lottie |
| `onRefresh` | `() => void` | 触发刷新时调用 |
| `source` | `LottieViewProps['source']` | Lottie 资源 |
| `style` | `StyleProp<ViewStyle>` | 根容器（`GestureHandlerRootView`）样式 |
| `contentStyle` | `StyleProp<ViewStyle>` | 滚动内容区域额外样式 |
| `className` / `contentClassName` | `string` | 使用 NativeWind / Uniwind 等时可选 |
| `showsVerticalScrollIndicator` | `boolean` | 是否显示纵向滚动条，默认 `true` |

需要与 Tailwind 类名合并时，可从本包导出 `cn`（`clsx` + `tailwind-merge`）。

## 示例工程

克隆本仓库后：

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
