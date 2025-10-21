# LangChain4j 前端演示应用

这是一个使用 Next.js 14 + TypeScript + Tailwind CSS 构建的 LangChain4j 功能演示前端。

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 2. 启动开发服务器

```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

应用将在 [http://localhost:3000](http://localhost:3000) 启动。

### 3. 确保后端服务运行

确保 LangChain4j 后端服务在 `http://localhost:8080` 运行。

在项目根目录执行：
```bash
mvn spring-boot:run
```

## 📁 项目结构

```
frontend/
├── app/                    # Next.js 应用目录
│   ├── chat/              # 聊天功能页面
│   ├── memory/            # 记忆管理页面
│   ├── rag/               # RAG 问答页面
│   ├── embedding/         # 向量嵌入页面
│   ├── ai-services/       # AI Services 页面
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 首页
├── public/                 # 静态资源
├── package.json           # 依赖配置
├── next.config.js         # Next.js 配置
├── tailwind.config.js     # Tailwind 配置
└── tsconfig.json          # TypeScript 配置
```

## ✨ 功能列表

### 已实现

- ✅ **基本聊天** - 与千问 AI 对话
- ✅ 首页功能导航
- ✅ 响应式设计
- ✅ 深色模式支持

### 待实现（可扩展）

- 📝 流式输出
- 📝 AI Services（翻译、写诗、代码生成）
- 📝 记忆管理
- 📝 向量嵌入
- 📝 语义搜索
- 📝 RAG 问答
- 📝 工具调用
- 📝 提示词工程
- 📝 链式处理

## 🎨 技术栈

- **框架**：Next.js 14 (App Router)
- **语言**：TypeScript
- **样式**：Tailwind CSS
- **图标**：Lucide React
- **HTTP**：Axios
- **Markdown**：React Markdown

## 🔧 配置说明

### API 代理

`next.config.js` 中配置了 API 代理，将前端的 `/api/*` 请求转发到后端 `http://localhost:8080/api/*`。

```javascript
async rewrites() {
  return [
    {
      source: '/api/:path*',
      destination: 'http://localhost:8080/api/:path*',
    },
  ]
}
```

### 环境变量（可选）

创建 `.env.local` 文件：

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

## 📝 使用方法

1. **启动后端服务**
   ```bash
   cd ..
   mvn spring-boot:run
   ```

2. **启动前端服务**
   ```bash
   cd frontend
   npm run dev
   ```

3. **打开浏览器**
   访问 http://localhost:3000

4. **选择功能**
   点击首页的功能卡片进入相应的演示页面

## 🎯 开发指南

### 添加新功能页面

1. 在 `app/` 目录下创建新文件夹
2. 创建 `page.tsx` 文件
3. 实现组件和 API 调用
4. 在首页 `app/page.tsx` 中添加导航卡片

示例：
```typescript
// app/新功能/page.tsx
'use client'

import { useState } from 'react'
import axios from 'axios'

export default function NewFeaturePage() {
  // ... 实现功能
}
```

### 调用后端 API

```typescript
const response = await axios.post('/api/demo/功能路径', {
  参数: '值'
})
```

## 🐛 故障排查

### 问题1：API 请求失败

**解决方案**：
- 确认后端服务已启动
- 检查端口 8080 是否被占用
- 查看浏览器控制台错误信息

### 问题2：页面样式异常

**解决方案**：
- 清除 `.next` 缓存：`rm -rf .next`
- 重新安装依赖：`rm -rf node_modules && npm install`
- 重启开发服务器

### 问题3：TypeScript 错误

**解决方案**：
- 运行 `npm run lint` 检查代码
- 确保所有依赖已安装
- 检查 `tsconfig.json` 配置

## 📦 构建生产版本

```bash
npm run build
npm run start
```

## 🤝 贡献

欢迎贡献代码！可以添加更多功能页面或改进现有功能。

## 📄 许可证

MIT License

---

**Happy Coding! 🚀**

