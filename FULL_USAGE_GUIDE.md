# 🚀 LangChain4j 完整使用指南

## 📖 项目简介

这是一个完整的 LangChain4j 学习和演示项目，包含：

- ✅ **后端**：Spring Boot + LangChain4j（10 大核心功能）
- ✅ **前端**：Next.js 14 + TypeScript + Tailwind CSS
- ✅ **AI 模型**：千问（聊天） + BGE-M3（向量）
- ✅ **文档**：完整的中文教程和 API 示例

---

## 🎯 完整启动流程

### 一、确认环境

#### 1. Java 环境
```powershell
java -version
# 需要 Java 17 或更高版本
```

#### 2. Node.js 环境
```powershell
node --version
# 需要 Node.js 18 或更高版本
```

#### 3. Maven 环境
```powershell
mvn -version
# 需要 Maven 3.6+
```

---

### 二、启动后端服务

#### 步骤 1：打开终端 1

```powershell
# 进入项目根目录
cd d:\test\langchain4j

# 启动 Spring Boot 应用
mvn spring-boot:run
```

#### 步骤 2：等待启动成功

看到以下信息表示成功：
```
✅ 使用自定义 API 地址: http://192.168.20.67:3000/v1
✅ 使用模型: Qwen-32B
✅ Embedding 使用自定义 API: https://api.siliconflow.cn/v1
✅ Embedding 模型: BAAI/bge-m3
✅ 简单知识库初始化成功
✅ 向量数据库初始化成功
Started Langchain4jDemoApplication in X.XXX seconds
```

#### 步骤 3：验证后端

打开浏览器访问：
```
http://localhost:8080/api/demo/features
```

应该看到 JSON 格式的功能列表。

---

### 三、启动前端服务

#### 步骤 1：打开终端 2

```powershell
# 进入前端目录
cd d:\test\langchain4j\frontend

# 首次运行：安装依赖
npm install
```

#### 步骤 2：启动开发服务器

```powershell
npm run dev
```

看到：
```
▲ Next.js 14.0.4
- Local:        http://localhost:3000
- Ready in 3.2s
```

#### 步骤 3：打开应用

浏览器访问：**http://localhost:3000**

---

## 🎨 界面导航

### 主页

主页显示 10 大功能模块：

1. **基本聊天** (`/chat`)
   - 与千问 AI 进行对话
   - 已实现 ✅

2. **流式输出** (`/streaming`)
   - 实时流式返回响应
   - 待实现 📝

3. **AI Services** (`/ai-services`)
   - 翻译、写诗、代码生成
   - 待实现 📝

4. **记忆管理** (`/memory`)
   - 多轮对话记忆
   - 待实现 📝

5. **向量嵌入** (`/embedding`)
   - 文本向量化
   - 待实现 📝

6. **语义搜索** (`/search`)
   - 智能文档检索
   - 待实现 📝

7. **RAG 问答** (`/rag`)
   - 知识库问答
   - 待实现 📝

8. **工具调用** (`/tools`)
   - Function Calling
   - 待实现 📝

9. **提示词工程** (`/prompt`)
   - 模板化提示词
   - 待实现 📝

10. **链式处理** (`/chain`)
    - 多步骤串联
    - 待实现 📝

---

## 💬 使用示例：基本聊天

### 1. 点击"基本聊天"卡片

进入聊天界面

### 2. 输入消息

在输入框输入：
```
你好，请用中文介绍一下你自己
```

### 3. 点击"发送"

### 4. 查看响应

千问 AI 会用中文回复：
```
你好！我是通义千问，由阿里云开发的大语言模型...
```

### 5. 继续对话

可以继续问各种问题：
- "什么是人工智能？"
- "用简单的话解释量子计算"
- "写一首关于春天的诗"

---

## 🧪 测试所有功能

虽然前端部分功能待实现，但后端 API 全部可用！

### 使用 cURL 测试

#### 1. 基本聊天
```bash
curl -X POST http://localhost:8080/api/demo/chat/basic \
  -H "Content-Type: application/json" \
  -d "{\"message\": \"你好\"}"
```

#### 2. 翻译
```bash
curl -X POST http://localhost:8080/api/demo/ai-services/translate \
  -H "Content-Type: application/json" \
  -d "{\"text\": \"Hello\", \"targetLanguage\": \"中文\"}"
```

#### 3. 记忆对话
```bash
curl -X POST http://localhost:8080/api/demo/memory/chat \
  -H "Content-Type: application/json" \
  -d "{\"userId\": \"user001\", \"message\": \"我叫张三\"}"

curl -X POST http://localhost:8080/api/demo/memory/chat \
  -H "Content-Type: application/json" \
  -d "{\"userId\": \"user001\", \"message\": \"我叫什么名字？\"}"
```

#### 4. 向量搜索
```bash
curl -X POST http://localhost:8080/api/demo/embedding/similarity \
  -H "Content-Type: application/json" \
  -d "{\"text1\": \"机器学习\", \"text2\": \"深度学习\"}"
```

#### 5. RAG 问答
```bash
curl -X POST http://localhost:8080/api/demo/rag/ask-vector \
  -H "Content-Type: application/json" \
  -d "{\"question\": \"LangChain4j有哪些功能？\"}"
```

