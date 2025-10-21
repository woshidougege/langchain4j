package com.example.demo.config;

import dev.langchain4j.model.openai.OpenAiChatModel;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.Duration;

@Configuration
public class AIConfig {

    @Value("${openai.api-base:#{null}}")
    private String apiBase;

    @Value("${openai.api-key}")
    private String openaiApiKey;

    @Value("${openai.model.name}")
    private String modelName;

    @Value("${openai.model.temperature}")
    private Double temperature;

    @Value("${openai.model.max-tokens}")
    private Integer maxTokens;

    @Bean
    public OpenAiChatModel openAiChatModel() {
        var builder = OpenAiChatModel.builder()
                .apiKey(openaiApiKey)
                .modelName(modelName)
                .temperature(temperature)
                .maxTokens(maxTokens)
                .timeout(Duration.ofSeconds(60));
        
        // 如果配置了自定义 API Base URL，则使用自定义地址
        if (apiBase != null && !apiBase.isEmpty()) {
            builder.baseUrl(apiBase);
            System.out.println("✅ 使用自定义 API 地址: " + apiBase);
            System.out.println("✅ 使用模型: " + modelName);
        } else {
            System.out.println("✅ 使用 OpenAI 官方 API");
            System.out.println("✅ 使用模型: " + modelName);
        }
        
        return builder.build();
    }
}
