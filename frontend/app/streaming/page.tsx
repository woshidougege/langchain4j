'use client'

import { useState, useEffect } from 'react'
import { Send, Loader2, Home, Zap, ChevronDown, ChevronUp, Lightbulb } from 'lucide-react'
import Link from 'next/link'

interface Message {
  role: string
  content: string
  thinking?: string
}

export default function StreamingPage() {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [chatHistory, setChatHistory] = useState<Message[]>([])
  const [expandedThinking, setExpandedThinking] = useState<Set<number>>(new Set())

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
    
    setChatHistory(prev => [...prev, { role: 'user', content: userMessage }])

    try {
      const response = await fetch('http://localhost:8080/api/demo/streaming/chat-stream', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMessage }),
      })

      if (!response.ok) {
        throw new Error('请求失败')
      }

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      
      if (!reader) {
        throw new Error('无法读取响应流')
      }

      let accumulatedText = ''
      const messageIndex = chatHistory.length + 1
      
      setChatHistory(prev => [...prev, { role: 'assistant', content: '' }])
      
      while (true) {
        const { done, value } = await reader.read()
        
        if (done) {
          break
        }
        
        const chunk = decoder.decode(value, { stream: true })
        const lines = chunk.split('\n')
        
        for (const line of lines) {
          if (line.startsWith('data:')) {
            const token = line.substring(5).trim()
            if (token) {
              accumulatedText += token
            }
          }
        }
        
        setChatHistory(prev => {
          const newHistory = [...prev]
          const parsed = parseResponse(accumulatedText)
          newHistory[messageIndex] = {
            role: 'assistant',
            content: parsed.content,
            thinking: parsed.thinking || undefined
          }
          return newHistory
        })
      }
      
    } catch (error) {
      console.error('Error:', error)
      const errorMsg = '抱歉，请求失败。错误: ' + (error as Error).message
      setChatHistory(prev => [...prev, { role: 'error', content: errorMsg }])
    } finally {
      setLoading(false)
    }
  }

  // 自动控制思考过程的展开/折叠
  useEffect(() => {
    if (chatHistory.length === 0) return
    
    const lastIndex = chatHistory.length - 1
    const lastMsg = chatHistory[lastIndex]
    
    // 如果最后一条是 AI 消息且有思考过程
    if (lastMsg.role === 'assistant' && lastMsg.thinking) {
      setExpandedThinking(prev => {
        const newSet = new Set(prev)
        
        // 正在思考中（没有正文或正文很短）：自动展开
        if (loading && (!lastMsg.content || lastMsg.content.length < 10)) {
          newSet.add(lastIndex)
        }
        // 思考完成（有实质性正文）：自动折叠
        else if (!loading || lastMsg.content.length > 50) {
          newSet.delete(lastIndex)
        }
        
        return newSet
      })
    }
  }, [chatHistory, loading])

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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-purple-500 p-3 rounded-lg">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                流式输出 ⚡ 打字机效果
              </h1>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                AI 回答逐字显示，实时体验思考过程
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

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden">
          <div className="h-[500px] overflow-y-auto p-6 space-y-4">
            {chatHistory.length === 0 ? (
              <div className="text-center text-gray-500 dark:text-gray-400 mt-20">
                <Zap className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>体验实时流式输出！</p>
              </div>
            ) : (
              chatHistory.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] ${msg.role === 'assistant' ? 'w-full' : ''}`}>
                    {msg.role === 'assistant' && msg.thinking && (
                      <div className={`mb-2 border rounded-lg overflow-hidden ${
                        loading && index === chatHistory.length - 1 && (!msg.content || msg.content.length < 10)
                          ? 'border-amber-400 dark:border-amber-600 shadow-lg shadow-amber-200 dark:shadow-amber-900/50'
                          : 'border-amber-200 dark:border-amber-800'
                      }`}>
                        <button
                          onClick={() => toggleThinking(index)}
                          className="w-full flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-900/30 hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <Lightbulb className={`w-4 h-4 ${
                              loading && index === chatHistory.length - 1 && (!msg.content || msg.content.length < 10)
                                ? 'text-amber-600 dark:text-amber-400 animate-pulse'
                                : 'text-amber-600 dark:text-amber-400'
                            }`} />
                            <span className="text-sm font-semibold text-amber-800 dark:text-amber-200">
                              {loading && index === chatHistory.length - 1 && (!msg.content || msg.content.length < 10)
                                ? '思考中...'
                                : '思考过程'}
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
                    
                    {/* 正文区域 */}
                    {msg.role !== 'user' && (msg.content || (msg.thinking && loading && index === chatHistory.length - 1)) && (
                      <div
                        className={`rounded-lg p-4 ${
                          msg.role === 'error'
                            ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                        }`}
                      >
                        {msg.content ? (
                          <p className="whitespace-pre-wrap leading-relaxed">
                            {msg.content}
                            {loading && index === chatHistory.length - 1 && msg.role === 'assistant' && (
                              <span className="inline-block w-2 h-4 ml-1 bg-current animate-pulse"></span>
                            )}
                          </p>
                        ) : (
                          <p className="text-gray-500 dark:text-gray-400 italic flex items-center gap-2">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            正在思考中，马上就有回答...
                          </p>
                        )}
                      </div>
                    )}
                    
                    {msg.role === 'user' && (
                      <div className="rounded-lg p-4 bg-purple-500 text-white">
                        <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleSubmit} className="border-t dark:border-gray-700 p-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="输入消息..."
                className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:text-white"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !message.trim()}
                className="px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                发送
              </button>
            </div>
          </form>
        </div>

        {/* Usage Guide */}
        <div className="mt-6 bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-100 mb-3">
            💡 使用说明
          </h3>
          <ul className="space-y-2 text-purple-800 dark:text-purple-200 text-sm">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span><strong>打字机效果：</strong>AI 回答会像打字一样逐字显示，实时体验</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span><strong>思考过程：</strong>AI 思考时的 &lt;think&gt; 内容会自动隐藏，点击琥珀色卡片可展开查看</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span><strong>流式传输：</strong>使用 Server-Sent Events (SSE) 技术，每个 token 实时传输</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span><strong>对比：</strong>想看完整响应后再显示？请访问"基本聊天"页面</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

