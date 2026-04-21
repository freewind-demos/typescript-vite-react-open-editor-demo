# React + Vite：@open-editor/vite

## 简介

这个 Demo 演示 `@open-editor/vite`。

它的目标也是“快速找到源码”，不过它会在页面里直接放一个调试开关，进入检查状态后再通过点击页面元素定位源码。

## 快速开始

### 环境要求

- Node.js 20+
- pnpm

### 运行

```bash
cd typescript-vite-react-open-editor-demo
pnpm install
pnpm dev
```

### 构建

```bash
pnpm build
```

## 如何观察效果

启动后看页面右下角。

按照这个包的 README，默认会显示一个切换按钮。打开检查模式后，点击目标组件，插件会帮助你定位并打开源码。

## 关键配置

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import OpenEditor from '@open-editor/vite'

export default defineConfig({
  plugins: [OpenEditor(), react()],
})
```

## 完整讲解（中文）

这个包和 `vite-plugin-react-inspector` 的方向比较接近，都是“从页面回到源码”，但交互形式不同。

`vite-plugin-react-inspector` 更像直接接管点击行为；`@open-editor/vite` 则强调“页面里先开一个检查开关，再去点目标组件”。

如果你更喜欢页面内显式的调试开关，而不是依赖插件快捷交互，这个包会更直观。
