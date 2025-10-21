'use client'

import { useState } from 'react'
import { Send, Loader2, Home, Bot } from 'lucide-react'
import Link from 'next/link'

export default function AIServicesPage() {
  const [activeTab, setActiveTab] = useState<'translate' | 'poem' | 'assistant'>('translate')
  
  // 翻译
  const [textToTranslate, setTextToTranslate] = useState('')
  const [targetLang, setTargetLang] = useState('English')
  const [translation, setTranslation] = useState('')
  const [loadingTranslate, setLoadingTranslate] = useState(false)

  // 写诗
  const [poemTopic, setPoemTopic] = useState('')
  const [poemStyle, setPoemStyle] = useState('现代')
  const [poem, setPoem] = useState('')
  const [loadingPoem, setLoadingPoem] = useState(false)

  // 助手
  const [assistantMsg, setAssistantMsg] = useState('')
  const [assistantReply, setAssistantReply] = useState('')
  const [loadingAssistant, setLoadingAssistant] = useState(false)

  const handleTranslate = async () => {
    if (!textToTranslate.trim()) return

    setLoadingTranslate(true)
    try {
      const res = await fetch('http://localhost:8080/api/demo/ai-services/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToTranslate, targetLanguage: targetLang }),
      })

      if (!res.ok) throw new Error('请求失败')
      const data = await res.json()
      setTranslation(data.translation || data.response)
    } catch (error) {
      console.error('Error:', error)
      setTranslation('翻译失败')
    } finally {
      setLoadingTranslate(false)
    }
  }

  const handlePoem = async () => {
    if (!poemTopic.trim()) return

    setLoadingPoem(true)
    try {
      const res = await fetch('http://localhost:8080/api/demo/ai-services/poem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: poemTopic, style: poemStyle }),
      })

      if (!res.ok) throw new Error('请求失败')
      const data = await res.json()
      setPoem(data.poem || data.response)
    } catch (error) {
      console.error('Error:', error)
      setPoem('创作失败')
    } finally {
      setLoadingPoem(false)
    }
  }

  const handleAssistant = async () => {
    if (!assistantMsg.trim()) return

    setLoadingAssistant(true)
    try {
      const res = await fetch('http://localhost:8080/api/demo/ai-services/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: assistantMsg }),
      })

      if (!res.ok) throw new Error('请求失败')
      const data = await res.json()
      setAssistantReply(data.response)
    } catch (error) {
      console.error('Error:', error)
      setAssistantReply('请求失败')
    } finally {
      setLoadingAssistant(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-green-500 p-3 rounded-lg">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">AI Services</h1>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                结构化 AI 服务：翻译、写诗、助手
              </p>
            </div>
          </div>
          <Link href="/" className="flex items-center gap-2 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
            <Home className="w-4 h-4" />
            返回首页
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('translate')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'translate'
                ? 'bg-green-500 text-white'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-green-100'
            }`}
          >
            🌐 翻译器
          </button>
          <button
            onClick={() => setActiveTab('poem')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'poem'
                ? 'bg-green-500 text-white'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-green-100'
            }`}
          >
            ✍️ 诗人
          </button>
          <button
            onClick={() => setActiveTab('assistant')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'assistant'
                ? 'bg-green-500 text-white'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-green-100'
            }`}
          >
            🤖 助手
          </button>
        </div>

        {/* 翻译器 */}
        {activeTab === 'translate' && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-4">🌐 AI 翻译器</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">待翻译文本：</label>
                <textarea
                  value={textToTranslate}
                  onChange={(e) => setTextToTranslate(e.target.value)}
                  placeholder="输入文本..."
                  className="w-full px-4 py-3 border rounded-lg h-40 focus:ring-2 focus:ring-green-500"
                />
                <select
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value)}
                  className="mt-2 w-full px-4 py-2 border rounded-lg"
                >
                  <option value="English">英语</option>
                  <option value="French">法语</option>
                  <option value="Spanish">西班牙语</option>
                  <option value="Japanese">日语</option>
                </select>
                <button
                  onClick={handleTranslate}
                  disabled={loadingTranslate}
                  className="mt-2 w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 flex items-center justify-center gap-2"
                >
                  {loadingTranslate ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                  翻译
                </button>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">翻译结果：</label>
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg h-64 overflow-y-auto">
                  {translation || '等待翻译...'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 诗人 */}
        {activeTab === 'poem' && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-4">✍️ AI 诗人</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">主题：</label>
                <input
                  type="text"
                  value={poemTopic}
                  onChange={(e) => setPoemTopic(e.target.value)}
                  placeholder="春天、友情、思乡..."
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                />
                <label className="block text-sm font-medium mb-2 mt-4">风格：</label>
                <select
                  value={poemStyle}
                  onChange={(e) => setPoemStyle(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg"
                >
                  <option value="现代">现代诗</option>
                  <option value="古风">古风诗</option>
                  <option value="律诗">律诗</option>
                  <option value="自由">自由诗</option>
                </select>
                <button
                  onClick={handlePoem}
                  disabled={loadingPoem}
                  className="mt-4 w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 flex items-center justify-center gap-2"
                >
                  {loadingPoem ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                  创作诗歌
                </button>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">诗歌作品：</label>
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg h-64 overflow-y-auto">
                  <pre className="whitespace-pre-wrap">{poem || '等待创作...'}</pre>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 助手 */}
        {activeTab === 'assistant' && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-4">🤖 AI 助手</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">你的问题：</label>
                <input
                  type="text"
                  value={assistantMsg}
                  onChange={(e) => setAssistantMsg(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAssistant()}
                  placeholder="问我任何问题..."
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500"
                />
                <button
                  onClick={handleAssistant}
                  disabled={loadingAssistant}
                  className="mt-2 w-full px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 flex items-center justify-center gap-2"
                >
                  {loadingAssistant ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                  发送
                </button>
              </div>

              {assistantReply && (
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <h3 className="font-semibold mb-2">助手回复：</h3>
                  <p className="whitespace-pre-wrap">{assistantReply}</p>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="mt-6 bg-green-50 dark:bg-green-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-3">💡 使用说明</h3>
          <ul className="space-y-2 text-sm">
            <li>• AI Services：使用 Java 接口定义结构化的 AI 服务</li>
            <li>• 翻译器：支持多种语言互译</li>
            <li>• 诗人：根据主题和风格创作诗歌</li>
            <li>• 助手：通用对话助手，可以回答各种问题</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

