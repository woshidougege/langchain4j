package com.example.demo.service;

import dev.langchain4j.model.openai.OpenAiChatModel;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class BasicChatService {

    private final OpenAiChatModel chatModel;

    @Autowired
    public BasicChatService(OpenAiChatModel chatModel) {
        this.chatModel = chatModel;
    }

    /**
     * 简单的聊天示例
     */
    public String simpleChat(String message) {
        return chatModel.generate(message);
    }

    /**
     * 带系统提示词的聊天
     */
    public String chatWithSystemPrompt(String userMessage) {
        String systemPrompt = "你是一个专业的Java开发助手，擅长回答编程问题。";
        String fullPrompt = systemPrompt + "\n\n用户问题：" + userMessage;
        return chatModel.generate(fullPrompt);
    }

    /**
     * 多轮对话示例
     */
    public String multiTurnChat(String conversationHistory, String newMessage) {
        String fullPrompt = conversationHistory + "\n\n用户: " + newMessage + "\n\n助手:";
        return chatModel.generate(fullPrompt);
    }
}
