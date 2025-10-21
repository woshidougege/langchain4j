package com.example.demo.service;

import dev.langchain4j.agent.tool.Tool;
import dev.langchain4j.memory.chat.MessageWindowChatMemory;
import dev.langchain4j.model.openai.OpenAiChatModel;
import dev.langchain4j.service.AiServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

/**
 * 高级工具服务
 * 演示如何使用 LangChain4j 的 Tool 和 Function Calling 功能
 * 让 AI 能够调用真实的 Java 方法来完成任务
 */
@Service
public class AdvancedToolService {

    private final OpenAiChatModel chatModel;
    private final ToolExecutor toolExecutor;
    private final Map<String, Double> weatherData = new HashMap<>();
    private final Map<String, String> userData = new HashMap<>();

    @Autowired
    public AdvancedToolService(OpenAiChatModel chatModel) {
        this.chatModel = chatModel;
        
        // 创建带工具的 AI 助手
        this.toolExecutor = AiServices.builder(ToolExecutor.class)
                .chatLanguageModel(chatModel)
                .tools(new WeatherTools(), new CalculatorTools(), new UserManagementTools())
                .chatMemory(MessageWindowChatMemory.withMaxMessages(10))
                .build();
        
        // 初始化一些示例数据
        initializeSampleData();
    }

    /**
     * 执行带工具的对话
     * AI 会自动决定是否需要调用工具
     */
    public String chatWithTools(String message) {
        return toolExecutor.execute(message);
    }

    /**
     * 初始化示例数据
     */
    private void initializeSampleData() {
        weatherData.put("北京", 15.5);
        weatherData.put("上海", 20.3);
        weatherData.put("深圳", 25.8);
        weatherData.put("杭州", 18.7);
        
        userData.put("user001", "张三");
        userData.put("user002", "李四");
        userData.put("user003", "王五");
    }

    /**
     * AI 工具执行器接口
     */
    interface ToolExecutor {
        String execute(String message);
    }

    /**
     * 天气查询工具
     */
    public class WeatherTools {
        
        @Tool("查询指定城市的当前天气温度")
        public String getWeather(String city) {
            Double temperature = weatherData.get(city);
            if (temperature != null) {
                return String.format("%s 当前温度：%.1f°C", city, temperature);
            }
            return String.format("抱歉，没有找到 %s 的天气信息", city);
        }

        @Tool("获取所有可查询天气的城市列表")
        public String getAvailableCities() {
            return "可查询天气的城市：" + String.join("、", weatherData.keySet());
        }

        @Tool("设置城市的天气温度（仅用于测试）")
        public String setWeather(String city, double temperature) {
            weatherData.put(city, temperature);
            return String.format("已设置 %s 的温度为 %.1f°C", city, temperature);
        }
    }

    /**
     * 计算器工具
     */
    public class CalculatorTools {
        
        @Tool("执行加法运算")
        public double add(double a, double b) {
            return a + b;
        }

        @Tool("执行减法运算")
        public double subtract(double a, double b) {
            return a - b;
        }

        @Tool("执行乘法运算")
        public double multiply(double a, double b) {
            return a * b;
        }

        @Tool("执行除法运算")
        public double divide(double a, double b) {
            if (b == 0) {
                throw new IllegalArgumentException("除数不能为零");
            }
            return a / b;
        }

        @Tool("计算数字的幂次方")
        public double power(double base, double exponent) {
            return Math.pow(base, exponent);
        }

        @Tool("计算数字的平方根")
        public double squareRoot(double number) {
            if (number < 0) {
                throw new IllegalArgumentException("不能计算负数的平方根");
            }
            return Math.sqrt(number);
        }
    }

    /**
     * 用户管理工具
     */
    public class UserManagementTools {
        
        @Tool("根据用户ID查询用户姓名")
        public String getUserName(String userId) {
            String name = userData.get(userId);
            if (name != null) {
                return String.format("用户 %s 的姓名是：%s", userId, name);
            }
            return String.format("未找到用户 %s", userId);
        }

        @Tool("创建新用户")
        public String createUser(String userId, String name) {
            if (userData.containsKey(userId)) {
                return String.format("用户 %s 已存在", userId);
            }
            userData.put(userId, name);
            return String.format("成功创建用户：%s (ID: %s)", name, userId);
        }

        @Tool("获取所有用户列表")
        public String getAllUsers() {
            if (userData.isEmpty()) {
                return "当前没有用户";
            }
            StringBuilder result = new StringBuilder("用户列表：\n");
            userData.forEach((id, name) -> 
                result.append(String.format("- %s: %s\n", id, name))
            );
            return result.toString();
        }

        @Tool("删除用户")
        public String deleteUser(String userId) {
            String name = userData.remove(userId);
            if (name != null) {
                return String.format("已删除用户：%s (ID: %s)", name, userId);
            }
            return String.format("用户 %s 不存在", userId);
        }
    }

    /**
     * 获取工具使用统计
     */
    public Map<String, Object> getToolStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("availableCities", weatherData.size());
        stats.put("registeredUsers", userData.size());
        stats.put("toolCategories", 3);
        return stats;
    }
}

