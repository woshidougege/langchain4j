package com.example.demo.service;

import dev.langchain4j.memory.chat.MessageWindowChatMemory;
import dev.langchain4j.model.openai.OpenAiChatModel;
import dev.langchain4j.service.AiServices;
import dev.langchain4j.service.SystemMessage;
import dev.langchain4j.service.UserMessage;
import dev.langchain4j.service.V;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 * AI Services 示例服务
 * 演示如何使用 LangChain4j 的 AI Services 功能创建结构化的 AI 接口
 */
@Service
public class AIServicesExampleService {

    private final OpenAiChatModel chatModel;
    private final Assistant assistant;
    private final Translator translator;
    private final Poet poet;
    private final Coder coder;

    @Autowired
    public AIServicesExampleService(OpenAiChatModel chatModel) {
        this.chatModel = chatModel;
        
        // 创建带记忆的助手
        this.assistant = AiServices.builder(Assistant.class)
                .chatLanguageModel(chatModel)
                .chatMemory(MessageWindowChatMemory.withMaxMessages(10))
                .build();

        // 创建翻译器
        this.translator = AiServices.builder(Translator.class)
                .chatLanguageModel(chatModel)
                .build();

        // 创建诗人
        this.poet = AiServices.builder(Poet.class)
                .chatLanguageModel(chatModel)
                .build();

        // 创建代码助手
        this.coder = AiServices.builder(Coder.class)
                .chatLanguageModel(chatModel)
                .build();
    }

    /**
     * 使用助手进行对话
     */
    public String chatWithAssistant(String message) {
        return assistant.chat(message);
    }

    /**
     * 使用翻译器翻译文本
     */
    public String translate(String text, String targetLanguage) {
        return translator.translate(text, targetLanguage);
    }

    /**
     * 使用诗人创作诗歌
     */
    public String writePoem(String theme, String style) {
        return poet.writePoem(theme, style);
    }

    /**
     * 使用代码助手生成代码
     */
    public String generateCode(String description, String language) {
        return coder.generateCode(description, language);
    }

    /**
     * 使用代码助手解释代码
     */
    public String explainCode(String code) {
        return coder.explainCode(code);
    }

    /**
     * 助手接口 - 带记忆的通用助手
     */
    interface Assistant {
        @SystemMessage("你是一个友好且专业的助手，能够帮助用户解决各种问题。")
        String chat(String userMessage);
    }

    /**
     * 翻译器接口
     */
    interface Translator {
        @SystemMessage("你是一个专业的翻译专家，能够准确地翻译各种语言。")
        @UserMessage("请将以下文本翻译成{{targetLanguage}}：{{text}}")
        String translate(@V("text") String text, @V("targetLanguage") String targetLanguage);
    }

    /**
     * 诗人接口
     */
    interface Poet {
        @SystemMessage("你是一位才华横溢的诗人，擅长创作各种风格的诗歌。")
        @UserMessage("请以{{style}}风格写一首关于{{theme}}的诗。")
        String writePoem(@V("theme") String theme, @V("style") String style);
    }

    /**
     * 代码助手接口
     */
    interface Coder {
        @SystemMessage("你是一个资深的软件工程师，精通多种编程语言。")
        @UserMessage("请用{{language}}编写代码实现以下功能：{{description}}")
        String generateCode(@V("description") String description, 
                           @V("language") String language);

        @SystemMessage("你是一个资深的软件工程师，擅长解释代码。")
        @UserMessage("请详细解释以下代码的功能和实现原理：\n{{code}}")
        String explainCode(@V("code") String code);
    }
}

