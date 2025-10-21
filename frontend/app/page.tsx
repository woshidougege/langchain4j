'use client'

import Link from 'next/link'
import { MessageSquare, Zap, Brain, Database, Search, FileText, Wrench, Bot, Sparkles, Link as LinkIcon } from 'lucide-react'

const features = [
  {
    title: '基本聊天',
    description: '与 AI 进行基础对话，支持千问模型',
    icon: MessageSquare,
    href: '/chat',
    color: 'bg-blue-500',
  },
  {
    title: '流式输出',
    description: '实时流式返回 AI 响应，提升用户体验',
    icon: Zap,
    href: '/streaming',
    color: 'bg-purple-500',
  },
  {
    title: 'AI Services',
    description: '翻译、写诗、代码生成等结构化服务',
    icon: Bot,
    href: '/ai-services',
    color: 'bg-green-500',
  },
  {
    title: '记忆管理',
    description: '多轮对话，AI 会记住上下文',
    icon: Brain,
    href: '/memory',
    color: 'bg-pink-500',
  },
  {
    title: '向量嵌入',
    description: '文本向量化和相似度计算',
    icon: Database,
    href: '/embedding',
    color: 'bg-indigo-500',
  },
  {
    title: '语义搜索',
    description: '基于语义的智能文档检索',
    icon: Search,
    href: '/search',
    color: 'bg-cyan-500',
  },
  {
    title: 'RAG 问答',
    description: '检索增强生成，基于知识库回答问题',
    icon: FileText,
    href: '/rag',
    color: 'bg-orange-500',
  },
  {
    title: '工具调用',
    description: 'AI 自动调用 Java 方法完成任务',
    icon: Wrench,
    href: '/tools',
    color: 'bg-red-500',
  },
  {
    title: '提示词工程',
    description: '使用模板优化 AI 输出',
    icon: Sparkles,
    href: '/prompt',
    color: 'bg-yellow-500',
  },
  {
    title: '链式处理',
    description: '多步骤任务串联处理',
    icon: LinkIcon,
    href: '/chain',
    color: 'bg-teal-500',
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            LangChain4j 演示平台
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-2">
            基于千问 + BGE-M3 的完整 AI 功能演示
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            聊天模型：Qwen-32B（本地） | 向量模型：BAAI/bge-m3（SiliconFlow）
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {features.map((feature) => (
            <Link
              key={feature.href}
              href={feature.href}
              className="group relative bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
            >
              <div className="p-6">
                <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </div>
              <div className={`absolute bottom-0 left-0 right-0 h-1 ${feature.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
            </Link>
          ))}
        </div>

        {/* Quick Start */}
        <div className="mt-12 max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            🚀 快速开始
          </h2>
          <div className="space-y-3 text-gray-700 dark:text-gray-300">
            <p className="flex items-start">
              <span className="font-semibold mr-2">1.</span>
              <span>确保后端服务已启动（http://localhost:8080）</span>
            </p>
            <p className="flex items-start">
              <span className="font-semibold mr-2">2.</span>
              <span>点击上方卡片进入相应功能演示页面</span>
            </p>
            <p className="flex items-start">
              <span className="font-semibold mr-2">3.</span>
              <span>每个页面都有详细的使用说明和示例</span>
            </p>
          </div>

          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              💡 <strong>提示：</strong>所有功能都已配置完成，可以直接使用。
              聊天功能使用本地千问模型，向量功能使用 SiliconFlow 的 BGE-M3 模型。
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-600 dark:text-gray-400">
          <p className="text-sm">
            基于 <strong>LangChain4j</strong> 构建 | 
            前端：<strong>Next.js 14</strong> + <strong>TypeScript</strong> + <strong>Tailwind CSS</strong>
          </p>
        </div>
      </div>
    </main>
  )
}

