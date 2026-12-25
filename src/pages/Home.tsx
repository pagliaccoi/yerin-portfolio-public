import { SiteFooter } from "../components/layout/SiteLayout";
import { SectionHeading, SkillCard, CredentialGroup } from "../components/ui/Content";
import { ProjectCard, ProjectMeta, MoreCard } from "../components/projects/ProjectCards";

// Figma Page master: 365:28245
function HomeSection() {
  return (
    <section id={"home"} className={"hero"} tabIndex={-1}>
      <div className={"container hero-inner"}>
        <div className={"hero-copy"}>
          <p className={"hero-role"}>{"UX/UI Web & App Planner"}</p>
          <p className={"hero-catch"}>
            {
              "\n              사용자의 경험을 번역하고, 작업자의 언어를 통역하는\n            "
            }
          </p>
          <h1>
            {"UX/UI WEB·APP 기획자"}
            <br />
            {"박예린입니다."}
          </h1>
          <p className={"hero-description"}>
            {
              "\n              사용자의 문제를 요구사항과 정책으로 구체화하고, 화면과 구현을\n              연결합니다."
            }
            <br />
            {
              "기획 의도와 실제 동작을 비교하여 확인할 수 있는\n              결과를 만듭니다.\n            "
            }
          </p>
        </div>
        <div className={"hero-symbol"} aria-hidden={"true"}>
          <img
            className={"circle circle-1"}
            src={"assets/shared/d170604e1421d57f.svg"}
            alt={""}
            width={"300"}
            height={"300"}
          />
          <img
            className={"circle circle-2"}
            src={"assets/shared/831ca220e4262d78.svg"}
            alt={""}
            width={"300"}
            height={"300"}
          />
          <img
            className={"circle circle-3"}
            src={"assets/shared/b0bb22868728097b.svg"}
            alt={""}
            width={"300"}
            height={"300"}
          />
        </div>
      </div>
    </section>
  );
}

