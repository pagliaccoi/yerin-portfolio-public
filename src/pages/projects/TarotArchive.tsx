import type { CSSProperties } from "react";
import { SiteFooter, DetailNavigation } from "../../components/layout/SiteLayout";
import { ToolStack } from "../../components/ui/Content";
import { RoleSummary } from "../../components/projects/ProjectCards";
import { CaseBoard, DesktopBoard, CaseHeading, ProjectMain, ReadingControls } from "../../components/projects/CaseStudy";
import { ImageDialog } from "../../components/projects/Evidence";

// Figma Page master: 365:28252
function CaseCoverSection() {
  return (
    <section className={"case-cover"}>
      <div className={"container"}>
        <div className={"cover-banner tarot"}>
          <div className={"cover-brand"}>
            <p>{"SELECTED PROJECT / 2026.12–진행 중"}</p>
            <strong>{"Tarot Archive"}</strong>
            <span>{"PERSONAL WEB APPLICATION"}</span>
            <ToolStack
              className={"tool-stack"}
              role={"group"}
              aria-label={"사용 도구"}
              tools={[
                { src: "../../assets/icons/c3ceb9cde8ff7756.svg", alt: "Figma" },
                { src: "../../assets/icons/afb3833ff4d30549.svg", alt: "HTML" },
                { src: "../../assets/icons/c0d9d7d94641becd.svg", alt: "CSS" },
                { src: "../../assets/icons/228e8f7a42d2f2e4.svg", alt: "JavaScript" },
                { src: "../../assets/icons/b64816df194edf66.svg", alt: "React" },
                { src: "../../assets/icons/2b7dbed7a3d466b0.svg", alt: "TypeScript" },
                { src: "../../assets/icons/643fbceb2fadca70.svg", alt: "ChatGPT" },
                { src: "../../assets/icons/9baf829cccd89f89.svg", alt: "Claude" },
              ]}
            />
          </div>
          <div className={"tarot-sample"}>
            <span>{"DESIGN SYSTEM / No. 02"}</span>
            <strong>{"공통 배열 컴포넌트"}</strong>
            <div className={"tarot-board"}>
              <i>{"1"}</i>
              <i>{"2"}</i>
              <i>{"3"}</i>
            </div>
            <span>{"377:648 카드 비율 · 공통 좌표 · 상태 표시"}</span>
            <small>{"실제 CSS·배열 기준의 설명용 견본 (캡처 아님)"}</small>
          </div>
        </div>
        <p className={"eyebrow case-category"}>
          {
            "\n            CASE STUDY / PERSONAL PROJECT / 2026.12 – 진행 중\n          "
          }
        </p>
        <h1 className={"case-headline"}>
          {
            "\n            데이터와 화면 규칙을 분리한 확장형 개인 웹앱\n          "
          }
        </h1>
        <p className={"case-objective"}>
          {
            "\n            개별 해설서의 구조와 탐색 흐름을 통합하고, 덱과 배열을 확장해도 기존\n            기록·URL·공통 규칙을 유지하도록 설계했습니다.\n          "
          }
        </p>
        <RoleSummary
          heading={
            <>{"서비스 기획 · 디자인 시스템 · AI 협업 개발 · 버전 관리"}</>
          }
        />
        <p className={"eyebrow"}>{"CONTRIBUTION / 개인 기획 · AI 협업"}</p>
        <div className={"contribution-grid"}>
          <aside className={"contribution-overall"}>
            <h3>{"개인 프로젝트 규모"}</h3>
            <strong className={"contribution-number"}>{"100%"}</strong>
            <b>{"스프레드 · 47개 배열 변형"}</b>
            <h4>{"담당 업무"}</h4>
            <ul>
              <li>{"덱 5종·판본 6개 / 카드 476장"}</li>
              <li>{"요구사항 정의·UI 규격·버전 관리"}</li>
              <li>{"AI와 협업하여 구현 및 검수"}</li>
            </ul>
          </aside>
          <div className={"contribution-breakdown"}>
            <h3>{"개인 담당 업무 / 기획 · 디자인 · 개발"}</h3>
            <div className={"role-row"}>
              <strong>{"기획"}</strong>
              <div>
                <p>{"요구사항 정의·정보구조·카드 데이터 규칙·예외·로드맵"}</p>
              </div>
            </div>
            <div className={"role-row"}>
              <strong>{"디자인"}</strong>
              <div>
                <p>{"CSS 토큰·카드 규격·상태·반응형·컴포넌트 기준"}</p>
              </div>
            </div>
            <div className={"role-row"}>
              <strong>{"개발"}</strong>
              <div>
                <p>{"React·TypeScript·Vite 전환 / AI 협업 구현·GitHub·QA"}</p>
              </div>
            </div>
            <small>{"구현은 AI 협업으로 진행했습니다."}</small>
          </div>
        </div>
        <div className={"deployment"}>
          <a
            href={"https://tarot-archive-nocturne.ypark400.chatgpt.site/"}
            target={"_blank"}
            rel={"noopener noreferrer"}
            className={"deploy-link"}
          >
            <img
              src={"../../assets/projects/tarot-archive/dfb855f5201847d3.svg"}
              alt={""}
              width={"30"}
              height={"30"}
            />
            <span>{"ChatGPT Sites"}</span>
            <img
              src={"../../assets/icons/c2756750de394538.svg"}
              alt={"새 탭"}
              width={"18"}
              height={"18"}
            />
          </a>
        </div>
      </div>
    </section>
  );
}

function CaseSection02() {
  return (
    <CaseBoard
      className={"case-board synced-board"}
      aria-label={"반복 구조와 분산된 데이터를 통합하는 방향을 선택"}
      data-board-height={"899"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "899",
            aspectRatio: "1920 / 899",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "899px" } as CSSProperties}
        >
          <div
            data-node-id={"85:19315"}
            data-name={"02 | Problem & decision · AS-IS / TO-BE"}
            className={
              "content-stretch flex flex-col items-start relative size-full"
            }
            style={
              {
                alignContent: "stretch",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                position: "relative",
                width: "100%",
                height: "100%",
              } as CSSProperties
            }
          >
            <div
              data-node-id={"149:50457"}
              data-name={"Content / 02 | Problem & decision · AS-IS / TO-BE"}
              className={
                "bg-[#100e16] h-[899px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "#100e16",
                  height: "899px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39413"}
                data-case-heading={"true"}
                className={
                  "[word-break:break-word] absolute h-[144px] left-[144px] not-italic top-[96px] w-[1632px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    height: "144px",
                    left: "144px",
                    fontStyle: "normal",
                    top: "96px",
                    width: "1632px",
                  } as CSSProperties
                }
                eyebrowProps={{
                  "data-node-id": "149:39414",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#e8cca1] text-[16px] top-0 w-[1420px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#e8cca1",
                    fontSize: "16px",
                    top: "0",
                    width: "1420px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 04 / TAROT ARCHIVE"}</>}
                titleProps={{
                  "data-node-id": "149:39417",
                  className:
                    "absolute figma-font-pretendard-bold leading-[60px] left-0 text-[#f8f1e9] text-[48px] top-[36px] w-[1632px] case-section-title",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "700",
                    lineHeight: "60px",
                    left: "0",
                    color: "#f8f1e9",
                    fontSize: "48px",
                    top: "36px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                heading={
                  <>{"반복 구조와 분산된 데이터를 통합하는 방향을 선택"}</>
                }
                leadProps={{
                  "data-node-id": "149:39418",
                  className:
                    "absolute figma-font-pretendard-regular leading-[30px] left-0 text-[#b8b2c0] text-[20px] top-[108px] w-[1632px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "30px",
                    left: "0",
                    color: "#b8b2c0",
                    fontSize: "20px",
                    top: "108px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                lead={
                  <>
                    {
                      "v24 소스 분석과 v25 전환 결정 · 문서화된 문제와 설계 변경을 연결"
                    }
                  </>
                }
              />
              <p
                data-node-id={"149:50458"}
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[144px] not-italic text-[#e8cca1] text-[24px] top-[288px] w-[804px] whitespace-pre-wrap"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "32px",
                    left: "144px",
                    fontStyle: "normal",
                    color: "#e8cca1",
                    fontSize: "24px",
                    top: "288px",
                    width: "804px",
                    whiteSpace: "pre-wrap",
                  } as CSSProperties
                }
              >
                {"AS-IS   /   v24"}
              </p>
              <p
                data-node-id={"149:50459"}
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[calc(50%+12px)] not-italic text-[#e8cca1] text-[24px] top-[288px] w-[804px] whitespace-pre-wrap"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "32px",
                    left: "calc(50% + 12px)",
                    fontStyle: "normal",
                    color: "#e8cca1",
                    fontSize: "24px",
                    top: "288px",
                    width: "804px",
                    whiteSpace: "pre-wrap",
                  } as CSSProperties
                }
              >
                {"TO-BE   /   v25 이후"}
              </p>
              <div
                data-node-id={"149:50460"}
                data-name={"AS-IS / 반복된 화면 관리"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[122px] left-[144px] not-italic rounded-[7px] top-[341px] w-[804px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "122px",
                    left: "144px",
                    fontStyle: "normal",
                    borderRadius: "7px",
                    top: "341px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50462"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[#f8f1e9] text-[24px] top-[24px] w-[756px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "24px",
                      width: "756px",
                    } as CSSProperties
                  }
                >
                  {"반복된 화면 관리"}
                </p>
                <p
                  data-node-id={"149:50463"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#b8b2c0] text-[20px] top-[68px] w-[756px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "68px",
                      width: "756px",
                    } as CSSProperties
                  }
                >
                  {"26종의 미리보기와 상세를 각각 작성하고 수정해야 했음."}
                </p>
              </div>
              <div
                data-node-id={"149:50464"}
                data-name={"TO-BE / 공통 배열 컴포넌트"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[122px] left-[calc(50%+12px)] not-italic rounded-[7px] top-[341px] w-[804px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "122px",
                    left: "calc(50% + 12px)",
                    fontStyle: "normal",
                    borderRadius: "7px",
                    top: "341px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50466"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[#f8f1e9] text-[24px] top-[24px] w-[756px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "24px",
                      width: "756px",
                    } as CSSProperties
                  }
                >
                  {"공통 배열 컴포넌트"}
                </p>
                <p
                  data-node-id={"149:50467"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#b8b2c0] text-[20px] top-[68px] w-[756px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "68px",
                      width: "756px",
                    } as CSSProperties
                  }
                >
                  {
                    "SpreadBoard와 공통 데이터 구조로 목록·상세의 좌표와 규격을 공유."
                  }
                </p>
              </div>
              <div
                data-node-id={"149:50468"}
                data-name={"AS-IS / 덱 데이터와 화면 혼재"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[122px] left-[144px] not-italic rounded-[7px] top-[511px] w-[804px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "122px",
                    left: "144px",
                    fontStyle: "normal",
                    borderRadius: "7px",
                    top: "511px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50470"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[#f8f1e9] text-[24px] top-[24px] w-[756px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "24px",
                      width: "756px",
                    } as CSSProperties
                  }
                >
                  {"덱 데이터와 화면 혼재"}
                </p>
                <p
                  data-node-id={"149:50471"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#b8b2c0] text-[20px] top-[68px] w-[756px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "68px",
                      width: "756px",
                    } as CSSProperties
                  }
                >
                  {
                    "HTML 8개 · JS/CSS 각 11개. 해설과 이미지 데이터가 파일에 포함."
                  }
                </p>
              </div>
              <div
                data-node-id={"149:50472"}
                data-name={"TO-BE / 데이터·UI 분리"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[122px] left-[calc(50%+12px)] not-italic rounded-[7px] top-[511px] w-[804px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "122px",
                    left: "calc(50% + 12px)",
                    fontStyle: "normal",
                    borderRadius: "7px",
                    top: "511px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50474"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[#f8f1e9] text-[24px] top-[24px] w-[756px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "24px",
                      width: "756px",
                    } as CSSProperties
                  }
                >
                  {"데이터·UI 분리"}
                </p>
                <p
                  data-node-id={"149:50475"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#b8b2c0] text-[20px] top-[68px] w-[756px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "68px",
                      width: "756px",
                    } as CSSProperties
                  }
                >
                  {
                    "cards.json / readings.json 및 templates, CSS 스타일 역할을 구분."
                  }
                </p>
              </div>
              <div
                data-node-id={"149:50476"}
                data-name={"AS-IS / 확장과 저장 호환성"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[122px] left-[144px] not-italic rounded-[7px] top-[681px] w-[804px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "122px",
                    left: "144px",
                    fontStyle: "normal",
                    borderRadius: "7px",
                    top: "681px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50478"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[#f8f1e9] text-[24px] top-[24px] w-[756px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "24px",
                      width: "756px",
                    } as CSSProperties
                  }
                >
                  {"확장과 저장 호환성"}
                </p>
                <p
                  data-node-id={"149:50479"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#b8b2c0] text-[20px] top-[68px] w-[756px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "68px",
                      width: "756px",
                    } as CSSProperties
                  }
                >
                  {
                    "새 덱·배열을 추가하면서 기존 저장 및 링크의 호환성이 중요해짐."
                  }
                </p>
              </div>
              <div
                data-node-id={"149:50480"}
                data-name={"TO-BE / 안정판 및 호환성 관리"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[122px] left-[calc(50%+12px)] not-italic rounded-[7px] top-[681px] w-[804px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "122px",
                    left: "calc(50% + 12px)",
                    fontStyle: "normal",
                    borderRadius: "7px",
                    top: "681px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50482"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[#f8f1e9] text-[24px] top-[24px] w-[756px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "24px",
                      width: "756px",
                    } as CSSProperties
                  }
                >
                  {"안정판 및 호환성 관리"}
                </p>
                <p
                  data-node-id={"149:50483"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#b8b2c0] text-[20px] top-[68px] w-[756px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "68px",
                      width: "756px",
                    } as CSSProperties
                  }
                >
                  {
                    "stable/v24 보존, 기존 저장 형식·URL 검증 및 게시 후 동기화."
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </DesktopBoard>
      <div
        className={"mobile-board"}
        style={{ "--reader-bg": "inherit" } as CSSProperties}
      >
        <div className={"reader-inner"}>
          <p className={"reader-meta"}>{"CASE 04 / TAROT ARCHIVE"}</p>
          <p className={"reader-meta"}>{"02"}</p>
          <h2 className={"reader-label"}>
            {
              "\n              반복 구조와 분산된 데이터를 통합하는 방향을 선택\n            "
            }
          </h2>
          <p className={"reader-copy"}>
            {
              "\n              v24 소스 분석과 v25 전환 결정 · 문서화된 문제와 설계 변경을 연결\n            "
            }
          </p>
          <p className={"reader-label"}>{"AS-IS / v24"}</p>
          <p className={"reader-label"}>{"TO-BE / v25 이후"}</p>
          <div className={"reader-card"}>
            <p className={"reader-label"}>{"반복된 화면 관리"}</p>
            <p className={"reader-copy"}>
              {
                "\n                26종의 미리보기와 상세를 각각 작성하고 수정해야 했음.\n              "
              }
            </p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-label"}>{"공통 배열 컴포넌트"}</p>
            <p className={"reader-copy"}>
              {
                "\n                SpreadBoard와 공통 데이터 구조로 목록·상세의 좌표와 규격을 공유.\n              "
              }
            </p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-label"}>{"덱 데이터와 화면 혼재"}</p>
            <p className={"reader-copy"}>
              {
                "\n                HTML 8개 · JS/CSS 각 11개. 해설과 이미지 데이터가 파일에 포함.\n              "
              }
            </p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-label"}>{"데이터·UI 분리"}</p>
            <p className={"reader-copy"}>
              {
                "\n                cards.json / readings.json 및 templates, CSS 스타일 역할을 구분.\n              "
              }
            </p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-label"}>{"확장과 저장 호환성"}</p>
            <p className={"reader-copy"}>
              {
                "\n                새 덱·배열을 추가하면서 기존 저장 및 링크의 호환성이 중요해짐.\n              "
              }
            </p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-label"}>{"안정판 및 호환성 관리"}</p>
            <p className={"reader-copy"}>
              {
                "\n                stable/v24 보존, 기존 저장 형식·URL 검증 및 게시 후 동기화.\n              "
              }
            </p>
          </div>
        </div>
      </div>
    </CaseBoard>
  );
}

