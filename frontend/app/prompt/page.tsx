'use client'

import { useState } from 'react'
import { Send, Loader2, Home, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function PromptPage() {
  const [recipient, setRecipient] = useState('')
  const [topic, setTopic] = useState('')
  const [tone, setTone] = useState('正式')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const generateEmail = async () => {
    if (!recipient || !topic) return

    setLoading(true)
    try {
      const res = await fetch('http://localhost:8080/api/demo/prompt/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipient, topic, tone }),
      })

      if (!res.ok) throw new Error('请求失败')
      const data = await res.json()
      setEmail(data.email)
    } catch (error) {
      console.error('Error:', error)
      setEmail('生成失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-500 p-3 rounded-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">提示词工程</h1>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                使用模板优化 AI 输出
              </p>
            </div>
          </div>
          <Link href="/" className="flex items-center gap-2 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
            <Home className="w-4 h-4" />
            返回首页
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 输入 */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-4">📝 邮件生成器</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">收件人：</label>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="张经理"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">主题：</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="请假申请"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">语气：</label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-500"
                >
                  <option value="正式">正式</option>
                  <option value="友好">友好</option>
                  <option value="专业">专业</option>
                  <option value="轻松">轻松</option>
                </select>
              </div>

              <button
                onClick={generateEmail}
                disabled={loading || !recipient || !topic}
                className="w-full px-4 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 disabled:bg-gray-300 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                生成邮件
              </button>
            </div>
          </div>

          {/* 输出 */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-4">✉️ 生成结果</h2>
            {email ? (
              <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <pre className="whitespace-pre-wrap text-sm">{email}</pre>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center text-gray-400">
                填写信息后点击"生成邮件"
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-3">💡 使用说明</h3>
          <ul className="space-y-2 text-sm">
            <li>• 提示词工程：通过精心设计的模板引导 AI 输出</li>
            <li>• 使用 LangChain4j 的 PromptTemplate 功能</li>
            <li>• 可以自定义变量、语气、格式等</li>
            <li>• 试试不同的参数组合，看看效果差异</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

