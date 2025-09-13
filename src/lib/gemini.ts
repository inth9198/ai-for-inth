import { GoogleGenerativeAI } from '@google/generative-ai';

// API 키를 환경 변수에서 가져옵니다
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  throw new Error('VITE_GEMINI_API_KEY is not defined in environment variables');
}

// GoogleGenerativeAI 인스턴스 생성
const genAI = new GoogleGenerativeAI(API_KEY);

// 모델 설정 (text generation용)
export const textModel = genAI.getGenerativeModel({ model: 'gemini-pro' });

// 이미지 관련 작업용 모델 (nano-banana AI 기능)
export const visionModel = genAI.getGenerativeModel({ model: 'gemini-pro-vision' });

// 텍스트 생성 함수
export async function generateText(prompt: string): Promise<string> {
  try {
    const result = await textModel.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error generating text:', error);
    throw error;
  }
}

// 이미지 분석 함수
export async function analyzeImage(prompt: string, imageFile: File): Promise<string> {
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

// 파일을 GenerativePart로 변환하는 헬퍼 함수
async function fileToGenerativePart(file: File) {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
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
