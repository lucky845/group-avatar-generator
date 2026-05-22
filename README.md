# 🎨 九宫格头像生成器

一个简单易用的九宫格头像生成器，让你可以上传多张头像图片，自动组合生成类似微信聊群的九宫格头像效果。

## ✨ 功能特性

- 📷 **图片上传** - 支持点击或拖拽上传多张图片
- 🎲 **智能补全** - 图片不足9张时自动随机重复补足
- 📐 **参数调整** - 可自定义尺寸、边框宽度和颜色
- 📥 **一键下载** - 生成后直接下载为 PNG 图片
- 🎯 **智能裁剪** - 自动居中裁剪图片为正方形
- 📱 **响应式设计** - 完美适配桌面和移动设备

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 🛠️ 技术栈

- **React 18** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Tailwind CSS** - 样式框架
- **Lucide React** - 图标库

## 📝 使用说明

1. 点击或拖拽上传 1-9 张头像图片
2. 系统会自动生成九宫格预览
3. 可调整头像尺寸、边框宽度和颜色
4. 点击「下载头像」保存到本地

### 图片处理规则

- 上传超过 9 张：只取前 9 张
- 上传不足 9 张：随机重复已有图片补足至 9 张
- 所有图片会自动居中裁剪为正方形

## 📂 项目结构

```
group-avatar-generator/
├── public/
│   └── favicon.svg          # 网站图标
├── src/
│   ├── components/          # 组件目录
│   ├── pages/
│   │   └── Home.tsx        # 主页面（核心功能）
│   ├── hooks/              # 自定义 Hooks
│   ├── lib/                # 工具函数
│   ├── App.tsx             # 应用入口
│   └── main.tsx            # React 挂载
├── index.html              # HTML 模板
├── package.json            # 项目配置
├── tsconfig.json           # TypeScript 配置
├── vite.config.ts          # Vite 配置
├── tailwind.config.js      # Tailwind 配置
└── README.md               # 项目说明
```

## 🎯 核心功能

### 图片上传与管理
- 支持 JPG/PNG 等常见图片格式
- 可删除单张或清空全部图片
- 实时预览已上传图片

### 九宫格生成
- Canvas 渲染，性能优秀
- 自动裁剪和排列
- 随机打乱图片顺序

### 参数自定义
- 头像尺寸：100px - 800px
- 边框宽度：0px - 10px
- 边框颜色：任意颜色选择

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📧 联系方式

如有问题或建议，欢迎通过 Issue 联系。

---

<p align="center">Made with ❤️</p>
