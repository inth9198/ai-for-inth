# Google Gemini AI React App

React + TypeScript + Vite + pnpm + Google Gemini AI를 사용한 데모 애플리케이션입니다.

## 🚀 기술 스택

- **React** - UI 라이브러리
- **TypeScript** - 타입 안전성
- **Vite** - 빠른 빌드 도구
- **pnpm** - 효율적인 패키지 매니저
- **Tailwind CSS** - 유틸리티 우선 CSS 프레임워크
- **Google Gemini AI** - 텍스트 생성 및 이미지 분석

## ⚡ 빠른 시작

### 1. 의존성 설치

```bash
pnpm install
```

### 2. 환경 변수 설정

1. `.env` 파일을 열어주세요
2. [Google AI Studio](https://makersuite.google.com/app/apikey)에서 API 키를 발급받으세요
3. 다음과 같이 API 키를 설정하세요:

```env
VITE_GEMINI_API_KEY=your_actual_api_key_here
```

### 3. 개발 서버 실행

```bash
pnpm dev
```

브라우저에서 `http://localhost:5173`을 열어 애플리케이션을 확인하세요.

## 🎯 주요 기능

### 1. 텍스트 채팅

- Google Gemini AI와 실시간 채팅
- 다양한 질문과 요청 처리
- TypeScript로 타입 안전성 보장

### 2. 이미지 분석

- 이미지 업로드 및 AI 분석
- 사용자 정의 프롬프트 지원
- 다양한 이미지 포맷 지원

## 📂 프로젝트 구조

```
src/
├── components/
│   ├── GeminiChat.tsx      # 텍스트 채팅 컴포넌트
│   └── ImageAnalyzer.tsx   # 이미지 분석 컴포넌트
├── lib/
│   └── gemini.ts          # Gemini AI API 래퍼
├── App.tsx                # 메인 애플리케이션
├── main.tsx              # 애플리케이션 진입점
└── index.css             # 글로벌 스타일
```

## 🔧 사용 가능한 스크립트

```bash
# 개발 서버 시작
pnpm dev

# 프로덕션 빌드
pnpm build

# 빌드 결과 미리보기
pnpm preview

# 린터 실행
pnpm lint
```

## 📝 사용법

1. **API 키 설정**: Google AI Studio에서 발급받은 API 키를 `.env` 파일에 설정
2. **텍스트 채팅**: "Text Chat" 탭에서 AI와 대화
3. **이미지 분석**: "Image Analysis" 탭에서 이미지를 업로드하고 분석 요청

## ⚠️ 주의사항

- Google Gemini API 키가 필요합니다
- API 사용량에 따라 요금이 부과될 수 있습니다
- `.env` 파일은 버전 관리에 포함되지 않도록 주의하세요

## 🤝 기여하기

1. 이 저장소를 포크하세요
2. 기능 브랜치를 생성하세요 (`git checkout -b feature/새기능`)
3. 변경사항을 커밋하세요 (`git commit -am '새 기능 추가'`)
4. 브랜치에 푸시하세요 (`git push origin feature/새기능`)
5. Pull Request를 생성하세요

---

🎉 즐거운 개발 되세요!
