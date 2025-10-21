package com.example.demo.service;

import dev.langchain4j.model.openai.OpenAiChatModel;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PromptEngineeringService {

    private final OpenAiChatModel chatModel;

    @Autowired
    public PromptEngineeringService(OpenAiChatModel chatModel) {
        this.chatModel = chatModel;
    }

    /**
     * 基本的提示词模板示例
     */
    public String generateEmail(String recipient, String topic, String tone) {
        String template = "请用{{tone}}的语气给{{recipient}}写一封关于{{topic}}的邮件。邮件要专业、有礼貌。";
        String prompt = template
            .replace("{{tone}}", tone)
            .replace("{{recipient}}", recipient)
            .replace("{{topic}}", topic);

        return chatModel.generate(prompt);
    }

    /**
     * 结构化输出的提示词示例
     */
    public String generateCodeReview(String code, String language) {
        String template = "请对以下{{language}}代码进行代码审查，指出问题并给出改进建议：" +
            "\n\n代码:\n{{code}}\n\n" +
            "请以JSON格式返回审查结果，包含以下字段：\n" +
            "- issues: 发现的问题数组\n" +
            "- suggestions: 改进建议数组\n" +
            "- overall_score: 整体评分(1-10)";

        String prompt = template
            .replace("{{language}}", language)
            .replace("{{code}}", code);

        return chatModel.generate(prompt);
    }

    /**
     * 角色扮演提示词示例
     */
    public String rolePlay(String role, String scenario) {
        String template = "你现在扮演{{role}}。{{scenario}} 请以第一人称回应。";
        String prompt = template
            .replace("{{role}}", role)
            .replace("{{scenario}}", scenario);

        return chatModel.generate(prompt);
    }
}
