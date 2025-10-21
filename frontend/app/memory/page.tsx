'use client'

import { useState } from 'react'
import { Send, Loader2, Home, Brain, Trash2 } from 'lucide-react'
import Link from 'next/link'

interface Message {
  role: string
  content: string
}

export default function MemoryPage() {
  const [message, setMessage] = useState('')
  const [userId, setUserId] = useState('user-001')
  const [chatHistory, setChatHistory] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return

    setLoading(true)
    const userMessage = message.trim()
    setMessage('')
    
    setChatHistory(prev => [...prev, { role: 'user', content: userMessage }])

    try {
      const res = await fetch(`http://localhost:8080/api/demo/memory/chat?userId=${userId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMessage }),
      })

      if (!res.ok) throw new Error('请求失败')

      const data = await res.json()
      setChatHistory(prev => [...prev, { role: 'assistant', content: data.response }])
    } catch (error) {
      console.error('Error:', error)
      setChatHistory(prev => [...prev, { role: 'error', content: '请求失败' }])
    } finally {
      setLoading(false)
    }
  }

  const clearMemory = async () => {
    try {
      await fetch(`http://localhost:8080/api/demo/memory/clear?userId=${userId}`, {
        method: 'POST',
      })
      setChatHistory([])
      alert('记忆已清除')
    } catch (error) {
      console.error('Error:', error)
      alert('清除失败')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-pink-500 p-3 rounded-lg">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">记忆管理</h1>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                多轮对话，AI 会记住上下文
              </p>
            </div>
          </div>
          <Link href="/" className="flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
            <Home className="w-4 h-4" />
            返回首页
          </Link>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden">
          <div className="p-4 bg-pink-50 dark:bg-pink-900/20 border-b dark:border-gray-700 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium">用户 ID:</label>
              <input
                type="text"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                className="px-3 py-1 border rounded-lg text-sm"
                placeholder="user-001"
              />
            </div>
            <button
              onClick={clearMemory}
              className="flex items-center gap-2 px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
            >
              <Trash2 className="w-4 h-4" />
              清除记忆
            </button>
          </div>

          <div className="h-[500px] overflow-y-auto p-6 space-y-4">
            {chatHistory.length === 0 ? (
              <div className="text-center text-gray-500 mt-20">
                <Brain className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>开始多轮对话，AI 会记住你说的每句话</p>
              </div>
            ) : (
              chatHistory.map((msg, index) => (
                <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[70%] rounded-lg p-4 ${
                    msg.role === 'user' ? 'bg-pink-500 text-white' :
                    msg.role === 'error' ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                  }`}>
                    <p className="whitespace-pre-wrap">{msg.content}</p>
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
                className="flex-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-pink-500"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !message.trim()}
                className="px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 disabled:bg-gray-300 flex items-center gap-2"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                发送
              </button>
            </div>
          </form>
        </div>

        <div className="mt-6 bg-pink-50 dark:bg-pink-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-3">💡 使用说明</h3>
          <ul className="space-y-2 text-sm">
            <li>• 支持多轮对话，AI 会记住之前的对话内容</li>
            <li>• 可以测试：先说"我叫小明"，然后问"我叫什么名字？"</li>
            <li>• 不同用户 ID 有独立的记忆空间</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

