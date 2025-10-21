package com.example.demo.service;

import dev.langchain4j.data.document.Document;
import dev.langchain4j.data.document.DocumentParser;
import dev.langchain4j.data.document.DocumentSplitter;
import dev.langchain4j.data.document.parser.TextDocumentParser;
import dev.langchain4j.data.document.splitter.DocumentSplitters;
import dev.langchain4j.data.segment.TextSegment;
import org.springframework.stereotype.Service;

import java.io.*;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;

/**
 * 文档处理服务
 * 演示如何加载、解析和处理各种文档
 */
@Service
public class DocumentService {

    private final DocumentParser textParser;
    private final DocumentSplitter splitter;
    private final Map<String, Document> documentStore;

    public DocumentService() {
        this.textParser = new TextDocumentParser();
        
        // 创建文档分割器
        this.splitter = DocumentSplitters.recursive(
            500,   // 最大分片大小
            50     // 重叠大小
        );
        
        this.documentStore = new HashMap<>();
    }

    /**
     * 从字符串创建文档
     */
    public String createDocumentFromText(String text, String title) {
        Document document = Document.from(text);
        String id = UUID.randomUUID().toString();
        documentStore.put(id, document);
        
        return id;
    }

    /**
     * 从文件加载文档
     */
    public String loadDocumentFromFile(String filePath) throws IOException {
        Path path = Paths.get(filePath);
        
        if (!Files.exists(path)) {
            throw new FileNotFoundException("文件不存在: " + filePath);
        }

        // 读取文件内容
        String content = Files.readString(path);

        Document document = Document.from(content);
        String id = UUID.randomUUID().toString();
        documentStore.put(id, document);
        
        return id;
    }

    /**
     * 分割文档为小片段
     */
    public List<TextSegment> splitDocument(String documentId) {
        Document document = documentStore.get(documentId);
        if (document == null) {
            throw new IllegalArgumentException("文档不存在: " + documentId);
        }

        return splitter.split(document);
    }

    /**
     * 使用自定义分割器分割文档
     */
    public List<TextSegment> splitDocumentCustom(String documentId, 
                                                  int maxSegmentSize, 
                                                  int maxOverlapSize) {
        Document document = documentStore.get(documentId);
        if (document == null) {
            throw new IllegalArgumentException("文档不存在: " + documentId);
        }

        DocumentSplitter customSplitter = DocumentSplitters.recursive(
            maxSegmentSize, 
            maxOverlapSize
        );
        
        return customSplitter.split(document);
    }

    /**
     * 按段落分割文档
     */
    public List<String> splitByParagraph(String text) {
        return Arrays.asList(text.split("\\n\\n+"));
    }

    /**
     * 按句子分割文档
     */
    public List<String> splitBySentence(String text) {
        // 简单的句子分割（中英文）
        return Arrays.asList(text.split("[。！？.!?]+"));
    }

    /**
     * 获取文档信息
     */
    public DocumentInfo getDocumentInfo(String documentId) {
        Document document = documentStore.get(documentId);
        if (document == null) {
            throw new IllegalArgumentException("文档不存在: " + documentId);
        }

        String content = document.text();
        Map<String, String> metadata = new HashMap<>();  // 简化处理，不使用已废弃的 API

        return new DocumentInfo(
            documentId,
            content.length(),
            countWords(content),
            countParagraphs(content),
            metadata
        );
    }

    /**
     * 获取文档内容
     */
    public String getDocumentContent(String documentId) {
        Document document = documentStore.get(documentId);
        if (document == null) {
            throw new IllegalArgumentException("文档不存在: " + documentId);
        }
        return document.text();
    }

    /**
     * 搜索文档内容
     */
    public List<String> searchInDocument(String documentId, String keyword) {
        Document document = documentStore.get(documentId);
        if (document == null) {
            throw new IllegalArgumentException("文档不存在: " + documentId);
        }

        String content = document.text();
        List<String> results = new ArrayList<>();
        
        String[] lines = content.split("\n");
        for (int i = 0; i < lines.length; i++) {
            if (lines[i].toLowerCase().contains(keyword.toLowerCase())) {
                results.add(String.format("第 %d 行: %s", i + 1, lines[i]));
            }
        }
        
        return results;
    }

    /**
     * 删除文档
     */
    public boolean deleteDocument(String documentId) {
        return documentStore.remove(documentId) != null;
    }

    /**
     * 获取所有文档列表
     */
    public List<String> getAllDocumentIds() {
        return new ArrayList<>(documentStore.keySet());
    }

    /**
     * 获取文档数量
     */
    public int getDocumentCount() {
        return documentStore.size();
    }

    /**
     * 清空所有文档
     */
    public void clearAllDocuments() {
        documentStore.clear();
    }

    /**
     * 统计单词数
     */
    private int countWords(String text) {
        if (text == null || text.isEmpty()) {
            return 0;
        }
        String[] words = text.trim().split("\\s+");
        return words.length;
    }

    /**
     * 统计段落数
     */
    private int countParagraphs(String text) {
        if (text == null || text.isEmpty()) {
            return 0;
        }
        String[] paragraphs = text.split("\\n\\n+");
        return paragraphs.length;
    }

    /**
     * 文档信息类
     */
    public static class DocumentInfo {
        private final String id;
        private final int characterCount;
        private final int wordCount;
        private final int paragraphCount;
        private final Map<String, String> metadata;

        public DocumentInfo(String id, int characterCount, int wordCount, 
                          int paragraphCount, Map<String, String> metadata) {
            this.id = id;
            this.characterCount = characterCount;
            this.wordCount = wordCount;
            this.paragraphCount = paragraphCount;
            this.metadata = metadata;
        }

        public String getId() {
            return id;
        }

        public int getCharacterCount() {
            return characterCount;
        }

        public int getWordCount() {
            return wordCount;
        }

        public int getParagraphCount() {
            return paragraphCount;
        }

        public Map<String, String> getMetadata() {
            return metadata;
        }
    }
}

