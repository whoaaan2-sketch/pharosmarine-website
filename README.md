# pharosmarine-website

파로스마린 제품 홍보용 반응형 Next.js 웹사이트입니다. App Router, TypeScript, React, Tailwind CSS v4 기반이며 밝은 해양 에디토리얼 콘셉트를 사용합니다. 새 DESIGN.md의 시각 원칙을 참조하여 하늘색·크림 히어로, 잉크색 타이포그래피, 하드 에지 제품 패널, 제한적인 브랜드 네이비 및 하늘색 포인트 및 미드나이트 기술 섹션으로 구성했습니다.

## 개발 시작

    npm install
    npm run dev

기본 포트는 3000입니다. 프로덕션 빌드: npm run build / npm start.

## 구성

- app/marine-site.tsx: 반응형 메인 페이지, 제품 상세 선택, 모바일 메뉴, 기술 및 글로벌 사업 콘텐츠
- app/globals.css: Tailwind 테마와 커스텀 디자인 시스템
- app/(default)/layout.tsx 및 app/[locale]/layout.tsx: 메타데이터 및 전역 레이아웃
- public/images/: 파로스마린 공식 사이트 제품 및 기술 이미지

## 자료 출처

- https://pharosmarine.kr/ (제품 정보 및 이미지)
- https://pier71.sg/startup/pharos-marine-inc/
- https://kicdc.org/en/sub/program/summit.php
- https://busan.fnnews.com/news/202607221509179029
- https://ttud.com.vn/ (껀터 CASTA 협력 자료)

공개 전 제품 사양·사업 단계 및 이미지 사용 허가를 확인하세요. 문의는 공식 회사 이메일 연결 방식이며 별도 서버나 메일 전송 서비스는 없습니다.

공식 로고: public/images/pharos-logo.png (파로스마린 공식 홈페이지 헤더 원본 PNG).

수소 선외기 전체 렌더링: 파로스마린 초기 공식 제품 소개 페이지(https://pharos.imweb.me/), 원본 https://cdn.imweb.me/thumbnail/20230302/df2a3beaa4701.png — 초기 프로토타입 디자인 이미지.


## Multilingual pages / 다국어 페이지

The site supports Korean, English and Vietnamese with independent chapter pages.

- Home: /ko, /en, /vi (the root defaults to Korean).
- Chapters: products, technology, projects, about, contact.
- Example: /en/products or /vi/products. The language selector keeps the current chapter.
- Translation dictionary: app/i18n.ts. Product content, images and animation are shared through app/marine-site.tsx.
- Build: npm run build. Start: npm run start. Route smoke test (while the server is running): npm run test:routes.

## 2026 product data and marine assistant

The product catalogue and 2026 company profile supplied by the project owner are summarized in app/catalog-content.ts. Product prices are indicative; preliminary models and planned projects are labelled. Internal IR fundraising and unpublished business details are not included. The source files themselves are not published.

The sidebar and assistant are available on all localized pages. Catalogue Q&A works without a key (local search, not a generative model). To enable optional generative AI, configure the following *server-side* environment variables in the hosting environment or Codespaces secrets and restart the server: PHAROS_AI_ENABLED=true, OPENAI_API_KEY, and optionally PHAROS_AI_MODEL. Never put the key in client code or commit it. AI is disabled by default; requests may be billable if enabled. Configure shared rate limiting and provider spending limits before public rollout. If the model fails, the local catalogue answer is used. The assistant is not an engineering guarantee or formal quotation.

Assistant checks: run npm run test:assistant with the server running. The smoke test exercises all three languages, follow-up model references, unsupported questions, and input validation.
