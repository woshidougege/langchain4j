'use client'

import { useState } from 'react'
import { Send, Loader2, Home, Database } from 'lucide-react'
import Link from 'next/link'

export default function EmbeddingPage() {
  const [text, setText] = useState('')
  const [embedding, setEmbedding] = useState<number[]>([])
  const [loading, setLoading] = useState(false)

  const [text1, setText1] = useState('')
  const [text2, setText2] = useState('')
  const [similarity, setSimilarity] = useState<number | null>(null)
  const [loadingSim, setLoadingSim] = useState(false)

  const handleEmbed = async () => {
    if (!text.trim()) return

    setLoading(true)
    try {
      const res = await fetch('http://localhost:8080/api/demo/embedding/embed', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      })

      if (!res.ok) throw new Error('请求失败')
      const data = await res.json()
      setEmbedding(data.embedding || data.vector || [])
    } catch (error) {
      console.error('Error:', error)
      alert('生成失败')
    } finally {
      setLoading(false)
    }
  }

  const handleSimilarity = async () => {
    if (!text1.trim() || !text2.trim()) return

    setLoadingSim(true)
    try {
      const res = await fetch('http://localhost:8080/api/demo/embedding/similarity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text1, text2 }),
      })

      if (!res.ok) throw new Error('请求失败')
      const data = await res.json()
      setSimilarity(data.similarity || data.score || 0)
    } catch (error) {
      console.error('Error:', error)
      alert('计算失败')
    } finally {
      setLoadingSim(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-500 p-3 rounded-lg">
              <Database className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">向量嵌入</h1>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                文本向量化和相似度计算
              </p>
            </div>
          </div>
          <Link href="/" className="flex items-center gap-2 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
            <Home className="w-4 h-4" />
            返回首页
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 文本向量化 */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-4">🔢 文本向量化</h2>
            <div className="space-y-4">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="输入文本..."
                className="w-full px-4 py-3 border rounded-lg h-32 focus:ring-2 focus:ring-indigo-500"
              />
              <button
                onClick={handleEmbed}
                disabled={loading}
                className="w-full px-4 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 disabled:bg-gray-300 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                生成向量
              </button>

              {embedding.length > 0 && (
                <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
                  <p className="text-sm font-medium mb-2">向量维度: {embedding.length}</p>
                  <div className="max-h-32 overflow-y-auto text-xs font-mono">
                    [{embedding.slice(0, 10).map(v => v.toFixed(4)).join(', ')}...]
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 相似度计算 */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-4">📊 相似度计算</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">文本 1：</label>
                <input
                  type="text"
                  value={text1}
                  onChange={(e) => setText1(e.target.value)}
                  placeholder="我喜欢吃苹果"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">文本 2：</label>
                <input
                  type="text"
                  value={text2}
                  onChange={(e) => setText2(e.target.value)}
                  placeholder="我喜欢吃香蕉"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <button
                onClick={handleSimilarity}
                disabled={loadingSim}
                className="w-full px-4 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 disabled:bg-gray-300 flex items-center justify-center gap-2"
              >
                {loadingSim ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                计算相似度
              </button>

              {similarity !== null && (
                <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-center">
                  <p className="text-sm mb-2">相似度分数：</p>
                  <p className="text-3xl font-bold text-indigo-600">{(similarity * 100).toFixed(2)}%</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-3">💡 使用说明</h3>
          <ul className="space-y-2 text-sm">
            <li>• Embedding：将文本转换为高维向量（如 1024 维）</li>
            <li>• 使用 SiliconFlow 的 BGE-M3 模型（中英双语）</li>
            <li>• 相似度：使用余弦相似度计算两个文本的语义相似程度</li>
            <li>• 这是 RAG、语义搜索等功能的基础</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

