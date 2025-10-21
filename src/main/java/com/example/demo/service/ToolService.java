package com.example.demo.service;

import dev.langchain4j.agent.tool.Tool;
import dev.langchain4j.model.openai.OpenAiChatModel;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Random;

@Service
public class ToolService {

    private final OpenAiChatModel chatModel;

    public ToolService(OpenAiChatModel chatModel) {
        this.chatModel = chatModel;
    }

    /**
     * 获取当前时间的工具
     */
    @Tool("获取当前时间")
    public String getCurrentTime() {
        return LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy年MM月dd日 HH:mm:ss"));
    }

    /**
     * 计算数学表达式的工具
     */
    @Tool("计算数学表达式")
    public String calculate(String expression) {
        try {
            // 这里只是一个简单的示例，实际应该使用更安全的数学计算库
            double result = evaluateSimpleExpression(expression);
            return String.valueOf(result);
        } catch (Exception e) {
            return "计算失败：" + e.getMessage();
        }
    }

    /**
     * 生成随机数的工具
     */
    @Tool("生成随机数")
    public String generateRandomNumber(int min, int max) {
        Random random = new Random();
        int number = random.nextInt(max - min + 1) + min;
        return String.valueOf(number);
    }

    /**
     * 简单的数学表达式求值（仅用于演示）
     */
    private double evaluateSimpleExpression(String expression) {
        // 这是一个非常简单的实现，仅用于演示
        // 实际应用中应该使用安全的数学表达式解析库
        expression = expression.replaceAll("\\s+", "");

        if (expression.contains("+")) {
            String[] parts = expression.split("\\+");
            return Double.parseDouble(parts[0]) + Double.parseDouble(parts[1]);
        } else if (expression.contains("-")) {
            String[] parts = expression.split("-");
            return Double.parseDouble(parts[0]) - Double.parseDouble(parts[1]);
        } else if (expression.contains("*")) {
            String[] parts = expression.split("\\*");
            return Double.parseDouble(parts[0]) * Double.parseDouble(parts[1]);
        } else if (expression.contains("/")) {
            String[] parts = expression.split("/");
            return Double.parseDouble(parts[0]) / Double.parseDouble(parts[1]);
        }

        return Double.parseDouble(expression);
    }
}


