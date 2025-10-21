'use client'

import { useState } from 'react'
import { Send, Loader2, Home, Link as LinkIcon } from 'lucide-react'
import Link from 'next/link'

export default function ChainPage() {
  const [text, setText] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [steps, setSteps] = useState<string[]>([])

  const handleProcess = async () => {
    if (!text.trim()) return

    setLoading(true)
    setResult('')
    setSteps([])

    try {
      const res = await fetch('http://localhost:8080/api/demo/chain/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      })

      if (!res.ok) throw new Error('请求失败')
      const data = await res.json()
      setResult(data.result || data.response)
      
      if (data.steps) {
        setSteps(data.steps)
      } else {
        setSteps(['翻译成英文', '总结要点', '润色表达'])
      }
    } catch (error) {
      console.error('Error:', error)
      setResult('处理失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-teal-500 p-3 rounded-lg">
              <LinkIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">链式处理</h1>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                多步骤任务串联处理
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
            <h2 className="text-xl font-semibold mb-4">📝 输入文本</h2>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="输入一段中文文本..."
              className="w-full px-4 py-3 border rounded-lg h-64 focus:ring-2 focus:ring-teal-500"
            />
            <button
              onClick={handleProcess}
              disabled={loading || !text.trim()}
              className="mt-4 w-full px-4 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600 disabled:bg-gray-300 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              开始处理
            </button>

            {steps.length > 0 && (
              <div className="mt-4 p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg">
                <h3 className="font-semibold mb-2">🔗 处理链：</h3>
                <ol className="space-y-1">
                  {steps.map((step, index) => (
                    <li key={index} className="text-sm flex items-center gap-2">
                      <span className="w-6 h-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-xs">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          {/* 输出 */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-4">✨ 处理结果</h2>
            {result ? (
              <div className="p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg min-h-64">
                <pre className="whitespace-pre-wrap text-sm">{result}</pre>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center text-gray-400">
                {loading ? '正在处理...' : '输入文本后点击"开始处理"'}
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 bg-teal-50 dark:bg-teal-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-3">💡 使用说明</h3>
          <ul className="space-y-2 text-sm">
            <li>• 链式处理：将多个 AI 任务串联执行</li>
            <li>• 示例流程：中文 → 英文翻译 → 内容总结 → 语言润色</li>
            <li>• 每一步的输出作为下一步的输入</li>
            <li>• 可以构建复杂的文本处理流水线</li>
          </ul>

          <div className="mt-4 p-3 bg-white dark:bg-gray-800 rounded border border-teal-200">
            <p className="text-sm font-medium mb-2">示例输入：</p>
            <button
              onClick={() => setText('人工智能是计算机科学的一个分支，它试图理解智能的本质并创建能够执行通常需要人类智能的任务的机器。')}
              className="px-3 py-1 bg-teal-100 text-teal-700 rounded text-xs hover:bg-teal-200"
            >
              使用示例文本
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

