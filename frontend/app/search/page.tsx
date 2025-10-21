'use client'

import { useState } from 'react'
import { Search as SearchIcon, Loader2, Home, Plus } from 'lucide-react'
import Link from 'next/link'

interface SearchResult {
  text: string
  score: number
}

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [documents, setDocuments] = useState<string[]>([])
  const [newDoc, setNewDoc] = useState('')

  const addDocument = async () => {
    if (!newDoc.trim()) return
    
    try {
      await fetch('http://localhost:8080/api/demo/embedding/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          id: `doc-${Date.now()}`,
          text: newDoc 
        }),
      })
      setDocuments(prev => [...prev, newDoc])
      setNewDoc('')
      alert('文档添加成功！')
    } catch (error) {
      console.error('Error:', error)
      alert('添加失败')
    }
  }

  const handleSearch = async () => {
    if (!query.trim()) return

    setLoading(true)
    try {
      const res = await fetch('http://localhost:8080/api/demo/embedding/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, maxResults: 5 }),
      })

      if (!res.ok) throw new Error('请求失败')
      const data = await res.json()
      setResults(data.results || data || [])
    } catch (error) {
      console.error('Error:', error)
      alert('搜索失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-cyan-500 p-3 rounded-lg">
              <SearchIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">语义搜索</h1>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                基于语义的智能文档检索
              </p>
            </div>
          </div>
          <Link href="/" className="flex items-center gap-2 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
            <Home className="w-4 h-4" />
            返回首页
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 文档库 */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-4">📚 文档库</h2>
            <div className="mb-4">
              <textarea
                value={newDoc}
                onChange={(e) => setNewDoc(e.target.value)}
                placeholder="添加文档..."
                className="w-full px-3 py-2 border rounded-lg h-24 text-sm focus:ring-2 focus:ring-cyan-500"
              />
              <button
                onClick={addDocument}
                className="mt-2 w-full px-3 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 flex items-center justify-center gap-2 text-sm"
              >
                <Plus className="w-4 h-4" />
                添加
              </button>
            </div>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {documents.map((doc, index) => (
                <div key={index} className="p-2 bg-gray-50 dark:bg-gray-700 rounded text-xs">
                  {doc.substring(0, 60)}...
                </div>
              ))}
            </div>
          </div>

          {/* 搜索 */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6">
              <h2 className="text-xl font-semibold mb-4">🔍 搜索</h2>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="输入搜索词..."
                  className="flex-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                />
                <button
                  onClick={handleSearch}
                  disabled={loading}
                  className="px-6 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 disabled:bg-gray-300 flex items-center gap-2"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <SearchIcon className="w-5 h-5" />}
                  搜索
                </button>
              </div>
            </div>

            {/* 搜索结果 */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6">
              <h2 className="text-xl font-semibold mb-4">📊 搜索结果</h2>
              {results.length === 0 ? (
                <div className="text-center text-gray-400 py-8">
                  暂无搜索结果
                </div>
              ) : (
                <div className="space-y-3">
                  {results.map((result, index) => (
                    <div key={index} className="p-4 bg-cyan-50 dark:bg-cyan-900/20 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <span className="text-sm font-medium text-cyan-600">结果 {index + 1}</span>
                        <span className="text-xs bg-cyan-500 text-white px-2 py-1 rounded">
                          相似度: {(result.score * 100).toFixed(1)}%
                        </span>
                      </div>
                      <p className="text-sm">{result.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 bg-cyan-50 dark:bg-cyan-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-3">💡 使用说明</h3>
          <ul className="space-y-2 text-sm">
            <li>• 语义搜索：不是简单的关键词匹配，而是理解语义</li>
            <li>• 先在左侧添加一些文档到向量库</li>
            <li>• 然后搜索，即使用词不同，语义相似的文档也会被找到</li>
            <li>• 例如：添加"Python 是一种编程语言"，搜索"代码开发工具"也能匹配</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

