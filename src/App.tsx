import { useState } from 'react'
import { GeminiChat } from './components/GeminiChat'
import { ImageAnalyzer } from './components/ImageAnalyzer'

function App() {
  const [activeTab, setActiveTab] = useState<'chat' | 'image'>('chat')

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Google Gemini AI Demo
          </h1>
          <p className="text-gray-600">
            React + TypeScript + Vite + Google Gemini AI
          </p>
        </header>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-md">
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'chat'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Text Chat
            </button>
            <button
              onClick={() => setActiveTab('image')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'image'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Image Analysis
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'chat' && <GeminiChat />}
        {activeTab === 'image' && <ImageAnalyzer />}

        {/* Footer */}
        <footer className="text-center mt-12 text-gray-500">
          <p>
            🚀 Built with React, TypeScript, Vite, pnpm & Google Gemini AI
          </p>
          <p className="text-sm mt-2">
            Make sure to add your Gemini API key to the .env file
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App
