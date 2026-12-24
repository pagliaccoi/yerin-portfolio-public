import { DetailNavigation } from "../components/Layout";

// Figma Page master: 372:29447
function ResumeIntroSection() {
  return (
    <section className={"resume-intro section-pad"}>
      <div className={"container"}>
        <h1>{"박예린 / YERIN PARK"}</h1>
        <p className={"resume-role"}>{"UX/UI Web & App Planner"}</p>
        <p>
          {
            "\n            학력·교육·자격증·수상 이력을 정리했습니다. 연락처와 실제 이력서 PDF는 확인 후 연결합니다.\n          "
          }
        </p>
      </div>
    </section>
  );
}

function ResumeDetailsSection() {
  return (
    <section className={"resume-details section-pad"}>
      <div className={"container"}>
        <h2>{"About Me"}</h2>
        <div className={"resume-grid"}>
          <div>
            <h3>{"Education"}</h3>
            <ul>
              <li>
                {
                  "\n                  이젠아카데미DX교육센터 강남 UXUI디자인 웹 프론트엔드개발\n                  부트캠프(생성형AI 활용/피그마) 9회차 수료\n                "
                }
              </li>
              <li>{"단국대학교 문예창작과(4년제) 졸업"}</li>
            </ul>
            <h3>{"Certifications"}</h3>
            <ul>
              <li>{"chat GPT 전문가 1급"}</li>
              <li>{"유품정리사 1급"}</li>
              <li>{"정리수납전문가 1급"}</li>
              <li>{"글쓰기 지도사 1급"}</li>
            </ul>
          </div>
          <div>
            <h3 className={"resume-intent"}>
              {"경험을 번역하고, 언어를 통역합니다."}
            </h3>
            <p>
              {
                "\n                사용자의 경험에 담긴 의미를 작업자가 이해하고 구현할 수 있는\n                형태로 옮깁니다. 서로 다른 전문성을 가진 사람들이 같은 목표를\n                향할 수 있도록, 그 사이의 언어를 연결하고자 합니다.\n              "
              }
            </p>
            <p className={"eyebrow resume-tools"}>{"WORKING TOOLS"}</p>
            <p>{"Figma · UX/UI 기획 · HTML/CSS · JavaScript · React"}</p>
            <section
              className={"resume-awards-group"}
              aria-labelledby={"resume-awards-title"}
            >
              <h3 id={"resume-awards-title"}>{"Awards"}</h3>
              <div className={"resume-awards"}>
                <strong className={"award-grade"}>{"최우수상"}</strong>
                <p>
                  {"UXUI디자인 웹 프론트엔드개발 부트캠프"}
                  <br className={"desktop-break"} />
                  {
                    "\n                    (생성형AI 활용/피그마) 9회차 과정의 1차 프로젝트"
                  }
                  <br />
                  <time dateTime={"2026-11-23"}>{"2026.11.23"}</time>
                  {" · 이젠아카데미DX교육센터\n                  "}
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}

function ResumeContactSection() {
  return (
    <section className={"resume-contact section-pad"}>
      <div className={"container"}>
        <h2>{"Contact"}</h2>
        <h3>{"함께 더 나은 경험을 만들어가고 싶습니다."}</h3>
        <a href={"../index.html#work"}>
          {"프로젝트와 경력은 Work와 Resume에서 확인할 수 있습니다."}
        </a>
      </div>
    </section>
  );
}

export default function ResumePage() {
  return (
    <>
      <DetailNavigation className={"detail-nav"} aria-label={"이력 이동"}>
        <div className={"container"}>
          <a href={"../index.html"}>{"← 포트폴리오로 돌아가기"}</a>
          <span>{"Resume"}</span>
        </div>
      </DetailNavigation>
      <main id={"content"} tabIndex={-1}>
        <ResumeIntroSection />
        <ResumeDetailsSection />
        <ResumeContactSection />
      </main>
      <DetailNavigation className={"detail-nav"}>
        <div className={"container"}>
          <a href={"../index.html"}>{"← 포트폴리오로 돌아가기"}</a>
        </div>
      </DetailNavigation>
    </>
  );
}
