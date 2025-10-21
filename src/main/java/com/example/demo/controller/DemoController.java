package com.example.demo.controller;

import com.example.demo.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;
import java.util.*;
import java.util.concurrent.CompletableFuture;

@RestController
@RequestMapping("/api/demo")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class DemoController {

    private final BasicChatService basicChatService;
    private final PromptEngineeringService promptEngineeringService;
    private final RAGService ragService;
    private final ChainService chainService;
    private final ToolService toolService;
    private final StreamingService streamingService;
    private final AIServicesExampleService aiServicesExampleService;
    private final MemoryService memoryService;
    private final EmbeddingService embeddingService;
    private final AdvancedToolService advancedToolService;
    private final DocumentService documentService;

    @Autowired
    public DemoController(BasicChatService basicChatService,
                         PromptEngineeringService promptEngineeringService,
                         RAGService ragService,
                         ChainService chainService,
                         ToolService toolService,
                         StreamingService streamingService,
                         AIServicesExampleService aiServicesExampleService,
                         MemoryService memoryService,
                         EmbeddingService embeddingService,
                         AdvancedToolService advancedToolService,
                         DocumentService documentService) {
        this.basicChatService = basicChatService;
        this.promptEngineeringService = promptEngineeringService;
        this.ragService = ragService;
        this.chainService = chainService;
        this.toolService = toolService;
        this.streamingService = streamingService;
        this.aiServicesExampleService = aiServicesExampleService;
        this.memoryService = memoryService;
        this.embeddingService = embeddingService;
        this.advancedToolService = advancedToolService;
        this.documentService = documentService;

        // 初始化一些示例数据
        initializeSampleData();
    }

    /**
     * 基本聊天示例
     */
    @PostMapping("/chat/basic")
    public ResponseEntity<Map<String, String>> basicChat(@RequestBody Map<String, String> request) {
        String message = request.get("message");
        String response = basicChatService.simpleChat(message);

        Map<String, String> result = new HashMap<>();
        result.put("response", response);
        return ResponseEntity.ok(result);
    }

    /**
     * 带系统提示词的聊天
     */
    @PostMapping("/chat/system-prompt")
    public ResponseEntity<Map<String, String>> chatWithSystemPrompt(@RequestBody Map<String, String> request) {
        String message = request.get("message");
        String response = basicChatService.chatWithSystemPrompt(message);

        Map<String, String> result = new HashMap<>();
        result.put("response", response);
        return ResponseEntity.ok(result);
    }

    /**
     * 提示词工程示例 - 生成邮件
     */
    @PostMapping("/prompt/email")
    public ResponseEntity<Map<String, String>> generateEmail(@RequestBody Map<String, String> request) {
        String recipient = request.get("recipient");
        String topic = request.get("topic");
        String tone = request.get("tone");

        String email = promptEngineeringService.generateEmail(recipient, topic, tone);

        Map<String, String> result = new HashMap<>();
        result.put("email", email);
        return ResponseEntity.ok(result);
    }

    /**
     * 提示词工程示例 - 代码审查
     */
    @PostMapping("/prompt/code-review")
    public ResponseEntity<Map<String, String>> codeReview(@RequestBody Map<String, String> request) {
        String code = request.get("code");
        String language = request.get("language");

        String review = promptEngineeringService.generateCodeReview(code, language);

        Map<String, String> result = new HashMap<>();
        result.put("review", review);
        return ResponseEntity.ok(result);
    }

    /**
     * RAG 示例 - 添加文档（简单版本）
     */
    @PostMapping("/rag/add-document")
    public ResponseEntity<Map<String, String>> addDocument(@RequestBody Map<String, String> request) {
        String content = request.get("content");
        String title = request.get("title");

        ragService.addDocumentSimple(content, title);

        Map<String, String> result = new HashMap<>();
        result.put("message", "文档已添加");
        return ResponseEntity.ok(result);
    }

    /**
     * RAG 示例 - 基于知识库回答问题（简单版本）
     */
    @PostMapping("/rag/ask")
    public ResponseEntity<Map<String, String>> askWithRAG(@RequestBody Map<String, String> request) {
        String question = request.get("question");
        String answer = ragService.answerWithSimpleRAG(question);

        Map<String, String> result = new HashMap<>();
        result.put("answer", answer);
        return ResponseEntity.ok(result);
    }

    /**
     * 链式处理示例
     */
    @PostMapping("/chain/process")
    public ResponseEntity<Map<String, String>> processTextChain(@RequestBody Map<String, String> request) {
        String text = request.get("text");
        String targetLanguage = request.get("targetLanguage");

        String result = chainService.processTextChain(text, targetLanguage);

        Map<String, String> response = new HashMap<>();
        response.put("result", result);
        return ResponseEntity.ok(response);
    }

    /**
     * 工具使用示例
     */
    @PostMapping("/tool/time")
    public ResponseEntity<Map<String, String>> getCurrentTime() {
        String time = toolService.getCurrentTime();

        Map<String, String> result = new HashMap<>();
        result.put("currentTime", time);
        return ResponseEntity.ok(result);
    }

    @PostMapping("/tool/calculate")
    public ResponseEntity<Map<String, String>> calculate(@RequestBody Map<String, String> request) {
        String expression = request.get("expression");
        String result = toolService.calculate(expression);

        Map<String, String> response = new HashMap<>();
        response.put("result", result);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/tool/random")
    public ResponseEntity<Map<String, String>> generateRandom(@RequestBody Map<String, Integer> request) {
        Integer min = request.get("min");
        Integer max = request.get("max");

        String number = toolService.generateRandomNumber(min, max);

        Map<String, String> result = new HashMap<>();
        result.put("randomNumber", number);
        return ResponseEntity.ok(result);
    }

    // ========== 新增功能的 API 端点 ==========

    /**
     * 流式输出示例（异步完成后返回）
     */
    @PostMapping("/streaming/chat")
    public CompletableFuture<Map<String, String>> streamingChat(@RequestBody Map<String, String> request) {
        String message = request.get("message");
        return streamingService.streamingChat(message).thenApply(response -> {
            Map<String, String> result = new HashMap<>();
            result.put("response", response);
            return result;
        });
    }

    /**
     * 真正的流式输出 (Server-Sent Events)
     * 支持前端实时接收每个 token
     */
    @PostMapping(value = "/streaming/chat-stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public SseEmitter streamingChatStream(@RequestBody Map<String, String> request) {
        String message = request.get("message");
        SseEmitter emitter = new SseEmitter(Long.MAX_VALUE);
        
        // 在新线程中处理流式响应
        CompletableFuture.runAsync(() -> {
            try {
                streamingService.streamingChatWithCallback(message, new StreamingService.TokenCallback() {
                    @Override
                    public void onToken(String token) {
                        try {
                            // 发送每个 token 到前端
                            emitter.send(SseEmitter.event().data(token));
                        } catch (IOException e) {
                            emitter.completeWithError(e);
                        }
                    }

                    @Override
                    public void onComplete(String fullResponse) {
                        emitter.complete();
                    }

                    @Override
                    public void onError(Throwable error) {
                        emitter.completeWithError(error);
                    }
                });
            } catch (Exception e) {
                emitter.completeWithError(e);
            }
        });
        
        return emitter;
    }

    /**
     * AI Services - 助手对话
     */
    @PostMapping("/ai-services/assistant")
    public ResponseEntity<Map<String, String>> chatWithAssistant(@RequestBody Map<String, String> request) {
        String message = request.get("message");
        String response = aiServicesExampleService.chatWithAssistant(message);
        
        Map<String, String> result = new HashMap<>();
        result.put("response", response);
        return ResponseEntity.ok(result);
    }

    /**
     * AI Services - 翻译器
     */
    @PostMapping("/ai-services/translate")
    public ResponseEntity<Map<String, String>> translate(@RequestBody Map<String, String> request) {
        String text = request.get("text");
        String targetLanguage = request.get("targetLanguage");
        String translation = aiServicesExampleService.translate(text, targetLanguage);
        
        Map<String, String> result = new HashMap<>();
        result.put("translation", translation);
        return ResponseEntity.ok(result);
    }

    /**
     * AI Services - 写诗
     */
    @PostMapping("/ai-services/poem")
    public ResponseEntity<Map<String, String>> writePoem(@RequestBody Map<String, String> request) {
        String theme = request.get("theme");
        String style = request.get("style");
        String poem = aiServicesExampleService.writePoem(theme, style);
        
        Map<String, String> result = new HashMap<>();
        result.put("poem", poem);
        return ResponseEntity.ok(result);
    }

    /**
     * AI Services - 生成代码
     */
    @PostMapping("/ai-services/code/generate")
    public ResponseEntity<Map<String, String>> generateCode(@RequestBody Map<String, String> request) {
        String description = request.get("description");
        String language = request.get("language");
        String code = aiServicesExampleService.generateCode(description, language);
        
        Map<String, String> result = new HashMap<>();
        result.put("code", code);
        return ResponseEntity.ok(result);
    }

    /**
     * Memory - 带记忆的对话
     */
    @PostMapping("/memory/chat")
    public ResponseEntity<Map<String, String>> chatWithMemory(@RequestBody Map<String, String> request) {
        String userId = request.get("userId");
        String message = request.get("message");
        String response = memoryService.chatWithMemory(userId, message);
        
        Map<String, String> result = new HashMap<>();
        result.put("response", response);
        return ResponseEntity.ok(result);
    }

    /**
     * Memory - 获取对话历史
     */
    @GetMapping("/memory/history/{userId}")
    public ResponseEntity<Map<String, Object>> getChatHistory(@PathVariable String userId) {
        List<String> history = memoryService.getChatHistory(userId);
        
        Map<String, Object> result = new HashMap<>();
        result.put("userId", userId);
        result.put("history", history);
        return ResponseEntity.ok(result);
    }

    /**
     * Memory - 清除对话记忆
     */
    @DeleteMapping("/memory/{userId}")
    public ResponseEntity<Map<String, String>> clearMemory(@PathVariable String userId) {
        memoryService.clearMemory(userId);
        
        Map<String, String> result = new HashMap<>();
        result.put("message", "已清除用户 " + userId + " 的对话记忆");
        return ResponseEntity.ok(result);
    }

    /**
     * Memory - 角色扮演对话
     */
    @PostMapping("/memory/role-play")
    public ResponseEntity<Map<String, String>> roleBasedChat(@RequestBody Map<String, String> request) {
        String userId = request.get("userId");
        String role = request.get("role");
        String message = request.get("message");
        String response = memoryService.roleBasedChat(userId, role, message);
        
        Map<String, String> result = new HashMap<>();
        result.put("response", response);
        return ResponseEntity.ok(result);
    }

    /**
     * Embedding - 计算文本相似度
     */
    @PostMapping("/embedding/similarity")
    public ResponseEntity<Map<String, Object>> calculateSimilarity(@RequestBody Map<String, String> request) {
        String text1 = request.get("text1");
        String text2 = request.get("text2");
        double similarity = embeddingService.calculateSimilarity(text1, text2);
        
        Map<String, Object> result = new HashMap<>();
        result.put("text1", text1);
        result.put("text2", text2);
        result.put("similarity", similarity);
        return ResponseEntity.ok(result);
    }

    /**
     * Embedding - 添加文档
     */
    @PostMapping("/embedding/add-document")
    public ResponseEntity<Map<String, String>> addEmbeddingDocument(@RequestBody Map<String, String> request) {
        String text = request.get("text");
        String id = embeddingService.addDocument(text, new HashMap<>());
        
        Map<String, String> result = new HashMap<>();
        result.put("id", id);
        result.put("message", "文档已添加");
        return ResponseEntity.ok(result);
    }

    /**
     * Embedding - 语义搜索
     */
    @PostMapping("/embedding/search")
    public ResponseEntity<Map<String, Object>> semanticSearch(@RequestBody Map<String, Object> request) {
        String query = (String) request.get("query");
        Integer maxResults = (Integer) request.getOrDefault("maxResults", 3);
        
        List<EmbeddingService.SearchResult> results = embeddingService.semanticSearch(query, maxResults);
        
        Map<String, Object> result = new HashMap<>();
        result.put("query", query);
        result.put("results", results);
        return ResponseEntity.ok(result);
    }

    /**
     * RAG - 添加文档（向量版本）
     */
    @PostMapping("/rag/add-document-vector")
    public ResponseEntity<Map<String, Object>> addRagDocument(@RequestBody Map<String, String> request) {
        String content = request.get("content");
        List<String> ids = ragService.addDocument(content, new HashMap<>());
        
        Map<String, Object> result = new HashMap<>();
        result.put("ids", ids);
        result.put("message", "文档已添加到向量数据库");
        return ResponseEntity.ok(result);
    }

    /**
     * RAG - 向量搜索回答
     */
    @PostMapping("/rag/ask-vector")
    public ResponseEntity<Map<String, Object>> askWithVectorRAG(@RequestBody Map<String, String> request) {
        String question = request.get("question");
        RAGService.RAGResponse ragResponse = ragService.answerWithRAG(question);
        
        Map<String, Object> result = new HashMap<>();
        result.put("answer", ragResponse.getAnswer());
        result.put("sources", ragResponse.getSources());
        return ResponseEntity.ok(result);
    }

    /**
     * Advanced Tools - 带工具的对话
     */
    @PostMapping("/tools/chat")
    public ResponseEntity<Map<String, String>> chatWithAdvancedTools(@RequestBody Map<String, String> request) {
        String message = request.get("message");
        String response = advancedToolService.chatWithTools(message);
        
        Map<String, String> result = new HashMap<>();
        result.put("response", response);
        return ResponseEntity.ok(result);
    }

    /**
     * Advanced Tools - 获取工具统计
     */
    @GetMapping("/tools/stats")
    public ResponseEntity<Map<String, Object>> getToolStats() {
        return ResponseEntity.ok(advancedToolService.getToolStats());
    }

    /**
     * Document - 创建文档
     */
    @PostMapping("/document/create")
    public ResponseEntity<Map<String, String>> createDocument(@RequestBody Map<String, String> request) {
        String text = request.get("text");
        String title = request.get("title");
        String id = documentService.createDocumentFromText(text, title);
        
        Map<String, String> result = new HashMap<>();
        result.put("id", id);
        result.put("message", "文档已创建");
        return ResponseEntity.ok(result);
    }

    /**
     * Document - 分割文档
     */
    @PostMapping("/document/split/{documentId}")
    public ResponseEntity<Map<String, Object>> splitDocument(@PathVariable String documentId) {
        var segments = documentService.splitDocument(documentId);
        
        List<String> segmentTexts = new ArrayList<>();
        segments.forEach(seg -> segmentTexts.add(seg.text()));
        
        Map<String, Object> result = new HashMap<>();
        result.put("documentId", documentId);
        result.put("segmentCount", segments.size());
        result.put("segments", segmentTexts);
        return ResponseEntity.ok(result);
    }

    /**
     * Document - 获取文档信息
     */
    @GetMapping("/document/info/{documentId}")
    public ResponseEntity<DocumentService.DocumentInfo> getDocumentInfo(@PathVariable String documentId) {
        return ResponseEntity.ok(documentService.getDocumentInfo(documentId));
    }

    /**
     * Document - 搜索文档
     */
    @PostMapping("/document/search/{documentId}")
    public ResponseEntity<Map<String, Object>> searchInDocument(
            @PathVariable String documentId,
            @RequestBody Map<String, String> request) {
        String keyword = request.get("keyword");
        List<String> results = documentService.searchInDocument(documentId, keyword);
        
        Map<String, Object> result = new HashMap<>();
        result.put("documentId", documentId);
        result.put("keyword", keyword);
        result.put("results", results);
        return ResponseEntity.ok(result);
    }

    /**
     * 获取所有功能列表
     */
    @GetMapping("/features")
    public ResponseEntity<Map<String, Object>> getAllFeatures() {
        Map<String, Object> features = new HashMap<>();
        features.put("basic_chat", "基本聊天功能");
        features.put("streaming", "流式输出");
        features.put("ai_services", "AI Services（结构化接口）");
        features.put("memory", "对话记忆管理");
        features.put("embedding", "向量嵌入和语义搜索");
        features.put("rag", "RAG（检索增强生成）");
        features.put("tools", "工具和 Function Calling");
        features.put("document", "文档处理");
        features.put("prompt_engineering", "提示词工程");
        features.put("chain", "链式处理");
        
        Map<String, Object> result = new HashMap<>();
        result.put("features", features);
        result.put("count", features.size());
        return ResponseEntity.ok(result);
    }

    /**
     * 初始化示例数据
     */
    private void initializeSampleData() {
        try {
            // 添加一些示例文档到简单知识库（不需要 API Key）
            ragService.addDocumentSimple("Java是一种面向对象的编程语言，由Sun Microsystems于1995年推出。", "Java简介");
            ragService.addDocumentSimple("Spring Boot是一个基于Spring框架的快速开发框架，可以简化Spring应用的配置和开发。", "Spring Boot简介");
            ragService.addDocumentSimple("LangChain4j是LangChain的Java版本，提供了一套丰富的API来构建LLM应用。", "LangChain4j简介");
            ragService.addDocumentSimple("RESTful API是一种软件架构风格，用于设计网络应用程序。", "RESTful API简介");
            
            System.out.println("✅ 简单知识库初始化成功");
            
            // 尝试添加示例文档到向量数据库（需要 API Key）
            try {
                ragService.addDocument("LangChain4j支持多种功能：对话、RAG、工具调用、向量嵌入等。", new HashMap<>());
                ragService.addDocument("使用LangChain4j可以快速构建AI应用，包括聊天机器人、问答系统、文档分析等。", new HashMap<>());
                
                // 添加示例文档到 Embedding 服务
                embeddingService.addDocument("机器学习是人工智能的一个分支", new HashMap<>());
                embeddingService.addDocument("深度学习是机器学习的一个子领域", new HashMap<>());
                embeddingService.addDocument("自然语言处理是AI的重要应用", new HashMap<>());
                
                System.out.println("✅ 向量数据库初始化成功");
            } catch (Exception e) {
                System.err.println("⚠️  向量数据库初始化失败（可能是 API Key 未配置）：" + e.getMessage());
                System.err.println("ℹ️  提示：部分功能需要配置有效的 OpenAI API Key");
                System.err.println("ℹ️  请在 application.yml 中配置或设置环境变量 OPENAI_API_KEY");
                System.err.println("ℹ️  应用将继续启动，但向量相关功能将不可用");
            }
        } catch (Exception e) {
            System.err.println("❌ 初始化示例数据失败：" + e.getMessage());
        }
    }
}


