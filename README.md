# 高素丽小朋友，儿童节快乐呀 🎈

一个适合手机端访问的 6.1 儿童节惊喜静态页面 —— 温柔、干净、可爱，但不幼稚。

纯前端实现，无后端、无数据库。

## 技术栈

- [Vite](https://vitejs.dev/) 5
- [React](https://react.dev/) 18
- [Tailwind CSS](https://tailwindcss.com/) 3
- canvas 手指刮刮乐
- 字体：霞鹜文楷 LXGW WenKai（中文）+ Quicksand（英文点缀），通过 CDN 加载

## 功能

- 首页：温柔标题 + 文案 + 「打开今日限定刮刮乐」按钮
- 刮刮乐页：canvas 涂层，手指 / 鼠标滑动刮开，刮开超过 **60%** 自动揭晓
- 奖品从 6 个选项中随机抽取
- 揭晓后展示彩纸动效与专属祝福文案
- 🧧 **隐藏红包彩蛋**：藏在页面角落，点开随机蹦出 61 / 128 / 161 元；刮完刮刮乐后会轻轻发光提示，避免错过
- 适配手机，**390px 左右宽度体验最佳**
- 气球、星星、糖果、闪光等轻盈动效
- 背景音乐（**不自动播放**，点击「领取惊喜」或右上角 🎵 / 🔈 开关后才响）：
  把歌曲放到 `public/music/bg.mp3` 即用 `<audio>` 循环播放、音量 0.35；
  未放文件时用内置 Web Audio 音乐盒版《小星星》兜底

## 本地运行

```bash
npm install      # 安装依赖
npm run dev      # 启动开发服务器（默认 http://localhost:5173）
npm run build    # 构建到 dist/
npm run preview  # 本地预览构建产物
```

> 想在手机上预览：`npm run dev` 后用手机访问终端打印的 `Network` 地址（需在同一局域网）。
> 浏览器开发者工具切到移动端、宽度设为 390px 体验最佳。

## 目录结构

```
.
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src
    ├── main.jsx
    ├── App.jsx              # 首页 / 刮刮乐页切换
    ├── index.css           # 全局样式与动效
    ├── pages
    │   ├── Home.jsx         # 首页
    │   └── Scratch.jsx      # 刮刮乐 + 奖品 + 祝福
    └── components
        ├── ScratchCard.jsx  # canvas 刮刮乐核心
        ├── Decorations.jsx  # 气球 / 星星 / 糖果
        └── Confetti.jsx     # 揭晓彩纸
```

## 自定义

- 奖品与祝福文案：编辑 `src/pages/Scratch.jsx` 顶部的 `PRIZES` 与 `BLESSING`
- 刮开阈值：`Scratch.jsx` 中 `ScratchCard` 的 `threshold`（默认 `0.6`）
- 配色：`tailwind.config.js` 的 `colors`
