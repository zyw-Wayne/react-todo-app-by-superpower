# 待办事项应用 (Todo App)

一个现代化的待办事项应用，使用 React + Vite + Tailwind CSS 构建。支持添加、编辑、删除待办事项，标记完成状态，设置优先级，以及按状态过滤。

![预览](./public/preview.png)

## ✨ 功能特性

- ✅ **添加待办事项** - 快速创建新任务
- ✏️ **编辑/删除** - 随时修改或删除任务
- 📊 **优先级标签** - 高/中/低三种优先级，颜色区分
- 🔍 **过滤功能** - 按全部/进行中/已完成筛选
- 💾 **持久化存储** - 数据自动保存到 localStorage
- 📱 **响应式设计** - 完美适配桌面和移动设备

## 🛠️ 技术栈

- **React 18+** - 前端框架
- **Vite** - 构建工具
- **Tailwind CSS v4** - 样式框架
- **localStorage** - 本地数据存储

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173/ 查看应用。

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 📁 项目结构

```
todo-app/
├── src/
│   ├── components/
│   │   ├── TodoInput.jsx       # 添加待办表单组件
│   │   ├── PrioritySelector.jsx # 优先级选择器组件
│   │   ├── FilterBar.jsx       # 过滤按钮组件
│   │   ├── TodoList.jsx        # 待办列表容器
│   │   └── TodoItem.jsx        # 单个待办项组件
│   ├── App.jsx                 # 主应用组件
│   ├── main.jsx                # 入口文件
│   └── index.css               # 全局样式
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## 📖 组件说明

| 组件 | 描述 |
|------|------|
| `App` | 主组件，管理全局状态和 localStorage 持久化 |
| `TodoInput` | 输入表单，包含文本输入和优先级选择 |
| `PrioritySelector` | 优先级按钮组件（高/中/低） |
| `FilterBar` | 过滤切换按钮（全部/进行中/已完成） |
| `TodoList` | 待办事项列表容器 |
| `TodoItem` | 单个待办事项，支持编辑、删除、完成切换 |

## 🎨 设计规范

- **主色调**: 紫色渐变 (`from-purple-600 to-purple-500`)
- **优先级颜色**:
  - 高优先级：红色 (`bg-red-500`)
  - 中优先级：黄色 (`bg-yellow-500`)
  - 低优先级：绿色 (`bg-green-500`)
- **背景**: 柔和渐变 (`from-purple-100 via-blue-50 to-pink-100`)
- **圆角**: `rounded-xl` / `rounded-2xl`

## 📱 响应式断点

- 移动端：< 640px (垂直布局)
- 桌面端：≥ 640px (水平布局)

## 🔧 配置

### Tailwind CSS

项目使用 Tailwind CSS v4，配置位于 `tailwind.config.js`。

### PostCSS

PostCSS 配置位于 `postcss.config.js`，使用 `@tailwindcss/postcss` 插件。

## 📝 许可证

MIT
