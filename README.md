# 박예린 UX/UI 포트폴리오 | Charcoal Green

사용자의 경험을 요구사항, 서비스 정책, 화면 구조로 구체화하고 디자인과 구현을 연결하는 UX/UI Web & App Planner 박예린의 웹 포트폴리오입니다.

**홈페이지:** [YERIN PARK Portfolio](https://pagliaccoi.github.io/yerin-portfolio-public/)

## 페이지 구성

| 페이지 | 내용 |
| --- | --- |
| Home | 소개, 팀 프로젝트, About, Skill, 개인 프로젝트와 Contact |
| Razer | 제품 탐색·체험·구매 흐름, 서비스 정책 및 디자인 시스템 |
| Coupang Play | 작품 상세·회차 리뷰, 고객지원·약관·정책 |
| BALENCIAGA | 브랜드 탐색, 고객서비스 및 Footer 시안 |
| Tarot Archive | 개인 웹앱의 서비스 기획, 디자인 시스템, 데이터·개발·버전 관리 |
| Service Planning | 운영/CX, SaaS 및 QA 관점의 후속 기획 |
| Resume | 교육, 수상, 자격증 및 기획 역량 |
| Design System | 컬러, 타이포그래피, 레이아웃·간격, 컴포넌트, 접근성 및 디자인·개발 연결 기준 |

## 기술 스택 및 디자인

- React + TypeScript로 구성된 멀티페이지 정적 웹사이트입니다. React 기반 페이지·섹션·공통 컴포넌트를 빌드하여 HTML을 미리 렌더링하고, 브라우저에서 인터랙션을 활성화합니다.
- 메인 컬러는 Charcoal Green (#58705E)이며 Pretendard를 기본 글꼴로 사용합니다. 브랜드 및 프로젝트 고유 표현은 해당 화면에 적용합니다.
- 1920px 데스크톱 기준 12열 그리드, 좌우 144px 여백, 24px 거터를 사용하며 태블릿·모바일에서 유연하게 재배치됩니다.
- Figma의 디자인 시스템을 기준으로 공통 헤더, 푸터, 버튼, 프로젝트 카드, 링크, 기여도 및 기술 아이콘을 구성합니다.
- 공통 메뉴와 프로젝트 간 이동, 키보드 초점, 이미지 확대 및 반응형 레이아웃을 지원합니다. 기여도는 자기평가 및 개인 업무 구성비이며 실제 작업 시간을 측정한 수치가 아닙니다.

## 실행 방법

Node.js와 npm이 설치된 환경에서 저장소를 내려받아 VS Code로 엽니다.

```bash
npm ci
npm run dev
```

브라우저에서 http://localhost:5500/ 에 접속합니다. 개발 서버는 TSX 및 CSS 수정 시 페이지를 다시 생성합니다.

```bash
npm run typecheck
npm run build
```

빌드된 HTML과 브라우저 번들을 GitHub Pages의 main 브랜치에 함께 관리합니다. 생성된 HTML 대신 src의 TSX 파일을 수정합니다. 빌드된 페이지는 JavaScript 없이도 주요 내용을 읽을 수 있습니다.

## 파일 구조

```text
yerin-portfolio-public/
├── index.html                 # 생성된 메인 페이지
├── pages/                     # 생성된 서브 페이지
│   ├── resume.html
│   ├── design-system.html
│   └── projects/              # 프로젝트 상세 페이지
├── src/
│   ├── App.tsx                # 공통 페이지 셸
│   ├── client.tsx             # 브라우저 진입점
│   ├── render.tsx             # 정적 HTML 렌더링
│   ├── page-data.ts           # 페이지 경로와 Figma 마스터 매핑
│   ├── components/
│   │   ├── layout/            # 헤더·푸터·내비게이션
│   │   ├── ui/                # 제목·스킬·수상·도구 등 공통 UI
│   │   └── projects/          # 프로젝트 카드·상세 섹션·이미지 확대
│   └── pages/
│       └── projects/          # 프로젝트별 React 페이지
├── assets/
│   ├── fonts/                # 글꼴 및 라이선스
│   ├── icons/                # 공용 기술·기능 아이콘
│   ├── shared/               # 공용 시각 리소스
│   ├── projects/             # 프로젝트별 이미지·원본 자료
│   └── archive/              # 현재 화면에서 사용하지 않는 보존 자료
├── css/
│   ├── shared/               # 공통 디자인 토큰·스타일·레이아웃
│   ├── pages/                # 디자인 시스템 페이지 스타일
│   └── projects/             # 프로젝트 원본 자료 스타일
├── js/portfolio.js           # 빌드된 React 번들
├── scripts/                  # 빌드·개발 서버
├── package.json
└── tsconfig.json
```

공통 디자인 규칙은 CSS와 React 컴포넌트로 관리합니다. Figma 페이지 마스터와 웹 경로의 대응은 src/page-data.ts에 기록되어 있습니다. 프로젝트 상세의 원본 자료 노드 ID를 유지하여 Figma에서 해당 요소를 확인할 수 있습니다.

## 자료 사용 안내

브랜드와 팀 프로젝트 자료는 프로젝트 경험을 설명하기 위한 것이며 각 자료의 권리는 해당 권리자에게 있습니다. 글꼴 라이선스는 `assets/fonts/`에 포함되어 있습니다.
