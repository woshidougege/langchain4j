# LangChain4j 完整学习示例项目

[![Java](https://img.shields.io/badge/Java-17-blue.svg)](https://openjdk.java.net/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.0-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![LangChain4j](https://img.shields.io/badge/LangChain4j-0.34.0-orange.svg)](https://github.com/langchain4j/langchain4j)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> 🚀 一个完整的 LangChain4j 学习示例项目，包含所有核心功能的可运行 Demo

## 📖 项目简介

**LangChain4j** 是 LangChain 的 Java 版本，提供了一套丰富而强大的 API 来构建基于大语言模型（LLM）的应用。

本项目是一个**完整的学习示例**，涵盖了 LangChain4j 的所有主要功能，每个功能都有：
- ✅ **可运行的代码实现**
- ✅ **详细的中文注释**
- ✅ **REST API 接口**
- ✅ **完整的测试示例**

### 🎯 核心功能

| 功能 | 描述 | 状态 |
|------|------|------|
| 🤖 **基本聊天** | 简单的 AI 对话交互 | ✅ 已完成 |
| 💨 **流式输出** | 实时流式返回 AI 响应 | ✅ 已完成 |
| 🏗️ **AI Services** | 使用接口定义结构化 AI 服务 | ✅ 已完成 |
| 🧠 **记忆管理** | 多轮对话和上下文管理 | ✅ 已完成 |
| 🔍 **向量嵌入** | 文本向量化和语义搜索 | ✅ 已完成 |
| 📚 **RAG** | 检索增强生成（知识库问答） | ✅ 已完成 |
| 🛠️ **工具调用** | Function Calling 和工具集成 | ✅ 已完成 |
| 📄 **文档处理** | 文档加载、分割和处理 | ✅ 已完成 |
| ✍️ **提示词工程** | 模板和结构化提示词 | ✅ 已完成 |
| ⛓️ **链式处理** | 多步骤任务串联 | ✅ 已完成 |

## 🛠️ 技术栈

- **Java 17** - 最新的 LTS 版本
- **Spring Boot 3.2.0** - 现代化的 Spring 应用框架
- **LangChain4j 0.34.0** - LangChain 的 Java 实现
- **OpenAI API** - GPT 系列模型
- **Maven** - 项目构建和依赖管理

## ⚡ 快速开始

### 1. 前置要求

- ☕ **Java 17** 或更高版本
- 📦 **Maven 3.6+**
- 🔑 **OpenAI API Key** - [获取地址](https://platform.openai.com/api-keys)

### 2. 克隆项目

```bash
git clone <repository-url>
cd langchain4j-demo
```

### 3. 配置 API Key

**方式一：环境变量（推荐）**
```bash
export OPENAI_API_KEY=your-api-key-here
```

**方式二：修改配置文件**

编辑 `src/main/resources/application.yml`：
```yaml
openai:
  api-key: your-api-key-here  # 替换为你的 API Key
  model:
    name: gpt-3.5-turbo
    temperature: 0.7
    max-tokens: 1000
```

### 4. 构建和运行

```bash
# 编译项目
mvn clean compile

# 运行应用
mvn spring-boot:run
```

✅ 应用启动后访问：`http://localhost:8080`

### 5. 测试 API

```bash
# 测试基本聊天
curl -X POST http://localhost:8080/api/demo/chat/basic \
  -H "Content-Type: application/json" \
  -d '{"message": "你好，LangChain4j！"}'
```

如果返回 AI 的响应，说明配置成功！🎉

## 📚 功能详解

### 1. 基本聊天

最简单的 AI 对话功能。

```bash
curl -X POST http://localhost:8080/api/demo/chat/basic \
  -H "Content-Type: application/json" \
  -d '{"message": "什么是LangChain4j？"}'
```

### 2. 流式输出

实时流式返回 AI 响应，提升用户体验。

```bash
curl -X POST http://localhost:8080/api/demo/streaming/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "写一首关于春天的诗"}'
```

### 3. AI Services - 结构化接口

使用 Java 接口定义 AI 服务。

```bash
# 翻译
curl -X POST http://localhost:8080/api/demo/ai-services/translate \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello, world!", "targetLanguage": "中文"}'

# 写诗
curl -X POST http://localhost:8080/api/demo/ai-services/poem \
  -H "Content-Type: application/json" \
  -d '{"theme": "秋天", "style": "古典"}'

# 生成代码
curl -X POST http://localhost:8080/api/demo/ai-services/code/generate \
  -H "Content-Type: application/json" \
  -d '{"description": "实现单例模式", "language": "Java"}'
```

### 4. 记忆管理

多轮对话，AI 会记住上下文。

```bash
# 第一轮对话
curl -X POST http://localhost:8080/api/demo/memory/chat \
  -H "Content-Type: application/json" \
  -d '{"userId": "user001", "message": "我叫张三"}'

# 第二轮对话（AI 会记得你的名字）
curl -X POST http://localhost:8080/api/demo/memory/chat \
  -H "Content-Type: application/json" \
  -d '{"userId": "user001", "message": "我叫什么名字？"}'

# 查看对话历史
curl http://localhost:8080/api/demo/memory/history/user001
```

### 5. 向量嵌入和语义搜索

计算文本相似度，进行语义搜索。

```bash
# 计算相似度
curl -X POST http://localhost:8080/api/demo/embedding/similarity \
  -H "Content-Type: application/json" \
  -d '{"text1": "机器学习", "text2": "深度学习"}'

# 语义搜索
curl -X POST http://localhost:8080/api/demo/embedding/search \
  -H "Content-Type: application/json" \
  -d '{"query": "人工智能", "maxResults": 3}'
```

### 6. RAG - 检索增强生成

基于知识库回答问题。

```bash
# 添加文档到知识库
curl -X POST http://localhost:8080/api/demo/rag/add-document-vector \
  -H "Content-Type: application/json" \
  -d '{"content": "LangChain4j支持多种功能..."}'

# 基于知识库问答
curl -X POST http://localhost:8080/api/demo/rag/ask-vector \
  -H "Content-Type: application/json" \
  -d '{"question": "LangChain4j有哪些功能？"}'
```

### 7. 工具和 Function Calling

让 AI 调用真实的 Java 方法。

```bash
# AI 会自动调用相应的工具
curl -X POST http://localhost:8080/api/demo/tools/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "北京今天天气怎么样？"}'

curl -X POST http://localhost:8080/api/demo/tools/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "计算 25 乘以 4"}'
```

### 8. 文档处理

加载、分割和搜索文档。

```bash
# 创建文档
curl -X POST http://localhost:8080/api/demo/document/create \
  -H "Content-Type: application/json" \
  -d '{"text": "文档内容...", "title": "测试文档"}'

# 搜索文档
curl -X POST http://localhost:8080/api/demo/document/search/{documentId} \
  -H "Content-Type: application/json" \
  -d '{"keyword": "关键词"}'
```

### 9. 提示词工程

使用模板和结构化提示词。

```bash
# 生成邮件
curl -X POST http://localhost:8080/api/demo/prompt/email \
  -H "Content-Type: application/json" \
  -d '{"recipient": "李总", "topic": "项目进度", "tone": "正式"}'

# 代码审查
curl -X POST http://localhost:8080/api/demo/prompt/code-review \
  -H "Content-Type: application/json" \
  -d '{"code": "public class Test {...}", "language": "Java"}'
```

### 10. 链式处理

多步骤任务串联（翻译 → 总结 → 润色）。

```bash
curl -X POST http://localhost:8080/api/demo/chain/process \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello world...", "targetLanguage": "中文"}'
```

### 📋 完整 API 列表

查看所有可用功能：
```bash
curl http://localhost:8080/api/demo/features
```

> 💡 **提示**：更多 API 示例请查看 [API_EXAMPLES.md](./API_EXAMPLES.md)

## 📁 项目结构

```
langchain4j-demo/
├── src/main/java/com/example/demo/
│   ├── config/
│   │   └── AIConfig.java                      # AI 模型配置
│   ├── controller/
│   │   └── DemoController.java                # REST API 控制器
│   ├── service/
│   │   ├── BasicChatService.java              # 基本聊天服务
│   │   ├── StreamingService.java              # 流式输出服务
│   │   ├── AIServicesExampleService.java      # AI Services 示例
│   │   ├── MemoryService.java                 # 记忆管理服务
│   │   ├── EmbeddingService.java              # 向量嵌入服务
│   │   ├── RAGService.java                    # RAG 服务
│   │   ├── AdvancedToolService.java           # 高级工具服务
│   │   ├── DocumentService.java               # 文档处理服务
│   │   ├── PromptEngineeringService.java      # 提示词工程服务
│   │   ├── ChainService.java                  # 链式处理服务
│   │   └── ToolService.java                   # 基础工具服务
│   └── Langchain4jDemoApplication.java        # 主应用类
├── src/main/resources/
│   ├── application.yml                        # 应用配置
│   └── logback-spring.xml                     # 日志配置
├── src/test/java/
│   └── com/example/demo/
│       ├── Langchain4jDemoApplicationTests.java
│       └── service/
│           └── BasicChatServiceTest.java      # 服务测试
├── LANGCHAIN4J_GUIDE.md                       # 📖 完整学习指南
├── API_EXAMPLES.md                            # 🧪 API 测试示例
├── README.md                                  # 📝 项目说明
└── pom.xml                                    # Maven 配置
```

## 💡 核心概念

### LangChain4j 的关键组件

1. **Language Models** - 语言模型（GPT、Claude 等）
2. **Prompts** - 提示词和模板
3. **Memory** - 对话历史管理
4. **Embeddings** - 文本向量化
5. **Vector Stores** - 向量数据库
6. **Tools** - AI 可调用的工具/函数
7. **Agents** - 自主决策的 AI 代理
8. **Chains** - 多步骤流程编排

### 代码示例

#### 1. 基本对话

```java
@Service
public class ChatService {
    private final OpenAiChatModel chatModel;
    
    public String chat(String message) {
        return chatModel.generate(message);
    }
}
```

#### 2. AI Services - 类型安全的接口

```java
interface Translator {
    @SystemMessage("你是一个专业的翻译专家")
    @UserMessage("将 {{text}} 翻译成 {{language}}")
    String translate(@V("text") String text, @V("language") String language);
}

Translator translator = AiServices.create(Translator.class, chatModel);
String result = translator.translate("Hello", "中文");
```

#### 3. RAG 实现

```java
// 1. 创建向量存储
EmbeddingStore<TextSegment> embeddingStore = new InMemoryEmbeddingStore<>();

// 2. 添加文档
Document doc = Document.from("Java是一种编程语言...");
List<TextSegment> segments = splitter.split(doc);
for (TextSegment segment : segments) {
    Embedding embedding = embeddingModel.embed(segment).content();
    embeddingStore.add(embedding, segment);
}

// 3. 检索并生成答案
Embedding queryEmbedding = embeddingModel.embed(question).content();
List<EmbeddingMatch<TextSegment>> matches = embeddingStore.findRelevant(queryEmbedding, 3);
String answer = chatModel.generate(buildContext(matches, question));
```

#### 4. Function Calling

```java
public class Tools {
    @Tool("获取天气信息")
    public String getWeather(String city) {
        return weatherApi.query(city);
    }
}

Assistant assistant = AiServices.builder(Assistant.class)
    .chatLanguageModel(chatModel)
    .tools(new Tools())
    .build();

// AI 会自动决定何时调用工具
String response = assistant.chat("北京今天天气如何？");
```

## 📖 学习资源

### 官方文档

- 📚 [LangChain4j 完整学习指南](./LANGCHAIN4J_GUIDE.md) - **本项目提供的中文详细教程**
- 🧪 [API 测试示例](./API_EXAMPLES.md) - **所有接口的 cURL 测试用例**
- 🌐 [LangChain4j 官方文档](https://docs.langchain4j.dev/)
- 💻 [LangChain4j GitHub](https://github.com/langchain4j/langchain4j)
- 🤖 [OpenAI API 文档](https://platform.openai.com/docs)

### 推荐学习路径

1. **入门** (1-2天)
   - ✅ 运行本项目，测试基本聊天功能
   - ✅ 阅读 [LANGCHAIN4J_GUIDE.md](./LANGCHAIN4J_GUIDE.md) 前 3 章
   - ✅ 尝试修改提示词和参数

2. **进阶** (3-5天)
   - ✅ 学习 RAG 和向量嵌入
   - ✅ 实现自己的工具和 Function Calling
   - ✅ 理解记忆管理机制

3. **实战** (1-2周)
   - ✅ 构建一个完整的问答系统
   - ✅ 集成真实的向量数据库
   - ✅ 添加用户认证和权限控制
   - ✅ 部署到生产环境

## ❓ 常见问题

<details>
<summary><b>Q: 如何处理中文字符编码问题？</b></summary>

A: 项目使用 UTF-8 编码。确保：
- IDE 设置为 UTF-8
- Maven 编译时使用 UTF-8（已在 pom.xml 中配置）
- application.yml 保存为 UTF-8 格式
</details>

<details>
<summary><b>Q: 如何切换到其他 LLM 提供商？</b></summary>

A: LangChain4j 支持多种提供商：
```java
// Azure OpenAI
AzureOpenAiChatModel.builder()
    .apiKey(apiKey)
    .endpoint(endpoint)
    .build();

// Hugging Face
HuggingFaceChatModel.builder()
    .accessToken(token)
    .modelId("model-id")
    .build();
```
</details>

<details>
<summary><b>Q: 如何添加自定义工具？</b></summary>

A: 在任何类中添加 `@Tool` 注解的方法：
```java
public class MyTools {
    @Tool("工具描述")
    public String myTool(String param) {
        // 你的逻辑
        return result;
    }
}
```
</details>

<details>
<summary><b>Q: API Key 会不会被泄露？</b></summary>

A: 本项目使用环境变量存储 API Key，不会提交到代码仓库。建议：
- 使用环境变量或密钥管理服务
- 不要在代码中硬编码
- 添加 `.env` 到 `.gitignore`
</details>

<details>
<summary><b>Q: 如何降低 API 调用成本？</b></summary>

A: 
- 使用 `gpt-3.5-turbo` 而不是 `gpt-4`
- 限制 `max_tokens`
- 实现缓存机制
- 使用滑动窗口记忆限制上下文长度
</details>

## 🚀 下一步

完成本项目的学习后，你可以：

### 初级项目

- ✅ 构建一个知识库问答机器人
- ✅ 实现文档自动总结工具
- ✅ 创建代码解释和审查助手

### 中级项目

- 🔨 集成专业向量数据库（Pinecone、Weaviate）
- 🔨 构建多轮对话的客服系统
- 🔨 实现 AI Agent 自主完成复杂任务
- 🔨 添加前端界面（React/Vue）

### 高级项目

- 🔨 实现多模型协作系统
- 🔨 构建企业级 RAG 系统
- 🔨 实现 AI 驱动的工作流引擎
- 🔨 部署到 Kubernetes 集群

## 🤝 贡献

欢迎贡献代码、文档或提出建议！

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

## 🙏 致谢

- [LangChain4j](https://github.com/langchain4j/langchain4j) - 优秀的 Java LLM 框架
- [OpenAI](https://openai.com/) - 强大的语言模型
- [Spring Boot](https://spring.io/projects/spring-boot) - 便捷的应用框架

---

⭐ 如果这个项目对你有帮助，请给个 Star！

💬 有问题欢迎提 Issue 或加入讨论！

🎓 Happy Learning & Coding!


