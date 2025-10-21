package com.example.demo.service;

import dev.langchain4j.data.message.AiMessage;
import dev.langchain4j.model.StreamingResponseHandler;
import dev.langchain4j.model.openai.OpenAiStreamingChatModel;
import dev.langchain4j.model.output.Response;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.concurrent.CompletableFuture;

/**
 * 流式输出服务 - 演示如何使用流式响应
 * 流式响应可以让用户实时看到 AI 的输出，提升用户体验
 */
@Service
public class StreamingService {

    private final OpenAiStreamingChatModel streamingChatModel;

    public StreamingService(@Value("${openai.api-base:#{null}}") String apiBase,
                           @Value("${openai.api-key}") String apiKey,
                           @Value("${openai.model.name}") String modelName,
                           @Value("${openai.model.temperature}") Double temperature) {
        var builder = OpenAiStreamingChatModel.builder()
                .apiKey(apiKey)
                .modelName(modelName)
                .temperature(temperature)
                .timeout(Duration.ofSeconds(60));
        
        if (apiBase != null && !apiBase.isEmpty()) {
            builder.baseUrl(apiBase);
        }
        
        this.streamingChatModel = builder.build();
    }

    /**
     * 流式聊天 - 基础版本
     * 返回一个 CompletableFuture，在完成时返回完整的响应
     */
    public CompletableFuture<String> streamingChat(String message) {
        CompletableFuture<String> future = new CompletableFuture<>();
        StringBuilder fullResponse = new StringBuilder();

        streamingChatModel.generate(message, new StreamingResponseHandler<AiMessage>() {
            @Override
            public void onNext(String token) {
                // 每次接收到新的 token 时调用
                System.out.print(token);  // 实时打印到控制台
                fullResponse.append(token);
            }

            @Override
            public void onComplete(Response<AiMessage> response) {
                // 流式响应完成时调用
                System.out.println("\n[流式响应完成]");
                future.complete(fullResponse.toString());
            }

            @Override
            public void onError(Throwable error) {
                // 发生错误时调用
                System.err.println("流式响应错误: " + error.getMessage());
                future.completeExceptionally(error);
            }
        });

        return future;
    }

    /**
     * 流式聊天 - 带回调的版本
     * 可以自定义每个 token 的处理逻辑
     */
    public CompletableFuture<String> streamingChatWithCallback(String message, 
                                                                 TokenCallback callback) {
        CompletableFuture<String> future = new CompletableFuture<>();
        StringBuilder fullResponse = new StringBuilder();

        streamingChatModel.generate(message, new StreamingResponseHandler<AiMessage>() {
            @Override
            public void onNext(String token) {
                fullResponse.append(token);
                if (callback != null) {
                    callback.onToken(token);
                }
            }

            @Override
            public void onComplete(Response<AiMessage> response) {
                if (callback != null) {
                    callback.onComplete(fullResponse.toString());
                }
                future.complete(fullResponse.toString());
            }

            @Override
            public void onError(Throwable error) {
                if (callback != null) {
                    callback.onError(error);
                }
                future.completeExceptionally(error);
            }
        });

        return future;
    }

    /**
     * Token 回调接口
     */
    public interface TokenCallback {
        void onToken(String token);
        void onComplete(String fullResponse);
        void onError(Throwable error);
    }
}

