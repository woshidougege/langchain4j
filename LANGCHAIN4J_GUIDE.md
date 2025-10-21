# LangChain4j 完整学习指南

## 目录

1. [简介](#简介)
2. [快速开始](#快速开始)
3. [核心概念](#核心概念)
4. [功能详解](#功能详解)
   - [基本聊天](#1-基本聊天)
   - [流式输出](#2-流式输出)
   - [AI Services](#3-ai-services)
   - [记忆管理](#4-记忆管理)
   - [向量嵌入](#5-向量嵌入)
   - [RAG 检索增强生成](#6-rag-检索增强生成)
   - [工具和 Function Calling](#7-工具和-function-calling)
   - [文档处理](#8-文档处理)
   - [提示词工程](#9-提示词工程)
   - [链式处理](#10-链式处理)
5. [最佳实践](#最佳实践)
6. [常见问题](#常见问题)

---

## 简介

**LangChain4j** 是 LangChain 的 Java 实现，它提供了一套完整的工具链来构建基于大语言模型（LLM）的应用程序。

### 主要特性

- 🤖 **多模型支持**：支持 OpenAI、Azure OpenAI、Hugging Face 等多个 LLM 提供商
- 💬 **对话管理**：内置对话历史和上下文管理
- 🔍 **向量搜索**：支持文本嵌入和语义搜索
- 📚 **RAG 支持**：检索增强生成，基于知识库回答问题
- 🛠️ **工具集成**：让 AI 能够调用真实的 Java 方法
- 📄 **文档处理**：支持多种文档格式的加载和处理
- ⚡ **流式输出**：实时流式返回 AI 响应

---

## 快速开始

### 1. 添加依赖

在 `pom.xml` 中添加以下依赖：

```xml
<dependencies>
    <!-- LangChain4j Core -->
    <dependency>
        <groupId>dev.langchain4j</groupId>
        <artifactId>langchain4j</artifactId>
        <version>0.34.0</version>
    </dependency>

    <!-- LangChain4j OpenAI Integration -->
    <dependency>
        <groupId>dev.langchain4j</groupId>
        <artifactId>langchain4j-open-ai</artifactId>
        <version>0.34.0</version>
    </dependency>
</dependencies>
```

### 2. 配置 API Key

在 `application.yml` 中配置：

```yaml
openai:
  api-key: ${OPENAI_API_KEY:your-api-key-here}
  model:
    name: gpt-3.5-turbo
    temperature: 0.7
    max-tokens: 1000
```

### 3. 创建配置类

```java
@Configuration
public class AIConfig {
    @Value("${openai.api-key}")
    private String openaiApiKey;

    @Bean
    public OpenAiChatModel openAiChatModel() {
        return OpenAiChatModel.builder()
                .apiKey(openaiApiKey)
                .modelName("gpt-3.5-turbo")
                .temperature(0.7)
                .build();
    }
}
```

### 4. 简单使用

```java
@Service
public class ChatService {
    private final OpenAiChatModel chatModel;

    public String chat(String message) {
        return chatModel.generate(message);
    }
}
```

---

## 核心概念

### 1. Language Model（语言模型）

语言模型是 LangChain4j 的核心，用于生成文本响应。

**主要类型：**
- `ChatLanguageModel`：聊天模型（如 GPT-3.5/4）
- `StreamingChatLanguageModel`：流式聊天模型
- `LanguageModel`：基础语言模型

### 2. Messages（消息）

LangChain4j 使用不同类型的消息来构建对话：

- `SystemMessage`：系统提示词，定义 AI 的行为和角色
- `UserMessage`：用户输入的消息
- `AiMessage`：AI 的响应消息

### 3. Memory（记忆）

记忆管理用于存储对话历史：

- `ChatMemory`：对话记忆接口
- `MessageWindowChatMemory`：滑动窗口记忆（保留最近 N 条消息）

### 4. Embeddings（向量嵌入）

将文本转换为数值向量，用于语义搜索：

- `EmbeddingModel`：向量嵌入模型
- `EmbeddingStore`：向量存储

### 5. Document（文档）

表示要处理的文档：

- `Document`：文档对象
- `DocumentParser`：文档解析器
- `DocumentSplitter`：文档分割器

### 6. Tools（工具）

让 AI 能够调用 Java 方法：

- `@Tool` 注解：标记可被 AI 调用的方法

---

## 功能详解

## 1. 基本聊天

最简单的 AI 对话功能。

### 代码示例

```java
@Service
public class BasicChatService {
    private final OpenAiChatModel chatModel;

    public String simpleChat(String message) {
        return chatModel.generate(message);
    }

    public String chatWithSystemPrompt(String userMessage) {
        String systemPrompt = "你是一个专业的Java开发助手。";
        String fullPrompt = systemPrompt + "\n\n用户问题：" + userMessage;
        return chatModel.generate(fullPrompt);
    }
}
```

### API 调用

```bash
# 基本聊天
curl -X POST http://localhost:8080/api/demo/chat/basic \
  -H "Content-Type: application/json" \
  -d '{"message": "什么是LangChain4j?"}'

# 带系统提示词的聊天
curl -X POST http://localhost:8080/api/demo/chat/system-prompt \
  -H "Content-Type: application/json" \
  -d '{"message": "如何学习Java?"}'
```

---

## 2. 流式输出

实时流式返回 AI 的响应，提升用户体验。

### 代码示例

```java
@Service
public class StreamingService {
    private final OpenAiStreamingChatModel streamingChatModel;

    public CompletableFuture<String> streamingChat(String message) {
        CompletableFuture<String> future = new CompletableFuture<>();
        StringBuilder fullResponse = new StringBuilder();

        streamingChatModel.generate(message, new StreamingResponseHandler<AiMessage>() {
            @Override
            public void onNext(String token) {
                System.out.print(token);  // 实时打印
                fullResponse.append(token);
            }

            @Override
            public void onComplete(Response<AiMessage> response) {
                future.complete(fullResponse.toString());
            }

            @Override
            public void onError(Throwable error) {
                future.completeExceptionally(error);
            }
        });

        return future;
    }
}
```

### API 调用

```bash
curl -X POST http://localhost:8080/api/demo/streaming/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "写一首关于春天的诗"}'
```

---

## 3. AI Services

使用 Java 接口定义结构化的 AI 服务。

### 代码示例

```java
interface Translator {
    @SystemMessage("你是一个专业的翻译专家。")
    @UserMessage("请将以下文本翻译成{{targetLanguage}}：{{text}}")
    String translate(@V("text") String text, 
                    @V("targetLanguage") String targetLanguage);
}

// 创建 AI 服务
Translator translator = AiServices.builder(Translator.class)
        .chatLanguageModel(chatModel)
        .build();

// 使用
String translation = translator.translate("Hello, world!", "中文");
```

### 主要优势

1. **类型安全**：使用 Java 接口定义，编译时检查
2. **代码简洁**：无需手动构建提示词
3. **易于测试**：可以方便地 mock 接口
4. **自动记忆**：可选地添加对话记忆

### API 调用

```bash
# 翻译
curl -X POST http://localhost:8080/api/demo/ai-services/translate \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Hello, world!",
    "targetLanguage": "中文"
  }'

# 写诗
curl -X POST http://localhost:8080/api/demo/ai-services/poem \
  -H "Content-Type: application/json" \
  -d '{
    "theme": "春天",
    "style": "古典"
  }'

# 生成代码
curl -X POST http://localhost:8080/api/demo/ai-services/code/generate \
  -H "Content-Type: application/json" \
  -d '{
    "description": "实现一个单例模式",
    "language": "Java"
  }'
```

---

## 4. 记忆管理

管理对话历史，实现多轮对话。

### 代码示例

```java
@Service
public class MemoryService {
    private final OpenAiChatModel chatModel;
    private final ConcurrentHashMap<String, ChatMemory> userMemories;

    public String chatWithMemory(String userId, String message) {
        // 获取或创建用户的记忆
        ChatMemory memory = userMemories.computeIfAbsent(
            userId, 
            k -> MessageWindowChatMemory.withMaxMessages(10)
        );

        // 添加用户消息
        memory.add(UserMessage.from(message));

        // 生成响应
        String response = chatModel.generate(memory.messages()).content().text();

        // 保存 AI 响应
        memory.add(AiMessage.from(response));

        return response;
    }

    public List<String> getChatHistory(String userId) {
        ChatMemory memory = userMemories.get(userId);
        // 返回对话历史...
    }
}
```

### 记忆类型

1. **MessageWindowChatMemory**：保留最近 N 条消息
2. **TokenWindowChatMemory**：基于 token 数量限制
3. 自定义记忆实现

### API 调用

```bash
# 带记忆的对话
curl -X POST http://localhost:8080/api/demo/memory/chat \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user123",
    "message": "我叫张三"
  }'

curl -X POST http://localhost:8080/api/demo/memory/chat \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user123",
    "message": "我叫什么名字？"
  }'

# 获取对话历史
curl http://localhost:8080/api/demo/memory/history/user123

# 清除记忆
curl -X DELETE http://localhost:8080/api/demo/memory/user123
```

---

## 5. 向量嵌入

将文本转换为数值向量，用于语义搜索。

### 代码示例

```java
@Service
public class EmbeddingService {
    private final EmbeddingModel embeddingModel;
    private final EmbeddingStore<TextSegment> embeddingStore;

    // 生成向量
    public Embedding embedText(String text) {
        Response<Embedding> response = embeddingModel.embed(text);
        return response.content();
    }

    // 计算相似度
    public double calculateSimilarity(String text1, String text2) {
        Embedding embedding1 = embedText(text1);
        Embedding embedding2 = embedText(text2);
        return cosineSimilarity(embedding1.vector(), embedding2.vector());
    }

    // 添加文档到向量存储
    public String addDocument(String text) {
        TextSegment segment = TextSegment.from(text);
        Embedding embedding = embedText(text);
        String id = UUID.randomUUID().toString();
        embeddingStore.add(id, embedding, segment);
        return id;
    }

    // 语义搜索
    public List<SearchResult> semanticSearch(String query, int maxResults) {
        Embedding queryEmbedding = embedText(query);
        List<EmbeddingMatch<TextSegment>> matches = 
            embeddingStore.findRelevant(queryEmbedding, maxResults);
        // 返回结果...
    }
}
```

### 应用场景

- 语义搜索：找到语义相似的文档
- 文档去重：识别重复或相似内容
- 内容推荐：推荐相关内容
- 问答系统：找到相关的答案片段

### API 调用

```bash
# 计算相似度
curl -X POST http://localhost:8080/api/demo/embedding/similarity \
  -H "Content-Type: application/json" \
  -d '{
    "text1": "机器学习是人工智能的一个分支",
    "text2": "深度学习是AI的一个领域"
  }'

# 添加文档
curl -X POST http://localhost:8080/api/demo/embedding/add-document \
  -H "Content-Type: application/json" \
  -d '{"text": "LangChain4j是一个强大的Java框架"}'

# 语义搜索
curl -X POST http://localhost:8080/api/demo/embedding/search \
  -H "Content-Type: application/json" \
  -d '{
    "query": "什么是LangChain",
    "maxResults": 3
  }'
```

---

## 6. RAG（检索增强生成）

结合向量搜索和 LLM 生成，基于知识库回答问题。

### 工作流程

1. **文档准备**：将文档分割成小片段
2. **向量化**：为每个片段生成向量嵌入
3. **存储**：将向量存储到向量数据库
4. **检索**：根据问题检索相关文档
5. **生成**：将检索到的文档作为上下文，让 LLM 生成答案

### 代码示例

```java
@Service
public class RAGService {
    private final OpenAiChatModel chatModel;
    private final EmbeddingModel embeddingModel;
    private final EmbeddingStore<TextSegment> embeddingStore;
    private final DocumentSplitter documentSplitter;

    public List<String> addDocument(String content) {
        // 1. 创建文档
        Document document = Document.from(content);
        
        // 2. 分割文档
        List<TextSegment> segments = documentSplitter.split(document);
        
        // 3. 生成向量并存储
        List<String> ids = new ArrayList<>();
        for (TextSegment segment : segments) {
            Embedding embedding = embeddingModel.embed(segment).content();
            String id = UUID.randomUUID().toString();
            embeddingStore.add(id, embedding, segment);
            ids.add(id);
        }
        return ids;
    }

    public RAGResponse answerWithRAG(String question) {
        // 1. 为问题生成向量
        Embedding questionEmbedding = embeddingModel.embed(question).content();
        
        // 2. 检索相关文档
        List<EmbeddingMatch<TextSegment>> matches = 
            embeddingStore.findRelevant(questionEmbedding, 3, 0.7);

        // 3. 构建上下文
        StringBuilder context = new StringBuilder();
        context.append("基于以下文档回答问题：\n\n");
        for (var match : matches) {
            context.append(match.embedded().text()).append("\n\n");
        }
        context.append("问题：").append(question);

        // 4. 生成答案
        String answer = chatModel.generate(context.toString());
        
        return new RAGResponse(answer, sources);
    }
}
```

### API 调用

```bash
# 添加文档
curl -X POST http://localhost:8080/api/demo/rag/add-document-vector \
  -H "Content-Type: application/json" \
  -d '{
    "content": "LangChain4j是一个用于构建LLM应用的Java框架..."
  }'

# RAG 问答
curl -X POST http://localhost:8080/api/demo/rag/ask-vector \
  -H "Content-Type: application/json" \
  -d '{"question": "LangChain4j有哪些功能？"}'
```

---

## 7. 工具和 Function Calling

让 AI 能够调用真实的 Java 方法来完成任务。

### 代码示例

```java
public class WeatherTools {
    @Tool("查询指定城市的当前天气温度")
    public String getWeather(String city) {
        Double temperature = weatherData.get(city);
        return String.format("%s 当前温度：%.1f°C", city, temperature);
    }
}

public class CalculatorTools {
    @Tool("执行加法运算")
    public double add(double a, double b) {
        return a + b;
    }

    @Tool("执行乘法运算")
    public double multiply(double a, double b) {
        return a * b;
    }
}

// 创建带工具的 AI 助手
ToolExecutor toolExecutor = AiServices.builder(ToolExecutor.class)
        .chatLanguageModel(chatModel)
        .tools(new WeatherTools(), new CalculatorTools())
        .build();

// 使用
String response = toolExecutor.execute("北京天气怎么样？");
// AI 会自动调用 getWeather("北京") 方法
```

### 工作原理

1. AI 分析用户问题，判断是否需要工具
2. 如果需要，AI 决定调用哪个工具及参数
3. LangChain4j 执行对应的 Java 方法
4. 将结果返回给 AI
5. AI 基于结果生成最终回复

### API 调用

```bash
curl -X POST http://localhost:8080/api/demo/tools/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "北京今天天气怎么样？"}'

curl -X POST http://localhost:8080/api/demo/tools/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "计算 25 乘以 4"}'
```

---

## 8. 文档处理

加载、解析和处理各种文档。

### 代码示例

```java
@Service
public class DocumentService {
    private final DocumentParser textParser;
    private final DocumentSplitter splitter;

    // 从文本创建文档
    public String createDocumentFromText(String text, String title) {
        Map<String, String> metadata = new HashMap<>();
        metadata.put("title", title);
        metadata.put("created_at", new Date().toString());

        Document document = Document.from(text, metadata);
        String id = UUID.randomUUID().toString();
        documentStore.put(id, document);
        return id;
    }

    // 分割文档
    public List<TextSegment> splitDocument(String documentId) {
        Document document = documentStore.get(documentId);
        return splitter.split(document);
    }

    // 搜索文档
    public List<String> searchInDocument(String documentId, String keyword) {
        Document document = documentStore.get(documentId);
        String content = document.text();
        
        List<String> results = new ArrayList<>();
        String[] lines = content.split("\n");
        for (int i = 0; i < lines.length; i++) {
            if (lines[i].contains(keyword)) {
                results.add("第 " + (i + 1) + " 行: " + lines[i]);
            }
        }
        return results;
    }
}
```

### 文档分割策略

1. **Recursive Splitter**：递归分割，智能处理段落和句子
2. **Character Splitter**：按字符数分割
3. **Token Splitter**：按 token 数分割

### API 调用

```bash
# 创建文档
curl -X POST http://localhost:8080/api/demo/document/create \
  -H "Content-Type: application/json" \
  -d '{
    "text": "这是文档内容...",
    "title": "测试文档"
  }'

# 分割文档
curl -X POST http://localhost:8080/api/demo/document/split/{documentId}

# 搜索文档
curl -X POST http://localhost:8080/api/demo/document/search/{documentId} \
  -H "Content-Type: application/json" \
  -d '{"keyword": "LangChain"}'
```

---

## 9. 提示词工程

设计有效的提示词来获得更好的 AI 响应。

### 基本原则

1. **明确具体**：清晰描述任务和期望
2. **提供上下文**：给予必要的背景信息
3. **设定角色**：让 AI 扮演特定角色
4. **示例引导**：通过示例展示期望的输出格式
5. **分步引导**：将复杂任务分解为步骤

### 代码示例

```java
@Service
public class PromptEngineeringService {
    
    // 基本模板
    public String generateEmail(String recipient, String topic, String tone) {
        String template = "请用{{tone}}的语气给{{recipient}}写一封关于{{topic}}的邮件。";
        String prompt = template
            .replace("{{tone}}", tone)
            .replace("{{recipient}}", recipient)
            .replace("{{topic}}", topic);
        return chatModel.generate(prompt);
    }

    // 结构化输出
    public String generateCodeReview(String code, String language) {
        String template = "请对以下{{language}}代码进行代码审查：\n\n" +
            "{{code}}\n\n" +
            "请以JSON格式返回审查结果，包含以下字段：\n" +
            "- issues: 发现的问题数组\n" +
            "- suggestions: 改进建议数组\n" +
            "- overall_score: 整体评分(1-10)";
        // ...
    }

    // 角色扮演
    public String rolePlay(String role, String scenario) {
        String template = "你现在扮演{{role}}。{{scenario}} 请以第一人称回应。";
        // ...
    }
}
```

### 最佳实践

```java
// ❌ 不好的提示词
"写代码"

// ✅ 好的提示词
"请用Java编写一个单例模式的实现，要求：
1. 线程安全
2. 懒加载
3. 包含详细注释
4. 遵循Java编码规范"
```

### API 调用

```bash
# 生成邮件
curl -X POST http://localhost:8080/api/demo/prompt/email \
  -H "Content-Type: application/json" \
  -d '{
    "recipient": "李总",
    "topic": "项目进度汇报",
    "tone": "正式"
  }'

# 代码审查
curl -X POST http://localhost:8080/api/demo/prompt/code-review \
  -H "Content-Type: application/json" \
  -d '{
    "code": "public class Test { ... }",
    "language": "Java"
  }'
```

---

## 10. 链式处理

将多个处理步骤串联起来。

### 代码示例

```java
@Service
public class ChainService {
    
    // 翻译 -> 总结 -> 润色
    public String processTextChain(String text, String targetLanguage) {
        // 步骤 1：翻译
        String translatePrompt = String.format(
            "请将以下文本翻译成%s：%s", targetLanguage, text
        );
        String translatedText = chatModel.generate(translatePrompt);

        // 步骤 2：总结
        String summarizePrompt = String.format(
            "请总结以下文本的主要内容：%s", translatedText
        );
        String summary = chatModel.generate(summarizePrompt);

        // 步骤 3：润色
        String polishPrompt = String.format(
            "请润色以下总结：%s", summary
        );
        return chatModel.generate(polishPrompt);
    }

    // 带记忆的对话链
    public ConversationalChain createConversationalChain() {
        ChatMemory chatMemory = MessageWindowChatMemory.withMaxMessages(10);
        
        return ConversationalChain.builder()
                .chatLanguageModel(chatModel)
                .chatMemory(chatMemory)
                .build();
    }
}
```

### API 调用

```bash
curl -X POST http://localhost:8080/api/demo/chain/process \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Artificial intelligence is transforming the world...",
    "targetLanguage": "中文"
  }'
```

---

## 最佳实践

### 1. 错误处理

```java
try {
    String response = chatModel.generate(message);
    return response;
} catch (Exception e) {
    log.error("AI 调用失败", e);
    return "抱歉，服务暂时不可用，请稍后重试。";
}
```

### 2. 超时设置

```java
OpenAiChatModel chatModel = OpenAiChatModel.builder()
        .apiKey(apiKey)
        .timeout(Duration.ofSeconds(60))  // 设置超时
        .build();
```

### 3. Token 管理

```java
// 使用 TokenWindowChatMemory 限制 token 数量
ChatMemory memory = TokenWindowChatMemory.builder()
        .maxTokens(2000, new OpenAiTokenizer())
        .build();
```

### 4. 成本控制

- 使用合适的模型（gpt-3.5-turbo vs gpt-4）
- 限制 max_tokens
- 实现缓存机制
- 批量处理请求

### 5. 安全性

```java
// 输入验证
public String chat(String message) {
    if (message == null || message.length() > 10000) {
        throw new IllegalArgumentException("消息长度超限");
    }
    // ...
}

// API Key 保护
// 不要在代码中硬编码 API Key
// 使用环境变量或配置管理
```

### 6. 性能优化

```java
// 使用连接池
// 实现结果缓存
// 异步处理

@Async
public CompletableFuture<String> chatAsync(String message) {
    return CompletableFuture.supplyAsync(() -> 
        chatModel.generate(message)
    );
}
```

---

## 常见问题

### Q1: 如何选择合适的模型？

**A**: 根据需求选择：
- **gpt-3.5-turbo**：快速、便宜，适合简单任务
- **gpt-4**：更强大，适合复杂推理任务
- **gpt-4-turbo**：平衡性能和成本

### Q2: 如何提高响应速度？

**A**: 
1. 使用流式输出
2. 减少 max_tokens
3. 使用缓存
4. 选择更快的模型

### Q3: 如何处理中文？

**A**: OpenAI 模型原生支持中文，直接使用即可。如果遇到问题：
- 检查编码设置（UTF-8）
- 在提示词中明确要求使用中文

### Q4: RAG 的准确率不高怎么办？

**A**: 
1. 优化文档分割策略
2. 调整相似度阈值
3. 增加检索的文档数量
4. 改进提示词设计
5. 使用更好的 embedding 模型

### Q5: 如何实现生产级别的应用？

**A**: 
1. 添加完善的错误处理
2. 实现请求限流
3. 添加监控和日志
4. 使用专业的向量数据库（如 Pinecone、Weaviate）
5. 实现缓存机制
6. 添加用户认证和授权

### Q6: Function Calling 不工作？

**A**: 
1. 确保使用支持 Function Calling 的模型（gpt-3.5-turbo-0613 以上）
2. 检查 @Tool 注解的描述是否清晰
3. 确保方法参数类型是基本类型
4. 查看日志确认 AI 是否识别了工具

### Q7: 如何控制成本？

**A**: 
1. 使用 gpt-3.5-turbo 而不是 gpt-4
2. 限制 max_tokens
3. 实现智能缓存
4. 使用滑动窗口记忆而不是完整历史
5. 批量处理相似请求

---

## 参考资源

- [LangChain4j 官方文档](https://github.com/langchain4j/langchain4j)
- [OpenAI API 文档](https://platform.openai.com/docs)
- [本项目 GitHub 仓库](https://github.com/your-repo)

---

## 总结

LangChain4j 提供了一个完整的工具链来构建 LLM 应用。通过本指南，你已经学习了：

✅ 基本的 AI 对话  
✅ 流式输出优化用户体验  
✅ AI Services 构建结构化接口  
✅ 记忆管理实现多轮对话  
✅ 向量嵌入和语义搜索  
✅ RAG 构建知识库问答系统  
✅ 工具集成让 AI 调用真实方法  
✅ 文档处理和分割  
✅ 提示词工程优化输出质量  
✅ 链式处理组合多个步骤  

现在你可以开始构建自己的 LLM 应用了！

---

**Happy Coding! 🚀**

