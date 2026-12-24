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

- HTML5, CSS3, JavaScript로 구성된 정적 웹사이트입니다. 별도의 프레임워크 설치나 빌드가 필요하지 않습니다.
- 메인 컬러는 Charcoal Green (#58705E)이며 Pretendard를 기본 글꼴로 사용합니다. 브랜드 및 프로젝트 고유 표현은 해당 화면에 적용합니다.
- 1920px 데스크톱 기준 12열 그리드, 좌우 144px 여백, 24px 거터를 사용하며 태블릿·모바일에서 유연하게 재배치됩니다.
- Figma의 디자인 시스템을 기준으로 공통 헤더, 푸터, 버튼, 프로젝트 카드, 링크, 기여도 및 기술 아이콘을 구성합니다.
- 공통 메뉴와 프로젝트 간 이동, 키보드 초점, 이미지 확대 및 반응형 레이아웃을 지원합니다. 기여도는 자기평가 및 개인 업무 구성비이며 실제 작업 시간을 측정한 수치가 아닙니다.

## 실행 방법

저장소를 내려받아 VS Code에서 폴더 또는 `YERIN-Portfolio.code-workspace`를 엽니다. `index.html`을 Live Server로 열거나 Python이 설치된 환경에서 다음 명령어를 실행합니다.

```powershell
python -m http.server 5500
```

브라우저에서 `http://localhost:5500/`에 접속합니다. GitHub Pages는 `main` 브랜치의 정적 파일을 배포합니다.

## 파일 구조

```text
yerin-portfolio-public/
├── index.html
├── resume.html
├── design-system.html
├── projects/
│   ├── razer.html
│   ├── coupang-play.html
│   ├── balenciaga.html
│   ├── tarot-archive.html
│   └── service-planning.html
├── css/
│   ├── style.css
│   ├── detail-sync.css
│   ├── design-system.css
│   └── figma-evidence.css
├── js/script.js
├── assets/
├── .vscode/
└── YERIN-Portfolio.code-workspace
```

공통 스타일과 반응형 규칙은 `css/style.css`와 `css/detail-sync.css`에서 관리하고, 디자인 시스템 페이지는 `css/design-system.css`를 사용합니다. 프로젝트 상세의 원본 레이아웃은 `css/figma-evidence.css` 및 각 HTML에 구성되어 있습니다.

## 자료 사용 안내

브랜드와 팀 프로젝트 자료는 프로젝트 경험을 설명하기 위한 것이며 각 자료의 권리는 해당 권리자에게 있습니다. 글꼴 라이선스는 `assets/fonts/`에 포함되어 있습니다.
