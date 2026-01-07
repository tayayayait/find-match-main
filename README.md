# Find Match

Find Match는 키워드 기반 검색과 실시간 피드백을 결합해 학생과 기업을 연결하는 매칭 플랫폼입니다. 학생은 자신이 선호하는 역량이나 관심사를 등록할 수 있고, 기업은 요구 조건에 맞는 인재를 빠르게 찾아 제안을 보낼 수 있습니다. 관리자 화면에서는 회원/키워드/요청을 전체적으로 모니터링하고 제어할 수 있습니다.

## 기술 스택

- Vite + React + TypeScript(SWC) + React Router
- TanStack Query + react-hook-form + zod
- Tailwind CSS + shadcn/ui + Sonner + Lucide Icons
- Charts/visualization : Recharts

## 프로젝트 구조

- `src/pages`: Landing, Login, Signup, 기업 목록, 학생 검색, 관리 화면 등 주요 라우트
- `src/components`: 버튼, 칩, 입력 등 재사용 UI 컴포넌트
- `src/context/AuthContext.tsx`: 인증 상태 및 토큰 관리
- `src/routes/RequireRole.tsx`: 역할 기반 페이지 접근 제어

## 환경 변수

- `VITE_APP_NAME` (기본: `매칭플랫폼`): UI에 표시할 애플리케이션 이름
- `VITE_ADMIN_EMAIL` (기본: `admin@example.com`): 관리자 연락처, 이메일 알림 등의 기본값

환경 변수는 `.env` 또는 배포 환경 설정(Vercel/Netlify)에서 `VITE_` 접두사를 포함해 정의해야 브라우저 코드에 노출됩니다.

## 개발/배포

```bash
npm install
npm run dev        # 로컬에서 Vite 개발 서버 실행
npm run build      # production 빌드 생성
npm run preview    # 빌드된 결과물을 로컬에서 확인
```

빌드 결과물은 정적 호스팅 서비스(예: Vercel, Netlify, Cloudflare Pages)에 업로드하면 됩니다. 환경 변수는 해당 플랫폼의 대시보드에서 `VITE_APP_NAME`, `VITE_ADMIN_EMAIL`으로 설정하십시오.
