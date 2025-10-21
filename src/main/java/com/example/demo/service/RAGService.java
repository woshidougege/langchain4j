package com.example.demo.service;

import dev.langchain4j.data.document.Document;
import dev.langchain4j.data.document.DocumentSplitter;
import dev.langchain4j.data.document.splitter.DocumentSplitters;
import dev.langchain4j.data.embedding.Embedding;
import dev.langchain4j.data.segment.TextSegment;
import dev.langchain4j.model.embedding.EmbeddingModel;
import dev.langchain4j.model.openai.OpenAiChatModel;
import dev.langchain4j.model.openai.OpenAiEmbeddingModel;
import dev.langchain4j.store.embedding.EmbeddingMatch;
import dev.langchain4j.store.embedding.EmbeddingStore;
import dev.langchain4j.store.embedding.inmemory.InMemoryEmbeddingStore;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.*;

/**
 * RAG（检索增强生成）服务
 * 演示如何使用向量数据库进行文档检索，并结合 LLM 生成答案
 */
@Service
public class RAGService {

    private final OpenAiChatModel chatModel;
    private final EmbeddingModel embeddingModel;
    private final EmbeddingStore<TextSegment> embeddingStore;
    private final DocumentSplitter documentSplitter;
    
    // 简单的键值知识库（用于基础示例）
    private final Map<String, String> simpleKnowledgeBase = new HashMap<>();

    @Autowired
    public RAGService(OpenAiChatModel chatModel,
                     @Value("${embedding.api-base:#{null}}") String embeddingApiBase,
                     @Value("${embedding.api-key}") String embeddingApiKey,
                     @Value("${embedding.model.name:BAAI/bge-m3}") String embeddingModelName) {
        this.chatModel = chatModel;
        
        // 创建 Embedding 模型（使用单独的配置）
        var builder = OpenAiEmbeddingModel.builder()
                .apiKey(embeddingApiKey)
                .modelName(embeddingModelName)
                .timeout(Duration.ofSeconds(60));
        
        if (embeddingApiBase != null && !embeddingApiBase.isEmpty()) {
            builder.baseUrl(embeddingApiBase);
        }
        
        this.embeddingModel = builder.build();
        
        // 创建向量存储
        this.embeddingStore = new InMemoryEmbeddingStore<>();
        
        // 创建文档分割器（按字符数分割，有重叠）
        this.documentSplitter = DocumentSplitters.recursive(
            300,  // 每个分片最大字符数
            50    // 分片之间的重叠字符数
        );
    }

    /**
     * 添加文档到简单知识库（基础版本）
     */
    public void addDocumentSimple(String content, String title) {
        String key = title != null ? title : "doc_" + System.currentTimeMillis();
        simpleKnowledgeBase.put(key, content);
    }

    /**
     * 添加文档到向量知识库（高级版本）
     */
    public List<String> addDocument(String content, Map<String, String> metadata) {
        // 创建文档
        Document document = Document.from(content);
        
        // 分割文档为小片段
        List<TextSegment> segments = documentSplitter.split(document);
        
        // 为每个片段生成向量并存储
        List<String> ids = new ArrayList<>();
        for (TextSegment segment : segments) {
            Embedding embedding = embeddingModel.embed(segment).content();
            String id = UUID.randomUUID().toString();
            embeddingStore.add(embedding, segment);
            ids.add(id);
        }
        
        return ids;
    }

    /**
     * 批量添加文档到向量知识库
     */
    public List<String> addDocuments(List<String> documents) {
        List<String> allIds = new ArrayList<>();
        for (String doc : documents) {
            List<String> ids = addDocument(doc, new HashMap<>());
            allIds.addAll(ids);
        }
        return allIds;
    }

    /**
     * 基于简单知识库回答问题（基础版本）
     */
    public String answerWithSimpleRAG(String question) {
        if (simpleKnowledgeBase.isEmpty()) {
            return "知识库为空，请先添加一些文档。";
        }

        // 构建包含知识库内容的提示词
        StringBuilder context = new StringBuilder();
        context.append("基于以下知识库内容回答问题：\n\n");

        for (Map.Entry<String, String> entry : simpleKnowledgeBase.entrySet()) {
            context.append("文档：").append(entry.getKey()).append("\n");
            context.append("内容：").append(entry.getValue()).append("\n\n");
        }

        context.append("问题：").append(question).append("\n");
        context.append("请基于以上知识库内容回答问题，如果知识库中没有相关信息，请说明。");

        return chatModel.generate(context.toString());
    }

    /**
     * 基于向量知识库回答问题（高级版本）
     * 使用语义搜索找到相关文档片段，然后生成答案
     */
    public RAGResponse answerWithRAG(String question, int maxResults, double minScore) {
        // 1. 为问题生成向量
        Embedding questionEmbedding = embeddingModel.embed(question).content();
        
        // 2. 在向量数据库中搜索相关文档
        List<EmbeddingMatch<TextSegment>> relevantMatches = embeddingStore.findRelevant(
            questionEmbedding,
            maxResults,
            minScore
        );

        if (relevantMatches.isEmpty()) {
            return new RAGResponse(
                "抱歉，我在知识库中没有找到与您的问题相关的信息。",
                new ArrayList<>()
            );
        }

        // 3. 构建包含检索到的上下文的提示词
        StringBuilder context = new StringBuilder();
        context.append("请基于以下相关文档回答问题：\n\n");

        List<String> sources = new ArrayList<>();
        for (int i = 0; i < relevantMatches.size(); i++) {
            EmbeddingMatch<TextSegment> match = relevantMatches.get(i);
            context.append(String.format("文档片段 %d (相关度: %.2f):\n", i + 1, match.score()));
            context.append(match.embedded().text()).append("\n\n");
            sources.add(match.embedded().text());
        }

        context.append("问题：").append(question).append("\n\n");
        context.append("请基于以上文档回答问题。如果文档中没有相关信息，请说明。");
        context.append("回答要准确、简洁。");

        // 4. 使用 LLM 生成答案
        String answer = chatModel.generate(context.toString());

        return new RAGResponse(answer, sources);
    }

    /**
     * 简化的 RAG 查询（使用默认参数）
     */
    public RAGResponse answerWithRAG(String question) {
        return answerWithRAG(question, 3, 0.7);
    }

    /**
     * 获取简单知识库大小
     */
    public int getSimpleKnowledgeBaseSize() {
        return simpleKnowledgeBase.size();
    }

    /**
     * 清空所有知识库
     */
    public void clearAllKnowledgeBases() {
        simpleKnowledgeBase.clear();
        embeddingStore.removeAll();
    }

    /**
     * RAG 响应类
     */
    public static class RAGResponse {
        private final String answer;
        private final List<String> sources;

        public RAGResponse(String answer, List<String> sources) {
            this.answer = answer;
            this.sources = sources;
        }

        public String getAnswer() {
            return answer;
        }

        public List<String> getSources() {
            return sources;
        }
    }
}

