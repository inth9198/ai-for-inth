import { useState } from 'react';
import roomAImage from '../assets/roomA.jpeg';
import wallpaper2Image from '../assets/wallpaper2.jpeg';
import { generateWallpaperImage } from '../lib/gemini';

export function WallpaperApplier() {
  const [roomFile, setRoomFile] = useState<File | null>(null);
  const [wallpaperFile, setWallpaperFile] = useState<File | null>(null);
  const [useDefaultImages, setUseDefaultImages] = useState(true);
  const [result, setResult] = useState('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [customPrompt, setCustomPrompt] = useState(
    '이 방 이미지에 제공된 벽지 패턴을 적용한 새로운 이미지를 생성해주세요. 벽지의 정확한 색상, 질감, 패턴을 유지하면서 방의 조명과 원근감을 고려하여 자연스럽게 적용해주세요.'
  );

  const handleRoomFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setRoomFile(file);
      setUseDefaultImages(false);
    }
  };

  const handleWallpaperFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setWallpaperFile(file);
      setUseDefaultImages(false);
    }
  };

  const loadDefaultImages = async (): Promise<{
    roomFile: File;
    wallpaperFile: File;
  }> => {
    const roomResponse = await fetch(roomAImage);
    const wallpaperResponse = await fetch(wallpaper2Image);

    const roomBlob = await roomResponse.blob();
    const wallpaperBlob = await wallpaperResponse.blob();

    const roomFile = new File([roomBlob], 'roomA.jpeg', { type: 'image/jpeg' });
    const wallpaperFile = new File([wallpaperBlob], 'wallpaper2.jpeg', {
      type: 'image/jpeg',
    });

    return { roomFile, wallpaperFile };
  };

  const handleApplyWallpaper = async () => {
    setLoading(true);
    setResult('');
    setGeneratedImage(null);

    try {
      let finalRoomFile: File;
      let finalWallpaperFile: File;

      if (useDefaultImages) {
        const { roomFile: defaultRoom, wallpaperFile: defaultWallpaper } =
          await loadDefaultImages();
        finalRoomFile = defaultRoom;
        finalWallpaperFile = defaultWallpaper;
      } else {
        if (!roomFile || !wallpaperFile) {
          alert('방 이미지와 벽지 이미지를 모두 선택해주세요.');
          return;
        }
        finalRoomFile = roomFile;
        finalWallpaperFile = wallpaperFile;
      }

      // 나노바나나로 실제 이미지 생성
      const imageResult = await generateWallpaperImage(
        customPrompt,
        finalRoomFile,
        finalWallpaperFile
      );

      // 결과가 이미지인지 텍스트인지 확인
      console.log('🔍 받은 결과:', imageResult.substring(0, 100) + '...');
      console.log('🔍 이미지 여부:', imageResult.startsWith('data:image/'));

      if (imageResult.startsWith('data:image/')) {
        console.log('✅ 이미지로 판단됨, 상태 설정 중...');
        setGeneratedImage(imageResult);
        setResult('🎨 벽지를 적용한 새로운 이미지를 생성했습니다!');
        console.log('✅ 이미지 상태 설정 완료');
      } else {
        console.log('📝 텍스트로 판단됨');
        setResult(imageResult);
        setGeneratedImage(null);
      }
    } catch (error) {
      setResult('오류가 발생했습니다: ' + (error as Error).message);
      setGeneratedImage(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12">
      {/* Apple-style Header */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 rounded-3xl mb-6">
          <span className="text-3xl">🎨</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
          AI 벽지 시뮬레이터
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          나노바나나 AI가 실시간으로 벽지를 적용한 모습을 생성해드립니다
        </p>
      </div>

      {/* Quick Start Section */}
      <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
        <label className="flex items-start space-x-4 cursor-pointer group">
          <div className="mt-1">
            <input
              type="checkbox"
              checked={useDefaultImages}
              onChange={e => setUseDefaultImages(e.target.checked)}
              className="w-5 h-5 rounded-lg border-2 border-blue-300 bg-white text-blue-600 focus:ring-blue-500 focus:ring-2 transition-all"
            />
          </div>
          <div className="flex-1">
            <div className="text-xl font-semibold text-blue-900 mb-2 flex items-center">
              <span className="mr-3">✨</span>
              샘플 이미지로 빠른 체험
            </div>
            <p className="text-blue-700">
              준비된 모던 거실과 고급 벽지로 바로 테스트해보세요
            </p>
          </div>
        </label>
      </div>

      {/* Upload Section */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Room Upload */}
        <div className="group">
          <div
            className={`bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 transition-all duration-300 ${
              useDefaultImages
                ? 'opacity-60'
                : 'hover:border-blue-300 hover:bg-blue-50/50'
            }`}
          >
            <div className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-2xl flex items-center justify-center">
                <span className="text-3xl">🏠</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                방 이미지
              </h3>
              <p className="text-gray-600 mb-6 text-sm">
                벽지를 적용할 공간을 선택하세요
              </p>

              <input
                type="file"
                accept="image/*"
                onChange={handleRoomFileChange}
                disabled={useDefaultImages}
                className="block w-full text-sm text-gray-600
                         file:mr-4 file:py-3 file:px-6
                         file:rounded-full file:border-0
                         file:text-sm file:font-medium
                         file:bg-blue-50 file:text-blue-700
                         hover:file:bg-blue-100
                         disabled:opacity-50 disabled:cursor-not-allowed
                         transition-all duration-300"
              />

              {roomFile && (
                <div className="mt-6 flex justify-center">
                  <img
                    src={URL.createObjectURL(roomFile)}
                    alt="선택된 방 이미지"
                    className="max-w-full object-contain rounded-xl shadow-md"
                    style={{ maxHeight: '300px', maxWidth: '100%' }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Wallpaper Upload */}
        <div className="group">
          <div
            className={`bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 transition-all duration-300 ${
              useDefaultImages
                ? 'opacity-60'
                : 'hover:border-purple-300 hover:bg-purple-50/50'
            }`}
          >
            <div className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-2xl flex items-center justify-center">
                <span className="text-3xl">🎨</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                벽지 패턴
              </h3>
              <p className="text-gray-600 mb-6 text-sm">
                적용할 벽지 디자인을 선택하세요
              </p>

              <input
                type="file"
                accept="image/*"
                onChange={handleWallpaperFileChange}
                disabled={useDefaultImages}
                className="block w-full text-sm text-gray-600
                         file:mr-4 file:py-3 file:px-6
                         file:rounded-full file:border-0
                         file:text-sm file:font-medium
                         file:bg-purple-50 file:text-purple-700
                         hover:file:bg-purple-100
                         disabled:opacity-50 disabled:cursor-not-allowed
                         transition-all duration-300"
              />

              {wallpaperFile && (
                <div className="mt-6 flex justify-center">
                  <img
                    src={URL.createObjectURL(wallpaperFile)}
                    alt="선택된 벽지 이미지"
                    className="max-w-full object-contain rounded-xl shadow-md"
                    style={{ maxHeight: '300px', maxWidth: '100%' }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Apple-style Generate Button */}
      <div className="text-center">
        <button
          onClick={handleApplyWallpaper}
          disabled={
            loading || (!useDefaultImages && (!roomFile || !wallpaperFile))
          }
          className="group relative inline-flex items-center justify-center px-12 py-4 
                     bg-blue-600 hover:bg-blue-700 
                     disabled:bg-gray-400 disabled:cursor-not-allowed 
                     text-white font-semibold text-lg rounded-2xl 
                     transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105
                     focus:outline-none focus:ring-4 focus:ring-blue-500/50"
        >
          <div className="flex items-center space-x-3">
            {loading ? (
              <>
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>AI가 이미지를 생성 중...</span>
              </>
            ) : (
              <>
                <span className="text-2xl">🚀</span>
                <span>벽지 적용 이미지 생성하기</span>
              </>
            )}
          </div>

          {/* Apple-style button shine effect */}
          <div
            className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent 
                          opacity-0 group-hover:opacity-100 transition-opacity duration-300 
                          transform -skew-x-12 group-hover:animate-pulse"
          ></div>
        </button>
      </div>

      {/* Results Section */}
      {(result || generatedImage) && (
        <div className="space-y-8">
          {generatedImage && (
            <div className="bg-gray-50 rounded-2xl border border-gray-200 p-8">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2 flex items-center justify-center">
                  <span className="text-3xl mr-3">✨</span>
                  생성된 인테리어 이미지
                </h3>
                <p className="text-gray-600">생성한 벽지 적용 결과입니다</p>
              </div>

              <div className="flex justify-center mb-6">
                <div className="relative group">
                  <img
                    src={generatedImage}
                    alt="벽지가 적용된 방"
                    className="max-w-full object-contain rounded-2xl shadow-lg transition-transform duration-300 group-hover:scale-105"
                    style={{ maxHeight: '500px', maxWidth: '100%' }}
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={generatedImage}
                  download="interior-house-wallpaper-result.png"
                  className="flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl 
                           transition-all duration-300 hover:scale-105 font-medium shadow-md"
                >
                  <span className="text-lg mr-2">📥</span>
                  이미지 다운로드
                </a>
                <button
                  onClick={() => navigator.clipboard.writeText(generatedImage)}
                  className="flex items-center justify-center px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-xl 
                           transition-all duration-300 hover:scale-105 font-medium shadow-md"
                >
                  <span className="text-lg mr-2">📋</span>
                  이미지 URL 복사
                </button>
              </div>
            </div>
          )}

          {result && !generatedImage && (
            <div className="bg-gray-50 rounded-2xl border border-gray-200 p-8">
              <h3 className="text-xl font-semibold mb-4 text-gray-900 flex items-center">
                <span className="text-2xl mr-3">🤖</span>
                AI 응답
              </h3>
              <p className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                {result}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
