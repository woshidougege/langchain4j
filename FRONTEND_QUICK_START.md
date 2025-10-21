# 🎨 前端快速启动指南

## 📋 前置条件

- ✅ Node.js 18+ 已安装
- ✅ 后端服务已配置（千问 + BGE-M3）

---

## 🚀 启动步骤

### 步骤 1：进入前端目录

```powershell
cd d:\test\langchain4j\frontend
```

### 步骤 2：安装依赖（首次运行）

```powershell
npm install
```

这会安装所有必要的依赖包，包括：
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Axios
- Lucide Icons

**安装时间：** 约 2-5 分钟（取决于网络速度）

### 步骤 3：启动后端服务

**打开新的终端窗口**，回到项目根目录：

```powershell
cd d:\test\langchain4j
mvn spring-boot:run
```

等待看到：
```
Started Langchain4jDemoApplication in X.XXX seconds
```

### 步骤 4：启动前端服务

**回到前端终端**：

```powershell
npm run dev
```

看到：
```
> langchain4j-frontend@1.0.0 dev
> next dev

   ▲ Next.js 14.0.4
   - Local:        http://localhost:3000
   - Ready in 3.2s
```

### 步骤 5：打开浏览器

访问：**http://localhost:3000**

---

## 🎯 使用流程

### 1. 首页

首页展示了所有 10 大功能的卡片导航：

- 🔵 基本聊天
- 🟣 流式输出
- 🟢 AI Services
- 🔴 记忆管理
- 🟠 向量嵌入
- 🟡 语义搜索
- 🟤 RAG 问答
- ⚫ 工具调用
- 🟨 提示词工程
- 🟦 链式处理

### 2. 基本聊天功能

点击"基本聊天"卡片进入聊天界面：

**功能特点：**
- 实时与千问 AI 对话
- 显示对话历史
- 支持多行输入
- Loading 状态提示

**使用示例：**
1. 在输入框输入：`你好，介绍一下你自己`
2. 点击"发送"按钮
3. 等待 AI 响应
4. 继续对话

### 3. 其他功能（待扩展）

其他功能页面可以类似方式实现，核心代码已提供。

---

## 🛠️ 功能实现状态

| 功能 | 后端 API | 前端页面 | 状态 |
|------|---------|---------|------|
| 基本聊天 | ✅ | ✅ | 完成 |
| 流式输出 | ✅ | 📝 | 待实现 |
| AI Services | ✅ | 📝 | 待实现 |
| 记忆管理 | ✅ | 📝 | 待实现 |
| 向量嵌入 | ✅ | 📝 | 待实现 |
| 语义搜索 | ✅ | 📝 | 待实现 |
| RAG 问答 | ✅ | 📝 | 待实现 |
| 工具调用 | ✅ | 📝 | 待实现 |
| 提示词工程 | ✅ | 📝 | 待实现 |
| 链式处理 | ✅ | 📝 | 待实现 |

---

## 📸 界面预览

### 首页
- 10 个彩色功能卡片
- 渐变背景
- 响应式布局
- 深色模式支持

### 聊天页面
- 对话气泡式界面
- 用户消息（蓝色气泡）
- AI 消息（灰色气泡）
- 输入框 + 发送按钮
- Loading 动画

---

## 🎨 界面特点

### 设计风格
- ✨ 现代化渐变背景
- 🎨 彩色主题卡片
- 💫 流畅的动画效果
- 🌙 深色模式支持
- 📱 完全响应式设计

### 交互体验
- ⚡ 即时反馈
- 🔄 Loading 状态
- ❌ 错误提示
- ✅ 成功提示

---

## 🔧 自定义配置

### 修改后端 API 地址

编辑 `frontend/next.config.js`：

```javascript
async rewrites() {
  return [
    {
      source: '/api/:path*',
      destination: 'http://你的后端地址:端口/api/:path*',
    },
  ]
}
```

### 修改主题颜色

编辑 `frontend/tailwind.config.js`：

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // 修改主色调
      },
    },
  },
},
```

---

## 📝 添加新功能页面

### 示例：创建记忆管理页面

1. 创建文件 `frontend/app/memory/page.tsx`

```typescript
'use client'

import { useState } from 'react'
import axios from 'axios'
import Link from 'next/link'

export default function MemoryPage() {
  const [userId, setUserId] = useState('user001')
  const [message, setMessage] = useState('')
  const [history, setHistory] = useState<any[]>([])

  const sendMessage = async () => {
    const res = await axios.post('/api/demo/memory/chat', {
      userId,
      message
    })
    // 处理响应...
  }

  const getHistory = async () => {
    const res = await axios.get(`/api/demo/memory/history/${userId}`)
    setHistory(res.data.history)
  }

  return (
    <div className="min-h-screen p-8">
      {/* UI 实现 */}
    </div>
  )
}
```

2. 页面会自动添加到路由：`/memory`

---

## 🐛 常见问题

### Q1: 前端启动失败

**A**: 检查 Node.js 版本：
```bash
node --version  # 应该 >= 18.0.0
```

### Q2: API 请求失败

**A**: 
1. 确认后端在 http://localhost:8080 运行
2. 测试后端 API：
```bash
curl http://localhost:8080/api/demo/features
```

### Q3: 页面空白

**A**: 
1. 查看浏览器控制台（F12）
2. 查看终端错误信息
3. 清除缓存重新启动

### Q4: 样式不正常

**A**: 
```bash
# 删除缓存
rm -rf .next
# 重启
npm run dev
```

---

## 📦 生产部署

### 构建生产版本

```bash
npm run build
```

### 启动生产服务

```bash
npm run start
```

### 使用 PM2 部署

```bash
npm install -g pm2
pm2 start npm --name "langchain4j-frontend" -- start
```

---

## 🎓 学习资源

### Next.js
- [官方文档](https://nextjs.org/docs)
- [App Router](https://nextjs.org/docs/app)

### React
- [官方文档](https://react.dev/)
- [Hooks](https://react.dev/reference/react)

### Tailwind CSS
- [官方文档](https://tailwindcss.com/docs)
- [组件库](https://tailwindui.com/)

---

## 🚀 下一步

1. ✅ 运行基本聊天功能
2. 📝 添加更多功能页面
3. 🎨 自定义界面样式
4. 📱 优化移动端体验
5. 🌙 完善深色模式
6. ⚡ 添加更多交互动画

---

## 💡 扩展建议

### 可以添加的功能

1. **用户认证**
   - 登录/注册
   - 用户会话管理

2. **对话历史**
   - 保存对话记录
   - 导出对话内容

3. **主题切换**
   - 多种配色方案
   - 自定义主题

4. **文件上传**
   - 上传文档到 RAG
   - 图片识别

5. **实时通知**
   - WebSocket 支持
   - 消息提示

---

**现在就开始体验吧！** 🎉

```bash
# 终端 1：启动后端
cd d:\test\langchain4j
mvn spring-boot:run

# 终端 2：启动前端
cd d:\test\langchain4j\frontend
npm install  # 首次运行
npm run dev
```

然后打开浏览器访问：**http://localhost:3000**

