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
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-100 to-indigo-100 rounded-full mb-4">
          <span className="text-2xl mr-2">🎨</span>
          <span className="text-lg font-bold text-purple-800">
            벽지 시뮬레이터
          </span>
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          AI 기반 실시간 벽지 적용
        </h2>
      </div>

      {/* Main Content Card */}
      <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
        <div className="p-8">
          {/* Status Banner */}
          <div className="mb-8 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl border border-green-200">
            <div className="flex items-center justify-center">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                </div>
                <div>
                  <p className="font-semibold text-green-800">AI 연결됨</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Selection Section */}
          <div className="space-y-6 mb-8">
            {/* Default Images Option */}
            <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useDefaultImages}
                  onChange={e => setUseDefaultImages(e.target.checked)}
                  className="w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
                <div>
                  <span className="text-lg font-semibold text-gray-800">
                    ✨ 샘플 이미지로 빠른 체험
                  </span>
                  <p className="text-sm text-gray-600 mt-1">
                    준비된 방과 벽지 이미지로 바로 테스트해보세요 (roomA.jpeg +
                    wallpaper2.jpeg)
                  </p>
                </div>
              </label>
            </div>

            {/* Custom Images Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Room Image Upload */}
              <div className="bg-white p-6 rounded-2xl border-2 border-dashed border-gray-200 hover:border-indigo-300 transition-colors">
                <div className="text-center">
                  <span className="text-3xl mb-2 block">🏠</span>
                  <label className="block text-lg font-semibold text-gray-800 mb-2">
                    방 이미지 업로드
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleRoomFileChange}
                    disabled={useDefaultImages}
                    className="block w-full text-sm text-gray-500
                             file:mr-4 file:py-3 file:px-6
                             file:rounded-full file:border-0
                             file:text-sm file:font-semibold
                             file:bg-indigo-50 file:text-indigo-700
                             hover:file:bg-indigo-100
                             disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                  {roomFile && (
                    <div className="mt-4">
                      <img
                        src={URL.createObjectURL(roomFile)}
                        alt="선택된 방 이미지"
                        className="w-full h-40 object-cover rounded-xl border shadow-md"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Wallpaper Image Upload */}
              <div className="bg-white p-6 rounded-2xl border-2 border-dashed border-gray-200 hover:border-purple-300 transition-colors">
                <div className="text-center">
                  <span className="text-3xl mb-2 block">🎨</span>
                  <label className="block text-lg font-semibold text-gray-800 mb-2">
                    벽지 이미지 업로드
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleWallpaperFileChange}
                    disabled={useDefaultImages}
                    className="block w-full text-sm text-gray-500
                             file:mr-4 file:py-3 file:px-6
                             file:rounded-full file:border-0
                             file:text-sm file:font-semibold
                             file:bg-purple-50 file:text-purple-700
                             hover:file:bg-purple-100
                             disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                  {wallpaperFile && (
                    <div className="mt-4">
                      <img
                        src={URL.createObjectURL(wallpaperFile)}
                        alt="선택된 벽지 이미지"
                        className="w-full h-40 object-cover rounded-xl border shadow-md"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Custom Prompt Section */}

          {/* Generate Button */}
          <button
            onClick={handleApplyWallpaper}
            disabled={
              loading || (!useDefaultImages && (!roomFile || !wallpaperFile))
            }
            className="w-full px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-lg rounded-2xl hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            {loading
              ? '벽지 적용 이미지를 생성 중...'
              : '🚀 벽지 적용 이미지 생성하기'}
          </button>

          {/* Results Section */}
          {(result || generatedImage) && (
            <div className="mt-8 space-y-6">
              {/* 디버깅용 상태 표시 */}
              <div className="p-2 bg-yellow-100 rounded text-xs">
                <p>
                  🔍 디버그: result={result ? '있음' : '없음'}, generatedImage=
                  {generatedImage ? '있음' : '없음'}
                </p>
              </div>
              {generatedImage && (
                <div className="p-6 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl border border-green-200">
                  <h3 className="text-xl font-semibold mb-4 text-gray-800 flex items-center">
                    벽지가 적용된 방
                  </h3>
                  <div className="flex justify-center mb-4">
                    <img
                      src={generatedImage}
                      alt="벽지가 적용된 방"
                      className="max-w-full h-auto rounded-xl border shadow-lg"
                      style={{ maxHeight: '600px' }}
                    />
                  </div>
                  <div className="flex gap-3 justify-center">
                    <a
                      href={generatedImage}
                      download="interior-house-wallpaper-result.png"
                      className="px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors font-medium"
                    >
                      📥 이미지 다운로드
                    </a>
                    <button
                      onClick={() =>
                        navigator.clipboard.writeText(generatedImage)
                      }
                      className="px-6 py-3 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-colors font-medium"
                    >
                      📋 이미지 URL 복사
                    </button>
                  </div>
                </div>
              )}

              {result && (
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200">
                  <h3 className="text-lg font-semibold mb-3 text-gray-800 flex items-center">
                    <span className="text-xl mr-2">🍌</span>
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
      </div>
    </div>
  );
}
