import { useState } from 'react';
import { GeminiChat } from './components/GeminiChat';
import { ImageAnalyzer } from './components/ImageAnalyzer';
import { WallpaperApplier } from './components/WallpaperApplier';

function App() {
  const [activeTab, setActiveTab] = useState<'chat' | 'image' | 'wallpaper'>(
    'wallpaper'
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            <h1 className="text-5xl font-bold mb-3 tracking-tight">
              🏠 인테리어 하우스
            </h1>
          </div>
          <div className="mt-6 flex justify-center">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-100 to-blue-100 rounded-full">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
            </div>
          </div>
        </header>

        {/* Professional Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-2xl p-2 shadow-xl border border-gray-100">
            <div className="flex space-x-1">
              <button
                onClick={() => setActiveTab('wallpaper')}
                className={`group relative px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === 'wallpaper'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-indigo-600 hover:bg-indigo-50'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <span className="text-xl">🎨</span>
                  <span>벽지 시뮬레이터</span>
                </div>
                {activeTab === 'wallpaper' && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-purple-400 rounded-full"></div>
                )}
              </button>
              <button
                onClick={() => setActiveTab('chat')}
                className={`group relative px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === 'chat'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-indigo-600 hover:bg-indigo-50'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <span className="text-xl">💬</span>
                  <span>AI 상담</span>
                </div>
                {activeTab === 'chat' && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-purple-400 rounded-full"></div>
                )}
              </button>
              <button
                onClick={() => setActiveTab('image')}
                className={`group relative px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === 'image'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-indigo-600 hover:bg-indigo-50'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <span className="text-xl">🔍</span>
                  <span>이미지 분석</span>
                </div>
                {activeTab === 'image' && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-purple-400 rounded-full"></div>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'wallpaper' && <WallpaperApplier />}
        {activeTab === 'chat' && <GeminiChat />}
        {activeTab === 'image' && <ImageAnalyzer />}

        {/* Professional Footer */}
        <footer className="text-center mt-16 py-8 border-t border-gray-200 bg-white/50 backdrop-blur-sm rounded-t-3xl">
          <div className="max-w-4xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🏠</span>

                <span className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  인테리어 하우스
                </span>
              </div>
              <div className="text-sm text-gray-600 text-center md:text-right">
                <p className="mb-1"></p>
                <p className="text-xs text-gray-500">made by @minho</p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100">
              <div className="flex justify-center items-center space-x-6 text-xs text-gray-500">
                <span className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  고품질 이미지 생성
                </span>
                <span className="flex items-center">
                  <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                  프로페셔널 도구
                </span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
