package com.example.demo.service;

import dev.langchain4j.data.message.AiMessage;
import dev.langchain4j.data.message.ChatMessage;
import dev.langchain4j.data.message.SystemMessage;
import dev.langchain4j.data.message.UserMessage;
import dev.langchain4j.memory.ChatMemory;
import dev.langchain4j.memory.chat.MessageWindowChatMemory;
import dev.langchain4j.model.openai.OpenAiChatModel;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ConcurrentHashMap;

/**
 * 记忆管理服务
 * 演示如何管理对话历史和上下文
 */
@Service
public class MemoryService {

    private final OpenAiChatModel chatModel;
    
    // 为不同用户维护不同的对话记忆
    private final ConcurrentHashMap<String, ChatMemory> userMemories = new ConcurrentHashMap<>();

    @Autowired
    public MemoryService(OpenAiChatModel chatModel) {
        this.chatModel = chatModel;
    }

    /**
     * 为用户创建新的对话记忆
     */
    public void createMemoryForUser(String userId, int maxMessages) {
        ChatMemory memory = MessageWindowChatMemory.withMaxMessages(maxMessages);
        userMemories.put(userId, memory);
    }

    /**
     * 带记忆的对话
     */
    public String chatWithMemory(String userId, String message) {
        // 获取或创建用户的记忆
        ChatMemory memory = userMemories.computeIfAbsent(
            userId, 
            k -> MessageWindowChatMemory.withMaxMessages(10)
        );

        // 添加用户消息到记忆
        memory.add(UserMessage.from(message));

        // 生成响应
        List<ChatMessage> messages = memory.messages();
        String response = chatModel.generate(messages).content().text();

        // 添加 AI 响应到记忆
        memory.add(AiMessage.from(response));

        return response;
    }

    /**
     * 带系统提示词和记忆的对话
     */
    public String chatWithSystemPromptAndMemory(String userId, String systemPrompt, String message) {
        ChatMemory memory = userMemories.computeIfAbsent(
            userId, 
            k -> {
                ChatMemory m = MessageWindowChatMemory.withMaxMessages(10);
                m.add(SystemMessage.from(systemPrompt));
                return m;
            }
        );

        // 如果记忆中没有系统消息，添加它
        if (memory.messages().isEmpty() || !(memory.messages().get(0) instanceof SystemMessage)) {
            ChatMemory newMemory = MessageWindowChatMemory.withMaxMessages(10);
            newMemory.add(SystemMessage.from(systemPrompt));
            memory.messages().forEach(newMemory::add);
            memory = newMemory;
            userMemories.put(userId, memory);
        }

        memory.add(UserMessage.from(message));

        List<ChatMessage> messages = memory.messages();
        String response = chatModel.generate(messages).content().text();

        memory.add(AiMessage.from(response));

        return response;
    }

    /**
     * 获取用户的对话历史
     */
    public List<String> getChatHistory(String userId) {
        ChatMemory memory = userMemories.get(userId);
        if (memory == null) {
            return new ArrayList<>();
        }

        List<String> history = new ArrayList<>();
        for (ChatMessage message : memory.messages()) {
            String role = message.type().toString();
            String content = "";
            
            if (message instanceof UserMessage) {
                content = ((UserMessage) message).singleText();
            } else if (message instanceof AiMessage) {
                content = ((AiMessage) message).text();
            } else if (message instanceof SystemMessage) {
                content = ((SystemMessage) message).text();
            }
            
            history.add(role + ": " + content);
        }
        return history;
    }

    /**
     * 清除用户的对话记忆
     */
    public void clearMemory(String userId) {
        userMemories.remove(userId);
    }

    /**
     * 清除所有用户的对话记忆
     */
    public void clearAllMemories() {
        userMemories.clear();
    }

    /**
     * 获取当前活跃的用户数量
     */
    public int getActiveUsersCount() {
        return userMemories.size();
    }

    /**
     * 情景对话示例：扮演特定角色的对话
     */
    public String roleBasedChat(String userId, String role, String message) {
        String systemPrompt = String.format(
            "你现在扮演%s这个角色。请保持角色一致性，用符合角色特点的方式回应。",
            role
        );
        return chatWithSystemPromptAndMemory(userId, systemPrompt, message);
    }
}