function CaseSection03() {
  return (
    <CaseBoard
      className={"case-board synced-board"}
      aria-label={"서비스 흐름과 예외 상태를 요구사항으로 정의"}
      data-board-height={"992"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "992",
            aspectRatio: "1920 / 992",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "992px" } as CSSProperties}
        >
          <div
            data-node-id={"85:19350"}
            data-name={"03 | Planning & specification · 정보구조·서비스 정책"}
            className={
              "content-stretch flex flex-col items-start relative size-full"
            }
            style={
              {
                alignContent: "stretch",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                position: "relative",
                width: "100%",
                height: "100%",
              } as CSSProperties
            }
          >
            <div
              data-node-id={"149:50491"}
              data-name={
                "Content / 03 | Planning & specification · 정보구조·서비스 정책"
              }
              className={
                "bg-[#100e16] h-[992px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "#100e16",
                  height: "992px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39413"}
                data-case-heading={"true"}
                className={
                  "[word-break:break-word] absolute h-[144px] left-[144px] not-italic top-[96px] w-[1632px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    height: "144px",
                    left: "144px",
                    fontStyle: "normal",
                    top: "96px",
                    width: "1632px",
                  } as CSSProperties
                }
                eyebrowProps={{
                  "data-node-id": "149:39414",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#e8cca1] text-[16px] top-0 w-[1420px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#e8cca1",
                    fontSize: "16px",
                    top: "0",
                    width: "1420px",
                  } as CSSProperties,
                }}
                eyebrow={
                  <>{"CASE 04 / TAROT ARCHIVE  ·  PLANNING & SPECIFICATION"}</>
                }
                titleProps={{
                  "data-node-id": "149:39417",
                  className:
                    "absolute figma-font-pretendard-bold leading-[60px] left-0 text-[#f8f1e9] text-[48px] top-[36px] w-[1632px] case-section-title",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "700",
                    lineHeight: "60px",
                    left: "0",
                    color: "#f8f1e9",
                    fontSize: "48px",
                    top: "36px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                heading={<>{"서비스 흐름과 예외 상태를 요구사항으로 정의"}</>}
                leadProps={{
                  "data-node-id": "149:39418",
                  className:
                    "absolute figma-font-pretendard-regular leading-[30px] left-0 text-[#b8b2c0] text-[20px] top-[108px] w-[1632px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "30px",
                    left: "0",
                    color: "#b8b2c0",
                    fontSize: "20px",
                    top: "108px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                lead={
                  <>
                    {
                      "기존 덱별 개성을 유지하면서 검색·탐색·카드 입력·저장·해설 복귀의 공통 흐름을 통합."
                    }
                  </>
                }
              />
              <div
                data-node-id={"228:24250"}
                data-name={"Flow 1"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[200px] left-[144px] not-italic rounded-[12px] top-[288px] w-[390px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "200px",
                    left: "144px",
                    fontStyle: "normal",
                    borderRadius: "12px",
                    top: "288px",
                    width: "390px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"I228:24250;228:24247"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[24px] left-[24px] text-[#e8cca1] text-[16px] top-[24px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#e8cca1",
                      fontSize: "16px",
                      top: "24px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"01 / HOME"}
                </p>
                <p
                  data-node-id={"I228:24250;228:24248"}
                  className={
                    "absolute figma-font-pretendard-bold leading-[44px] left-[24px] text-[#f8f1e9] text-[32px] top-[60px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "44px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "32px",
                      top: "60px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"홈·목록"}
                </p>
                <div
                  data-node-id={"I228:24250;228:24249"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[0] left-[24px] text-[#b8b2c0] text-[20px] top-[116px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "116px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"덱 5종 / 검색·주제 필터"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"책갈피 / 목록·격자 전환"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"228:24254"}
                data-name={"Flow 2"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[200px] left-[calc(25%+78px)] not-italic rounded-[12px] top-[288px] w-[390px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "200px",
                    left: "calc(25% + 78px)",
                    fontStyle: "normal",
                    borderRadius: "12px",
                    top: "288px",
                    width: "390px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"I228:24254;228:24247"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[24px] left-[24px] text-[#e8cca1] text-[16px] top-[24px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#e8cca1",
                      fontSize: "16px",
                      top: "24px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"02 / DETAIL"}
                </p>
                <p
                  data-node-id={"I228:24254;228:24248"}
                  className={
                    "absolute figma-font-pretendard-bold leading-[44px] left-[24px] text-[#f8f1e9] text-[32px] top-[60px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "44px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "32px",
                      top: "60px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"스프레드 상세"}
                </p>
                <div
                  data-node-id={"I228:24254;228:24249"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[0] left-[24px] text-[#b8b2c0] text-[20px] top-[116px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "116px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"자리 선택 / 카드 검색"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"정·역방향 / 적용·보조"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"228:24258"}
                data-name={"Flow 3"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[200px] left-[calc(50%+12px)] not-italic rounded-[12px] top-[288px] w-[390px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "200px",
                    left: "calc(50% + 12px)",
                    fontStyle: "normal",
                    borderRadius: "12px",
                    top: "288px",
                    width: "390px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"I228:24258;228:24247"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[24px] left-[24px] text-[#e8cca1] text-[16px] top-[24px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#e8cca1",
                      fontSize: "16px",
                      top: "24px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"03 / GUIDE"}
                </p>
                <p
                  data-node-id={"I228:24258;228:24248"}
                  className={
                    "absolute figma-font-pretendard-bold leading-[44px] left-[24px] text-[#f8f1e9] text-[32px] top-[60px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "44px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "32px",
                      top: "60px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"덱 해설서"}
                </p>
                <div
                  data-node-id={"I228:24258;228:24249"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[0] left-[24px] text-[#b8b2c0] text-[20px] top-[116px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "116px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"대응 카드 해설 연결"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"미수록 상태 → 연결 제한"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"228:24262"}
                data-name={"Flow 4"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[200px] left-[calc(75%-54px)] not-italic rounded-[12px] top-[288px] w-[390px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "200px",
                    left: "calc(75% - 54px)",
                    fontStyle: "normal",
                    borderRadius: "12px",
                    top: "288px",
                    width: "390px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"I228:24262;228:24247"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[24px] left-[24px] text-[#e8cca1] text-[16px] top-[24px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#e8cca1",
                      fontSize: "16px",
                      top: "24px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"04 / RETURN"}
                </p>
                <p
                  data-node-id={"I228:24262;228:24248"}
                  className={
                    "absolute figma-font-pretendard-bold leading-[44px] left-[24px] text-[#f8f1e9] text-[32px] top-[60px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "44px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "32px",
                      top: "60px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"저장 및 복귀"}
                </p>
                <div
                  data-node-id={"I228:24262;228:24249"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[0] left-[24px] text-[#b8b2c0] text-[20px] top-[116px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "116px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"배열·인원별 저장 복원"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"이미지·PDF 결과 내보내기"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"149:50513"}
                data-name={"서비스 규칙 및 예외"}
                className={
                  "absolute h-[360px] left-[144px] top-[536px] w-[1632px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "360px",
                    left: "144px",
                    top: "536px",
                    width: "1632px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50514"}
                  data-name={"Header fill"}
                  className={
                    "absolute bg-[#1b1923] h-[56px] left-0 top-0 w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#1b1923",
                      height: "56px",
                      left: "0",
                      top: "0",
                      width: "1632px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50515"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[248px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "16px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "248px",
                    } as CSSProperties
                  }
                >
                  {"기획 항목"}
                </p>
                <p
                  data-node-id={"149:50516"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[296px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[758px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "296px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "758px",
                    } as CSSProperties
                  }
                >
                  {"확정 동작"}
                </p>
                <p
                  data-node-id={"149:50517"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[1086px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[530px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "1086px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "530px",
                    } as CSSProperties
                  }
                >
                  {"예외 / 상태"}
                </p>
                <div
                  data-node-id={"149:50518"}
                  data-name={"Row 1"}
                  className={
                    "absolute bg-[#100e16] h-[76px] left-0 top-[56px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "76px",
                      left: "0",
                      top: "56px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50519"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[23.15px] w-[248px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "23.15px",
                        width: "248px",
                      } as CSSProperties
                    }
                  >
                    {"키보드 이동"}
                  </p>
                  <p
                    data-node-id={"149:50520"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[296px] not-italic text-[#b8b2c0] text-[20px] top-[23.15px] w-[758px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "296px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.15px",
                        width: "758px",
                      } as CSSProperties
                    }
                  >
                    {"페이지 A/D · 배열 내부 방향키 분리"}
                  </p>
                  <p
                    data-node-id={"149:50521"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[1086px] not-italic text-[#b8b2c0] text-[20px] top-[23.15px] w-[530px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "1086px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.15px",
                        width: "530px",
                      } as CSSProperties
                    }
                  >
                    {"입력창·팝업·한글 조합 중 이동 안 함"}
                  </p>
                  <div
                    data-node-id={"149:50522"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[75px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "75px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:50523"}
                  data-name={"Row 2"}
                  className={
                    "absolute bg-[#100e16] h-[76px] left-0 top-[132px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "76px",
                      left: "0",
                      top: "132px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50524"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[23.15px] w-[248px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "23.15px",
                        width: "248px",
                      } as CSSProperties
                    }
                  >
                    {"카드 데이터"}
                  </p>
                  <p
                    data-node-id={"149:50525"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[296px] not-italic text-[#b8b2c0] text-[20px] top-[23.15px] w-[758px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "296px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.15px",
                        width: "758px",
                      } as CSSProperties
                    }
                  >
                    {"판본×카드 식별자로 메인·보조 중복 차단"}
                  </p>
                  <p
                    data-node-id={"149:50526"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[1086px] not-italic text-[#b8b2c0] text-[20px] top-[23.15px] w-[530px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "1086px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.15px",
                        width: "530px",
                      } as CSSProperties
                    }
                  >
                    {"정·역방향은 같은 카드, 골드·실버 별개"}
                  </p>
                  <div
                    data-node-id={"149:50527"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[75px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "75px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:50528"}
                  data-name={"Row 3"}
                  className={
                    "absolute bg-[#100e16] h-[76px] left-0 top-[208px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "76px",
                      left: "0",
                      top: "208px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50529"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[23.15px] w-[248px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "23.15px",
                        width: "248px",
                      } as CSSProperties
                    }
                  >
                    {"기록 보존"}
                  </p>
                  <p
                    data-node-id={"149:50530"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[296px] not-italic text-[#b8b2c0] text-[20px] top-[23.15px] w-[758px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "296px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.15px",
                        width: "758px",
                      } as CSSProperties
                    }
                  >
                    {"스프레드 ID×인원별 localStorage 저장"}
                  </p>
                  <p
                    data-node-id={"149:50531"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[1086px] not-italic text-[#b8b2c0] text-[20px] top-[23.15px] w-[530px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "1086px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.15px",
                        width: "530px",
                      } as CSSProperties
                    }
                  >
                    {"인원 변경 후 복귀 시 이전 기록 복원"}
                  </p>
                  <div
                    data-node-id={"149:50532"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[75px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "75px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:50533"}
                  data-name={"Row 4"}
                  className={
                    "absolute bg-[#100e16] h-[76px] left-0 top-[284px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "76px",
                      left: "0",
                      top: "284px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50534"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[23.15px] w-[248px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "23.15px",
                        width: "248px",
                      } as CSSProperties
                    }
                  >
                    {"결과 출력"}
                  </p>
                  <p
                    data-node-id={"149:50535"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[296px] not-italic text-[#b8b2c0] text-[20px] top-[23.15px] w-[758px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "296px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.15px",
                        width: "758px",
                      } as CSSProperties
                    }
                  >
                    {"적용 완료 카드만 PNG / A4 PDF에 포함"}
                  </p>
                  <p
                    data-node-id={"149:50536"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[1086px] not-italic text-[#b8b2c0] text-[20px] top-[23.15px] w-[530px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "1086px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.15px",
                        width: "530px",
                      } as CSSProperties
                    }
                  >
                    {"미리보기·숨겨진 자리 제외, 원화 누락 시 이름"}
                  </p>
                  <div
                    data-node-id={"149:50537"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[75px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "75px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </DesktopBoard>
      <div
        className={"mobile-board"}
        style={{ "--reader-bg": "inherit" } as CSSProperties}
      >
        <div className={"reader-inner"}>
          <p className={"reader-meta"}>
            {
              "\n              CASE 04 / TAROT ARCHIVE · PLANNING & SPECIFICATION\n            "
            }
          </p>
          <p className={"reader-meta"}>{"03"}</p>
          <h2 className={"reader-label"}>
            {
              "\n              서비스 흐름과 예외 상태를 요구사항으로 정의\n            "
            }
          </h2>
          <p className={"reader-copy"}>
            {
              "\n              기존 덱별 개성을 유지하면서 검색·탐색·카드 입력·저장·해설 복귀의\n              공통 흐름을 통합.\n            "
            }
          </p>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"01 / HOME"}</p>
            <h3 className={"reader-label"}>{"홈·목록"}</h3>
            <p className={"reader-copy"}>{"덱 5종 / 검색·주제 필터"}</p>
            <p className={"reader-copy"}>{"책갈피 / 목록·격자 전환"}</p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"02 / DETAIL"}</p>
            <h3 className={"reader-label"}>{"스프레드 상세"}</h3>
            <p className={"reader-copy"}>{"자리 선택 / 카드 검색"}</p>
            <p className={"reader-copy"}>{"정·역방향 / 적용·보조"}</p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"03 / GUIDE"}</p>
            <h3 className={"reader-label"}>{"덱 해설서"}</h3>
            <p className={"reader-copy"}>{"대응 카드 해설 연결"}</p>
            <p className={"reader-copy"}>{"미수록 상태 → 연결 제한"}</p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"04 / RETURN"}</p>
            <h3 className={"reader-label"}>{"저장 및 복귀"}</h3>
            <p className={"reader-copy"}>{"배열·인원별 저장 복원"}</p>
            <p className={"reader-copy"}>{"이미지·PDF 결과 내보내기"}</p>
          </div>
          <div
            className={"reader-table-scroll"}
            role={"region"}
            aria-label={"서비스 규칙 및 예외"}
          >
            <table>
              <caption>
                {"\n                  서비스 규칙 및 예외\n                "}
              </caption>
              <thead>
                <tr>
                  <th scope={"col"}>{"항목"}</th>
                  <th scope={"col"}>{"기준"}</th>
                  <th scope={"col"}>{"예외 및 세부 규칙"}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope={"row"}>{"키보드 이동"}</th>
                  <td>{"\n페이지 A/D · 배열 내부 방향키 분리"}</td>
                  <td>{"\n입력창·팝업·한글 조합 중 이동 안 함"}</td>
                </tr>
                <tr>
                  <th scope={"row"}>{"카드 데이터"}</th>
                  <td>{"\n판본×카드 식별자로 메인·보조 중복 차단"}</td>
                  <td>{"\n정·역방향은 같은 카드, 골드·실버 별개"}</td>
                </tr>
                <tr>
                  <th scope={"row"}>{"기록 보존"}</th>
                  <td>{"\n스프레드 ID×인원별 localStorage 저장"}</td>
                  <td>{"\n인원 변경 후 복귀 시 이전 기록 복원"}</td>
                </tr>
                <tr>
                  <th scope={"row"}>{"결과 출력"}</th>
                  <td>{"\n적용 완료 카드만 PNG / A4 PDF에 포함"}</td>
                  <td>{"\n미리보기·숨겨진 자리 제외, 원화 누락 시 이름"}</td>
                </tr>
              </tbody>
            </table>
            <div className={"reader-table-list"}>
              <h3 className={"reader-label"}>{"서비스 규칙 및 예외"}</h3>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"키보드 이동"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"기준"}</dt>
                  <dd>{"페이지 A/D · 배열 내부 방향키 분리"}</dd>
                  <dt>{"예외 및 세부 규칙"}</dt>
                  <dd>{"입력창·팝업·한글 조합 중 이동 안 함"}</dd>
                </dl>
              </div>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"카드 데이터"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"기준"}</dt>
                  <dd>{"판본×카드 식별자로 메인·보조 중복 차단"}</dd>
                  <dt>{"예외 및 세부 규칙"}</dt>
                  <dd>{"정·역방향은 같은 카드, 골드·실버 별개"}</dd>
                </dl>
              </div>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"기록 보존"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"기준"}</dt>
                  <dd>{"스프레드 ID×인원별 localStorage 저장"}</dd>
                  <dt>{"예외 및 세부 규칙"}</dt>
                  <dd>{"인원 변경 후 복귀 시 이전 기록 복원"}</dd>
                </dl>
              </div>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"결과 출력"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"기준"}</dt>
                  <dd>{"적용 완료 카드만 PNG / A4 PDF에 포함"}</dd>
                  <dt>{"예외 및 세부 규칙"}</dt>
                  <dd>{"미리보기·숨겨진 자리 제외, 원화 누락 시 이름"}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CaseBoard>
  );
}

function CaseSection04() {
  return (
    <CaseBoard
      className={"case-board synced-board"}
      aria-label={"공통 디자인 토큰과 상태별 표시 기준"}
      data-board-height={"1007"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "1007",
            aspectRatio: "1920 / 1007",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "1007px" } as CSSProperties}
        >
          <div
            data-node-id={"85:19405"}
            data-name={"04 | Design system · 색상·규격·반응형"}
            className={
              "content-stretch flex flex-col items-start relative size-full"
            }
            style={
              {
                alignContent: "stretch",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                position: "relative",
                width: "100%",
                height: "100%",
              } as CSSProperties
            }
          >
            <div
              data-node-id={"149:50544"}
              data-name={"Content / 04 | Design system · 색상·규격·반응형"}
              className={
                "bg-[#100e16] h-[1007px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "#100e16",
                  height: "1007px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39413"}
                data-case-heading={"true"}
                className={
                  "[word-break:break-word] absolute h-[144px] left-[144px] not-italic top-[96px] w-[1632px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    height: "144px",
                    left: "144px",
                    fontStyle: "normal",
                    top: "96px",
                    width: "1632px",
                  } as CSSProperties
                }
                eyebrowProps={{
                  "data-node-id": "149:39414",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#e8cca1] text-[16px] top-0 w-[1420px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#e8cca1",
                    fontSize: "16px",
                    top: "0",
                    width: "1420px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 04 / TAROT ARCHIVE  ·  DESIGN SYSTEM"}</>}
                titleProps={{
                  "data-node-id": "149:39417",
                  className:
                    "absolute figma-font-pretendard-bold leading-[60px] left-0 text-[#f8f1e9] text-[48px] top-[36px] w-[1632px] case-section-title",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "700",
                    lineHeight: "60px",
                    left: "0",
                    color: "#f8f1e9",
                    fontSize: "48px",
                    top: "36px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                heading={<>{"공통 디자인 토큰과 상태별 표시 기준"}</>}
                leadProps={{
                  "data-node-id": "149:39418",
                  className:
                    "absolute figma-font-pretendard-regular leading-[30px] left-0 text-[#b8b2c0] text-[20px] top-[108px] w-[1632px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "30px",
                    left: "0",
                    color: "#b8b2c0",
                    fontSize: "20px",
                    top: "108px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                lead={
                  <>
                    {
                      "42판 디자인 시스템 문서와 src/styles/arrays.css, card-colors.json의 실제 값."
                    }
                  </>
                }
              />
              <div
                data-node-id={"149:50546"}
                data-name={"Color / Background"}
                className={
                  "absolute bg-[#1b1923] h-[140px] left-[144px] rounded-[10px] top-[288px] w-[307.2px]"
                }
                style={
                  {
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "140px",
                    left: "144px",
                    borderRadius: "10px",
                    top: "288px",
                    width: "307.2px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50547"}
                  data-name={"Swatch"}
                  className={
                    "absolute bg-[#100e16] border border-[#6e6175] border-solid h-[75px] left-0 rounded-[8px] top-0 w-[307.2px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      borderWidth: "1px",
                      borderColor: "#6e6175",
                      borderStyle: "solid",
                      height: "75px",
                      left: "0",
                      borderRadius: "8px",
                      top: "0",
                      width: "307.2px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50548"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[18px] not-italic text-[#f8f1e9] text-[24px] top-[90px] w-[271px] whitespace-pre-wrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "18px",
                      fontStyle: "normal",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "90px",
                      width: "271px",
                      whiteSpace: "pre-wrap",
                    } as CSSProperties
                  }
                >
                  {"Background   #100E16"}
                </p>
              </div>
              <div
                data-node-id={"149:50549"}
                data-name={"Color / Surface"}
                className={
                  "absolute bg-[#1b1923] h-[140px] left-[calc(16.67%+155.2px)] rounded-[10px] top-[288px] w-[307.2px]"
                }
                style={
                  {
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "140px",
                    left: "calc(16.67% + 155.2px)",
                    borderRadius: "10px",
                    top: "288px",
                    width: "307.2px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50550"}
                  data-name={"Swatch"}
                  className={
                    "absolute bg-[#1b1923] border border-[#6e6175] border-solid h-[75px] left-0 rounded-[8px] top-0 w-[307.2px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#1b1923",
                      borderWidth: "1px",
                      borderColor: "#6e6175",
                      borderStyle: "solid",
                      height: "75px",
                      left: "0",
                      borderRadius: "8px",
                      top: "0",
                      width: "307.2px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50551"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[18px] not-italic text-[#f8f1e9] text-[24px] top-[90px] w-[271px] whitespace-pre-wrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "18px",
                      fontStyle: "normal",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "90px",
                      width: "271px",
                      whiteSpace: "pre-wrap",
                    } as CSSProperties
                  }
                >
                  {"Surface   #1B1923"}
                </p>
              </div>
              <div
                data-node-id={"149:50552"}
                data-name={"Color / Text"}
                className={
                  "absolute bg-[#1b1923] h-[140px] left-[calc(33.33%+166.4px)] rounded-[10px] top-[288px] w-[307.2px]"
                }
                style={
                  {
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "140px",
                    left: "calc(33.33% + 166.4px)",
                    borderRadius: "10px",
                    top: "288px",
                    width: "307.2px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50553"}
                  data-name={"Swatch"}
                  className={
                    "absolute bg-[#f8f1e9] h-[75px] left-0 rounded-[8px] top-0 w-[307.2px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#f8f1e9",
                      height: "75px",
                      left: "0",
                      borderRadius: "8px",
                      top: "0",
                      width: "307.2px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50554"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[18px] not-italic text-[#f8f1e9] text-[24px] top-[90px] w-[271px] whitespace-pre-wrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "18px",
                      fontStyle: "normal",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "90px",
                      width: "271px",
                      whiteSpace: "pre-wrap",
                    } as CSSProperties
                  }
                >
                  {"Text   #F8F1E9"}
                </p>
              </div>
              <div
                data-node-id={"149:50555"}
                data-name={"Color / Muted"}
                className={
                  "absolute bg-[#1b1923] h-[140px] left-[calc(58.33%+17.6px)] rounded-[10px] top-[288px] w-[307.2px]"
                }
                style={
                  {
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "140px",
                    left: "calc(58.33% + 17.6px)",
                    borderRadius: "10px",
                    top: "288px",
                    width: "307.2px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50556"}
                  data-name={"Swatch"}
                  className={
                    "absolute bg-[#b8b2c0] h-[75px] left-0 rounded-[8px] top-0 w-[307.2px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#b8b2c0",
                      height: "75px",
                      left: "0",
                      borderRadius: "8px",
                      top: "0",
                      width: "307.2px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50557"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[18px] not-italic text-[#f8f1e9] text-[24px] top-[90px] w-[271px] whitespace-pre-wrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "18px",
                      fontStyle: "normal",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "90px",
                      width: "271px",
                      whiteSpace: "pre-wrap",
                    } as CSSProperties
                  }
                >
                  {"Muted   #B8B2C0"}
                </p>
              </div>
              <div
                data-node-id={"149:50558"}
                data-name={"Color / Accent"}
                className={
                  "absolute bg-[#1b1923] h-[140px] left-[calc(75%+28.8px)] rounded-[10px] top-[288px] w-[307.2px]"
                }
                style={
                  {
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "140px",
                    left: "calc(75% + 28.8px)",
                    borderRadius: "10px",
                    top: "288px",
                    width: "307.2px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50559"}
                  data-name={"Swatch"}
                  className={
                    "absolute bg-[#e8cca1] h-[75px] left-0 rounded-[8px] top-0 w-[307.2px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#e8cca1",
                      height: "75px",
                      left: "0",
                      borderRadius: "8px",
                      top: "0",
                      width: "307.2px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50560"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[18px] not-italic text-[#f8f1e9] text-[24px] top-[90px] w-[271px] whitespace-pre-wrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "18px",
                      fontStyle: "normal",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "90px",
                      width: "271px",
                      whiteSpace: "pre-wrap",
                    } as CSSProperties
                  }
                >
                  {"Accent   #E8CCA1"}
                </p>
              </div>
              <div
                data-node-id={"149:50561"}
                data-name={"Topic / 상황 분석"}
                className={
                  "absolute bg-[#1b1923] h-[149px] left-[144px] rounded-[10px] top-[476px] w-[307.2px]"
                }
                style={
                  {
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "149px",
                    left: "144px",
                    borderRadius: "10px",
                    top: "476px",
                    width: "307.2px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50562"}
                  data-name={"Card paper"}
                  className={
                    "absolute bg-[#f3deba] h-[110px] left-[18px] rounded-[8px] top-[18px] w-[64px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#f3deba",
                      height: "110px",
                      left: "18px",
                      borderRadius: "8px",
                      top: "18px",
                      width: "64px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50563"}
                  className={
                    "-translate-x-1/2 [word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[50px] not-italic text-[#563b24] text-[20px] text-center top-[58px] w-[46px]"
                  }
                  style={
                    {
                      translate: "-50% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "50px",
                      fontStyle: "normal",
                      color: "#563b24",
                      fontSize: "20px",
                      textAlign: "center",
                      top: "58px",
                      width: "46px",
                    } as CSSProperties
                  }
                >
                  {"01"}
                </p>
                <p
                  data-node-id={"149:50564"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[100px] not-italic text-[#f8f1e9] text-[24px] top-[18px] w-[193px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "100px",
                      fontStyle: "normal",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "18px",
                      width: "193px",
                    } as CSSProperties
                  }
                >
                  {"상황 분석"}
                </p>
                <div
                  data-node-id={"149:50565"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[0] left-[100px] not-italic text-[#b8b2c0] text-[20px] top-[56px] w-[193px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "100px",
                      fontStyle: "normal",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "56px",
                      width: "193px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"배경 #F3DEBA"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"번호 #563B24"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"149:50566"}
                data-name={"Topic / 연애·관계"}
                className={
                  "absolute bg-[#1b1923] h-[149px] left-[calc(16.67%+155.2px)] rounded-[10px] top-[476px] w-[307.2px]"
                }
                style={
                  {
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "149px",
                    left: "calc(16.67% + 155.2px)",
                    borderRadius: "10px",
                    top: "476px",
                    width: "307.2px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50567"}
                  data-name={"Card paper"}
                  className={
                    "absolute bg-[#f4cbcf] h-[110px] left-[18px] rounded-[8px] top-[18px] w-[64px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#f4cbcf",
                      height: "110px",
                      left: "18px",
                      borderRadius: "8px",
                      top: "18px",
                      width: "64px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50568"}
                  className={
                    "-translate-x-1/2 [word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[50px] not-italic text-[#642d41] text-[20px] text-center top-[58px] w-[46px]"
                  }
                  style={
                    {
                      translate: "-50% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "50px",
                      fontStyle: "normal",
                      color: "#642d41",
                      fontSize: "20px",
                      textAlign: "center",
                      top: "58px",
                      width: "46px",
                    } as CSSProperties
                  }
                >
                  {"02"}
                </p>
                <p
                  data-node-id={"149:50569"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[100px] not-italic text-[#f8f1e9] text-[24px] top-[18px] w-[193px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "100px",
                      fontStyle: "normal",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "18px",
                      width: "193px",
                    } as CSSProperties
                  }
                >
                  {"연애·관계"}
                </p>
                <div
                  data-node-id={"149:50570"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[0] left-[100px] not-italic text-[#b8b2c0] text-[20px] top-[56px] w-[193px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "100px",
                      fontStyle: "normal",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "56px",
                      width: "193px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"배경 #F4CBCF"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"번호 #642D41"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"149:50571"}
                data-name={"Topic / 갈등·이별"}
                className={
                  "absolute bg-[#1b1923] h-[149px] left-[calc(33.33%+166.4px)] rounded-[10px] top-[476px] w-[307.2px]"
                }
                style={
                  {
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "149px",
                    left: "calc(33.33% + 166.4px)",
                    borderRadius: "10px",
                    top: "476px",
                    width: "307.2px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50572"}
                  data-name={"Card paper"}
                  className={
                    "absolute bg-[#eac4b7] h-[110px] left-[18px] rounded-[8px] top-[18px] w-[64px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#eac4b7",
                      height: "110px",
                      left: "18px",
                      borderRadius: "8px",
                      top: "18px",
                      width: "64px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50573"}
                  className={
                    "-translate-x-1/2 [word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[50px] not-italic text-[#5e3023] text-[20px] text-center top-[58px] w-[46px]"
                  }
                  style={
                    {
                      translate: "-50% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "50px",
                      fontStyle: "normal",
                      color: "#5e3023",
                      fontSize: "20px",
                      textAlign: "center",
                      top: "58px",
                      width: "46px",
                    } as CSSProperties
                  }
                >
                  {"03"}
                </p>
                <p
                  data-node-id={"149:50574"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[100px] not-italic text-[#f8f1e9] text-[24px] top-[18px] w-[193px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "100px",
                      fontStyle: "normal",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "18px",
                      width: "193px",
                    } as CSSProperties
                  }
                >
                  {"갈등·이별"}
                </p>
                <div
                  data-node-id={"149:50575"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[0] left-[100px] not-italic text-[#b8b2c0] text-[20px] top-[56px] w-[193px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "100px",
                      fontStyle: "normal",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "56px",
                      width: "193px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"배경 #EAC4B7"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"번호 #5E3023"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"149:50576"}
                data-name={"Topic / 내면 탐구"}
                className={
                  "absolute bg-[#1b1923] h-[149px] left-[calc(58.33%+17.6px)] rounded-[10px] top-[476px] w-[307.2px]"
                }
                style={
                  {
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "149px",
                    left: "calc(58.33% + 17.6px)",
                    borderRadius: "10px",
                    top: "476px",
                    width: "307.2px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50577"}
                  data-name={"Card paper"}
                  className={
                    "absolute bg-[#c4e2d9] h-[110px] left-[18px] rounded-[8px] top-[18px] w-[64px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#c4e2d9",
                      height: "110px",
                      left: "18px",
                      borderRadius: "8px",
                      top: "18px",
                      width: "64px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50578"}
                  className={
                    "-translate-x-1/2 [word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[50px] not-italic text-[#1d4d48] text-[20px] text-center top-[58px] w-[46px]"
                  }
                  style={
                    {
                      translate: "-50% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "50px",
                      fontStyle: "normal",
                      color: "#1d4d48",
                      fontSize: "20px",
                      textAlign: "center",
                      top: "58px",
                      width: "46px",
                    } as CSSProperties
                  }
                >
                  {"04"}
                </p>
                <p
                  data-node-id={"149:50579"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[100px] not-italic text-[#f8f1e9] text-[24px] top-[18px] w-[193px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "100px",
                      fontStyle: "normal",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "18px",
                      width: "193px",
                    } as CSSProperties
                  }
                >
                  {"내면 탐구"}
                </p>
                <div
                  data-node-id={"149:50580"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[0] left-[100px] not-italic text-[#b8b2c0] text-[20px] top-[56px] w-[193px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "100px",
                      fontStyle: "normal",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "56px",
                      width: "193px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"배경 #C4E2D9"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"번호 #1D4D48"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"149:50581"}
                data-name={"Topic / 캐릭터·서사"}
                className={
                  "absolute bg-[#1b1923] h-[149px] left-[calc(75%+28.8px)] rounded-[10px] top-[476px] w-[307.2px]"
                }
                style={
                  {
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "149px",
                    left: "calc(75% + 28.8px)",
                    borderRadius: "10px",
                    top: "476px",
                    width: "307.2px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50582"}
                  data-name={"Card paper"}
                  className={
                    "absolute bg-[#dcd1f3] h-[110px] left-[18px] rounded-[8px] top-[18px] w-[64px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#dcd1f3",
                      height: "110px",
                      left: "18px",
                      borderRadius: "8px",
                      top: "18px",
                      width: "64px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50583"}
                  className={
                    "-translate-x-1/2 [word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[50px] not-italic text-[#463163] text-[20px] text-center top-[58px] w-[46px]"
                  }
                  style={
                    {
                      translate: "-50% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "50px",
                      fontStyle: "normal",
                      color: "#463163",
                      fontSize: "20px",
                      textAlign: "center",
                      top: "58px",
                      width: "46px",
                    } as CSSProperties
                  }
                >
                  {"05"}
                </p>
                <p
                  data-node-id={"149:50584"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[100px] not-italic text-[#f8f1e9] text-[24px] top-[18px] w-[193px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "100px",
                      fontStyle: "normal",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "18px",
                      width: "193px",
                    } as CSSProperties
                  }
                >
                  {"캐릭터·서사"}
                </p>
                <div
                  data-node-id={"149:50585"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[0] left-[100px] not-italic text-[#b8b2c0] text-[20px] top-[56px] w-[193px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "100px",
                      fontStyle: "normal",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "56px",
                      width: "193px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"배경 #DCD1F3"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"번호 #463163"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"149:50586"}
                data-name={"Rule / TYPE"}
                className={
                  "absolute bg-[#1b1923] h-[238px] left-[144px] rounded-[12px] top-[673px] w-[390px]"
                }
                style={
                  {
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "238px",
                    left: "144px",
                    borderRadius: "12px",
                    top: "673px",
                    width: "390px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50587"}
                  data-name={"Accent"}
                  className={
                    "absolute bg-[#e8cca1] h-[4px] left-0 top-0 w-[390px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#e8cca1",
                      height: "4px",
                      left: "0",
                      top: "0",
                      width: "390px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50588"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[24px] left-[24px] not-italic text-[#e8cca1] text-[16px] top-[24px] w-[342px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "24px",
                      left: "24px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "16px",
                      top: "24px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"TYPE"}
                </p>
                <p
                  data-node-id={"149:50589"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[44px] left-[24px] not-italic text-[#f8f1e9] text-[32px] top-[57px] w-[342px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "44px",
                      left: "24px",
                      fontStyle: "normal",
                      color: "#f8f1e9",
                      fontSize: "32px",
                      top: "57px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"12px / 400"}
                </p>
                <p
                  data-node-id={"149:50590"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[24px] not-italic text-[#b8b2c0] text-[20px] top-[113px] w-[342px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      fontStyle: "normal",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "113px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"제목만 기존 700. 설명·번호·창작·장수 동일 규격."}
                </p>
              </div>
              <div
                data-node-id={"149:50591"}
                data-name={"Rule / CARD"}
                className={
                  "absolute bg-[#1b1923] h-[238px] left-[calc(25%+78px)] rounded-[12px] top-[673px] w-[390px]"
                }
                style={
                  {
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "238px",
                    left: "calc(25% + 78px)",
                    borderRadius: "12px",
                    top: "673px",
                    width: "390px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50592"}
                  data-name={"Accent"}
                  className={
                    "absolute bg-[#e8cca1] h-[4px] left-0 top-0 w-[390px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#e8cca1",
                      height: "4px",
                      left: "0",
                      top: "0",
                      width: "390px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50593"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[24px] left-[24px] not-italic text-[#e8cca1] text-[16px] top-[24px] w-[342px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "24px",
                      left: "24px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "16px",
                      top: "24px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"CARD"}
                </p>
                <p
                  data-node-id={"149:50594"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[44px] left-[24px] not-italic text-[#f8f1e9] text-[32px] top-[57px] w-[342px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "44px",
                      left: "24px",
                      fontStyle: "normal",
                      color: "#f8f1e9",
                      fontSize: "32px",
                      top: "57px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"377 : 648"}
                </p>
                <p
                  data-node-id={"149:50595"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[24px] not-italic text-[#b8b2c0] text-[20px] top-[113px] w-[342px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      fontStyle: "normal",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "113px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"가로형 90° 회전, 같은 중심과 비율 유지."}
                </p>
              </div>
              <div
                data-node-id={"149:50596"}
                data-name={"Rule / LAYER"}
                className={
                  "absolute bg-[#1b1923] h-[238px] left-[calc(50%+12px)] rounded-[12px] top-[673px] w-[390px]"
                }
                style={
                  {
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "238px",
                    left: "calc(50% + 12px)",
                    borderRadius: "12px",
                    top: "673px",
                    width: "390px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50597"}
                  data-name={"Accent"}
                  className={
                    "absolute bg-[#e8cca1] h-[4px] left-0 top-0 w-[390px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#e8cca1",
                      height: "4px",
                      left: "0",
                      top: "0",
                      width: "390px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50598"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[24px] left-[24px] not-italic text-[#e8cca1] text-[16px] top-[24px] w-[342px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "24px",
                      left: "24px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "16px",
                      top: "24px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"LAYER"}
                </p>
                <p
                  data-node-id={"149:50599"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[44px] left-[24px] not-italic text-[#f8f1e9] text-[32px] top-[57px] w-[342px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "44px",
                      left: "24px",
                      fontStyle: "normal",
                      color: "#f8f1e9",
                      fontSize: "32px",
                      top: "57px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"35% / 16px"}
                </p>
                <p
                  data-node-id={"149:50600"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[24px] not-italic text-[#b8b2c0] text-[20px] top-[113px] w-[342px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      fontStyle: "normal",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "113px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"상세 원화만 35% · 설명 칸 글라스 blur 16px."}
                </p>
              </div>
              <div
                data-node-id={"149:50601"}
                data-name={"Rule / RESPONSIVE"}
                className={
                  "absolute bg-[#1b1923] h-[238px] left-[calc(75%-54px)] rounded-[12px] top-[673px] w-[390px]"
                }
                style={
                  {
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "238px",
                    left: "calc(75% - 54px)",
                    borderRadius: "12px",
                    top: "673px",
                    width: "390px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50602"}
                  data-name={"Accent"}
                  className={
                    "absolute bg-[#e8cca1] h-[4px] left-0 top-0 w-[390px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#e8cca1",
                      height: "4px",
                      left: "0",
                      top: "0",
                      width: "390px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50603"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[24px] left-[24px] not-italic text-[#e8cca1] text-[16px] top-[24px] w-[342px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "24px",
                      left: "24px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "16px",
                      top: "24px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"RESPONSIVE"}
                </p>
                <p
                  data-node-id={"149:50604"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[44px] left-[24px] not-italic text-[#f8f1e9] text-[32px] top-[57px] w-[342px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "44px",
                      left: "24px",
                      fontStyle: "normal",
                      color: "#f8f1e9",
                      fontSize: "32px",
                      top: "57px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"760px 이하"}
                </p>
                <p
                  data-node-id={"149:50605"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[24px] not-italic text-[#b8b2c0] text-[20px] top-[113px] w-[342px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      fontStyle: "normal",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "113px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"덱 5개 아이콘 한 줄 · 최소 높이 48px."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </DesktopBoard>
      <div
        className={"mobile-board"}
        style={{ "--reader-bg": "inherit" } as CSSProperties}
      >
        <div className={"reader-inner"}>
          <p className={"reader-meta"}>
            {"CASE 04 / TAROT ARCHIVE · DESIGN SYSTEM"}
          </p>
          <p className={"reader-meta"}>{"04"}</p>
          <h2 className={"reader-label"}>
            {"공통 디자인 토큰과 상태별 표시 기준"}
          </h2>
          <p className={"reader-copy"}>
            {
              "\n              42판 디자인 시스템 문서와 src/styles/arrays.css,\n              card-colors.json의 실제 값.\n            "
            }
          </p>
          <div className={"reader-card"}>
            <div
              className={"reader-swatch"}
              style={{ background: "#100e16" } as CSSProperties}
            />
            <p className={"reader-label"}>{"Background #100E16"}</p>
          </div>
          <div className={"reader-card"}>
            <div
              className={"reader-swatch"}
              style={{ background: "#1b1923" } as CSSProperties}
            />
            <p className={"reader-label"}>{"Surface #1B1923"}</p>
          </div>
          <div className={"reader-card"}>
            <div
              className={"reader-swatch"}
              style={{ background: "#f8f1e9" } as CSSProperties}
            />
            <p className={"reader-label"}>{"Text #F8F1E9"}</p>
          </div>
          <div className={"reader-card"}>
            <div
              className={"reader-swatch"}
              style={{ background: "#b8b2c0" } as CSSProperties}
            />
            <p className={"reader-label"}>{"Muted #B8B2C0"}</p>
          </div>
          <div className={"reader-card"}>
            <div
              className={"reader-swatch"}
              style={{ background: "#e8cca1" } as CSSProperties}
            />
            <p className={"reader-label"}>{"Accent #E8CCA1"}</p>
          </div>
          <div className={"reader-card"}>
            <div
              className={"reader-swatch"}
              style={{ background: "#f3deba" } as CSSProperties}
            />
            <p className={"reader-copy"}>{"01"}</p>
            <p className={"reader-label"}>{"상황 분석"}</p>
            <p className={"reader-copy"}>{"배경 #F3DEBA"}</p>
            <p className={"reader-copy"}>{"번호 #563B24"}</p>
          </div>
          <div className={"reader-card"}>
            <div
              className={"reader-swatch"}
              style={{ background: "#f4cbcf" } as CSSProperties}
            />
            <p className={"reader-copy"}>{"02"}</p>
            <p className={"reader-label"}>{"연애·관계"}</p>
            <p className={"reader-copy"}>{"배경 #F4CBCF"}</p>
            <p className={"reader-copy"}>{"번호 #642D41"}</p>
          </div>
          <div className={"reader-card"}>
            <div
              className={"reader-swatch"}
              style={{ background: "#eac4b7" } as CSSProperties}
            />
            <p className={"reader-copy"}>{"01"}</p>
            <p className={"reader-label"}>{"갈등·이별"}</p>
            <p className={"reader-copy"}>{"배경 #EAC4B7"}</p>
            <p className={"reader-copy"}>{"번호 #5E3023"}</p>
          </div>
          <div className={"reader-card"}>
            <div
              className={"reader-swatch"}
              style={{ background: "#c4e2d9" } as CSSProperties}
            />
            <p className={"reader-copy"}>{"04"}</p>
            <p className={"reader-label"}>{"내면 탐구"}</p>
            <p className={"reader-copy"}>{"배경 #C4E2D9"}</p>
            <p className={"reader-copy"}>{"번호 #1D4D48"}</p>
          </div>
          <div className={"reader-card"}>
            <div
              className={"reader-swatch"}
              style={{ background: "#dcd1f3" } as CSSProperties}
            />
            <p className={"reader-copy"}>{"05"}</p>
            <p className={"reader-label"}>{"캐릭터·서사"}</p>
            <p className={"reader-copy"}>{"배경 #DCD1F3"}</p>
            <p className={"reader-copy"}>{"번호 #463163"}</p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"TYPE"}</p>
            <h3 className={"reader-label"}>{"12px / 400"}</h3>
            <p className={"reader-copy"}>
              {
                "\n                제목만 기존 700. 설명·번호·창작·장수 동일 규격.\n              "
              }
            </p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"CARD"}</p>
            <h3 className={"reader-label"}>{"377 : 648"}</h3>
            <p className={"reader-copy"}>
              {"가로형 90° 회전, 같은 중심과 비율 유지."}
            </p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"LAYER"}</p>
            <h3 className={"reader-label"}>{"35% / 16px"}</h3>
            <p className={"reader-copy"}>
              {
                "\n                상세 원화만 35% · 설명 칸 글라스 blur 16px.\n              "
              }
            </p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"RESPONSIVE"}</p>
            <h3 className={"reader-label"}>{"760px 이하"}</h3>
            <p className={"reader-copy"}>
              {"덱 5개 아이콘 한 줄 · 최소 높이 48px."}
            </p>
          </div>
        </div>
      </div>
    </CaseBoard>
  );
}

function CaseSection05() {
  return (
    <CaseBoard
      className={"case-board synced-board"}
      aria-label={"목록과 상세가 같은 컴포넌트를 참조하는 구조"}
      data-board-height={"1054"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "1054",
            aspectRatio: "1920 / 1054",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "1054px" } as CSSProperties}
        >
          <div
            data-node-id={"85:19475"}
            data-name={"05 | Design system & components · 공통 컴포넌트"}
            className={
              "content-stretch flex flex-col items-start relative size-full"
            }
            style={
              {
                alignContent: "stretch",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                position: "relative",
                width: "100%",
                height: "100%",
              } as CSSProperties
            }
          >
            <div
              data-node-id={"149:50612"}
              data-name={
                "Content / 05 | Design system & components · 공통 컴포넌트"
              }
              className={
                "bg-[#100e16] h-[1054px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "#100e16",
                  height: "1054px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39413"}
                data-case-heading={"true"}
                className={
                  "[word-break:break-word] absolute h-[144px] left-[144px] not-italic top-[96px] w-[1632px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    height: "144px",
                    left: "144px",
                    fontStyle: "normal",
                    top: "96px",
                    width: "1632px",
                  } as CSSProperties
                }
                eyebrowProps={{
                  "data-node-id": "149:39414",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#e8cca1] text-[16px] top-0 w-[1420px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#e8cca1",
                    fontSize: "16px",
                    top: "0",
                    width: "1420px",
                  } as CSSProperties,
                }}
                eyebrow={
                  <>{"CASE 04 / TAROT ARCHIVE  ·  COMPONENT MANAGEMENT"}</>
                }
                titleProps={{
                  "data-node-id": "149:39417",
                  className:
                    "absolute figma-font-pretendard-bold leading-[60px] left-0 text-[#f8f1e9] text-[48px] top-[36px] w-[1632px] case-section-title",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "700",
                    lineHeight: "60px",
                    left: "0",
                    color: "#f8f1e9",
                    fontSize: "48px",
                    top: "36px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                heading={<>{"목록과 상세가 같은 컴포넌트를 참조하는 구조"}</>}
                leadProps={{
                  "data-node-id": "149:39418",
                  className:
                    "absolute figma-font-pretendard-regular leading-[30px] left-0 text-[#b8b2c0] text-[20px] top-[108px] w-[1632px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "30px",
                    left: "0",
                    color: "#b8b2c0",
                    fontSize: "20px",
                    top: "108px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                lead={
                  <>
                    {
                      "저장소 실제 import와 파일을 확인해 공통 레이어와 화면별 책임을 구분."
                    }
                  </>
                }
              />
              <div
                data-node-id={"149:50614"}
                data-name={"실제 컴포넌트 인벤토리"}
                className={
                  "absolute h-[518px] left-[144px] top-[288px] w-[1632px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "518px",
                    left: "144px",
                    top: "288px",
                    width: "1632px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50615"}
                  data-name={"Header fill"}
                  className={
                    "absolute bg-[#1b1923] h-[56px] left-0 top-0 w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#1b1923",
                      height: "56px",
                      left: "0",
                      top: "0",
                      width: "1632px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50616"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[368px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "16px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "368px",
                    } as CSSProperties
                  }
                >
                  {"컴포넌트 / 파일"}
                </p>
                <p
                  data-node-id={"149:50617"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[416px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[503px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "416px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "503px",
                    } as CSSProperties
                  }
                >
                  {"적용 화면"}
                </p>
                <p
                  data-node-id={"149:50618"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[951px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[665px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "951px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "665px",
                    } as CSSProperties
                  }
                >
                  {"책임"}
                </p>
                <div
                  data-node-id={"149:50619"}
                  data-name={"Row 1"}
                  className={
                    "absolute bg-[#100e16] h-[77px] left-0 top-[56px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "77px",
                      left: "0",
                      top: "56px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50620"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[23.65px] w-[368px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "23.65px",
                        width: "368px",
                      } as CSSProperties
                    }
                  >
                    {"SpreadBoard.tsx"}
                  </p>
                  <p
                    data-node-id={"149:50621"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[416px] not-italic text-[#b8b2c0] text-[20px] top-[23.65px] w-[503px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "416px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.65px",
                        width: "503px",
                      } as CSSProperties
                    }
                  >
                    {"목록 미리보기 · 상세 배열"}
                  </p>
                  <p
                    data-node-id={"149:50622"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[951px] not-italic text-[#b8b2c0] text-[20px] top-[23.65px] w-[665px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "951px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.65px",
                        width: "665px",
                      } as CSSProperties
                    }
                  >
                    {"공통 positions 좌표 · 카드 비율 · 관계선 렌더"}
                  </p>
                  <div
                    data-node-id={"149:50623"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[76px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "76px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:50624"}
                  data-name={"Row 2"}
                  className={
                    "absolute bg-[#100e16] h-[77px] left-0 top-[133px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "77px",
                      left: "0",
                      top: "133px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50625"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[23.65px] w-[368px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "23.65px",
                        width: "368px",
                      } as CSSProperties
                    }
                  >
                    {"Scene.tsx / Common.tsx"}
                  </p>
                  <p
                    data-node-id={"149:50626"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[416px] not-italic text-[#b8b2c0] text-[20px] top-[23.65px] w-[503px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "416px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.65px",
                        width: "503px",
                      } as CSSProperties
                    }
                  >
                    {"홈 · 상세"}
                  </p>
                  <p
                    data-node-id={"149:50627"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[951px] not-italic text-[#b8b2c0] text-[20px] top-[23.65px] w-[665px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "951px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.65px",
                        width: "665px",
                      } as CSSProperties
                    }
                  >
                    {"배경·주제 색상 / Badge·SpreadNumber·DeckTitle"}
                  </p>
                  <div
                    data-node-id={"149:50628"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[76px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "76px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:50629"}
                  data-name={"Row 3"}
                  className={
                    "absolute bg-[#100e16] h-[77px] left-0 top-[210px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "77px",
                      left: "0",
                      top: "210px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50630"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[23.65px] w-[368px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "23.65px",
                        width: "368px",
                      } as CSSProperties
                    }
                  >
                    {"DrawEditor.tsx / Selectors.tsx"}
                  </p>
                  <p
                    data-node-id={"149:50631"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[416px] not-italic text-[#b8b2c0] text-[20px] top-[23.65px] w-[503px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "416px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.65px",
                        width: "503px",
                      } as CSSProperties
                    }
                  >
                    {"상세 · 입력 패널"}
                  </p>
                  <p
                    data-node-id={"149:50632"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[951px] not-italic text-[#b8b2c0] text-[20px] top-[23.65px] w-[665px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "951px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.65px",
                        width: "665px",
                      } as CSSProperties
                    }
                  >
                    {"카드 검색·덱 선택·무작위 뽑기·보조 추가"}
                  </p>
                  <div
                    data-node-id={"149:50633"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[76px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "76px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:50634"}
                  data-name={"Row 4"}
                  className={
                    "absolute bg-[#100e16] h-[77px] left-0 top-[287px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "77px",
                      left: "0",
                      top: "287px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50635"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[23.65px] w-[368px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "23.65px",
                        width: "368px",
                      } as CSSProperties
                    }
                  >
                    {"TarotCard.tsx / SceneViewer.tsx"}
                  </p>
                  <p
                    data-node-id={"149:50636"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[416px] not-italic text-[#b8b2c0] text-[20px] top-[23.65px] w-[503px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "416px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.65px",
                        width: "503px",
                      } as CSSProperties
                    }
                  >
                    {"상세"}
                  </p>
                  <p
                    data-node-id={"149:50637"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[951px] not-italic text-[#b8b2c0] text-[20px] top-[23.65px] w-[665px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "951px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.65px",
                        width: "665px",
                      } as CSSProperties
                    }
                  >
                    {"원화·카드명·방향 · 배경 보기"}
                  </p>
                  <div
                    data-node-id={"149:50638"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[76px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "76px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:50639"}
                  data-name={"Row 5"}
                  className={
                    "absolute bg-[#100e16] h-[77px] left-0 top-[364px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "77px",
                      left: "0",
                      top: "364px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50640"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[23.65px] w-[368px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "23.65px",
                        width: "368px",
                      } as CSSProperties
                    }
                  >
                    {"ReadingExport.tsx"}
                  </p>
                  <p
                    data-node-id={"149:50641"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[416px] not-italic text-[#b8b2c0] text-[20px] top-[23.65px] w-[503px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "416px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.65px",
                        width: "503px",
                      } as CSSProperties
                    }
                  >
                    {"상세 · 결과 내보내기"}
                  </p>
                  <p
                    data-node-id={"149:50642"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[951px] not-italic text-[#b8b2c0] text-[20px] top-[23.65px] w-[665px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "951px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.65px",
                        width: "665px",
                      } as CSSProperties
                    }
                  >
                    {"PNG/PDF · 빈 상태·진행 중·오류 안내"}
                  </p>
                  <div
                    data-node-id={"149:50643"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[76px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "76px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:50644"}
                  data-name={"Row 6"}
                  className={
                    "absolute bg-[#100e16] h-[77px] left-0 top-[441px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "77px",
                      left: "0",
                      top: "441px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50645"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[23.65px] w-[368px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "23.65px",
                        width: "368px",
                      } as CSSProperties
                    }
                  >
                    {"ReaderBar / templates"}
                  </p>
                  <p
                    data-node-id={"149:50646"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[416px] not-italic text-[#b8b2c0] text-[20px] top-[23.65px] w-[503px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "416px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.65px",
                        width: "503px",
                      } as CSSProperties
                    }
                  >
                    {"덱별 해설서"}
                  </p>
                  <p
                    data-node-id={"149:50647"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[951px] not-italic text-[#b8b2c0] text-[20px] top-[23.65px] w-[665px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "951px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.65px",
                        width: "665px",
                      } as CSSProperties
                    }
                  >
                    {"공통 메뉴·틀 재사용, 덱별 원문 데이터 분리"}
                  </p>
                  <div
                    data-node-id={"149:50648"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[76px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "76px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
              </div>
              <div
                data-node-id={"149:50649"}
                data-name={"Shared component data model"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[104px] left-[144px] not-italic rounded-[10px] top-[854px] w-[1632px] whitespace-pre-wrap"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "104px",
                    left: "144px",
                    fontStyle: "normal",
                    borderRadius: "10px",
                    top: "854px",
                    width: "1632px",
                    whiteSpace: "pre-wrap",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50650"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[#f8f1e9] text-[24px] top-[14px] w-[1584px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "14px",
                      width: "1584px",
                    } as CSSProperties
                  }
                >
                  {
                    "home.tsx  ·  spreads.tsx  →  SpreadBoard  +  Scene  +  Common"
                  }
                </p>
                <p
                  data-node-id={"149:50651"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#b8b2c0] text-[20px] top-[52px] w-[1584px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "52px",
                      width: "1584px",
                    } as CSSProperties
                  }
                >
                  {
                    "소스: spreads.json / relationships.json  →  catalog.ts  →  공통 배열·화면별 입력"
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </DesktopBoard>
      <div
        className={"mobile-board"}
        style={{ "--reader-bg": "inherit" } as CSSProperties}
      >
        <div className={"reader-inner"}>
          <p className={"reader-meta"}>
            {
              "\n              CASE 04 / TAROT ARCHIVE · COMPONENT MANAGEMENT\n            "
            }
          </p>
          <p className={"reader-meta"}>{"05"}</p>
          <h2 className={"reader-label"}>
            {
              "\n              목록과 상세가 같은 컴포넌트를 참조하는 구조\n            "
            }
          </h2>
          <p className={"reader-copy"}>
            {
              "\n              저장소 실제 import와 파일을 확인해 공통 레이어와 화면별 책임을\n              구분.\n            "
            }
          </p>
          <div
            className={"reader-table-scroll"}
            role={"region"}
            aria-label={"실제 컴포넌트 인벤토리"}
          >
            <table>
              <caption>
                {"\n                  실제 컴포넌트 인벤토리\n                "}
              </caption>
              <thead>
                <tr>
                  <th scope={"col"}>{"컴포넌트"}</th>
                  <th scope={"col"}>{"적용 화면"}</th>
                  <th scope={"col"}>{"책임과 기능"}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope={"row"}>{"SpreadBoard.tsx"}</th>
                  <td>{"\n목록 미리보기 · 상세 배열"}</td>
                  <td>{"\n공통 positions 좌표 · 카드 비율 · 관계선 렌더"}</td>
                </tr>
                <tr>
                  <th scope={"row"}>{"Scene.tsx / Common.tsx"}</th>
                  <td>{"\n홈 · 상세"}</td>
                  <td>{"\n배경·주제 색상 / Badge·SpreadNumber·DeckTitle"}</td>
                </tr>
                <tr>
                  <th scope={"row"}>{"DrawEditor.tsx / Selectors.tsx"}</th>
                  <td>{"\n상세 · 입력 패널"}</td>
                  <td>{"\n카드 검색·덱 선택·무작위 뽑기·보조 추가"}</td>
                </tr>
                <tr>
                  <th scope={"row"}>{"TarotCard.tsx / SceneViewer.tsx"}</th>
                  <td>{"\n상세"}</td>
                  <td>{"\n원화·카드명·방향 · 배경 보기"}</td>
                </tr>
                <tr>
                  <th scope={"row"}>{"ReadingExport.tsx"}</th>
                  <td>{"\n상세 · 결과 내보내기"}</td>
                  <td>{"\nPNG/PDF · 빈 상태·진행 중·오류 안내"}</td>
                </tr>
                <tr>
                  <th scope={"row"}>{"ReaderBar / templates"}</th>
                  <td>{"\n덱별 해설서"}</td>
                  <td>{"\n공통 메뉴·틀 재사용, 덱별 원문 데이터 분리"}</td>
                </tr>
              </tbody>
            </table>
            <div className={"reader-table-list"}>
              <h3 className={"reader-label"}>{"실제 컴포넌트 인벤토리"}</h3>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"SpreadBoard.tsx"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"적용 화면"}</dt>
                  <dd>{"목록 미리보기 · 상세 배열"}</dd>
                  <dt>{"책임과 기능"}</dt>
                  <dd>{"공통 positions 좌표 · 카드 비율 · 관계선 렌더"}</dd>
                </dl>
              </div>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"Scene.tsx / Common.tsx"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"적용 화면"}</dt>
                  <dd>{"홈 · 상세"}</dd>
                  <dt>{"책임과 기능"}</dt>
                  <dd>{"배경·주제 색상 / Badge·SpreadNumber·DeckTitle"}</dd>
                </dl>
              </div>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>
                  {"DrawEditor.tsx / Selectors.tsx"}
                </h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"적용 화면"}</dt>
                  <dd>{"상세 · 입력 패널"}</dd>
                  <dt>{"책임과 기능"}</dt>
                  <dd>{"카드 검색·덱 선택·무작위 뽑기·보조 추가"}</dd>
                </dl>
              </div>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>
                  {"TarotCard.tsx / SceneViewer.tsx"}
                </h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"적용 화면"}</dt>
                  <dd>{"상세"}</dd>
                  <dt>{"책임과 기능"}</dt>
                  <dd>{"원화·카드명·방향 · 배경 보기"}</dd>
                </dl>
              </div>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"ReadingExport.tsx"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"적용 화면"}</dt>
                  <dd>{"상세 · 결과 내보내기"}</dd>
                  <dt>{"책임과 기능"}</dt>
                  <dd>{"PNG/PDF · 빈 상태·진행 중·오류 안내"}</dd>
                </dl>
              </div>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"ReaderBar / templates"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"적용 화면"}</dt>
                  <dd>{"덱별 해설서"}</dd>
                  <dt>{"책임과 기능"}</dt>
                  <dd>{"공통 메뉴·틀 재사용, 덱별 원문 데이터 분리"}</dd>
                </dl>
              </div>
            </div>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-label"}>
              {
                "\n                home.tsx · spreads.tsx → SpreadBoard + Scene + Common\n              "
              }
            </p>
            <p className={"reader-copy"}>
              {
                "\n                소스: spreads.json / relationships.json → catalog.ts → 공통\n                배열·화면별 입력\n              "
              }
            </p>
          </div>
        </div>
      </div>
    </CaseBoard>
  );
}

function CaseSection06() {
  return (
    <CaseBoard
      className={"case-board synced-board"}
      aria-label={"정적 파일에서 데이터·컴포넌트 기반 구조로"}
      data-board-height={"982"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "982",
            aspectRatio: "1920 / 982",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "982px" } as CSSProperties}
        >
          <div
            data-node-id={"85:19523"}
            data-name={"06 | Development · 구현 구조 및 리팩터링"}
            className={
              "content-stretch flex flex-col items-start relative size-full"
            }
            style={
              {
                alignContent: "stretch",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                position: "relative",
                width: "100%",
                height: "100%",
              } as CSSProperties
            }
          >
            <div
              data-node-id={"149:50658"}
              data-name={"Content / 06 | Development · 구현 구조 및 리팩터링"}
              className={
                "bg-[#100e16] h-[982px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "#100e16",
                  height: "982px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39413"}
                data-case-heading={"true"}
                className={
                  "[word-break:break-word] absolute h-[144px] left-[144px] not-italic top-[96px] w-[1632px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    height: "144px",
                    left: "144px",
                    fontStyle: "normal",
                    top: "96px",
                    width: "1632px",
                  } as CSSProperties
                }
                eyebrowProps={{
                  "data-node-id": "149:39414",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#e8cca1] text-[16px] top-0 w-[1420px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#e8cca1",
                    fontSize: "16px",
                    top: "0",
                    width: "1420px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 04 / TAROT ARCHIVE  ·  DEVELOPMENT"}</>}
                titleProps={{
                  "data-node-id": "149:39417",
                  className:
                    "absolute figma-font-pretendard-bold leading-[60px] left-0 text-[#f8f1e9] text-[48px] top-[36px] w-[1632px] case-section-title",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "700",
                    lineHeight: "60px",
                    left: "0",
                    color: "#f8f1e9",
                    fontSize: "48px",
                    top: "36px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                heading={<>{"정적 파일에서 데이터·컴포넌트 기반 구조로"}</>}
                leadProps={{
                  "data-node-id": "149:39418",
                  className:
                    "absolute figma-font-pretendard-regular leading-[30px] left-0 text-[#b8b2c0] text-[20px] top-[108px] w-[1632px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "30px",
                    left: "0",
                    color: "#b8b2c0",
                    fontSize: "20px",
                    top: "108px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                lead={
                  <>
                    {
                      "v24 → v25 전환 결정과 소스 코드 구조 / React · TypeScript · Vite · HTML/CSS/JavaScript."
                    }
                  </>
                }
              />
              <div
                data-node-id={"149:50660"}
                data-name={"Before / v24"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[230px] left-[144px] not-italic rounded-[12px] top-[288px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "230px",
                    left: "144px",
                    fontStyle: "normal",
                    borderRadius: "12px",
                    top: "288px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50662"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[24px] left-[24px] text-[#e8cca1] text-[16px] top-[24px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#e8cca1",
                      fontSize: "16px",
                      top: "24px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"BEFORE / 24판"}
                </p>
                <p
                  data-node-id={"149:50663"}
                  className={
                    "absolute figma-font-pretendard-bold leading-[44px] left-[24px] text-[#f8f1e9] text-[32px] top-[60px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "44px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "32px",
                      top: "60px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"개별 정적 HTML"}
                </p>
                <div
                  data-node-id={"149:50664"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[0] left-[24px] text-[#b8b2c0] text-[20px] top-[116px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "116px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"975개 파일 · 76.69MB"}
                  </p>
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"HTML 8개, JS·CSS 각 11개"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"미리보기와 상세 구조 중복 관리"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"149:50665"}
                data-name={"After / v25"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[230px] left-[calc(33.33%+56px)] not-italic rounded-[12px] top-[288px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "230px",
                    left: "calc(33.33% + 56px)",
                    fontStyle: "normal",
                    borderRadius: "12px",
                    top: "288px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50667"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[24px] left-[24px] text-[#e8cca1] text-[16px] top-[24px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#e8cca1",
                      fontSize: "16px",
                      top: "24px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"AFTER / 25판"}
                </p>
                <p
                  data-node-id={"149:50668"}
                  className={
                    "absolute figma-font-pretendard-bold leading-[44px] left-[24px] text-[#f8f1e9] text-[32px] top-[60px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "44px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "32px",
                      top: "60px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"React + TypeScript"}
                </p>
                <div
                  data-node-id={"149:50669"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[0] left-[24px] text-[#b8b2c0] text-[20px] top-[116px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "116px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"공통 화면·배열 컴포넌트"}
                  </p>
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"덱 5종의 데이터·해설 분리"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"저장 형식·URL 호환 검증"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"149:50670"}
                data-name={"Build / Vite"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[230px] left-[calc(66.67%-32px)] not-italic rounded-[12px] top-[288px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "230px",
                    left: "calc(66.67% - 32px)",
                    fontStyle: "normal",
                    borderRadius: "12px",
                    top: "288px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50672"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[24px] left-[24px] text-[#e8cca1] text-[16px] top-[24px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#e8cca1",
                      fontSize: "16px",
                      top: "24px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"BUILD / VITE"}
                </p>
                <p
                  data-node-id={"149:50673"}
                  className={
                    "absolute figma-font-pretendard-bold leading-[44px] left-[24px] text-[#f8f1e9] text-[32px] top-[60px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "44px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "32px",
                      top: "60px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"웹 · 오프라인"}
                </p>
                <div
                  data-node-id={"149:50674"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[0] left-[24px] text-[#b8b2c0] text-[20px] top-[116px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "116px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"npm ci → npm test"}
                  </p>
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"npm run build → dist/"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"npm run build:offline → offline/"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"149:50675"}
                data-name={"실제 소스 폴더 구조"}
                className={
                  "absolute h-[320px] left-[144px] top-[566px] w-[1632px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "320px",
                    left: "144px",
                    top: "566px",
                    width: "1632px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50676"}
                  data-name={"Header fill"}
                  className={
                    "absolute bg-[#1b1923] h-[56px] left-0 top-0 w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#1b1923",
                      height: "56px",
                      left: "0",
                      top: "0",
                      width: "1632px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50677"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[398px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "16px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "398px",
                    } as CSSProperties
                  }
                >
                  {"경로"}
                </p>
                <p
                  data-node-id={"149:50678"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[446px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[1170px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "446px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "1170px",
                    } as CSSProperties
                  }
                >
                  {"책임과 관리 기준"}
                </p>
                <div
                  data-node-id={"149:50679"}
                  data-name={"Row 1"}
                  className={
                    "absolute bg-[#100e16] h-[66px] left-0 top-[56px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "66px",
                      left: "0",
                      top: "56px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50680"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[18.15px] w-[398px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "18.15px",
                        width: "398px",
                      } as CSSProperties
                    }
                  >
                    {"src/data/"}
                  </p>
                  <p
                    data-node-id={"149:50681"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[446px] not-italic text-[#b8b2c0] text-[20px] top-[18.15px] w-[1170px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "446px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "18.15px",
                        width: "1170px",
                      } as CSSProperties
                    }
                  >
                    {
                      "spreads.json · relationships.json · 덱별 cards.json/readings.json (ID·좌표·내용)"
                    }
                  </p>
                  <div
                    data-node-id={"149:50682"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[65px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "65px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:50683"}
                  data-name={"Row 2"}
                  className={
                    "absolute bg-[#100e16] h-[66px] left-0 top-[122px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "66px",
                      left: "0",
                      top: "122px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50684"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[18.15px] w-[398px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "18.15px",
                        width: "398px",
                      } as CSSProperties
                    }
                  >
                    {"src/components/"}
                  </p>
                  <p
                    data-node-id={"149:50685"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[446px] not-italic text-[#b8b2c0] text-[20px] top-[18.15px] w-[1170px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "446px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "18.15px",
                        width: "1170px",
                      } as CSSProperties
                    }
                  >
                    {"SpreadBoard, DrawEditor, ReadingExport 등 공유 UI 배치"}
                  </p>
                  <div
                    data-node-id={"149:50686"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[65px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "65px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:50687"}
                  data-name={"Row 3"}
                  className={
                    "absolute bg-[#100e16] h-[66px] left-0 top-[188px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "66px",
                      left: "0",
                      top: "188px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50688"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[18.15px] w-[398px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "18.15px",
                        width: "398px",
                      } as CSSProperties
                    }
                  >
                    {"src/model/ · src/readers/"}
                  </p>
                  <p
                    data-node-id={"149:50689"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[446px] not-italic text-[#b8b2c0] text-[20px] top-[18.15px] w-[1170px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "446px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "18.15px",
                        width: "1170px",
                      } as CSSProperties
                    }
                  >
                    {"검색·저장·중복 검사·탐색 / 덱별 고유 JS 및 공통 이동"}
                  </p>
                  <div
                    data-node-id={"149:50690"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[65px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "65px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:50691"}
                  data-name={"Row 4"}
                  className={
                    "absolute bg-[#100e16] h-[66px] left-0 top-[254px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "66px",
                      left: "0",
                      top: "254px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50692"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[18.15px] w-[398px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "18.15px",
                        width: "398px",
                      } as CSSProperties
                    }
                  >
                    {"src/styles/ · public/"}
                  </p>
                  <p
                    data-node-id={"149:50693"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[446px] not-italic text-[#b8b2c0] text-[20px] top-[18.15px] w-[1170px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "446px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "18.15px",
                        width: "1170px",
                      } as CSSProperties
                    }
                  >
                    {"공통·페이지별 스타일과 이미지·폰트 리소스 관리"}
                  </p>
                  <div
                    data-node-id={"149:50694"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[65px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "65px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </DesktopBoard>
      <div
        className={"mobile-board"}
        style={{ "--reader-bg": "inherit" } as CSSProperties}
      >
        <div className={"reader-inner"}>
          <p className={"reader-meta"}>
            {"CASE 04 / TAROT ARCHIVE · DEVELOPMENT"}
          </p>
          <p className={"reader-meta"}>{"06"}</p>
          <h2 className={"reader-label"}>
            {
              "\n              정적 파일에서 데이터·컴포넌트 기반 구조로\n            "
            }
          </h2>
          <p className={"reader-copy"}>
            {
              "\n              v24 → v25 전환 결정과 소스 코드 구조 / React · TypeScript · Vite ·\n              HTML/CSS/JavaScript.\n            "
            }
          </p>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"BEFORE / 24판"}</p>
            <h3 className={"reader-label"}>{"개별 정적 HTML"}</h3>
            <p className={"reader-copy"}>{"975개 파일 · 76.69MB"}</p>
            <p className={"reader-copy"}>{"HTML 8개, JS·CSS 각 11개"}</p>
            <p className={"reader-copy"}>{"미리보기와 상세 구조 중복 관리"}</p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"AFTER / 25판"}</p>
            <h3 className={"reader-label"}>{"React + TypeScript"}</h3>
            <p className={"reader-copy"}>{"공통 화면·배열 컴포넌트"}</p>
            <p className={"reader-copy"}>{"덱 5종의 데이터·해설 분리"}</p>
            <p className={"reader-copy"}>{"저장 형식·URL 호환 검증"}</p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"BUILD / VITE"}</p>
            <h3 className={"reader-label"}>{"웹 · 오프라인"}</h3>
            <p className={"reader-copy"}>{"npm ci → npm test"}</p>
            <p className={"reader-copy"}>{"npm run build → dist/"}</p>
            <p className={"reader-copy"}>
              {"npm run build:offline → offline/"}
            </p>
          </div>
          <div
            className={"reader-table-scroll"}
            role={"region"}
            aria-label={"실제 소스 폴더 구조"}
          >
            <table>
              <caption>
                {"\n                  실제 소스 폴더 구조\n                "}
              </caption>
              <thead>
                <tr>
                  <th scope={"col"}>{"폴더"}</th>
                  <th scope={"col"}>{"역할"}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope={"row"}>{"src/data/"}</th>
                  <td>
                    {
                      "\n\n                      spreads.json · relationships.json · 덱별\n                      cards.json/readings.json (ID·좌표·내용)\n                    "
                    }
                  </td>
                </tr>
                <tr>
                  <th scope={"row"}>{"src/components/"}</th>
                  <td>
                    {
                      "\n\n                      SpreadBoard, DrawEditor, ReadingExport 등 공유 UI 배치\n                    "
                    }
                  </td>
                </tr>
                <tr>
                  <th scope={"row"}>{"src/model/ · src/readers/"}</th>
                  <td>
                    {
                      "\n\n                      검색·저장·중복 검사·탐색 / 덱별 고유 JS 및 공통 이동\n                    "
                    }
                  </td>
                </tr>
                <tr>
                  <th scope={"row"}>{"src/styles/ · public/"}</th>
                  <td>{"\n공통·페이지별 스타일과 이미지·폰트 리소스 관리"}</td>
                </tr>
              </tbody>
            </table>
            <div className={"reader-table-list"}>
              <h3 className={"reader-label"}>{"실제 소스 폴더 구조"}</h3>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"src/data/"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"역할"}</dt>
                  <dd>
                    {
                      "spreads.json · relationships.json · 덱별 cards.json/readings.json (ID·좌표·내용)"
                    }
                  </dd>
                </dl>
              </div>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"src/components/"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"역할"}</dt>
                  <dd>
                    {"SpreadBoard, DrawEditor, ReadingExport 등 공유 UI 배치"}
                  </dd>
                </dl>
              </div>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>
                  {"src/model/ · src/readers/"}
                </h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"역할"}</dt>
                  <dd>
                    {"검색·저장·중복 검사·탐색 / 덱별 고유 JS 및 공통 이동"}
                  </dd>
                </dl>
              </div>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"src/styles/ · public/"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"역할"}</dt>
                  <dd>{"공통·페이지별 스타일과 이미지·폰트 리소스 관리"}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CaseBoard>
  );
}

function CaseSection07() {
  return (
    <CaseBoard
      className={"case-board synced-board"}
      aria-label={"안정 버전과 게시 소스를 분리한 변경 관리"}
      data-board-height={"922"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "922",
            aspectRatio: "1920 / 922",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "922px" } as CSSProperties}
        >
          <div
            data-node-id={"85:19568"}
            data-name={"07 | Git & GitHub · 버전 관리"}
            className={
              "content-stretch flex flex-col items-start relative size-full"
            }
            style={
              {
                alignContent: "stretch",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                position: "relative",
                width: "100%",
                height: "100%",
              } as CSSProperties
            }
          >
            <div
              data-node-id={"149:50701"}
              data-name={"Content / 07 | Git & GitHub · 버전 관리"}
              className={
                "bg-[#100e16] h-[922px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "#100e16",
                  height: "922px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39413"}
                data-case-heading={"true"}
                className={
                  "[word-break:break-word] absolute h-[144px] left-[144px] not-italic top-[96px] w-[1632px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    height: "144px",
                    left: "144px",
                    fontStyle: "normal",
                    top: "96px",
                    width: "1632px",
                  } as CSSProperties
                }
                eyebrowProps={{
                  "data-node-id": "149:39414",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#e8cca1] text-[16px] top-0 w-[1420px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#e8cca1",
                    fontSize: "16px",
                    top: "0",
                    width: "1420px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 04 / TAROT ARCHIVE  ·  GIT / GITHUB"}</>}
                titleProps={{
                  "data-node-id": "149:39417",
                  className:
                    "absolute figma-font-pretendard-bold leading-[60px] left-0 text-[#f8f1e9] text-[48px] top-[36px] w-[1632px] case-section-title",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "700",
                    lineHeight: "60px",
                    left: "0",
                    color: "#f8f1e9",
                    fontSize: "48px",
                    top: "36px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                heading={<>{"안정 버전과 게시 소스를 분리한 변경 관리"}</>}
                leadProps={{
                  "data-node-id": "149:39418",
                  className:
                    "absolute figma-font-pretendard-regular leading-[30px] left-0 text-[#b8b2c0] text-[20px] top-[108px] w-[1632px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "30px",
                    left: "0",
                    color: "#b8b2c0",
                    fontSize: "20px",
                    top: "108px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                lead={
                  <>
                    {
                      "비공개 저장소 / main · stable/v24 / 게시 성공 후 단방향 동기화."
                    }
                  </>
                }
              />
              <div
                data-node-id={"149:50703"}
                data-name={"Version step 1"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[200px] left-[144px] not-italic rounded-[12px] top-[288px] w-[390px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "200px",
                    left: "144px",
                    fontStyle: "normal",
                    borderRadius: "12px",
                    top: "288px",
                    width: "390px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50705"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[24px] left-[24px] text-[#e8cca1] text-[16px] top-[24px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#e8cca1",
                      fontSize: "16px",
                      top: "24px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"01 / BASELINE"}
                </p>
                <p
                  data-node-id={"149:50706"}
                  className={
                    "absolute figma-font-pretendard-bold leading-[44px] left-[24px] text-[#f8f1e9] text-[32px] top-[60px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "44px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "32px",
                      top: "60px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"stable/v24"}
                </p>
                <div
                  data-node-id={"149:50707"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[0] left-[24px] text-[#b8b2c0] text-[20px] top-[116px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "116px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"전환 전 정적 사이트 보존"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"안정판 복원 기준"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"149:50708"}
                data-name={"Version step 2"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[200px] left-[calc(25%+78px)] not-italic rounded-[12px] top-[288px] w-[390px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "200px",
                    left: "calc(25% + 78px)",
                    fontStyle: "normal",
                    borderRadius: "12px",
                    top: "288px",
                    width: "390px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50710"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[24px] left-[24px] text-[#e8cca1] text-[16px] top-[24px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#e8cca1",
                      fontSize: "16px",
                      top: "24px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"02 / RELEASE"}
                </p>
                <p
                  data-node-id={"149:50711"}
                  className={
                    "absolute figma-font-pretendard-bold leading-[44px] left-[24px] text-[#f8f1e9] text-[32px] top-[60px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "44px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "32px",
                      top: "60px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"게시 성공 확인"}
                </p>
                <div
                  data-node-id={"149:50712"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[0] left-[24px] text-[#b8b2c0] text-[20px] top-[116px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "116px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"배포된 버전의 소스 변경분"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"및 경로 확인"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"149:50713"}
                data-name={"Version step 3"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[200px] left-[calc(50%+12px)] not-italic rounded-[12px] top-[288px] w-[390px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "200px",
                    left: "calc(50% + 12px)",
                    fontStyle: "normal",
                    borderRadius: "12px",
                    top: "288px",
                    width: "390px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50715"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[24px] left-[24px] text-[#e8cca1] text-[16px] top-[24px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#e8cca1",
                      fontSize: "16px",
                      top: "24px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"03 / SYNC"}
                </p>
                <p
                  data-node-id={"149:50716"}
                  className={
                    "absolute figma-font-pretendard-bold leading-[44px] left-[24px] text-[#f8f1e9] text-[32px] top-[60px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "44px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "32px",
                      top: "60px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"main 반영"}
                </p>
                <div
                  data-node-id={"149:50717"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[0] left-[24px] text-[#b8b2c0] text-[20px] top-[116px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "116px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"매시간 변경분 비교"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"변경 파일만 커밋"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"149:50718"}
                data-name={"Version step 4"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[200px] left-[calc(75%-54px)] not-italic rounded-[12px] top-[288px] w-[390px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "200px",
                    left: "calc(75% - 54px)",
                    fontStyle: "normal",
                    borderRadius: "12px",
                    top: "288px",
                    width: "390px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50720"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[24px] left-[24px] text-[#e8cca1] text-[16px] top-[24px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#e8cca1",
                      fontSize: "16px",
                      top: "24px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"04 / VERIFY"}
                </p>
                <p
                  data-node-id={"149:50721"}
                  className={
                    "absolute figma-font-pretendard-bold leading-[44px] left-[24px] text-[#f8f1e9] text-[32px] top-[60px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "44px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "32px",
                      top: "60px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  {"충돌·일치 검사"}
                </p>
                <div
                  data-node-id={"149:50722"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[0] left-[24px] text-[#b8b2c0] text-[20px] top-[116px] w-[342px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "116px",
                      width: "342px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"같은 파일에 다른 변경이 있으면"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"덮어쓰지 않고 대조"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"149:50723"}
                data-name={"GitHub 커밋 확인"}
                className={
                  "absolute h-[290px] left-[144px] top-[536px] w-[1632px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "290px",
                    left: "144px",
                    top: "536px",
                    width: "1632px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50724"}
                  data-name={"Header fill"}
                  className={
                    "absolute bg-[#1b1923] h-[56px] left-0 top-0 w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#1b1923",
                      height: "56px",
                      left: "0",
                      top: "0",
                      width: "1632px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50725"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[178px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "16px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "178px",
                    } as CSSProperties
                  }
                >
                  {"버전"}
                </p>
                <p
                  data-node-id={"149:50726"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[226px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[273px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "226px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "273px",
                    } as CSSProperties
                  }
                >
                  {"커밋 SHA"}
                </p>
                <p
                  data-node-id={"149:50727"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[531px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[163px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "531px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "163px",
                    } as CSSProperties
                  }
                >
                  {"변경 파일"}
                </p>
                <p
                  data-node-id={"149:50728"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[726px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[890px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "726px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "890px",
                    } as CSSProperties
                  }
                >
                  {"대표 변경 경로"}
                </p>
                <div
                  data-node-id={"149:50729"}
                  data-name={"Row 1"}
                  className={
                    "absolute bg-[#100e16] h-[78px] left-0 top-[56px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "78px",
                      left: "0",
                      top: "56px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50730"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[23.48px] w-[178px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "23.48px",
                        width: "178px",
                      } as CSSProperties
                    }
                  >
                    {"v32"}
                  </p>
                  <p
                    data-node-id={"149:50731"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[226px] not-italic text-[#b8b2c0] text-[20px] top-[23.48px] w-[273px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "226px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.48px",
                        width: "273px",
                      } as CSSProperties
                    }
                  >
                    {"740efdd"}
                  </p>
                  <p
                    data-node-id={"149:50732"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[531px] not-italic text-[#b8b2c0] text-[20px] top-[23.48px] w-[163px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "531px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.48px",
                        width: "163px",
                      } as CSSProperties
                    }
                  >
                    {"1개"}
                  </p>
                  <p
                    data-node-id={"149:50733"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[726px] not-italic text-[#b8b2c0] text-[20px] top-[23.48px] w-[890px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "726px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.48px",
                        width: "890px",
                      } as CSSProperties
                    }
                  >
                    {"src/styles/home.css"}
                  </p>
                  <div
                    data-node-id={"149:50734"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[77px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "77px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:50735"}
                  data-name={"Row 2"}
                  className={
                    "absolute bg-[#100e16] h-[78px] left-0 top-[134px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "78px",
                      left: "0",
                      top: "134px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50736"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[23.48px] w-[178px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "23.48px",
                        width: "178px",
                      } as CSSProperties
                    }
                  >
                    {"v33"}
                  </p>
                  <p
                    data-node-id={"149:50737"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[226px] not-italic text-[#b8b2c0] text-[20px] top-[23.48px] w-[273px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "226px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.48px",
                        width: "273px",
                      } as CSSProperties
                    }
                  >
                    {"2acfdd4"}
                  </p>
                  <p
                    data-node-id={"149:50738"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[531px] not-italic text-[#b8b2c0] text-[20px] top-[23.48px] w-[163px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "531px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.48px",
                        width: "163px",
                      } as CSSProperties
                    }
                  >
                    {"20개"}
                  </p>
                  <p
                    data-node-id={"149:50739"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[726px] not-italic text-[#b8b2c0] text-[20px] top-[23.48px] w-[890px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "726px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.48px",
                        width: "890px",
                      } as CSSProperties
                    }
                  >
                    {"relationships.json · catalog.ts · UI · tests"}
                  </p>
                  <div
                    data-node-id={"149:50740"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[77px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "77px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:50741"}
                  data-name={"Row 3"}
                  className={
                    "absolute bg-[#100e16] h-[78px] left-0 top-[212px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "78px",
                      left: "0",
                      top: "212px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50742"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[23.48px] w-[178px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "23.48px",
                        width: "178px",
                      } as CSSProperties
                    }
                  >
                    {"v42"}
                  </p>
                  <p
                    data-node-id={"149:50743"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[226px] not-italic text-[#b8b2c0] text-[20px] top-[23.48px] w-[273px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "226px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.48px",
                        width: "273px",
                      } as CSSProperties
                    }
                  >
                    {"ffa17fa"}
                  </p>
                  <p
                    data-node-id={"149:50744"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[531px] not-italic text-[#b8b2c0] text-[20px] top-[23.48px] w-[163px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "531px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.48px",
                        width: "163px",
                      } as CSSProperties
                    }
                  >
                    {"9개"}
                  </p>
                  <p
                    data-node-id={"149:50745"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[726px] not-italic text-[#b8b2c0] text-[20px] top-[23.48px] w-[890px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "726px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "23.48px",
                        width: "890px",
                      } as CSSProperties
                    }
                  >
                    {"Scene.tsx · arrays.css · home/spreads.css · tests"}
                  </p>
                  <div
                    data-node-id={"149:50746"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[77px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "77px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </DesktopBoard>
      <div
        className={"mobile-board"}
        style={{ "--reader-bg": "inherit" } as CSSProperties}
      >
        <div className={"reader-inner"}>
          <p className={"reader-meta"}>
            {"CASE 04 / TAROT ARCHIVE · GIT / GITHUB"}
          </p>
          <p className={"reader-meta"}>{"07"}</p>
          <h2 className={"reader-label"}>
            {
              "\n              안정 버전과 게시 소스를 분리한 변경 관리\n            "
            }
          </h2>
          <p className={"reader-copy"}>
            {
              "\n              비공개 저장소 / main · stable/v24 / 게시 성공 후 단방향 동기화.\n            "
            }
          </p>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"01 / BASELINE"}</p>
            <h3 className={"reader-label"}>{"stable/v24"}</h3>
            <p className={"reader-copy"}>{"전환 전 정적 사이트 보존"}</p>
            <p className={"reader-copy"}>{"안정판 복원 기준"}</p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"02 / RELEASE"}</p>
            <h3 className={"reader-label"}>{"게시 성공 확인"}</h3>
            <p className={"reader-copy"}>{"배포된 버전의 소스 변경분"}</p>
            <p className={"reader-copy"}>{"및 경로 확인"}</p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"03 / SYNC"}</p>
            <h3 className={"reader-label"}>{"main 반영"}</h3>
            <p className={"reader-copy"}>{"매시간 변경분 비교"}</p>
            <p className={"reader-copy"}>{"변경 파일만 커밋"}</p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"04 / VERIFY"}</p>
            <h3 className={"reader-label"}>{"충돌·일치 검사"}</h3>
            <p className={"reader-copy"}>{"같은 파일에 다른 변경이 있으면"}</p>
            <p className={"reader-copy"}>{"덮어쓰지 않고 대조"}</p>
          </div>
          <div
            className={"reader-table-scroll"}
            role={"region"}
            aria-label={"GitHub 커밋 확인"}
          >
            <table>
              <caption>
                {"\n                  GitHub 커밋 확인\n                "}
              </caption>
              <thead>
                <tr>
                  <th scope={"col"}>{"버전"}</th>
                  <th scope={"col"}>{"커밋"}</th>
                  <th scope={"col"}>{"변경 파일 수"}</th>
                  <th scope={"col"}>{"주요 변경"}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope={"row"}>{"v32"}</th>
                  <td>{"\n740efdd"}</td>
                  <td>{"\n1개"}</td>
                  <td>{"\nsrc/styles/home.css"}</td>
                </tr>
                <tr>
                  <th scope={"row"}>{"v33"}</th>
                  <td>{"\n2acfdd4"}</td>
                  <td>{"\n20개"}</td>
                  <td>{"\nrelationships.json · catalog.ts · UI · tests"}</td>
                </tr>
                <tr>
                  <th scope={"row"}>{"v42"}</th>
                  <td>{"\nffa17fa"}</td>
                  <td>{"\n9개"}</td>
                  <td>
                    {"\nScene.tsx · arrays.css · home/spreads.css · tests"}
                  </td>
                </tr>
              </tbody>
            </table>
            <div className={"reader-table-list"}>
              <h3 className={"reader-label"}>{"GitHub 커밋 확인"}</h3>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"v32"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"커밋"}</dt>
                  <dd>{"740efdd"}</dd>
                  <dt>{"변경 파일 수"}</dt>
                  <dd>{"1개"}</dd>
                  <dt>{"주요 변경"}</dt>
                  <dd>{"src/styles/home.css"}</dd>
                </dl>
              </div>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"v33"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"커밋"}</dt>
                  <dd>{"2acfdd4"}</dd>
                  <dt>{"변경 파일 수"}</dt>
                  <dd>{"20개"}</dd>
                  <dt>{"주요 변경"}</dt>
                  <dd>{"relationships.json · catalog.ts · UI · tests"}</dd>
                </dl>
              </div>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"v42"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"커밋"}</dt>
                  <dd>{"ffa17fa"}</dd>
                  <dt>{"변경 파일 수"}</dt>
                  <dd>{"9개"}</dd>
                  <dt>{"주요 변경"}</dt>
                  <dd>{"Scene.tsx · arrays.css · home/spreads.css · tests"}</dd>
                </dl>
              </div>
            </div>
          </div>
          <p className={"reader-label"}>
            <span>{"v32 커밋 "}</span>
          </p>
          <p className={"reader-label"}>
            <span>{"v33 커밋 "}</span>
          </p>
          <p className={"reader-label"}>
            <span>{"v42 커밋 "}</span>
          </p>
        </div>
      </div>
    </CaseBoard>
  );
}

function CaseSection08() {
  return (
    <CaseBoard
      className={"case-board synced-board"}
      aria-label={"공통화와 데이터 분리로 배포 용량을 줄이다"}
      data-board-height={"1034"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "1034",
            aspectRatio: "1920 / 1034",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "1034px" } as CSSProperties}
        >
          <div
            data-node-id={"85:19625"}
            data-name={"08 | Optimization · 최적화 결과"}
            className={
              "content-stretch flex flex-col items-start relative size-full"
            }
            style={
              {
                alignContent: "stretch",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                position: "relative",
                width: "100%",
                height: "100%",
              } as CSSProperties
            }
          >
            <div
              data-node-id={"149:50756"}
              data-name={"Content / 08 | Optimization · 최적화 결과"}
              className={
                "bg-[#100e16] h-[1034px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "#100e16",
                  height: "1034px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39413"}
                data-case-heading={"true"}
                className={
                  "[word-break:break-word] absolute h-[144px] left-[144px] not-italic top-[96px] w-[1632px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    height: "144px",
                    left: "144px",
                    fontStyle: "normal",
                    top: "96px",
                    width: "1632px",
                  } as CSSProperties
                }
                eyebrowProps={{
                  "data-node-id": "149:39414",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#e8cca1] text-[16px] top-0 w-[1420px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#e8cca1",
                    fontSize: "16px",
                    top: "0",
                    width: "1420px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 04 / TAROT ARCHIVE  ·  OPTIMIZATION"}</>}
                titleProps={{
                  "data-node-id": "149:39417",
                  className:
                    "absolute figma-font-pretendard-bold leading-[60px] left-0 text-[#f8f1e9] text-[48px] top-[36px] w-[1632px] case-section-title",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "700",
                    lineHeight: "60px",
                    left: "0",
                    color: "#f8f1e9",
                    fontSize: "48px",
                    top: "36px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                heading={<>{"공통화와 데이터 분리로 배포 용량을 줄이다"}</>}
                leadProps={{
                  "data-node-id": "149:39418",
                  className:
                    "absolute figma-font-pretendard-regular leading-[30px] left-0 text-[#b8b2c0] text-[20px] top-[108px] w-[1632px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "30px",
                    left: "0",
                    color: "#b8b2c0",
                    fontSize: "20px",
                    top: "108px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                lead={
                  <>
                    {
                      "25판 → 26판 당시 AI 보조 측정 기록. 웹 페이지 로드 시간이나 전환율로 확대 해석하지 않음."
                    }
                  </>
                }
              />
              <div
                data-node-id={"149:50758"}
                data-name={"전체 사이트"}
                className={
                  "absolute bg-[#1b1923] h-[268px] left-[144px] rounded-[12px] top-[288px] w-[804px]"
                }
                style={
                  {
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "268px",
                    left: "144px",
                    borderRadius: "12px",
                    top: "288px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50759"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[25px] not-italic text-[#f8f1e9] text-[24px] top-[20px] w-[750px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "25px",
                      fontStyle: "normal",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "20px",
                      width: "750px",
                    } as CSSProperties
                  }
                >
                  {"전체 사이트"}
                </p>
                <p
                  data-node-id={"149:50760"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[60px] left-[25px] not-italic text-[#e8cca1] text-[48px] top-[66px] w-[750px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "60px",
                      left: "25px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "48px",
                      top: "66px",
                      width: "750px",
                    } as CSSProperties
                  }
                >
                  {"11.5% 감소"}
                </p>
                <div
                  data-node-id={"149:50761"}
                  data-name={"Before bar"}
                  className={
                    "absolute bg-[#665c70] h-[16px] left-[25px] rounded-[8px] top-[136px] w-[565px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#665c70",
                      height: "16px",
                      left: "25px",
                      borderRadius: "8px",
                      top: "136px",
                      width: "565px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:50762"}
                  data-name={"After bar"}
                  className={
                    "absolute bg-[#e8cca1] h-[16px] left-[25px] rounded-[8px] top-[190px] w-[499.935px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#e8cca1",
                      height: "16px",
                      left: "25px",
                      borderRadius: "8px",
                      top: "190px",
                      width: "499.935px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50763"}
                  className={
                    "-translate-x-full [word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[779px] not-italic text-[#b8b2c0] text-[24px] text-right top-[124px] w-[184px]"
                  }
                  style={
                    {
                      translate: "-100% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "779px",
                      fontStyle: "normal",
                      color: "#b8b2c0",
                      fontSize: "24px",
                      textAlign: "right",
                      top: "124px",
                      width: "184px",
                    } as CSSProperties
                  }
                >
                  {"74.94MB"}
                </p>
                <p
                  data-node-id={"149:50764"}
                  className={
                    "-translate-x-full [word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[779px] not-italic text-[#f8f1e9] text-[24px] text-right top-[178px] w-[184px]"
                  }
                  style={
                    {
                      translate: "-100% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "779px",
                      fontStyle: "normal",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      textAlign: "right",
                      top: "178px",
                      width: "184px",
                    } as CSSProperties
                  }
                >
                  {"66.31MB"}
                </p>
                <p
                  data-node-id={"149:50765"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[25px] not-italic text-[#b8b2c0] text-[20px] top-[232px] w-[750px] whitespace-pre-wrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "25px",
                      fontStyle: "normal",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "232px",
                      width: "750px",
                      whiteSpace: "pre-wrap",
                    } as CSSProperties
                  }
                >
                  {"25판  /  26판"}
                </p>
              </div>
              <div
                data-node-id={"149:50766"}
                data-name={"JavaScript"}
                className={
                  "absolute bg-[#1b1923] h-[268px] left-[calc(50%+12px)] rounded-[12px] top-[288px] w-[804px]"
                }
                style={
                  {
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "268px",
                    left: "calc(50% + 12px)",
                    borderRadius: "12px",
                    top: "288px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50767"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[25px] not-italic text-[#f8f1e9] text-[24px] top-[20px] w-[750px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "25px",
                      fontStyle: "normal",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      top: "20px",
                      width: "750px",
                    } as CSSProperties
                  }
                >
                  {"JavaScript"}
                </p>
                <p
                  data-node-id={"149:50768"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[60px] left-[25px] not-italic text-[#e8cca1] text-[48px] top-[66px] w-[750px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "60px",
                      left: "25px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "48px",
                      top: "66px",
                      width: "750px",
                    } as CSSProperties
                  }
                >
                  {"72.9% 감소"}
                </p>
                <div
                  data-node-id={"149:50769"}
                  data-name={"Before bar"}
                  className={
                    "absolute bg-[#665c70] h-[16px] left-[25px] rounded-[8px] top-[136px] w-[565px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#665c70",
                      height: "16px",
                      left: "25px",
                      borderRadius: "8px",
                      top: "136px",
                      width: "565px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:50770"}
                  data-name={"After bar"}
                  className={
                    "absolute bg-[#e8cca1] h-[16px] left-[25px] rounded-[8px] top-[190px] w-[153.079px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#e8cca1",
                      height: "16px",
                      left: "25px",
                      borderRadius: "8px",
                      top: "190px",
                      width: "153.079px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50771"}
                  className={
                    "-translate-x-full [word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[779px] not-italic text-[#b8b2c0] text-[24px] text-right top-[124px] w-[184px]"
                  }
                  style={
                    {
                      translate: "-100% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "779px",
                      fontStyle: "normal",
                      color: "#b8b2c0",
                      fontSize: "24px",
                      textAlign: "right",
                      top: "124px",
                      width: "184px",
                    } as CSSProperties
                  }
                >
                  {"4.06MB"}
                </p>
                <p
                  data-node-id={"149:50772"}
                  className={
                    "-translate-x-full [word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[779px] not-italic text-[#f8f1e9] text-[24px] text-right top-[178px] w-[184px]"
                  }
                  style={
                    {
                      translate: "-100% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "779px",
                      fontStyle: "normal",
                      color: "#f8f1e9",
                      fontSize: "24px",
                      textAlign: "right",
                      top: "178px",
                      width: "184px",
                    } as CSSProperties
                  }
                >
                  {"1.10MB"}
                </p>
                <p
                  data-node-id={"149:50773"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[25px] not-italic text-[#b8b2c0] text-[20px] top-[232px] w-[750px] whitespace-pre-wrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "25px",
                      fontStyle: "normal",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "232px",
                      width: "750px",
                      whiteSpace: "pre-wrap",
                    } as CSSProperties
                  }
                >
                  {"25판  /  26판"}
                </p>
              </div>
              <div
                data-node-id={"149:50774"}
                data-name={"나머지 최적화 지표"}
                className={
                  "absolute h-[254px] left-[144px] top-[604px] w-[1632px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "254px",
                    left: "144px",
                    top: "604px",
                    width: "1632px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50775"}
                  data-name={"Header fill"}
                  className={
                    "absolute bg-[#1b1923] h-[56px] left-0 top-0 w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#1b1923",
                      height: "56px",
                      left: "0",
                      top: "0",
                      width: "1632px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50776"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[398px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "16px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "398px",
                    } as CSSProperties
                  }
                >
                  {"항목"}
                </p>
                <p
                  data-node-id={"149:50777"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[446px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[318px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "446px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "318px",
                    } as CSSProperties
                  }
                >
                  {"25판"}
                </p>
                <p
                  data-node-id={"149:50778"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[796px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[318px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "796px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "318px",
                    } as CSSProperties
                  }
                >
                  {"26판"}
                </p>
                <p
                  data-node-id={"149:50779"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[1146px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[470px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "1146px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "470px",
                    } as CSSProperties
                  }
                >
                  {"감소율"}
                </p>
                <div
                  data-node-id={"149:50780"}
                  data-name={"Row 1"}
                  className={
                    "absolute bg-[#100e16] h-[66px] left-0 top-[56px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "66px",
                      left: "0",
                      top: "56px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50781"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[17.48px] w-[398px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "17.48px",
                        width: "398px",
                      } as CSSProperties
                    }
                  >
                    {"HTML"}
                  </p>
                  <p
                    data-node-id={"149:50782"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[446px] not-italic text-[#b8b2c0] text-[20px] top-[17.48px] w-[318px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "446px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "17.48px",
                        width: "318px",
                      } as CSSProperties
                    }
                  >
                    {"2.83MB"}
                  </p>
                  <p
                    data-node-id={"149:50783"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[796px] not-italic text-[#b8b2c0] text-[20px] top-[17.48px] w-[318px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "796px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "17.48px",
                        width: "318px",
                      } as CSSProperties
                    }
                  >
                    {"2.50MB"}
                  </p>
                  <p
                    data-node-id={"149:50784"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[1146px] not-italic text-[#b8b2c0] text-[20px] top-[17.48px] w-[470px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "1146px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "17.48px",
                        width: "470px",
                      } as CSSProperties
                    }
                  >
                    {"11.5%"}
                  </p>
                  <div
                    data-node-id={"149:50785"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[65px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "65px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:50786"}
                  data-name={"Row 2"}
                  className={
                    "absolute bg-[#100e16] h-[66px] left-0 top-[122px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "66px",
                      left: "0",
                      top: "122px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50787"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[17.48px] w-[398px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "17.48px",
                        width: "398px",
                      } as CSSProperties
                    }
                  >
                    {"CSS"}
                  </p>
                  <p
                    data-node-id={"149:50788"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[446px] not-italic text-[#b8b2c0] text-[20px] top-[17.48px] w-[318px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "446px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "17.48px",
                        width: "318px",
                      } as CSSProperties
                    }
                  >
                    {"290KB"}
                  </p>
                  <p
                    data-node-id={"149:50789"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[796px] not-italic text-[#b8b2c0] text-[20px] top-[17.48px] w-[318px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "796px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "17.48px",
                        width: "318px",
                      } as CSSProperties
                    }
                  >
                    {"226KB"}
                  </p>
                  <p
                    data-node-id={"149:50790"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[1146px] not-italic text-[#b8b2c0] text-[20px] top-[17.48px] w-[470px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "1146px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "17.48px",
                        width: "470px",
                      } as CSSProperties
                    }
                  >
                    {"22.0%"}
                  </p>
                  <div
                    data-node-id={"149:50791"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[65px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "65px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:50792"}
                  data-name={"Row 3"}
                  className={
                    "absolute bg-[#100e16] h-[66px] left-0 top-[188px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "66px",
                      left: "0",
                      top: "188px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50793"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[17.48px] w-[398px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "17.48px",
                        width: "398px",
                      } as CSSProperties
                    }
                  >
                    {"오프라인 ZIP"}
                  </p>
                  <p
                    data-node-id={"149:50794"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[446px] not-italic text-[#b8b2c0] text-[20px] top-[17.48px] w-[318px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "446px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "17.48px",
                        width: "318px",
                      } as CSSProperties
                    }
                  >
                    {"68.50MB"}
                  </p>
                  <p
                    data-node-id={"149:50795"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[796px] not-italic text-[#b8b2c0] text-[20px] top-[17.48px] w-[318px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "796px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "17.48px",
                        width: "318px",
                      } as CSSProperties
                    }
                  >
                    {"63.31MB"}
                  </p>
                  <p
                    data-node-id={"149:50796"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[1146px] not-italic text-[#b8b2c0] text-[20px] top-[17.48px] w-[470px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "1146px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "17.48px",
                        width: "470px",
                      } as CSSProperties
                    }
                  >
                    {"7.6%"}
                  </p>
                  <div
                    data-node-id={"149:50797"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[65px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "65px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
              </div>
              <p
                data-node-id={"149:50798"}
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[144px] not-italic text-[#f8f1e9] text-[24px] top-[906px] w-[1632px] whitespace-pre-wrap"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "32px",
                    left: "144px",
                    fontStyle: "normal",
                    color: "#f8f1e9",
                    fontSize: "24px",
                    top: "906px",
                    width: "1632px",
                    whiteSpace: "pre-wrap",
                  } as CSSProperties
                }
              >
                {
                  "반복 해설 318개를 공통 템플릿으로 통합  /  배포용 JPEG 142장 재압축  /  글꼴 37개 WOFF2 전환"
                }
              </p>
            </div>
          </div>
        </div>
      </DesktopBoard>
      <div
        className={"mobile-board"}
        style={{ "--reader-bg": "inherit" } as CSSProperties}
      >
        <div className={"reader-inner"}>
          <p className={"reader-meta"}>
            {"CASE 04 / TAROT ARCHIVE · OPTIMIZATION"}
          </p>
          <p className={"reader-meta"}>{"08"}</p>
          <h2 className={"reader-label"}>
            {
              "\n              공통화와 데이터 분리로 배포 용량을 줄이다\n            "
            }
          </h2>
          <p className={"reader-copy"}>
            {
              "\n              25판 → 26판 당시 AI 보조 측정 기록. 웹 페이지 로드 시간이나\n              전환율로 확대 해석하지 않음.\n            "
            }
          </p>
          <div className={"reader-card"}>
            <p className={"reader-label"}>{"전체 사이트"}</p>
            <h3 className={"reader-label"}>{"11.5% 감소"}</h3>
            <p className={"reader-label"}>{"74.94MB"}</p>
            <p className={"reader-label"}>{"66.31MB"}</p>
            <p className={"reader-meta"}>{"25판 / 26판"}</p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-label"}>{"JavaScript"}</p>
            <h3 className={"reader-label"}>{"72.9% 감소"}</h3>
            <p className={"reader-label"}>{"4.06MB"}</p>
            <p className={"reader-label"}>{"1.10MB"}</p>
            <p className={"reader-meta"}>{"25판 / 26판"}</p>
          </div>
          <div
            className={"reader-table-scroll"}
            role={"region"}
            aria-label={"나머지 최적화 지표"}
          >
            <table>
              <caption>
                {"\n                  나머지 최적화 지표\n                "}
              </caption>
              <thead>
                <tr>
                  <th scope={"col"}>{"항목"}</th>
                  <th scope={"col"}>{"이전"}</th>
                  <th scope={"col"}>{"수정 후"}</th>
                  <th scope={"col"}>{"감소율"}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope={"row"}>{"HTML"}</th>
                  <td>{"\n2.83MB"}</td>
                  <td>{"\n2.50MB"}</td>
                  <td>{"\n11.5%"}</td>
                </tr>
                <tr>
                  <th scope={"row"}>{"CSS"}</th>
                  <td>{"\n290KB"}</td>
                  <td>{"\n226KB"}</td>
                  <td>{"\n22.0%"}</td>
                </tr>
                <tr>
                  <th scope={"row"}>{"오프라인 ZIP"}</th>
                  <td>{"\n68.50MB"}</td>
                  <td>{"\n63.31MB"}</td>
                  <td>{"\n7.6%"}</td>
                </tr>
              </tbody>
            </table>
            <div className={"reader-table-list"}>
              <h3 className={"reader-label"}>{"나머지 최적화 지표"}</h3>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"HTML"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"이전"}</dt>
                  <dd>{"2.83MB"}</dd>
                  <dt>{"수정 후"}</dt>
                  <dd>{"2.50MB"}</dd>
                  <dt>{"감소율"}</dt>
                  <dd>{"11.5%"}</dd>
                </dl>
              </div>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"CSS"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"이전"}</dt>
                  <dd>{"290KB"}</dd>
                  <dt>{"수정 후"}</dt>
                  <dd>{"226KB"}</dd>
                  <dt>{"감소율"}</dt>
                  <dd>{"22.0%"}</dd>
                </dl>
              </div>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"오프라인 ZIP"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"이전"}</dt>
                  <dd>{"68.50MB"}</dd>
                  <dt>{"수정 후"}</dt>
                  <dd>{"63.31MB"}</dd>
                  <dt>{"감소율"}</dt>
                  <dd>{"7.6%"}</dd>
                </dl>
              </div>
            </div>
          </div>
          <p className={"reader-label"}>
            {
              "\n              반복 해설 318개를 공통 템플릿으로 통합 / 배포용 JPEG 142장 재압축\n              / 글꼴 37개 WOFF2 전환\n            "
            }
          </p>
        </div>
      </div>
    </CaseBoard>
  );
}

function CaseSection09() {
  return (
    <CaseBoard
      className={"case-board synced-board"}
      aria-label={"기능·데이터·버전 검증을 구분해 관리"}
      data-board-height={"988"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "988",
            aspectRatio: "1920 / 988",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "988px" } as CSSProperties}
        >
          <div
            data-node-id={"85:19676"}
            data-name={"09 | Final design & validation · QA"}
            className={
              "content-stretch flex flex-col items-start relative size-full"
            }
            style={
              {
                alignContent: "stretch",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                position: "relative",
                width: "100%",
                height: "100%",
              } as CSSProperties
            }
          >
            <div
              data-node-id={"149:50805"}
              data-name={"Content / 09 | Final design & validation · QA"}
              className={
                "bg-[#100e16] h-[988px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "#100e16",
                  height: "988px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39413"}
                data-case-heading={"true"}
                className={
                  "[word-break:break-word] absolute h-[144px] left-[144px] not-italic top-[96px] w-[1632px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    height: "144px",
                    left: "144px",
                    fontStyle: "normal",
                    top: "96px",
                    width: "1632px",
                  } as CSSProperties
                }
                eyebrowProps={{
                  "data-node-id": "149:39414",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#e8cca1] text-[16px] top-0 w-[1420px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#e8cca1",
                    fontSize: "16px",
                    top: "0",
                    width: "1420px",
                  } as CSSProperties,
                }}
                eyebrow={
                  <>{"CASE 04 / TAROT ARCHIVE  ·  FINAL DESIGN & VALIDATION"}</>
                }
                titleProps={{
                  "data-node-id": "149:39417",
                  className:
                    "absolute figma-font-pretendard-bold leading-[60px] left-0 text-[#f8f1e9] text-[48px] top-[36px] w-[1632px] case-section-title",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "700",
                    lineHeight: "60px",
                    left: "0",
                    color: "#f8f1e9",
                    fontSize: "48px",
                    top: "36px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                heading={<>{"기능·데이터·버전 검증을 구분해 관리"}</>}
                leadProps={{
                  "data-node-id": "149:39418",
                  className:
                    "absolute figma-font-pretendard-regular leading-[30px] left-0 text-[#b8b2c0] text-[20px] top-[108px] w-[1632px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "30px",
                    left: "0",
                    color: "#b8b2c0",
                    fontSize: "20px",
                    top: "108px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                lead={
                  <>
                    {
                      "측정된 과거 테스트 기록과 직접 확인한 소스·커밋을 분리해 기록."
                    }
                  </>
                }
              />
              <div
                data-node-id={"149:50807"}
                data-name={"Verification 1"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[200px] left-[144px] not-italic rounded-[12px] top-[288px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "200px",
                    left: "144px",
                    fontStyle: "normal",
                    borderRadius: "12px",
                    top: "288px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50809"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[24px] left-[24px] text-[#e8cca1] text-[16px] top-[24px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#e8cca1",
                      fontSize: "16px",
                      top: "24px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"v25 / 당시 테스트"}
                </p>
                <p
                  data-node-id={"149:50810"}
                  className={
                    "absolute figma-font-pretendard-bold leading-[44px] left-[24px] text-[#f8f1e9] text-[32px] top-[60px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "44px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "32px",
                      top: "60px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"22 + 14"}
                </p>
                <div
                  data-node-id={"149:50811"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[0] left-[24px] text-[#b8b2c0] text-[20px] top-[116px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "116px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"웹 22개 · 오프라인 14개 통과 보고"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"24판 저장 형식·URL 호환"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"149:50812"}
                data-name={"Verification 2"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[200px] left-[calc(33.33%+56px)] not-italic rounded-[12px] top-[288px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "200px",
                    left: "calc(33.33% + 56px)",
                    fontStyle: "normal",
                    borderRadius: "12px",
                    top: "288px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50814"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[24px] left-[24px] text-[#e8cca1] text-[16px] top-[24px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#e8cca1",
                      fontSize: "16px",
                      top: "24px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"v26 / 당시 테스트"}
                </p>
                <p
                  data-node-id={"149:50815"}
                  className={
                    "absolute figma-font-pretendard-bold leading-[44px] left-[24px] text-[#f8f1e9] text-[32px] top-[60px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "44px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "32px",
                      top: "60px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"25 + 17"}
                </p>
                <div
                  data-node-id={"149:50816"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[0] left-[24px] text-[#b8b2c0] text-[20px] top-[116px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "116px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"웹 25개 · 오프라인 17개 통과 보고"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"공통화 후 기존 기능 유지"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"149:50817"}
                data-name={"Verification 3"}
                className={
                  "[word-break:break-word] absolute bg-[#1b1923] h-[200px] left-[calc(66.67%-32px)] not-italic rounded-[12px] top-[288px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#1b1923",
                    height: "200px",
                    left: "calc(66.67% - 32px)",
                    fontStyle: "normal",
                    borderRadius: "12px",
                    top: "288px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50819"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[24px] left-[24px] text-[#e8cca1] text-[16px] top-[24px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#e8cca1",
                      fontSize: "16px",
                      top: "24px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"v34 / 명세 대조"}
                </p>
                <p
                  data-node-id={"149:50820"}
                  className={
                    "absolute figma-font-pretendard-bold leading-[44px] left-[24px] text-[#f8f1e9] text-[32px] top-[60px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "44px",
                      left: "24px",
                      color: "#f8f1e9",
                      fontSize: "32px",
                      top: "60px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"47 배열"}
                </p>
                <div
                  data-node-id={"149:50821"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[0] left-[24px] text-[#b8b2c0] text-[20px] top-[116px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "24px",
                      color: "#b8b2c0",
                      fontSize: "20px",
                      top: "116px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[30px] mb-0"}
                    style={
                      { lineHeight: "30px", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"관계 배열 20개·270자리"}
                  </p>
                  <p
                    className={"leading-[30px]"}
                    style={{ lineHeight: "30px" } as CSSProperties}
                  >
                    {"카드 원화/축소본 476쌍 대조"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"149:50822"}
                data-name={"확인 증거와 남은 검증"}
                className={
                  "absolute h-[356px] left-[144px] top-[536px] w-[1632px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "356px",
                    left: "144px",
                    top: "536px",
                    width: "1632px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50823"}
                  data-name={"Header fill"}
                  className={
                    "absolute bg-[#1b1923] h-[56px] left-0 top-0 w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#1b1923",
                      height: "56px",
                      left: "0",
                      top: "0",
                      width: "1632px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50824"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[313px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "16px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "313px",
                    } as CSSProperties
                  }
                >
                  {"항목"}
                </p>
                <p
                  data-node-id={"149:50825"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[361px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[693px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "361px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "693px",
                    } as CSSProperties
                  }
                >
                  {"확인 내용"}
                </p>
                <p
                  data-node-id={"149:50826"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[1086px] not-italic text-[#e8cca1] text-[24px] top-[13px] w-[530px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "1086px",
                      fontStyle: "normal",
                      color: "#e8cca1",
                      fontSize: "24px",
                      top: "13px",
                      width: "530px",
                    } as CSSProperties
                  }
                >
                  {"상태"}
                </p>
                <div
                  data-node-id={"149:50827"}
                  data-name={"Row 1"}
                  className={
                    "absolute bg-[#100e16] h-[75px] left-0 top-[56px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "75px",
                      left: "0",
                      top: "56px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50828"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[22.65px] w-[313px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "22.65px",
                        width: "313px",
                      } as CSSProperties
                    }
                  >
                    {"디자인 규칙"}
                  </p>
                  <p
                    data-node-id={"149:50829"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[361px] not-italic text-[#b8b2c0] text-[20px] top-[22.65px] w-[693px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "361px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "22.65px",
                        width: "693px",
                      } as CSSProperties
                    }
                  >
                    {"42판 12px/400 · 제목 700 · 토큰과 카드 색상"}
                  </p>
                  <p
                    data-node-id={"149:50830"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[1086px] not-italic text-[#b8b2c0] text-[20px] top-[22.65px] w-[530px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "1086px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "22.65px",
                        width: "530px",
                      } as CSSProperties
                    }
                  >
                    {"README/CSS 직접 확인"}
                  </p>
                  <div
                    data-node-id={"149:50831"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[74px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "74px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:50832"}
                  data-name={"Row 2"}
                  className={
                    "absolute bg-[#100e16] h-[75px] left-0 top-[131px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "75px",
                      left: "0",
                      top: "131px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50833"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[22.65px] w-[313px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "22.65px",
                        width: "313px",
                      } as CSSProperties
                    }
                  >
                    {"버전 관리"}
                  </p>
                  <p
                    data-node-id={"149:50834"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[361px] not-italic text-[#b8b2c0] text-[20px] top-[22.65px] w-[693px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "361px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "22.65px",
                        width: "693px",
                      } as CSSProperties
                    }
                  >
                    {"v32·v33·v42 커밋 및 변경 파일 수"}
                  </p>
                  <p
                    data-node-id={"149:50835"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[1086px] not-italic text-[#b8b2c0] text-[20px] top-[22.65px] w-[530px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "1086px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "22.65px",
                        width: "530px",
                      } as CSSProperties
                    }
                  >
                    {"GitHub 직접 확인"}
                  </p>
                  <div
                    data-node-id={"149:50836"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[74px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "74px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:50837"}
                  data-name={"Row 3"}
                  className={
                    "absolute bg-[#100e16] h-[75px] left-0 top-[206px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "75px",
                      left: "0",
                      top: "206px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50838"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[22.65px] w-[313px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "22.65px",
                        width: "313px",
                      } as CSSProperties
                    }
                  >
                    {"기기·내보내기"}
                  </p>
                  <p
                    data-node-id={"149:50839"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[361px] not-italic text-[#b8b2c0] text-[20px] top-[22.65px] w-[693px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "361px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "22.65px",
                        width: "693px",
                      } as CSSProperties
                    }
                  >
                    {"320/390/760px 터치·회전·실제 인쇄"}
                  </p>
                  <p
                    data-node-id={"149:50840"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[1086px] not-italic text-[#b8b2c0] text-[20px] top-[22.65px] w-[530px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "1086px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "22.65px",
                        width: "530px",
                      } as CSSProperties
                    }
                  >
                    {"별도 실기기 검증 필요"}
                  </p>
                  <div
                    data-node-id={"149:50841"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[74px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "74px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:50842"}
                  data-name={"Row 4"}
                  className={
                    "absolute bg-[#100e16] h-[75px] left-0 top-[281px] w-[1632px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#100e16",
                      height: "75px",
                      left: "0",
                      top: "281px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:50843"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[32px] left-[16px] not-italic text-[#f8f1e9] text-[24px] top-[22.65px] w-[313px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "32px",
                        left: "16px",
                        fontStyle: "normal",
                        color: "#f8f1e9",
                        fontSize: "24px",
                        top: "22.65px",
                        width: "313px",
                      } as CSSProperties
                    }
                  >
                    {"서비스 성과"}
                  </p>
                  <p
                    data-node-id={"149:50844"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[361px] not-italic text-[#b8b2c0] text-[20px] top-[22.65px] w-[693px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "361px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "22.65px",
                        width: "693px",
                      } as CSSProperties
                    }
                  >
                    {"사용성 테스트·전환·재방문 지표"}
                  </p>
                  <p
                    data-node-id={"149:50845"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[1086px] not-italic text-[#b8b2c0] text-[20px] top-[22.65px] w-[530px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "30px",
                        left: "1086px",
                        fontStyle: "normal",
                        color: "#b8b2c0",
                        fontSize: "20px",
                        top: "22.65px",
                        width: "530px",
                      } as CSSProperties
                    }
                  >
                    {"측정 기록 없음"}
                  </p>
                  <div
                    data-node-id={"149:50846"}
                    data-name={"Row divider"}
                    className={
                      "absolute bg-[#3a3544] h-px left-0 top-[74px] w-[1632px]"
                    }
                    style={
                      {
                        position: "absolute",
                        backgroundColor: "#3a3544",
                        height: "1px",
                        left: "0",
                        top: "74px",
                        width: "1632px",
                      } as CSSProperties
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </DesktopBoard>
      <div
        className={"mobile-board"}
        style={{ "--reader-bg": "inherit" } as CSSProperties}
      >
        <div className={"reader-inner"}>
          <p className={"reader-meta"}>
            {
              "\n              CASE 04 / TAROT ARCHIVE · FINAL DESIGN & VALIDATION\n            "
            }
          </p>
          <p className={"reader-meta"}>{"09"}</p>
          <h2 className={"reader-label"}>
            {"기능·데이터·버전 검증을 구분해 관리"}
          </h2>
          <p className={"reader-copy"}>
            {
              "\n              측정된 과거 테스트 기록과 직접 확인한 소스·커밋을 분리해 기록.\n            "
            }
          </p>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"v25 / 당시 테스트"}</p>
            <h3 className={"reader-label"}>{"22 + 14"}</h3>
            <p className={"reader-copy"}>
              {"웹 22개 · 오프라인 14개 통과 보고"}
            </p>
            <p className={"reader-copy"}>{"24판 저장 형식·URL 호환"}</p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"v26 / 당시 테스트"}</p>
            <h3 className={"reader-label"}>{"25 + 17"}</h3>
            <p className={"reader-copy"}>
              {"웹 25개 · 오프라인 17개 통과 보고"}
            </p>
            <p className={"reader-copy"}>{"공통화 후 기존 기능 유지"}</p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"v34 / 명세 대조"}</p>
            <h3 className={"reader-label"}>{"47 배열"}</h3>
            <p className={"reader-copy"}>{"관계 배열 20개·270자리"}</p>
            <p className={"reader-copy"}>{"카드 원화/축소본 476쌍 대조"}</p>
          </div>
          <div
            className={"reader-table-scroll"}
            role={"region"}
            aria-label={"확인 증거와 남은 검증"}
          >
            <table>
              <caption>
                {"\n                  확인 증거와 남은 검증\n                "}
              </caption>
              <thead>
                <tr>
                  <th scope={"col"}>{"검증 항목"}</th>
                  <th scope={"col"}>{"내용"}</th>
                  <th scope={"col"}>{"확인 내용 및 상태"}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope={"row"}>{"디자인 규칙"}</th>
                  <td>{"\n42판 12px/400 · 제목 700 · 토큰과 카드 색상"}</td>
                  <td>{"\nREADME/CSS 직접 확인"}</td>
                </tr>
                <tr>
                  <th scope={"row"}>{"버전 관리"}</th>
                  <td>{"\nv32·v33·v42 커밋 및 변경 파일 수"}</td>
                  <td>{"\nGitHub 직접 확인"}</td>
                </tr>
                <tr>
                  <th scope={"row"}>{"기기·내보내기"}</th>
                  <td>{"\n320/390/760px 터치·회전·실제 인쇄"}</td>
                  <td>{"\n별도 실기기 검증 필요"}</td>
                </tr>
                <tr>
                  <th scope={"row"}>{"서비스 성과"}</th>
                  <td>{"\n사용성 테스트·전환·재방문 지표"}</td>
                  <td>{"\n측정 기록 없음"}</td>
                </tr>
              </tbody>
            </table>
            <div className={"reader-table-list"}>
              <h3 className={"reader-label"}>{"확인 증거와 남은 검증"}</h3>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"디자인 규칙"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"내용"}</dt>
                  <dd>{"42판 12px/400 · 제목 700 · 토큰과 카드 색상"}</dd>
                  <dt>{"확인 내용 및 상태"}</dt>
                  <dd>{"README/CSS 직접 확인"}</dd>
                </dl>
              </div>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"버전 관리"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"내용"}</dt>
                  <dd>{"v32·v33·v42 커밋 및 변경 파일 수"}</dd>
                  <dt>{"확인 내용 및 상태"}</dt>
                  <dd>{"GitHub 직접 확인"}</dd>
                </dl>
              </div>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"기기·내보내기"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"내용"}</dt>
                  <dd>{"320/390/760px 터치·회전·실제 인쇄"}</dd>
                  <dt>{"확인 내용 및 상태"}</dt>
                  <dd>{"별도 실기기 검증 필요"}</dd>
                </dl>
              </div>
              <div className={"reader-card reader-row-card"}>
                <h4 className={"reader-label"}>{"서비스 성과"}</h4>
                <dl className={"reader-row-fields"}>
                  <dt>{"내용"}</dt>
                  <dd>{"사용성 테스트·전환·재방문 지표"}</dd>
                  <dt>{"확인 내용 및 상태"}</dt>
                  <dd>{"측정 기록 없음"}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CaseBoard>
  );
}

export default function TarotArchivePage() {
  return (
    <>
      <ProjectMain
        id={"content"}
        className={"project-page tarot"}
        tabIndex={-1}
        hasReading={true}
      >
        <CaseCoverSection />
        <ReadingControls />
        <CaseSection02 />
        <CaseSection03 />
        <CaseSection04 />
        <CaseSection05 />
        <CaseSection06 />
        <CaseSection07 />
        <CaseSection08 />
        <CaseSection09 />
      </ProjectMain>
      <DetailNavigation
        className={"detail-nav detail-bottom"}
        aria-label={"프로젝트 이전 다음"}
      >
        <div className={"container"}>
          <a href={"../../index.html#work"}>{"← 팀 프로젝트"}</a>
          <a href={"#content"}>{"프로젝트 처음으로 ↑"}</a>
        </div>
      </DetailNavigation>
      <SiteFooter
        href={"../../index.html#home"}
        message={
          "삶의 공백에도 의미가 있듯이, 작은 여백에도 깊이가 담기도록 노력합니다."
        }
      />
      <ImageDialog />
    </>
  );
}
