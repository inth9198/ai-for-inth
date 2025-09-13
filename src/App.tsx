import { useState } from 'react';
import { GeminiChat } from './components/GeminiChat';
import { ImageAnalyzer } from './components/ImageAnalyzer';
import { WallpaperApplier } from './components/WallpaperApplier';

function App() {
  const [activeTab, setActiveTab] = useState<'chat' | 'image' | 'wallpaper'>(
    'wallpaper'
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Apple-style Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-2xl border-b border-gray-200/50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-xl text-white">🏠</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">
                  인테리어 하우스
                </h1>
                <p className="text-sm text-gray-500">AI Interior Design</p>
              </div>
            </div>

            {/* Status Badge */}
            <div className="flex items-center space-x-2 px-4 py-2 bg-green-50 rounded-full border border-green-200">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-green-700">온라인</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Apple-style Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
            AI가 만드는
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              완벽한 인테리어
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
            나노바나나 AI 기술로 당신의 공간에 벽지를 실시간으로 적용해보세요.
            <br />
            상상하던 인테리어를 미리 경험할 수 있습니다.
          </p>
        </section>

        {/* Apple-style Tab Navigation */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex bg-gray-100 rounded-2xl p-1 shadow-inner">
            <button
              onClick={() => setActiveTab('wallpaper')}
              className={`px-8 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === 'wallpaper'
                  ? 'bg-white text-blue-600 shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              🎨 벽지 시뮬레이터
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-8 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === 'chat'
                  ? 'bg-white text-blue-600 shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              💬 AI 상담
            </button>
            <button
              onClick={() => setActiveTab('image')}
              className={`px-8 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === 'image'
                  ? 'bg-white text-blue-600 shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              🔍 이미지 분석
            </button>
          </div>
        </div>

        {/* Content with Apple-style Card */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-200/50 overflow-hidden">
          <div className="p-8 md:p-12">
            {activeTab === 'wallpaper' && <WallpaperApplier />}
            {activeTab === 'chat' && <GeminiChat />}
            {activeTab === 'image' && <ImageAnalyzer />}
          </div>
        </div>

        {/* Apple-style Footer */}
        <footer className="text-center mt-20 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-2xl text-white">🏠</span>
                </div>
                <div className="text-left">
                  <div className="text-lg font-semibold text-gray-900">
                    인테리어 하우스
                  </div>
                  <div className="text-sm text-gray-500">
                    Professional AI Interior Design
                  </div>
                </div>
              </div>

              <div className="text-center md:text-right">
                <div className="text-gray-900 font-medium mb-1">
                  혁신적인 AI 도구
                </div>
                <div className="text-sm text-gray-500">Made with by @minho</div>
              </div>
            </div>

            <div className="pt-8 border-t border-gray-200">
              <div className="flex justify-center items-center space-x-8 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>실시간 AI 생성</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>고품질 결과</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>무료 사용</span>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
