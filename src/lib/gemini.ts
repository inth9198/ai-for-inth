import { GoogleGenerativeAI } from '@google/generative-ai';

// API 키를 환경 변수에서 가져옵니다
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  throw new Error(
    'VITE_GEMINI_API_KEY is not defined in environment variables'
  );
}

// GoogleGenerativeAI 인스턴스 생성
const genAI = new GoogleGenerativeAI(API_KEY);

// 나노바나나 - Gemini 2.5 Flash Image Preview (실제 이미지 생성 모델)
// 결제 문제 시 gemini-1.5-flash로 임시 변경 가능 (텍스트 분석만)
export const visionModel = genAI.getGenerativeModel({
  model: 'gemini-2.5-flash-image-preview',
});

// 텍스트 생성 함수 (visionModel 사용 - 멀티모달 지원)
export async function generateText(prompt: string): Promise<string> {
  try {
    const result = await visionModel.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error generating text:', error);
    throw error;
  }
}

// 이미지 분석 함수
export async function analyzeImage(
  prompt: string,
  imageFile: File
): Promise<string> {
  try {
    // 이미지를 base64로 변환
    const imageBase64 = await fileToGenerativePart(imageFile);

    const result = await visionModel.generateContent([prompt, imageBase64]);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error analyzing image:', error);
    throw error;
  }
}

// 나노바나나를 이용한 실제 벽지 적용 이미지 생성 함수
export async function generateWallpaperImage(
  prompt: string,
  roomFile: File,
  wallpaperFile: File
): Promise<string> {
  try {
    // 방 이미지와 벽지 이미지를 base64로 변환
    const roomBase64 = await fileToGenerativePart(roomFile);
    const wallpaperBase64 = await fileToGenerativePart(wallpaperFile);

    // 이미지 생성을 위한 프롬프트 구성 (명확한 이미지 생성 요청)
    const imageGenerationPrompt = `Generate a new image that shows the room from the first image with the wallpaper pattern from the second image applied to the walls.

IMPORTANT: Please generate an actual image, not a text description.

Requirements:
1. Apply the exact wallpaper pattern, color, and texture to the room walls
2. Maintain the room's lighting and perspective
3. Keep all furniture and room structure exactly the same
4. Only change the wall covering to the new wallpaper
5. Make it photorealistic and high quality

Please create and return the actual image file.`;

    console.log('🎨 나노바나나로 이미지 생성 시작...');

    const result = await visionModel.generateContent([
      imageGenerationPrompt,
      roomBase64,
      wallpaperBase64,
    ]);

    const response = await result.response;
    console.log('📋 API 응답 전체 구조:', JSON.stringify(response, null, 2));

    // 공식 문서 방식으로 응답 처리
    if (response.candidates && response.candidates[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        console.log('🔍 파트 타입:', part);

        if (part.text) {
          console.log('📝 텍스트 응답:', part.text);
        } else if (part.inlineData) {
          console.log(
            '✅ 이미지 발견!',
            part.inlineData.mimeType || 'image/png'
          );
          const mimeType = part.inlineData.mimeType || 'image/png';
          return `data:${mimeType};base64,${part.inlineData.data}`;
        }
      }
    }

    // 이미지가 없으면 텍스트 설명 반환
    const textResponse = response.text();
    console.log('📝 대체 텍스트 응답:', textResponse);
    return textResponse;
  } catch (error) {
    console.error('❌ 이미지 생성 에러:', error);
    throw error;
  }
}

// 파일을 GenerativePart로 변환하는 헬퍼 함수
async function fileToGenerativePart(file: File) {
  const base64EncodedDataPromise = new Promise<string>(resolve => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      resolve(base64String);
    };
    reader.readAsDataURL(file);
  });

  return {
    inlineData: {
      data: await base64EncodedDataPromise,
      mimeType: file.type,
    },
  };
}
