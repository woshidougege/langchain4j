'use client'

import { useState } from 'react'
import { Send, Loader2, Home, Wrench } from 'lucide-react'
import Link from 'next/link'

export default function ToolsPage() {
  const [message, setMessage] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const [logs, setLogs] = useState<string[]>([])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return

    setLoading(true)
    setResponse('')
    setLogs([])

    try {
      const res = await fetch('http://localhost:8080/api/demo/tools/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      })

      if (!res.ok) throw new Error('请求失败')
      const data = await res.json()
      setResponse(data.response)
      if (data.toolCalls) {
        setLogs(data.toolCalls)
      }
    } catch (error) {
      console.error('Error:', error)
      setResponse('请求失败')
    } finally {
      setLoading(false)
    }
  }

  const examples = [
    '现在几点了？',
    '计算 25 * 36',
    '生成一个 1 到 100 的随机数',
    '帮我查一下今天的天气并计算 123 + 456'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-red-500 p-3 rounded-lg">
              <Wrench className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">工具调用</h1>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                AI 自动调用 Java 方法完成任务
              </p>
            </div>
          </div>
          <Link href="/" className="flex items-center gap-2 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
            <Home className="w-4 h-4" />
            返回首页
          </Link>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">输入指令：</label>
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="试试：现在几点了？"
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:bg-gray-300 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              发送
            </button>
          </form>

          {logs.length > 0 && (
            <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <h3 className="font-semibold mb-2">🔧 工具调用记录：</h3>
              {logs.map((log, index) => (
                <div key={index} className="text-sm font-mono text-gray-700 dark:text-gray-300">
                  {log}
                </div>
              ))}
            </div>
          )}

          {response && (
            <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <h3 className="font-semibold mb-2">AI 响应：</h3>
              <p className="whitespace-pre-wrap">{response}</p>
            </div>
          )}
        </div>

        <div className="mt-6 bg-red-50 dark:bg-red-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-3">💡 使用说明</h3>
          <ul className="space-y-2 text-sm mb-4">
            <li>• AI 可以自动调用 Java 方法（@Tool 注解）</li>
            <li>• 支持的工具：获取时间、计算表达式、生成随机数等</li>
            <li>• AI 会自动选择合适的工具来完成任务</li>
          </ul>

          <div className="space-y-2">
            <p className="text-sm font-medium">示例问题：</p>
            <div className="flex flex-wrap gap-2">
              {examples.map((q) => (
                <button
                  key={q}
                  onClick={() => setMessage(q)}
                  className="px-3 py-1 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 rounded text-xs hover:bg-red-200"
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

