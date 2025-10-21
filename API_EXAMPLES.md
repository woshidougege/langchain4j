# LangChain4j API 测试示例

本文档包含所有 API 端点的测试示例，包括 cURL 命令和预期响应。

## 目录

1. [基本聊天](#1-基本聊天)
2. [流式输出](#2-流式输出)
3. [AI Services](#3-ai-services)
4. [记忆管理](#4-记忆管理)
5. [向量嵌入](#5-向量嵌入)
6. [RAG](#6-rag)
7. [高级工具](#7-高级工具)
8. [文档处理](#8-文档处理)
9. [提示词工程](#9-提示词工程)
10. [链式处理](#10-链式处理)

---

## 前置条件

1. 启动应用程序：
```bash
mvn spring-boot:run
```

2. 确保配置了有效的 OpenAI API Key

---

## 1. 基本聊天

### 1.1 简单聊天

```bash
curl -X POST http://localhost:8080/api/demo/chat/basic \
  -H "Content-Type: application/json" \
  -d '{
    "message": "什么是LangChain4j？"
  }'
```

**响应示例：**
```json
{
  "response": "LangChain4j是LangChain的Java版本，它是一个用于构建基于大语言模型（LLM）应用程序的框架..."
}
```

### 1.2 带系统提示词的聊天

```bash
curl -X POST http://localhost:8080/api/demo/chat/system-prompt \
  -H "Content-Type: application/json" \
  -d '{
    "message": "如何学习Java？"
  }'
```

**响应示例：**
```json
{
  "response": "作为一个专业的Java开发助手，我建议您按以下步骤学习Java：\n1. 从Java基础语法开始...\n2. 学习面向对象编程..."
}
```

---

## 2. 流式输出

### 2.1 流式聊天

```bash
curl -X POST http://localhost:8080/api/demo/streaming/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "写一首关于春天的诗"
  }'
```

**响应示例：**
```json
{
  "response": "春风拂面花满园，\n柳絮飘飘舞翩跹。\n鸟语莺歌声悦耳，\n万物复苏展新颜。"
}
```

---

## 3. AI Services

### 3.1 助手对话

```bash
curl -X POST http://localhost:8080/api/demo/ai-services/assistant \
  -H "Content-Type: application/json" \
  -d '{
    "message": "请介绍一下Spring Boot"
  }'
```

**响应示例：**
```json
{
  "response": "Spring Boot是一个基于Spring框架的快速开发工具..."
}
```

### 3.2 翻译

```bash
curl -X POST http://localhost:8080/api/demo/ai-services/translate \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Hello, world! How are you?",
    "targetLanguage": "中文"
  }'
```

**响应示例：**
```json
{
  "translation": "你好，世界！你好吗？"
}
```

### 3.3 写诗

```bash
curl -X POST http://localhost:8080/api/demo/ai-services/poem \
  -H "Content-Type: application/json" \
  -d '{
    "theme": "秋天",
    "style": "现代"
  }'
```

**响应示例：**
```json
{
  "poem": "秋风起，叶儿黄\n金色铺满小路旁\n丰收的季节里\n满载着希望与梦想"
}
```

### 3.4 生成代码

```bash
curl -X POST http://localhost:8080/api/demo/ai-services/code/generate \
  -H "Content-Type: application/json" \
  -d '{
    "description": "实现一个线程安全的单例模式",
    "language": "Java"
  }'
```

**响应示例：**
```json
{
  "code": "public class Singleton {\n    private static volatile Singleton instance;\n    \n    private Singleton() {}\n    \n    public static Singleton getInstance() {\n        if (instance == null) {\n            synchronized (Singleton.class) {\n                if (instance == null) {\n                    instance = new Singleton();\n                }\n            }\n        }\n        return instance;\n    }\n}"
}
```

---

## 4. 记忆管理

### 4.1 带记忆的对话（第一轮）

```bash
curl -X POST http://localhost:8080/api/demo/memory/chat \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user001",
    "message": "我叫张三，今年25岁"
  }'
```

**响应示例：**
```json
{
  "response": "很高兴认识你，张三！25岁正是大好年华。有什么我可以帮助你的吗？"
}
```

### 4.2 带记忆的对话（第二轮）

```bash
curl -X POST http://localhost:8080/api/demo/memory/chat \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user001",
    "message": "我叫什么名字？多大了？"
  }'
```

**响应示例：**
```json
{
  "response": "你叫张三，今年25岁。"
}
```

### 4.3 获取对话历史

```bash
curl http://localhost:8080/api/demo/memory/history/user001
```

**响应示例：**
```json
{
  "userId": "user001",
  "history": [
    "USER: 我叫张三，今年25岁",
    "AI: 很高兴认识你，张三！...",
    "USER: 我叫什么名字？多大了？",
    "AI: 你叫张三，今年25岁。"
  ]
}
```

### 4.4 角色扮演对话

```bash
curl -X POST http://localhost:8080/api/demo/memory/role-play \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user002",
    "role": "一位资深的Java架构师",
    "message": "如何设计一个高并发的系统？"
  }'
```

**响应示例：**
```json
{
  "response": "作为一名资深的Java架构师，我认为设计高并发系统需要考虑以下几个关键点：\n1. 负载均衡\n2. 缓存策略\n3. 数据库优化..."
}
```

### 4.5 清除记忆

```bash
curl -X DELETE http://localhost:8080/api/demo/memory/user001
```

**响应示例：**
```json
{
  "message": "已清除用户 user001 的对话记忆"
}
```

---

## 5. 向量嵌入

### 5.1 计算文本相似度

```bash
curl -X POST http://localhost:8080/api/demo/embedding/similarity \
  -H "Content-Type: application/json" \
  -d '{
    "text1": "机器学习是人工智能的一个分支",
    "text2": "深度学习是AI的一个重要领域"
  }'
```

**响应示例：**
```json
{
  "text1": "机器学习是人工智能的一个分支",
  "text2": "深度学习是AI的一个重要领域",
  "similarity": 0.8756432
}
```

### 5.2 添加文档

```bash
curl -X POST http://localhost:8080/api/demo/embedding/add-document \
  -H "Content-Type: application/json" \
  -d '{
    "text": "LangChain4j是一个强大的Java框架，用于构建基于大语言模型的应用程序"
  }'
```

**响应示例：**
```json
{
  "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "message": "文档已添加"
}
```

### 5.3 语义搜索

```bash
curl -X POST http://localhost:8080/api/demo/embedding/search \
  -H "Content-Type: application/json" \
  -d '{
    "query": "什么是人工智能",
    "maxResults": 3
  }'
```

**响应示例：**
```json
{
  "query": "什么是人工智能",
  "results": [
    {
      "text": "机器学习是人工智能的一个分支",
      "score": 0.89,
      "metadata": {}
    },
    {
      "text": "深度学习是机器学习的一个子领域",
      "score": 0.85,
      "metadata": {}
    },
    {
      "text": "自然语言处理是AI的重要应用",
      "score": 0.82,
      "metadata": {}
    }
  ]
}
```

---

## 6. RAG

### 6.1 添加文档（简单版本）

```bash
curl -X POST http://localhost:8080/api/demo/rag/add-document \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Java 17引入了许多新特性，包括sealed classes、pattern matching和records等",
    "title": "Java 17新特性"
  }'
```

**响应示例：**
```json
{
  "message": "文档已添加"
}
```

### 6.2 简单RAG问答

```bash
curl -X POST http://localhost:8080/api/demo/rag/ask \
  -H "Content-Type: application/json" \
  -d '{
    "question": "Java有哪些新特性？"
  }'
```

**响应示例：**
```json
{
  "answer": "根据知识库，Java 17引入了许多新特性，包括：\n1. Sealed Classes（密封类）\n2. Pattern Matching（模式匹配）\n3. Records（记录类型）\n等特性。"
}
```

### 6.3 添加文档（向量版本）

```bash
curl -X POST http://localhost:8080/api/demo/rag/add-document-vector \
  -H "Content-Type: application/json" \
  -d '{
    "content": "LangChain4j支持多种功能，包括对话管理、RAG（检索增强生成）、工具调用、向量嵌入、文档处理等。它提供了一套完整的API来帮助开发者快速构建基于LLM的应用程序。"
  }'
```

**响应示例：**
```json
{
  "ids": [
    "seg-001",
    "seg-002"
  ],
  "message": "文档已添加到向量数据库"
}
```

### 6.4 向量RAG问答

```bash
curl -X POST http://localhost:8080/api/demo/rag/ask-vector \
  -H "Content-Type: application/json" \
  -d '{
    "question": "LangChain4j有哪些主要功能？"
  }'
```

**响应示例：**
```json
{
  "answer": "基于检索到的文档，LangChain4j的主要功能包括：\n1. 对话管理 - 管理多轮对话和上下文\n2. RAG（检索增强生成）- 基于知识库回答问题\n3. 工具调用 - 让AI调用真实的Java方法\n4. 向量嵌入 - 文本向量化和语义搜索\n5. 文档处理 - 加载和处理各种文档\n\n这些功能使得开发者能够快速构建智能应用程序。",
  "sources": [
    "LangChain4j支持多种功能，包括对话管理、RAG（检索增强生成）、工具调用...",
    "它提供了一套完整的API来帮助开发者快速构建基于LLM的应用程序。"
  ]
}
```

---

## 7. 高级工具

### 7.1 带工具的对话 - 查询天气

```bash
curl -X POST http://localhost:8080/api/demo/tools/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "北京今天天气怎么样？"
  }'
```

**响应示例：**
```json
{
  "response": "北京当前温度：15.5°C"
}
```

### 7.2 带工具的对话 - 数学计算

```bash
curl -X POST http://localhost:8080/api/demo/tools/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "帮我计算 25 乘以 4"
  }'
```

**响应示例：**
```json
{
  "response": "25 乘以 4 等于 100"
}
```

### 7.3 带工具的对话 - 用户查询

```bash
curl -X POST http://localhost:8080/api/demo/tools/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "查询用户user001的姓名"
  }'
```

**响应示例：**
```json
{
  "response": "用户 user001 的姓名是：张三"
}
```

### 7.4 获取工具统计

```bash
curl http://localhost:8080/api/demo/tools/stats
```

**响应示例：**
```json
{
  "availableCities": 4,
  "registeredUsers": 3,
  "toolCategories": 3
}
```

---

## 8. 文档处理

### 8.1 创建文档

```bash
curl -X POST http://localhost:8080/api/demo/document/create \
  -H "Content-Type: application/json" \
  -d '{
    "text": "LangChain4j是一个用于构建LLM应用的Java框架。\n\n它提供了丰富的功能。\n\n包括对话管理、RAG、工具调用等。",
    "title": "LangChain4j简介"
  }'
```

**响应示例：**
```json
{
  "id": "doc-12345",
  "message": "文档已创建"
}
```

### 8.2 分割文档

```bash
curl -X POST http://localhost:8080/api/demo/document/split/doc-12345
```

**响应示例：**
```json
{
  "documentId": "doc-12345",
  "segmentCount": 3,
  "segments": [
    "LangChain4j是一个用于构建LLM应用的Java框架。",
    "它提供了丰富的功能。",
    "包括对话管理、RAG、工具调用等。"
  ]
}
```

### 8.3 获取文档信息

```bash
curl http://localhost:8080/api/demo/document/info/doc-12345
```

**响应示例：**
```json
{
  "id": "doc-12345",
  "characterCount": 156,
  "wordCount": 45,
  "paragraphCount": 3,
  "metadata": {
    "title": "LangChain4j简介",
    "created_at": "2024-01-15 10:30:00",
    "type": "text"
  }
}
```

### 8.4 搜索文档

```bash
curl -X POST http://localhost:8080/api/demo/document/search/doc-12345 \
  -H "Content-Type: application/json" \
  -d '{
    "keyword": "LangChain"
  }'
```

**响应示例：**
```json
{
  "documentId": "doc-12345",
  "keyword": "LangChain",
  "results": [
    "第 1 行: LangChain4j是一个用于构建LLM应用的Java框架。"
  ]
}
```

---

## 9. 提示词工程

### 9.1 生成邮件

```bash
curl -X POST http://localhost:8080/api/demo/prompt/email \
  -H "Content-Type: application/json" \
  -d '{
    "recipient": "李总",
    "topic": "2024年第一季度项目进度汇报",
    "tone": "正式"
  }'
```

**响应示例：**
```json
{
  "email": "尊敬的李总：\n\n您好！\n\n现将2024年第一季度项目进度向您汇报如下：...\n\n此致\n敬礼！\n\n汇报人：XXX\n2024年X月X日"
}
```

### 9.2 代码审查

```bash
curl -X POST http://localhost:8080/api/demo/prompt/code-review \
  -H "Content-Type: application/json" \
  -d '{
    "code": "public class User {\n    public String name;\n    public int age;\n}",
    "language": "Java"
  }'
```

**响应示例：**
```json
{
  "review": "{\n  \"issues\": [\n    \"字段应该声明为private\",\n    \"缺少getter和setter方法\",\n    \"缺少构造函数\"\n  ],\n  \"suggestions\": [\n    \"将字段封装为private并提供getter/setter\",\n    \"考虑使用Lombok的@Data注解简化代码\",\n    \"添加合适的构造函数\"\n  ],\n  \"overall_score\": 4\n}"
}
```

---

## 10. 链式处理

### 10.1 文本处理链

```bash
curl -X POST http://localhost:8080/api/demo/chain/process \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Artificial intelligence is rapidly transforming the way we live and work. Machine learning algorithms can now perform tasks that once required human intelligence.",
    "targetLanguage": "中文"
  }'
```

**响应示例：**
```json
{
  "result": "人工智能正在迅速改变我们的生活和工作方式。机器学习算法现在能够完成曾经需要人类智能才能完成的任务。本文主要阐述了AI技术的快速发展及其对人类社会的深远影响，特别强调了机器学习在替代传统人工任务方面的巨大潜力。"
}
```

---

## 11. 系统功能

### 11.1 获取所有功能列表

```bash
curl http://localhost:8080/api/demo/features
```

**响应示例：**
```json
{
  "features": {
    "basic_chat": "基本聊天功能",
    "streaming": "流式输出",
    "ai_services": "AI Services（结构化接口）",
    "memory": "对话记忆管理",
    "embedding": "向量嵌入和语义搜索",
    "rag": "RAG（检索增强生成）",
    "tools": "工具和 Function Calling",
    "document": "文档处理",
    "prompt_engineering": "提示词工程",
    "chain": "链式处理"
  },
  "count": 10
}
```

### 11.2 基础工具 - 获取当前时间

```bash
curl -X POST http://localhost:8080/api/demo/tool/time
```

**响应示例：**
```json
{
  "currentTime": "2024年01月15日 14:30:25"
}
```

### 11.3 基础工具 - 计算器

```bash
curl -X POST http://localhost:8080/api/demo/tool/calculate \
  -H "Content-Type: application/json" \
  -d '{
    "expression": "25+4"
  }'
```

**响应示例：**
```json
{
  "result": "29.0"
}
```

### 11.4 基础工具 - 生成随机数

```bash
curl -X POST http://localhost:8080/api/demo/tool/random \
  -H "Content-Type: application/json" \
  -d '{
    "min": 1,
    "max": 100
  }'
```

**响应示例：**
```json
{
  "randomNumber": "42"
}
```

---

## Postman 集合

您可以导入以下 Postman 集合来快速测试所有 API：

### 创建 Postman 集合

1. 打开 Postman
2. 点击 "Import"
3. 选择 "Raw text"
4. 粘贴以下 JSON

```json
{
  "info": {
    "name": "LangChain4j Demo APIs",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "1. Basic Chat",
      "item": [
        {
          "name": "Simple Chat",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\"message\": \"什么是LangChain4j？\"}"
            },
            "url": {
              "raw": "http://localhost:8080/api/demo/chat/basic",
              "protocol": "http",
              "host": ["localhost"],
              "port": "8080",
              "path": ["api", "demo", "chat", "basic"]
            }
          }
        }
      ]
    }
  ]
}
```

---

## 错误处理

### 常见错误响应

#### 1. API Key 未配置

```json
{
  "error": "API Key not configured",
  "message": "Please set OPENAI_API_KEY environment variable",
  "status": 500
}
```

#### 2. 请求参数错误

```json
{
  "error": "Invalid request",
  "message": "Missing required parameter: message",
  "status": 400
}
```

#### 3. 资源不存在

```json
{
  "error": "Resource not found",
  "message": "Document with id 'doc-xyz' not found",
  "status": 404
}
```

---

## 测试脚本

### Bash 测试脚本

创建一个 `test_apis.sh` 文件：

```bash
#!/bin/bash

BASE_URL="http://localhost:8080/api/demo"

echo "=== Testing Basic Chat ==="
curl -X POST "$BASE_URL/chat/basic" \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello"}' \
  | jq

echo ""
echo "=== Testing Memory Chat ==="
curl -X POST "$BASE_URL/memory/chat" \
  -H "Content-Type: application/json" \
  -d '{"userId": "test-user", "message": "我叫测试用户"}' \
  | jq

echo ""
echo "=== Testing Similarity ==="
curl -X POST "$BASE_URL/embedding/similarity" \
  -H "Content-Type: application/json" \
  -d '{"text1": "机器学习", "text2": "深度学习"}' \
  | jq
```

运行测试：
```bash
chmod +x test_apis.sh
./test_apis.sh
```

---

## 性能测试

### 使用 Apache Bench

```bash
# 测试基本聊天性能
ab -n 100 -c 10 -p request.json -T application/json \
  http://localhost:8080/api/demo/chat/basic
```

### 使用 JMeter

1. 下载并安装 Apache JMeter
2. 创建测试计划
3. 添加 HTTP 请求采样器
4. 配置请求参数
5. 运行测试并查看结果

---

## 总结

本文档提供了所有 API 端点的完整测试示例。您可以：

1. 使用 cURL 命令行测试
2. 导入 Postman 集合测试
3. 使用提供的测试脚本批量测试
4. 进行性能测试

如有问题，请参考 [LANGCHAIN4J_GUIDE.md](./LANGCHAIN4J_GUIDE.md) 获取详细的功能说明。

---

**Happy Testing! 🧪**

