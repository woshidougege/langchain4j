package com.example.demo.service;

import dev.langchain4j.data.embedding.Embedding;
import dev.langchain4j.data.segment.TextSegment;
import dev.langchain4j.model.embedding.EmbeddingModel;
import dev.langchain4j.model.openai.OpenAiEmbeddingModel;
import dev.langchain4j.model.output.Response;
import dev.langchain4j.store.embedding.EmbeddingMatch;
import dev.langchain4j.store.embedding.EmbeddingStore;
import dev.langchain4j.store.embedding.inmemory.InMemoryEmbeddingStore;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.*;
import java.util.stream.Collectors;

/**
 * 向量嵌入服务
 * 演示如何使用 Embedding 进行文本相似度计算和语义搜索
 */
@Service
public class EmbeddingService {

    private final EmbeddingModel embeddingModel;
    private final EmbeddingStore<TextSegment> embeddingStore;

    public EmbeddingService(@Value("${embedding.api-base:#{null}}") String embeddingApiBase,
                           @Value("${embedding.api-key}") String embeddingApiKey,
                           @Value("${embedding.model.name:BAAI/bge-m3}") String embeddingModelName) {
        // 创建 Embedding 模型（使用单独的配置）
        var builder = OpenAiEmbeddingModel.builder()
                .apiKey(embeddingApiKey)
                .modelName(embeddingModelName)
                .timeout(Duration.ofSeconds(60));
        
        if (embeddingApiBase != null && !embeddingApiBase.isEmpty()) {
            builder.baseUrl(embeddingApiBase);
            System.out.println("✅ Embedding 使用自定义 API: " + embeddingApiBase);
            System.out.println("✅ Embedding 模型: " + embeddingModelName);
        }
        
        this.embeddingModel = builder.build();

        // 创建内存向量存储
        this.embeddingStore = new InMemoryEmbeddingStore<>();
    }

    /**
     * 为文本生成向量嵌入
     */
    public Embedding embedText(String text) {
        Response<Embedding> response = embeddingModel.embed(text);
        return response.content();
    }

    /**
     * 批量为文本生成向量嵌入
     */
    public List<Embedding> embedTexts(List<String> texts) {
        List<TextSegment> segments = texts.stream()
            .map(TextSegment::from)
            .collect(java.util.stream.Collectors.toList());
        Response<List<Embedding>> response = embeddingModel.embedAll(segments);
        return response.content();
    }

    /**
     * 计算两段文本的相似度（余弦相似度）
     */
    public double calculateSimilarity(String text1, String text2) {
        Embedding embedding1 = embedText(text1);
        Embedding embedding2 = embedText(text2);
        
        return cosineSimilarity(embedding1.vector(), embedding2.vector());
    }

    /**
     * 添加文档到向量存储
     */
    public String addDocument(String text, Map<String, String> metadata) {
        TextSegment segment = TextSegment.from(text);
        Embedding embedding = embedText(text);
        String id = UUID.randomUUID().toString();
        embeddingStore.add(embedding, segment);
        return id;
    }

    /**
     * 批量添加文档到向量存储
     */
    public List<String> addDocuments(List<String> texts) {
        List<String> ids = new ArrayList<>();
        
        for (String text : texts) {
            String id = addDocument(text, new HashMap<>());
            ids.add(id);
        }
        
        return ids;
    }

    /**
     * 语义搜索：根据查询文本找到最相似的文档
     */
    public List<SearchResult> semanticSearch(String query, int maxResults) {
        Embedding queryEmbedding = embedText(query);
        
        List<EmbeddingMatch<TextSegment>> matches = embeddingStore.findRelevant(
            queryEmbedding, 
            maxResults
        );

        return matches.stream()
                .map(match -> new SearchResult(
                    match.embedded().text(),
                    match.score(),
                    new HashMap<>()
                ))
                .collect(Collectors.toList());
    }

    /**
     * 语义搜索：根据查询文本找到相似度高于阈值的文档
     */
    public List<SearchResult> semanticSearchWithThreshold(String query, 
                                                          int maxResults, 
                                                          double minScore) {
        Embedding queryEmbedding = embedText(query);
        
        List<EmbeddingMatch<TextSegment>> matches = embeddingStore.findRelevant(
            queryEmbedding, 
            maxResults,
            minScore
        );

        return matches.stream()
                .map(match -> new SearchResult(
                    match.embedded().text(),
                    match.score(),
                    new HashMap<>()
                ))
                .collect(Collectors.toList());
    }

    /**
     * 找到与给定文本最相似的文档
     */
    public List<SearchResult> findSimilar(String text, int maxResults) {
        return semanticSearch(text, maxResults);
    }

    /**
     * 清空向量存储
     */
    public void clearStore() {
        embeddingStore.removeAll();
    }

    /**
     * 计算余弦相似度
     */
    private double cosineSimilarity(float[] vector1, float[] vector2) {
        if (vector1.length != vector2.length) {
            throw new IllegalArgumentException("向量维度不匹配");
        }

        double dotProduct = 0.0;
        double norm1 = 0.0;
        double norm2 = 0.0;

        for (int i = 0; i < vector1.length; i++) {
            dotProduct += vector1[i] * vector2[i];
            norm1 += vector1[i] * vector1[i];
            norm2 += vector2[i] * vector2[i];
        }

        return dotProduct / (Math.sqrt(norm1) * Math.sqrt(norm2));
    }

    /**
     * 搜索结果类
     */
    public static class SearchResult {
        private final String text;
        private final double score;
        private final Map<String, String> metadata;

        public SearchResult(String text, double score, Map<String, String> metadata) {
            this.text = text;
            this.score = score;
            this.metadata = metadata;
        }

        public String getText() {
            return text;
        }

        public double getScore() {
            return score;
        }

        public Map<String, String> getMetadata() {
            return metadata;
        }
    }
}