更多示例见：[API_EXAMPLES.md](./API_EXAMPLES.md)

---

## 📚 学习路径

### 第 1 天：基础功能
1. ✅ 启动项目
2. ✅ 测试基本聊天
3. ✅ 理解项目结构
4. ✅ 阅读 README.md

### 第 2 天：核心功能
1. 📖 学习 AI Services
2. 📖 学习记忆管理
3. 📖 测试 API 接口
4. 📖 阅读 LANGCHAIN4J_GUIDE.md

### 第 3 天：高级功能
1. 📖 学习 RAG
2. 📖 学习向量嵌入
3. 📖 学习工具调用
4. 📖 阅读源码

### 第 4-7 天：实践
1. 🔨 扩展前端页面
2. 🔨 添加新功能
3. 🔨 优化界面
4. 🔨 部署上线

---

## 🛠️ 开发指南

### 后端开发

#### 添加新的 Service
```java
@Service
public class MyNewService {
    private final OpenAiChatModel chatModel;
    
    public String myFunction(String input) {
        return chatModel.generate(input);
    }
}
```

#### 添加新的 API
```java
@PostMapping("/api/demo/my-new-api")
public ResponseEntity<Map<String, String>> myNewApi(@RequestBody Map<String, String> request) {
    String result = myNewService.myFunction(request.get("input"));
    return ResponseEntity.ok(Map.of("result", result));
}
```

### 前端开发

#### 创建新页面
```bash
cd frontend/app
mkdir my-feature
```

#### 实现组件
```typescript
// frontend/app/my-feature/page.tsx
'use client'

import { useState } from 'react'
import axios from 'axios'

export default function MyFeaturePage() {
  const [input, setInput] = useState('')
  const [result, setResult] = useState('')

  const handleSubmit = async () => {
    const res = await axios.post('/api/demo/my-new-api', { input })
    setResult(res.data.result)
  }

  return (
    <div>
      {/* UI 实现 */}
    </div>
  )
}
```

---

## 📋 项目文件清单

### 后端文件
```
langchain4j/
├── src/main/java/
│   └── com/example/demo/
│       ├── config/AIConfig.java
│       ├── controller/DemoController.java
│       └── service/
│           ├── BasicChatService.java
│           ├── StreamingService.java
│           ├── AIServicesExampleService.java
│           ├── MemoryService.java
│           ├── EmbeddingService.java
│           ├── RAGService.java
│           ├── AdvancedToolService.java
│           ├── DocumentService.java
│           ├── PromptEngineeringService.java
│           ├── ChainService.java
│           └── ToolService.java
├── src/main/resources/
│   └── application.yml
├── pom.xml
├── README.md
├── LANGCHAIN4J_GUIDE.md
├── API_EXAMPLES.md
├── CONFIGURATION_GUIDE.md
└── PROJECT_SUMMARY.md
```

### 前端文件
```
frontend/
├── app/
│   ├── chat/page.tsx           # ✅ 已实现
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                # ✅ 已实现
├── public/
├── package.json
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

---

## 🔧 配置说明

### 后端配置（application.yml）

```yaml
# 聊天模型（千问）
openai:
  api-base: http://192.168.20.67:3000/v1
  api-key: sk-JmkUHwNVXkX6VxuXC819A7De47F24d8a87FaC93e0f03F1A0
  model:
    name: Qwen-32B

# 向量模型（BGE-M3）
embedding:
  api-base: https://api.siliconflow.cn/v1
  api-key: sk-hbosbxnyalzntoorrqrbjsohpqakykysjxfebkfdupcyjizi
  model:
    name: BAAI/bge-m3
```

### 前端配置（next.config.js）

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

---

## 🐛 故障排查

### 后端问题

#### 问题1：启动失败
- 检查 Java 版本
- 检查端口 8080 是否被占用
- 查看错误日志

#### 问题2：API Key 错误
- 检查 application.yml 配置
- 确认 API Key 有效
- 测试网络连接

### 前端问题

#### 问题1：npm install 失败
- 切换 npm 镜像源
- 清除缓存：`npm cache clean --force`
- 使用 yarn 或 pnpm

#### 问题2：API 请求失败
- 确认后端已启动
- 检查浏览器控制台错误
- 验证 API 代理配置

---

## 📞 获取帮助

### 文档资源
- [README.md](./README.md) - 项目说明
- [LANGCHAIN4J_GUIDE.md](./LANGCHAIN4J_GUIDE.md) - 完整教程
- [API_EXAMPLES.md](./API_EXAMPLES.md) - API 示例
- [CONFIGURATION_GUIDE.md](./CONFIGURATION_GUIDE.md) - 配置说明
- [FRONTEND_QUICK_START.md](./FRONTEND_QUICK_START.md) - 前端指南

### 在线资源
- [LangChain4j 官方文档](https://docs.langchain4j.dev/)
- [Next.js 官方文档](https://nextjs.org/docs)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)

---

## 🎉 开始使用

### 终端 1：后端
```powershell
cd d:\test\langchain4j
mvn spring-boot:run
```

### 终端 2：前端
```powershell
cd d:\test\langchain4j\frontend
npm install  # 首次运行
npm run dev
```

### 浏览器
```
打开：http://localhost:3000
```

---

**祝你使用愉快！** 🚀

如有问题欢迎随时询问！

