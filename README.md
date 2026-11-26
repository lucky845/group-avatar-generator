# 九宫格头像生成器

[![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)](LICENSE)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](#技术栈)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?style=flat-square&logo=typescript&logoColor=white)](#技术栈)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](#技术栈)
[![Tailwind](https://img.shields.io/badge/Tailwind-4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](#技术栈)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](#贡献)

一个简单的九宫格头像生成器：上传多张头像图片，自动组合成类似微信聊群的九宫格头像效果。

> [!NOTE]
> 纯前端、零上传 —— 图片只在本机浏览器内处理，不经过任何服务器。

---

## 特性

- **图片上传** —— 支持点击或拖拽上传多张图片
- **智能补全** —— 图片不足 9 张时自动随机重复补足
- **参数调整** —— 可自定义尺寸、边框宽度和颜色
- **一键下载** —— 生成后直接下载为 PNG 图片
- **智能裁剪** —— 自动居中裁剪为正方形
- **响应式设计** —— 适配桌面和移动设备

---

## 快速开始

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # 产物输出到 dist/
npm run preview   # 预览构建产物
```

需要 Node 20+。

## 使用说明

1. 点击或拖拽上传 1–9 张头像图片
2. 系统自动生成九宫格预览
3. 可调整头像尺寸、边框宽度和颜色
4. 点击「下载头像」保存到本地

### 图片处理规则

- 上传超过 9 张：只取前 9 张
- 上传不足 9 张：随机重复已有图片补足至 9 张
- 所有图片自动居中裁剪为正方形

---

## 核心功能

### 图片上传与管理

- 支持 JPG / PNG 等常见图片格式
- 可删除单张或清空全部图片
- 实时预览已上传图片

### 九宫格生成

- Canvas 渲染，性能优秀
- 自动裁剪和排列
- 随机打乱图片顺序

### 参数自定义

- 头像尺寸：100px – 800px
- 边框宽度：0px – 10px
- 边框颜色：任意颜色选择

---

## 技术栈

| 技术 | 用途 |
| --- | --- |
| React 19 | UI 框架 |
| TypeScript | 类型安全 |
| Vite | 构建工具 |
| Tailwind CSS | 样式 |
| Lucide React | 图标 |

---

## 项目结构

```
group-avatar-generator/
├── public/
│   └── favicon.svg          # 网站图标
├── src/
│   ├── components/          # 组件目录
│   ├── pages/
│   │   └── Home.tsx         # 主页面（核心功能）
│   ├── hooks/               # 自定义 Hooks
│   ├── lib/                 # 工具函数
│   ├── App.tsx              # 应用入口
│   └── main.tsx             # React 挂载
├── index.html               # HTML 模板
├── package.json             # 项目配置
├── tsconfig.json            # TypeScript 配置
├── vite.config.ts           # Vite 配置
├── tailwind.config.js       # Tailwind 配置
└── README.md                # 项目说明
```

---

## License

[MIT License](LICENSE)

---

## 贡献

欢迎提交 Issue 和 Pull Request。

## 联系方式

如有问题或建议，欢迎通过 Issue 联系。
