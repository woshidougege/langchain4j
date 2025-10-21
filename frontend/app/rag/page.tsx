'use client'

import { useState } from 'react'
import { Send, Loader2, Home, FileText, Plus } from 'lucide-react'
import Link from 'next/link'

export default function RAGPage() {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [documents, setDocuments] = useState<string[]>([])
  const [newDoc, setNewDoc] = useState('')

  const addDocument = async () => {
    if (!newDoc.trim()) return
    
    try {
      await fetch('http://localhost:8080/api/demo/rag/document', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          content: newDoc,
          metadata: { source: 'user-input' }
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!question.trim()) return

    setLoading(true)
    try {
      const res = await fetch('http://localhost:8080/api/demo/rag/question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      })

      if (!res.ok) throw new Error('请求失败')
      const data = await res.json()
      setAnswer(data.answer || data.response)
    } catch (error) {
      console.error('Error:', error)
      setAnswer('请求失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 p-3 rounded-lg">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">RAG 问答</h1>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                基于知识库的智能问答
              </p>
            </div>
          </div>
          <Link href="/" className="flex items-center gap-2 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
            <Home className="w-4 h-4" />
            返回首页
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 文档管理 */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-4">📚 知识库</h2>
            <div className="mb-4">
              <textarea
                value={newDoc}
                onChange={(e) => setNewDoc(e.target.value)}
                placeholder="输入文档内容..."
                className="w-full px-4 py-3 border rounded-lg h-32 focus:ring-2 focus:ring-orange-500"
              />
              <button
                onClick={addDocument}
                className="mt-2 w-full px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                添加文档
              </button>
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {documents.map((doc, index) => (
                <div key={index} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg text-sm">
                  {doc.substring(0, 100)}...
                </div>
              ))}
            </div>
          </div>

          {/* 问答 */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-4">❓ 提问</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="输入问题..."
                className="w-full px-4 py-3 border rounded-lg h-32 focus:ring-2 focus:ring-orange-500"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full px-4 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:bg-gray-300 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                提问
              </button>
            </form>

            {answer && (
              <div className="mt-4 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <h3 className="font-semibold mb-2">AI 回答：</h3>
                <p className="whitespace-pre-wrap">{answer}</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 bg-orange-50 dark:bg-orange-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-3">💡 使用说明</h3>
          <ul className="space-y-2 text-sm">
            <li>• RAG = Retrieval Augmented Generation（检索增强生成）</li>
            <li>• 先在左侧添加一些文档到知识库</li>
            <li>• 然后在右侧提问，AI 会基于知识库回答</li>
            <li>• 使用向量相似度检索最相关的文档片段</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

