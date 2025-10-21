# 配置指南

## 🎯 当前配置

本项目已配置为使用**混合模式**：
- **聊天模型**：本地千问（Qwen-32B）
- **向量嵌入**：SiliconFlow BGE-M3

---

## 📝 配置详情

### 1. 聊天模型配置（千问）

```yaml
openai:
  api-base: http://192.168.20.67:3000/v1
  api-key: sk-JmkUHwNVXkX6VxuXC819A7De47F24d8a87FaC93e0f03F1A0
  model:
    name: Qwen-32B
    temperature: 0.7
    max-tokens: 1000
```

**用途：**
- 基本聊天
- 流式输出
- AI Services（翻译、写诗、代码生成等）
- 记忆管理
- RAG 答案生成
- 提示词工程
- 链式处理
- 工具调用

---

### 2. Embedding 模型配置（SiliconFlow BGE-M3）

```yaml
embedding:
  api-base: https://api.siliconflow.cn/v1
  api-key: sk-hbosbxnyalzntoorrqrbjsohpqakykysjxfebkfdupcyjizi
  model:
    name: BAAI/bge-m3
```

**用途：**
- 文本向量化
- 语义搜索
- 向量 RAG（检索增强生成）
- 文档相似度计算

---

## 🔄 如何切换配置

### 方式一：修改 application.yml

直接编辑 `src/main/resources/application.yml` 文件。

### 方式二：使用环境变量（推荐）

**Windows PowerShell:**
```powershell
# 聊天模型
$env:OPENAI_API_BASE="http://192.168.20.67:3000/v1"
$env:OPENAI_API_KEY="your-key-here"
$env:OPENAI_MODEL_NAME="Qwen-32B"

# Embedding 模型
$env:EMBEDDING_API_BASE="https://api.siliconflow.cn/v1"
$env:EMBEDDING_API_KEY="your-key-here"
$env:EMBEDDING_MODEL_NAME="BAAI/bge-m3"
```

**Linux/Mac:**
```bash
# 聊天模型
export OPENAI_API_BASE=http://192.168.20.67:3000/v1
export OPENAI_API_KEY=your-key-here
export OPENAI_MODEL_NAME=Qwen-32B

# Embedding 模型
export EMBEDDING_API_BASE=https://api.siliconflow.cn/v1
export EMBEDDING_API_KEY=your-key-here
export EMBEDDING_MODEL_NAME=BAAI/bge-m3
```

---

## 🎨 配置示例

### 示例1：全部使用 OpenAI

```yaml
openai:
  # api-base 不设置，使用默认
  api-key: sk-proj-xxxxxxxxxxxxx
  model:
    name: gpt-3.5-turbo

embedding:
  # api-base 不设置，使用默认
  api-key: sk-proj-xxxxxxxxxxxxx
  model:
    name: text-embedding-ada-002
```

### 示例2：全部使用阿里云千问

```yaml
openai:
  api-base: https://dashscope.aliyuncs.com/compatible-mode/v1
  api-key: sk-461c4edfdd274e12b2b807cf3b6de44e
  model:
    name: qwen-turbo

embedding:
  api-base: https://dashscope.aliyuncs.com/compatible-mode/v1
  api-key: sk-461c4edfdd274e12b2b807cf3b6de44e
  model:
    name: text-embedding-v1
```

### 示例3：混合模式（当前配置）

```yaml
openai:
  api-base: http://192.168.20.67:3000/v1  # 本地千问
  api-key: sk-JmkUHwNVXkX6VxuXC819A7De47F24d8a87FaC93e0f03F1A0
  model:
    name: Qwen-32B

embedding:
  api-base: https://api.siliconflow.cn/v1  # SiliconFlow
  api-key: sk-hbosbxnyalzntoorrqrbjsohpqakykysjxfebkfdupcyjizi
  model:
    name: BAAI/bge-m3
```

---

## ✅ 功能清单

### 已启用功能（全部）

| 功能 | 状态 | 使用模型 |
|------|------|----------|
| 基本聊天 | ✅ | 千问 |
| 流式输出 | ✅ | 千问 |
| AI Services | ✅ | 千问 |
| 记忆管理 | ✅ | 千问 |
| 向量嵌入 | ✅ | BGE-M3 |
| 语义搜索 | ✅ | BGE-M3 |
| 简单 RAG | ✅ | 千问 |
| 向量 RAG | ✅ | BGE-M3 + 千问 |
| 工具调用 | ✅ | 千问 |
| 文档处理 | ✅ | - |
| 提示词工程 | ✅ | 千问 |
| 链式处理 | ✅ | 千问 |

---

## 🔍 故障排查

### 问题1：聊天功能不工作

**检查项：**
- 千问服务是否运行？ `http://192.168.20.67:3000/v1`
- API Key 是否正确？
- 网络是否可达？

### 问题2：Embedding 功能不工作

**检查项：**
- SiliconFlow API 是否可访问？
- API Key 是否有效？
- 模型名称是否正确？

### 问题3：应用启动失败

**解决方案：**
- 查看错误日志
- 确认配置文件格式正确
- 检查端口 8080 是否被占用

---

## 📊 性能优化建议

### 1. 本地部署 Embedding 模型（可选）

如果 SiliconFlow API 调用较慢，可以考虑本地部署 BGE-M3：

```bash
# 使用 Ollama 部署
ollama pull bge-m3
```

然后修改配置：
```yaml
embedding:
  api-base: http://localhost:11434/v1
  api-key: dummy
  model:
    name: bge-m3
```

### 2. 调整分片大小

在 `RAGService` 中调整文档分割参数：

```java
DocumentSplitters.recursive(
    500,  // 增大分片大小（默认 300）
    100   // 增大重叠（默认 50）
);
```

### 3. 调整温度参数

在 `application.yml` 中：

```yaml
openai:
  model:
    temperature: 0.7  # 0.0-1.0，越低越确定，越高越创造
```

---

## 🚀 更多配置选项

### 超时设置

在各个 Service 中可以调整：

```java
.timeout(Duration.ofSeconds(120))  // 默认 60 秒
```

### 重试次数

LangChain4j 默认重试 3 次，这个是内部配置。

### 连接池

如果有高并发需求，可以考虑使用连接池。

---

## 📞 支持

如有问题，请查看：
- [README.md](./README.md) - 项目说明
- [LANGCHAIN4J_GUIDE.md](./LANGCHAIN4J_GUIDE.md) - 完整学习指南
- [API_EXAMPLES.md](./API_EXAMPLES.md) - API 测试示例

---

**配置完成后，重启应用即可生效！** 🎉

