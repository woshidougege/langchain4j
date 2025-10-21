'use client'

import { useState } from 'react'
import { Send, Loader2, Home, MessageSquare, ChevronDown, ChevronUp, Lightbulb } from 'lucide-react'
import Link from 'next/link'

interface Message {
  role: string
  content: string
  thinking?: string
}

export default function ChatPage() {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [chatHistory, setChatHistory] = useState<Message[]>([])
  const [expandedThinking, setExpandedThinking] = useState<Set<number>>(new Set())

  // 解析响应，提取 <think> 标签内容
  const parseResponse = (text: string): { thinking: string | null; content: string } => {
    // 匹配完整的 <think>...</think> 标签
    const completeThinkRegex = /<think>([\s\S]*?)<\/think>/g
    const matches = text.match(completeThinkRegex)
    
    let thinking: string | null = null
    let content = text
    
    if (matches && matches.length > 0) {
      // 提取所有完整的思考过程
      thinking = matches.map(match => {
        return match.replace(/<\/?think>/g, '').trim()
      }).join('\n\n')
      
      // 移除完整的 think 标签
      content = text.replace(completeThinkRegex, '').trim()
    }
    
    // 检查是否有未完成的 <think> 标签（流式传输中）
    const openThinkIndex = content.lastIndexOf('<think>')
    if (openThinkIndex !== -1) {
      // 找到了开始标签但没有结束标签
      const afterThink = content.substring(openThinkIndex)
      const closeThinkIndex = afterThink.indexOf('</think>')
      
      if (closeThinkIndex === -1) {
        // 标签未关闭，说明正在思考中，隐藏 <think> 及其之后的内容
        content = content.substring(0, openThinkIndex).trim()
        // 可以提取部分思考内容（去掉 <think> 标签）
        const partialThinking = afterThink.substring(7).trim() // 7 是 '<think>' 的长度
        if (partialThinking) {
          thinking = (thinking ? thinking + '\n\n' : '') + partialThinking
        }
      }
    }
    
    return { thinking, content }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return

    setLoading(true)
    const userMessage = message.trim()
    setMessage('')
    
    // 添加用户消息到历史
    setChatHistory(prev => [...prev, { role: 'user', content: userMessage }])

    try {
      // 使用基本聊天 API（非流式，等待完整响应）
      const res = await fetch('http://localhost:8080/api/demo/chat/basic', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMessage }),
      })

      if (!res.ok) throw new Error('请求失败')

      const data = await res.json()
      const aiResponse = data.response
      
      // 解析响应，分离思考过程
      const parsed = parseResponse(aiResponse)
      
      // 一次性添加完整的 AI 响应
      setChatHistory(prev => [...prev, { 
        role: 'assistant', 
        content: parsed.content,
        thinking: parsed.thinking || undefined
      }])
      
    } catch (error) {
      console.error('Error:', error)
      const errorMsg = '抱歉，请求失败。请确保后端服务已启动。'
      setChatHistory(prev => [...prev, { role: 'error', content: errorMsg }])
    } finally {
      setLoading(false)
    }
  }

  const toggleThinking = (index: number) => {
    setExpandedThinking(prev => {
      const newSet = new Set(prev)
      if (newSet.has(index)) {
        newSet.delete(index)
      } else {
        newSet.add(index)
      }
      return newSet
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500 p-3 rounded-lg">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                基本聊天
              </h1>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                等待完整响应后显示（非流式）
              </p>
            </div>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            <Home className="w-4 h-4" />
            返回首页
          </Link>
        </div>

        {/* Chat Container */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden">
          {/* Chat History */}
          <div className="h-[500px] overflow-y-auto p-6 space-y-4">
            {chatHistory.length === 0 ? (
              <div className="text-center text-gray-500 dark:text-gray-400 mt-20">
                <MessageSquare className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>开始与 AI 对话吧！</p>
                <p className="text-sm mt-2">基本模式：等待完整响应后一次性显示</p>
              </div>
            ) : (
              chatHistory.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] ${msg.role === 'assistant' ? 'w-full' : ''}`}>
                    {/* 思考过程 (仅 AI 消息显示) */}
                    {msg.role === 'assistant' && msg.thinking && (
                      <div className="mb-2 border border-amber-200 dark:border-amber-800 rounded-lg overflow-hidden">
                        <button
                          onClick={() => toggleThinking(index)}
                          className="w-full flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-900/30 hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                            <span className="text-sm font-semibold text-amber-800 dark:text-amber-200">
                              思考过程
                            </span>
                          </div>
                          {expandedThinking.has(index) ? (
                            <ChevronUp className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                          )}
                        </button>
                        {expandedThinking.has(index) && (
                          <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border-t border-amber-200 dark:border-amber-800">
                            <p className="text-xs font-mono text-amber-900 dark:text-amber-100 whitespace-pre-wrap">
                              {msg.thinking}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {/* 消息内容 */}
                    <div
                      className={`rounded-lg p-4 ${
                        msg.role === 'user'
                          ? 'bg-blue-500 text-white'
                          : msg.role === 'error'
                          ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                      }`}
                    >
                      <p className="whitespace-pre-wrap leading-relaxed">
                        {msg.content}
                        {loading && index === chatHistory.length - 1 && msg.role === 'assistant' && (
                          <span className="inline-block w-2 h-4 ml-1 bg-current animate-pulse"></span>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
            {loading && chatHistory[chatHistory.length - 1]?.role !== 'assistant' && (
              <div className="flex justify-start">
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 flex items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>AI 正在思考...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <form onSubmit={handleSubmit} className="border-t dark:border-gray-700 p-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="输入消息... (支持实时流式输出)"
                className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !message.trim()}
                className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
                发送
              </button>
            </div>
          </form>
        </div>

        {/* Usage Guide */}
        <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
            💡 使用说明
          </h3>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200 text-sm">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span><strong>基本模式：</strong>等待 AI 完成思考后，一次性显示完整响应</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span><strong>思考过程：</strong>千问模型的思考过程会单独显示，点击可展开/收起查看</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>每次对话是独立的，不保留历史上下文（需要记忆功能请使用"记忆管理"）</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span><strong>对比：</strong>想看打字机效果？请访问"流式输出"页面</span>
            </li>
          </ul>

          <div className="mt-4 p-3 bg-white dark:bg-gray-800 rounded border border-blue-200 dark:border-blue-800">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">示例问题：</p>
            <div className="flex flex-wrap gap-2">
              {['解释一下量子纠缠', '写一个快速排序的 Python 代码', '分析一下人工智能的发展趋势'].map((q) => (
                <button
                  key={q}
                  onClick={() => setMessage(q)}
                  className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 rounded text-xs hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
                  disabled={loading}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
