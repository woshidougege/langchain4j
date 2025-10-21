package com.example.demo.service;

import dev.langchain4j.chain.ConversationalChain;
import dev.langchain4j.data.message.AiMessage;
import dev.langchain4j.data.message.UserMessage;
import dev.langchain4j.memory.ChatMemory;
import dev.langchain4j.memory.chat.MessageWindowChatMemory;
import dev.langchain4j.model.openai.OpenAiChatModel;
import dev.langchain4j.service.AiServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ChainService {

    private final OpenAiChatModel chatModel;

    @Autowired
    public ChainService(OpenAiChatModel chatModel) {
        this.chatModel = chatModel;
    }

    /**
     * 创建带记忆的对话链
     */
    public ConversationalChain createConversationalChain() {
        ChatMemory chatMemory = MessageWindowChatMemory.withMaxMessages(10);

        return ConversationalChain.builder()
                .chatLanguageModel(chatModel)
                .chatMemory(chatMemory)
                .build();
    }

    /**
     * 执行对话链
     */
    public String executeChain(ConversationalChain chain, String userMessage) {
        return chain.execute(userMessage);
    }

    /**
     * 自定义链式处理示例：翻译 -> 总结 -> 润色
     */
    public String processTextChain(String text, String targetLanguage) {
        // 第一步：翻译
        String translatePrompt = String.format(
            "请将以下文本翻译成%s：%s", targetLanguage, text
        );
        String translatedText = chatModel.generate(translatePrompt);

        // 第二步：总结
        String summarizePrompt = String.format(
            "请总结以下文本的主要内容：%s", translatedText
        );
        String summary = chatModel.generate(summarizePrompt);

        // 第三步：润色
        String polishPrompt = String.format(
            "请润色以下总结，使其更专业和流畅：%s", summary
        );
        return chatModel.generate(polishPrompt);
    }
}