function WorkSection() {
  return (
    <section id={"work"} className={"work-section section-pad"}>
      <div className={"container"}>
        <div className={"work-heading"}>
          <div>
            <p className={"eyebrow"}>{"PORTFOLIO / 2026"}</p>
            <h2>{"Work"}</h2>
            <p className={"work-lead"}>
              {
                "\n                문제 정의, 서비스 정책, 화면 설계, 구현 검증으로 이어지는 3개의\n                팀 프로젝트입니다.\n              "
              }
            </p>
          </div>
          <p className={"work-year"}>{"2026 / 3 PROJECTS"}</p>
        </div>
        <div className={"work-grid"}>
          <ProjectCard
            className={"work-card work-card-razer"}
            href={"pages/projects/razer.html"}
          >
            <div className={"razer-art"}>
              <p className={"razer-kicker"}>{"RAZER / 2026"}</p>
              <h3>
                {"제품 체험에서"}
                <br />
                {"구매 확신으로."}
              </h3>
              <div className={"razer-figures"}>
                <figure>
                  <img
                    src={"assets/projects/razer/9f0ef6d55ffa009e.png"}
                    alt={"레이저 팀 최종 INDEX 화면"}
                    width={"576"}
                    height={"325"}
                  />
                  <figcaption>{"01 / 팀 최종 INDEX"}</figcaption>
                </figure>
                <figure>
                  <img
                    src={"assets/projects/razer/877ea70f1b5ddc53.png"}
                    alt={"포차코 태블릿 편집기 시안"}
                    width={"576"}
                    height={"325"}
                    loading={"lazy"}
                  />
                  <figcaption>{"02 / 포차코 태블릿 편집기"}</figcaption>
                </figure>
              </div>
            </div>
            <ProjectMeta
              period={<>{"UX/UI RENEWAL PROJECT / 2026.11.16 - 2026.12.14"}</>}
              heading={<>{"Razer"}</>}
              description={
                <>{"기획 및 컴포넌트 관리 · 구매 탐색·체험·옵션 확인"}</>
              }
            />
          </ProjectCard>
          <div className={"work-stack"}>
            <ProjectCard
              className={"work-card"}
              href={"pages/projects/coupang-play.html"}
            >
              <div className={"project-preview"}>
                <img
                  src={"assets/projects/coupang-play/coupang-preview.png"}
                  alt={"쿠팡플레이 팀 작업 최종 메인 화면"}
                  width={"666"}
                  height={"375"}
                  loading={"lazy"}
                />
              </div>
              <ProjectMeta
                period={
                  <>{"UX/UI RENEWAL PROJECT / 2026.09.21 - 2026.11.16"}</>
                }
                heading={<>{"Coupang Play"}</>}
                description={
                  <>{"작품 상세·회차 리뷰 · 고객센터 · 약관 및 정책 관리"}</>
                }
              />
            </ProjectCard>
            <ProjectCard
              className={"work-card"}
              href={"pages/projects/balenciaga.html"}
            >
              <div className={"project-preview"}>
                <img
                  src={"assets/projects/balenciaga/balenciaga-preview.png"}
                  alt={"발렌시아가 팀 작업 브랜드 캠페인 화면"}
                  width={"666"}
                  height={"375"}
                  loading={"lazy"}
                />
              </div>
              <ProjectMeta
                period={
                  <>{"UX/UI RENEWAL PROJECT / 2026.07.07 - 2026.09.07"}</>
                }
                heading={<>{"BALENCIAGA"}</>}
                description={
                  <>{"첫 웹 프로젝트 · 브랜드 탐색 · 고객서비스 시안"}</>
                }
              />
            </ProjectCard>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section
      id={"about"}
      className={"about-section section-pad"}
      aria-labelledby={"about-title"}
    >
      <div className={"container editorial-about"}>
        <SectionHeading
          className={"section-heading editorial-heading"}
          eyebrowProps={{ className: "eyebrow" }}
          eyebrow={<>{"ABOUT ME"}</>}
          titleProps={{ id: "about-title" }}
          heading={<>{"Yerin"}</>}
        />
        <div className={"about-grid editorial-grid"}>
          <div className={"editorial-profile"}>
            <div className={"profile-identity"}>
              <h3>{"박예린"}</h3>
              <p>{"UX/UI 기획자"}</p>
            </div>
            <p className={"profile-statement"}>
              {"경험을 번역하고,"}
              <br />
              {"서로의 언어를 잇습니다."}
            </p>
            <p className={"profile-philosophy"}>
              {"문예창작을 전공하며 길러온 관찰력과 글쓰기 역량을 바탕으로"}
              <br className={"desktop-break"} />
              {" 사용자 경험의 의미를 찾고,"}
              <br className={"desktop-break"} />
              {" 팀이 함께 이해하고 구현할 수 있는 형태로 옮깁니다."}
            </p>
          </div>
          <div className={"about-credentials"}>
            <CredentialGroup
              className={"credential-group"}
              title={<>{"Education"}</>}
            >
              <p>{"단국대학교 문예창작과 졸업"}</p>
              <p>
                {"이젠아카데미DX교육센터"}
                <br />
                {"UX/UI 디자인·웹 프론트엔드 개발 부트캠프 수료"}
              </p>
            </CredentialGroup>
            <CredentialGroup
              className={"credential-group award-group"}
              title={<>{"Awards"}</>}
            >
              <p className={"award-grade"}>{"최우수상"}</p>
              <p>
                {"UXUI디자인 웹 프론트엔드개발 부트캠프"}
                <br className={"desktop-break"} />
                {" (생성형AI 활용/피그마) 9회차 과정의 1차 프로젝트"}
              </p>
              <div className={"award-meta"}>
                <span>{"이젠아카데미DX교육센터"}</span>
                <time dateTime={"2026-11-23"}>{"2026.11.23"}</time>
              </div>
            </CredentialGroup>
            <CredentialGroup
              className={"credential-group"}
              title={<>{"Certifications"}</>}
            >
              <ul className={"certification-list"}>
                <li>{"chat GPT 전문가 1급"}</li>
                <li>{"정리수납전문가 1급"}</li>
                <li>{"유품정리사 1급"}</li>
                <li>{"글쓰기 지도사 1급"}</li>
              </ul>
            </CredentialGroup>
          </div>
        </div>
        <div className={"core-strengths"}>
          <h3 className={"eyebrow"}>{"CORE STRENGTHS"}</h3>
          <ul className={"strength-grid"}>
            <li>
              <strong>{"OBSERVE"}</strong>
              <span>{"사용자 관찰"}</span>
            </li>
            <li>
              <strong>{"CONNECT"}</strong>
              <span>{"경험 연결"}</span>
            </li>
            <li>
              <strong>{"DESIGN"}</strong>
              <span>{"화면 설계"}</span>
            </li>
            <li>
              <strong>{"DEVELOP"}</strong>
              <span>{"웹 구현"}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function SkillSection() {
  return (
    <section
      id={"skill"}
      className={"skill-section section-pad"}
      aria-labelledby={"skill-title"}
    >
      <div className={"container"}>
        <SectionHeading
          className={"section-heading editorial-heading"}
          eyebrowProps={{ className: "eyebrow" }}
          eyebrow={<>{"CORE COMPETENCIES"}</>}
          titleProps={{ id: "skill-title" }}
          heading={<>{"Skill"}</>}
        />
        <div className={"skill-grid"}>
          <SkillCard
            title={<>{"UI 디자인"}</>}
            description={<>{"시각적 구조화와 인터페이스 설계"}</>}
            tools={<>{"Figma"}</>}
            methods={[
              <>
                {"시각적 구조화 · 디자인 시스템"}
                <br />
                {"Auto Layout · Component 관리"}
                <br />
                {"프로토타입 · 반응형 UI"}
              </>,
            ]}
          />
          <SkillCard
            title={<>{"UX/UI 기획"}</>}
            description={<>{"문제 정의 · 서비스 흐름 · 화면 설계"}</>}
            tools={<>{"Figma · Notion · Google Docs"}</>}
            methods={[
              <>
                {"UX Research · User Flow · Wireframe"}
                <br />
                {"IA · Benchmarking"}
                <br />
                {"문제 정의 · 사용성 검수 · 서비스 기획"}
              </>,
            ]}
          />
          <SkillCard
            title={<>{"협업 및 구현 이해"}</>}
            description={<>{"디자인의 실제 웹 구현과 협업"}</>}
            tools={<>{"VS Code · Git · GitHub · Vercel"}</>}
            methods={[
              <>
                {"HTML · CSS · JavaScript"}
                <br />
                {"React · TypeScript"}
              </>,
              <>{"웹 표준 · 접근성 빌드 · 배포 · 버전 관리"}</>,
            ]}
          />
          <SkillCard
            title={<>{"문서화 및 AI 활용"}</>}
            description={<>{"기획 문서화와 AI 협업"}</>}
            tools={
              <>
                {"Notion · Google Docs"}
                <br />
                {"ChatGPT · Claude"}
              </>
            }
            methods={[
              <>
                {"AI 협업 · 산출물 관리"}
                <br />
                {"요구사항 명세 · 정책 문서"}
                <br />
                {"회의록 · 개발 전달"}
              </>,
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function PersonalSection() {
  return (
    <section className={"more-section"} id={"personal"}>
      <div className={"container"}>
        <SectionHeading
          className={"section-heading"}
          eyebrowProps={{ className: "eyebrow" }}
          eyebrow={<>{"MORE WORK / PLANNING"}</>}
          titleProps={{}}
          heading={<>{"개인 프로젝트와 기획 역량 확장"}</>}
        />
        <div className={"more-grid"}>
          <MoreCard
            href={"pages/projects/tarot-archive.html"}
            heading={<>{"Tarot Archive "}</>}
            description={
              <>{"개인 웹앱 · 서비스 기획 · 데이터 및 인터랙션 설계"}</>
            }
          />
          <MoreCard
            href={"pages/projects/service-planning.html"}
            heading={<>{"\n                Service Planning / B-Track "}</>}
            description={<>{"SaaS · 운영/CX · QA 및 후속 기획"}</>}
          />
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className={"contact-section section-pad"} id={"contact"}>
      <div className={"container"}>
        <p className={"eyebrow"}>{"CONTACT"}</p>
        <h2>
          {"Let’s create"}
          <br />
          {"meaningful experiences."}
        </h2>
        <p>
          {
            "\n            사용자의 경험을 이해하고, 팀이 함께 구현할 수 있는 해결책으로\n            연결하겠습니다.\n          "
          }
        </p>
        <div className={"contact-actions"}>
          <a href={"pages/resume.html"} className={"outline-button"}>
            {"Resume 보기"}
          </a>
          <a href={"#work"} className={"outline-button"}>
            {"프로젝트 보기"}
          </a>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <main>
        <HomeSection />
        <WorkSection />
        <AboutSection />
        <SkillSection />
        <PersonalSection />
        <ContactSection />
      </main>
      <SiteFooter
        href={"#home"}
        message={
          "삶의 공백에도 의미가 있듯이, 작은 여백에도 깊이가 담기도록 노력합니다."
        }
      />
    </>
  );
}
