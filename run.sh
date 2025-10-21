#!/bin/bash

# LangChain4j Demo 启动脚本

echo "🚀 启动 LangChain4j Demo 项目"
echo "=================================="

# 检查 Java 版本
java_version=$(java -version 2>&1 | head -n1 | cut -d'"' -f2 | sed 's/^1\.//' | cut -d'.' -f1)
if [ "$java_version" -lt 17 ]; then
    echo "❌ 需要 Java 17 或更高版本，当前版本: $(java -version 2>&1 | head -n1)"
    exit 1
fi

echo "✅ Java 版本检查通过: $(java -version 2>&1 | head -n1)"

# 检查 Maven
if ! command -v mvn &> /dev/null; then
    echo "❌ 未找到 Maven，请先安装 Maven"
    exit 1
fi

echo "✅ Maven 检查通过: $(mvn -version | head -n1)"

# 设置环境变量提示
if [ -z "$OPENAI_API_KEY" ]; then
    echo "⚠️  警告: 未设置 OPENAI_API_KEY 环境变量"
    echo "   请设置你的 OpenAI API 密钥，或在 application.yml 中配置"
    echo "   获取 API 密钥: https://platform.openai.com/api-keys"
    echo ""
fi

# 构建项目
echo "🔨 构建项目..."
if ! mvn clean compile; then
    echo "❌ 项目构建失败"
    exit 1
fi

echo "✅ 项目构建成功"

# 启动应用
echo "🚀 启动应用..."
echo "   应用将在 http://localhost:8080 启动"
echo "   API 文档: http://localhost:8080/api/demo"
echo "   按 Ctrl+C 停止应用"
echo ""

mvn spring-boot:run








