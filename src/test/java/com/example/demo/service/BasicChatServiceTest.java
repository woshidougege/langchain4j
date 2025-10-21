package com.example.demo.service;

import dev.langchain4j.model.openai.OpenAiChatModel;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class BasicChatServiceTest {

    @Mock
    private OpenAiChatModel chatModel;

    private BasicChatService basicChatService;

    @BeforeEach
    void setUp() {
        basicChatService = new BasicChatService(chatModel);
    }

    @Test
    void testSimpleChat() {
        // 给定
        String message = "你好";
        String expectedResponse = "你好！我是AI助手。";
        when(chatModel.generate(message)).thenReturn(expectedResponse);

        // 当
        String actualResponse = basicChatService.simpleChat(message);

        // 那么
        assertEquals(expectedResponse, actualResponse);
        verify(chatModel).generate(message);
    }

    @Test
    void testChatWithSystemPrompt() {
        // 给定
        String userMessage = "如何学习Java？";
        String expectedResponse = "学习Java需要掌握基础语法、面向对象编程等概念。";
        when(chatModel.generate(any())).thenReturn(expectedResponse);

        // 当
        String actualResponse = basicChatService.chatWithSystemPrompt(userMessage);

        // 那么
        assertEquals(expectedResponse, actualResponse);
        verify(chatModel).generate(any());
    }
}


