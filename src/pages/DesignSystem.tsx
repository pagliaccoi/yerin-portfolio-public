import type { CSSProperties } from "react";
import { SiteFooter } from "../components/layout/SiteLayout";
import { SectionHeading, ToolStack } from "../components/ui/Content";
import { ContributionMeter, ProjectCard, ProjectMeta } from "../components/projects/ProjectCards";

// Figma Page master: 316:28114
function DsHeroSection() {
  return (
    <section className={"ds-hero"}>
      <div className={"container"}>
        <p className={"ds-hero-kicker"}>
          {"YERIN PARK / PORTFOLIO FOUNDATION"}
        </p>
        <h1>
          {"Design"}
          <br />
          {" System."}
        </h1>
        <div className={"ds-hero-copy"}>
          <b>{"Charcoal Green"}</b>
          <p>
            {
              "일관된 규칙으로 화면의 복잡도를 낮추고, 기획 의도를 디자인과 개발에 연결합니다."
            }
          </p>
          <p className={"ds-hero-meta"}>
            {"FOUNDATIONS · COMPONENTS · RESPONSIVE"}
          </p>
        </div>
      </div>
    </section>
  );
}

function DsIndexSection() {
  return (
    <nav className={"ds-index"} aria-label={"디자인 시스템 목차"}>
      <div className={"container"}>
        <a href={"#color"}>{"01 Color"}</a>
        <a href={"#typography"}>{"02 Typography"}</a>
        <a href={"#layout"}>{"03 Layout & Spacing"}</a>
        <a href={"#components"}>{"04 Components"}</a>
        <a href={"#accessibility"}>{"05 Accessibility"}</a>
      </div>
    </nav>
  );
}

function ColorSection() {
  return (
    <section className={"ds-section"} id={"color"}>
      <div className={"container"}>
        <SectionHeading
          className={"ds-section-heading"}
          eyebrowProps={{ className: "eyebrow" }}
          eyebrow={<>{"01 / COLOR"}</>}
          titleProps={{}}
          heading={<>{"Color"}</>}
          leadProps={{}}
          lead={
            <>
              {
                "브랜드 색상은 하나의 기준으로 유지하고, 프로젝트 고유 색상은 상세 콘텐츠에만 적용합니다."
              }
            </>
          }
        />
        <h3 className={"ds-subtitle"}>{"Foundation palette"}</h3>
        <div className={"ds-palette"}>
          <div className={"ds-swatch"}>
            <div
              className={"ds-swatch-color"}
              style={{ background: "#58705e", color: "#fff" } as CSSProperties}
            >
              <span>{"Aa"}</span>
            </div>
            <h3>{"Charcoal Green"}</h3>
            <code>{"#58705E"}</code>
            <p>
              <code>{"--green"}</code>
              {" · 메인 브랜드 · 링크"}
            </p>
          </div>
          <div className={"ds-swatch"}>
            <div
              className={"ds-swatch-color"}
              style={
                { background: "#b9d0bc", color: "#222222" } as CSSProperties
              }
            >
              <span>{"Aa"}</span>
            </div>
            <h3>{"Sage"}</h3>
            <code>{"#B9D0BC"}</code>
            <p>
              <code>{"--sage"}</code>
              {" · 어두운 배경의 보조 강조"}
            </p>
          </div>
          <div className={"ds-swatch"}>
            <div
              className={"ds-swatch-color"}
              style={{ background: "#222222", color: "#fff" } as CSSProperties}
            >
              <span>{"Aa"}</span>
            </div>
            <h3>{"Ink"}</h3>
            <code>{"#222222"}</code>
            <p>
              <code>{"--ink"}</code>
              {" · 본문 · 주요 제목"}
            </p>
          </div>
          <div className={"ds-swatch"}>
            <div
              className={"ds-swatch-color"}
              style={{ background: "#555555", color: "#fff" } as CSSProperties}
            >
              <span>{"Aa"}</span>
            </div>
            <h3>{"Muted"}</h3>
            <code>{"#555555"}</code>
            <p>
              <code>{"--muted"}</code>
              {" · 보조 설명"}
            </p>
          </div>
          <div className={"ds-swatch"}>
            <div
              className={"ds-swatch-color"}
              style={
                { background: "#f1f1f1", color: "#222222" } as CSSProperties
              }
            >
              <span>{"Aa"}</span>
            </div>
            <h3>{"Surface"}</h3>
            <code>{"#F1F1F1"}</code>
            <p>
              <code>{"--surface"}</code>
              {" · 보조 섹션"}
            </p>
          </div>
          <div className={"ds-swatch"}>
            <div
              className={"ds-swatch-color"}
              style={
                { background: "#ffffff", color: "#222222" } as CSSProperties
              }
            >
              <span>{"Aa"}</span>
            </div>
            <h3>{"Paper"}</h3>
            <code>{"#FFFFFF"}</code>
            <p>
              <code>{"--paper"}</code>
              {" · 기본 배경"}
            </p>
          </div>
          <div className={"ds-swatch"}>
            <div
              className={"ds-swatch-color"}
              style={
                { background: "#dadada", color: "#222222" } as CSSProperties
              }
            >
              <span>{"Aa"}</span>
            </div>
            <h3>{"Line"}</h3>
            <code>{"#DADADA"}</code>
            <p>
              <code>{"--line"}</code>
              {" · 기능적 구분선"}
            </p>
          </div>
          <div className={"ds-swatch"}>
            <div
              className={"ds-swatch-color"}
              style={{ background: "#2d5239", color: "#fff" } as CSSProperties}
            >
              <span>{"Aa"}</span>
            </div>
            <h3>{"Planning"}</h3>
            <code>{"#2D5239"}</code>
            <p>
              <code>{"역할 강조"}</code>
              {" · 기획 영역 · 그래프"}
            </p>
          </div>
          <div className={"ds-swatch"}>
            <div
              className={"ds-swatch-color"}
              style={
                { background: "#98a39b", color: "#222222" } as CSSProperties
              }
            >
              <span>{"Aa"}</span>
            </div>
            <h3>{"Role Neutral"}</h3>
            <code>{"#98A39B"}</code>
            <p>
              <code>{"역할 보조"}</code>
              {" · 디자인 · 개발 그래프"}
            </p>
          </div>
          <div className={"ds-swatch"}>
            <div
              className={"ds-swatch-color"}
              style={{ background: "#161616", color: "#fff" } as CSSProperties}
            >
              <span>{"Aa"}</span>
            </div>
            <h3>{"Footer"}</h3>
            <code>{"#161616"}</code>
            <p>
              <code>{"공통 푸터"}</code>
              {" · 어두운 하단 영역"}
            </p>
          </div>
        </div>
        <h3 className={"ds-subtitle"}>{"Project theme modes"}</h3>
        <div className={"ds-themes"}>
          <div
            className={"ds-theme"}
            style={{ background: "#000000", color: "#FFFFFF" } as CSSProperties}
          >
            <small style={{ color: "#AEFF00" } as CSSProperties}>
              {"제품·체험"}
            </small>
            <h3>{"Razer"}</h3>
            <div className={"ds-theme-values"}>
              <span>{"BG #000000"}</span>
              <span>{"TEXT #FFFFFF"}</span>
              <span style={{ color: "#AEFF00" } as CSSProperties}>
                {"ACCENT #AEFF00"}
              </span>
            </div>
          </div>
          <div
            className={"ds-theme"}
            style={{ background: "#192C3F", color: "#FFFFFF" } as CSSProperties}
          >
            <small style={{ color: "#A9CBFF" } as CSSProperties}>
              {"시청·참여"}
            </small>
            <h3>{"Coupang Play"}</h3>
            <div className={"ds-theme-values"}>
              <span>{"BG #192C3F"}</span>
              <span>{"TEXT #FFFFFF"}</span>
              <span style={{ color: "#A9CBFF" } as CSSProperties}>
                {"ACCENT #A9CBFF"}
              </span>
            </div>
          </div>
          <div
            className={"ds-theme"}
            style={{ background: "#000000", color: "#FFFFFF" } as CSSProperties}
          >
            <small style={{ color: "#CCFF59" } as CSSProperties}>
              {"브랜드·탐색"}
            </small>
            <h3>{"Balenciaga"}</h3>
            <div className={"ds-theme-values"}>
              <span>{"BG #000000"}</span>
              <span>{"TEXT #FFFFFF"}</span>
              <span style={{ color: "#CCFF59" } as CSSProperties}>
                {"ACCENT #CCFF59"}
              </span>
            </div>
          </div>
          <div
            className={"ds-theme"}
            style={{ background: "#100E16", color: "#F8F1E9" } as CSSProperties}
          >
            <small style={{ color: "#E8CCA1" } as CSSProperties}>
              {"상징·기록"}
            </small>
            <h3>{"Tarot Archive"}</h3>
            <div className={"ds-theme-values"}>
              <span>{"BG #100E16"}</span>
              <span>{"TEXT #F8F1E9"}</span>
              <span style={{ color: "#E8CCA1" } as CSSProperties}>
                {"ACCENT #E8CCA1"}
              </span>
            </div>
          </div>
        </div>
        <p className={"ds-rule"}>
          {
            "밝은 배경에는 Ink를, 어두운 배경에는 백색 또는 크림색 본문을 사용합니다. 브랜드 포인트는 제목 전체가 아닌 라벨과 핵심 정보에 제한합니다."
          }
        </p>
      </div>
    </section>
  );
}

function TypographySection() {
  return (
    <section className={"ds-section"} id={"typography"}>
      <div className={"container"}>
        <SectionHeading
          className={"ds-section-heading"}
          eyebrowProps={{ className: "eyebrow" }}
          eyebrow={<>{"02 / TYPOGRAPHY"}</>}
          titleProps={{}}
          heading={<>{"Typography"}</>}
          leadProps={{}}
          lead={
            <>
              {
                "Pretendard를 기본으로 정보 위계를 만들고, 브랜드 표현에 필요한 글꼴을 제한적으로 사용합니다."
              }
            </>
          }
        />
        <div className={"ds-type-intro"}>
          <div>
            <small>{"PRIMARY / KOREAN & LATIN"}</small>
            <p className={"ds-font-main"}>{"가나다 Aa"}</p>
            <p>{"Pretendard Variable · 100–900"}</p>
          </div>
          <div>
            <small>{"WORDMARK"}</small>
            <p className={"wordmark ds-font-logo"}>{"YERIN PARK"}</p>
            <p>{"Major Mono Display · 24px / Regular"}</p>
          </div>
          <div>
            <small>{"EDITORIAL / CONTACT"}</small>
            <p className={"ds-font-display"}>{"Let’s create."}</p>
            <p>{"Fraunces · 80px / Regular, 1.12"}</p>
          </div>
        </div>
        <h3 className={"ds-subtitle"}>{"Type scale · 1920px 기준"}</h3>
        <div className={"ds-type-list"}>
          <div className={"ds-type-row"}>
            <div>
              <b>{"Display / Work"}</b>
              <p>{"77px / 83.2px · 700"}</p>
              <small>{"Work · About · Skill 섹션 제목"}</small>
            </div>
            <div
              className={"ds-type-sample"}
              style={
                {
                  "--sample-size": "77px",
                  "--sample-factor": "77",
                  "--sample-line": "1.08",
                  "--sample-weight": "700",
                } as CSSProperties
              }
            >
              {"Work"}
            </div>
          </div>
          <div className={"ds-type-row"}>
            <div>
              <b>{"Section heading"}</b>
              <p>{"50px / 62.5px · 700"}</p>
              <small>{"공통 섹션 제목"}</small>
            </div>
            <div
              className={"ds-type-sample"}
              style={
                {
                  "--sample-size": "50px",
                  "--sample-factor": "50",
                  "--sample-line": "1.25",
                  "--sample-weight": "700",
                } as CSSProperties
              }
            >
              {"섹션 제목"}
            </div>
          </div>
          <div className={"ds-type-row"}>
            <div>
              <b>{"Case heading"}</b>
              <p>{"48px / 60px · 700"}</p>
              <small>{"프로젝트 상세 제목"}</small>
            </div>
            <div
              className={"ds-type-sample"}
              style={
                {
                  "--sample-size": "48px",
                  "--sample-factor": "48",
                  "--sample-line": "1.25",
                  "--sample-weight": "700",
                } as CSSProperties
              }
            >
              {"제품 체험에서 구매 확신으로"}
            </div>
          </div>
          <div className={"ds-type-row"}>
            <div>
              <b>{"Subheading"}</b>
              <p>{"34px / 44.2px · 700"}</p>
              <small>{"About · 프로젝트 중간 제목"}</small>
            </div>
            <div
              className={"ds-type-sample"}
              style={
                {
                  "--sample-size": "34px",
                  "--sample-factor": "34",
                  "--sample-line": "1.3",
                  "--sample-weight": "700",
                } as CSSProperties
              }
            >
              {"사용자 경험을 설계합니다"}
            </div>
          </div>
          <div className={"ds-type-row"}>
            <div>
              <b>{"Label / title"}</b>
              <p>{"24px / 31.2px · 600"}</p>
              <small>{"역할 및 구성 요소 이름"}</small>
            </div>
            <div
              className={"ds-type-sample"}
              style={
                {
                  "--sample-size": "24px",
                  "--sample-factor": "24",
                  "--sample-line": "1.3",
                  "--sample-weight": "600",
                } as CSSProperties
              }
            >
              {"서비스 정책 · 화면 설계"}
            </div>
          </div>
          <div className={"ds-type-row"}>
            <div>
              <b>{"Body"}</b>
              <p>{"20px / 30px · 400"}</p>
              <small>{"설명 · 상세 본문"}</small>
            </div>
            <div
              className={"ds-type-sample"}
              style={
                {
                  "--sample-size": "20px",
                  "--sample-factor": "20",
                  "--sample-line": "1.5",
                  "--sample-weight": "400",
                } as CSSProperties
              }
            >
              {"기획 의도를 사용자 흐름과 화면 구조로 연결합니다."}
            </div>
          </div>
          <div className={"ds-type-row"}>
            <div>
              <b>{"Caption"}</b>
              <p>{"16px / 24px · 400"}</p>
              <small>{"보조 정보 · 캡션"}</small>
            </div>
            <div
              className={"ds-type-sample"}
              style={
                {
                  "--sample-size": "16px",
                  "--sample-factor": "16",
                  "--sample-line": "1.5",
                  "--sample-weight": "400",
                } as CSSProperties
              }
            >
              {"프로젝트 기간 및 화면 설명"}
            </div>
          </div>
          <div className={"ds-type-row"}>
            <div>
              <b>{"Small"}</b>
              <p>{"14px / 21px · 400"}</p>
              <small>{"프로젝트 카드 보조 문구"}</small>
            </div>
            <div
              className={"ds-type-sample"}
              style={
                {
                  "--sample-size": "14px",
                  "--sample-factor": "14",
                  "--sample-line": "1.5",
                  "--sample-weight": "400",
                } as CSSProperties
              }
            >
              {"역할과 구현 범위를 구분합니다."}
            </div>
          </div>
        </div>
        <p className={"ds-rule"}>
          {
            "제목은 600–700, 본문은 400 중심으로 사용합니다. 프로젝트 고유 글꼴은 표지와 원본 화면에만 적용하며, 작은 화면에서는 제목과 본문을 별도 크기로 조정합니다."
          }
        </p>
      </div>
    </section>
  );
}

function LayoutSection() {
  return (
    <section className={"ds-section"} id={"layout"}>
      <div className={"container"}>
        <SectionHeading
          className={"ds-section-heading"}
          eyebrowProps={{ className: "eyebrow" }}
          eyebrow={<>{"03 / LAYOUT & SPACING"}</>}
          titleProps={{}}
          heading={<>{"Layout & Spacing"}</>}
          leadProps={{}}
          lead={
            <>
              {
                "정렬의 기준은 1920px 프레임과 12열 그리드입니다. 화면이 좁아지면 간격과 열 구조를 유연하게 조정합니다."
              }
            </>
          }
        />
        <h3 className={"ds-subtitle"}>{"Desktop grid / 1920px"}</h3>
        <div className={"ds-grid-visual"}>
          <div className={"ds-grid-top"}>
            <span>{"144"}</span>
            <span>{"1632px content area"}</span>
            <span>{"144"}</span>
          </div>
          <div className={"ds-grid-framework"}>
            <div className={"ds-grid-columns"}>
              <i aria-hidden={"true"}>{"1"}</i>
              <i aria-hidden={"true"}>{"2"}</i>
              <i aria-hidden={"true"}>{"3"}</i>
              <i aria-hidden={"true"}>{"4"}</i>
              <i aria-hidden={"true"}>{"5"}</i>
              <i aria-hidden={"true"}>{"6"}</i>
              <i aria-hidden={"true"}>{"7"}</i>
              <i aria-hidden={"true"}>{"8"}</i>
              <i aria-hidden={"true"}>{"9"}</i>
              <i aria-hidden={"true"}>{"10"}</i>
              <i aria-hidden={"true"}>{"11"}</i>
              <i aria-hidden={"true"}>{"12"}</i>
            </div>
          </div>
          <div className={"ds-grid-caption"}>
            <span>{"12 columns · 114px"}</span>
            <span>{"24px gutter"}</span>
          </div>
        </div>
        <div className={"ds-breakpoints"}>
          <div>
            <div className={"ds-device ds-device-desktop"}>
              <i />
              <i />
              <i />
              <i />
            </div>
            <h3>{"Desktop"}</h3>
            <p>
              {"1025px 이상 · 12열"}
              <br />
              {"1920px 기준 144px margin / 24px gutter"}
            </p>
          </div>
          <div>
            <div className={"ds-device ds-device-tablet"}>
              <i />
              <i />
            </div>
            <h3>{"Tablet"}</h3>
            <p>
              {"761–1024px · 2열"}
              <br />
              {"5vw margin / 20px gutter (Work 32px)"}
            </p>
          </div>
          <div>
            <div className={"ds-device ds-device-mobile"}>
              <i />
              <i />
            </div>
            <h3>{"Mobile"}</h3>
            <p>
              {"760px 이하 · 1열"}
              <br />
              {"24px margin / 16px gutter"}
            </p>
          </div>
        </div>
        <h3 className={"ds-subtitle"}>{"Spacing scale"}</h3>
        <div className={"ds-spacing"}>
          <div className={"ds-space-row"}>
            <b>{"4px"}</b>
            <div>
              <span style={{ "--measure": "4px" } as CSSProperties} />
            </div>
            <p>{"미세 여백"}</p>
          </div>
          <div className={"ds-space-row"}>
            <b>{"8px"}</b>
            <div>
              <span style={{ "--measure": "8px" } as CSSProperties} />
            </div>
            <p>{"라벨과 제목 사이"}</p>
          </div>
          <div className={"ds-space-row"}>
            <b>{"12px"}</b>
            <div>
              <span style={{ "--measure": "12px" } as CSSProperties} />
            </div>
            <p>{"버튼 · 정보 사이"}</p>
          </div>
          <div className={"ds-space-row"}>
            <b>{"16px"}</b>
            <div>
              <span style={{ "--measure": "16px" } as CSSProperties} />
            </div>
            <p>{"요소 그룹"}</p>
          </div>
          <div className={"ds-space-row"}>
            <b>{"24px"}</b>
            <div>
              <span style={{ "--measure": "24px" } as CSSProperties} />
            </div>
            <p>{"기본 거터 · 카드 인셋"}</p>
          </div>
          <div className={"ds-space-row"}>
            <b>{"32px"}</b>
            <div>
              <span style={{ "--measure": "32px" } as CSSProperties} />
            </div>
            <p>{"소제목 · 그룹 분리"}</p>
          </div>
          <div className={"ds-space-row"}>
            <b>{"48px"}</b>
            <div>
              <span style={{ "--measure": "48px" } as CSSProperties} />
            </div>
            <p>{"콘텐츠 블록"}</p>
          </div>
          <div className={"ds-space-row"}>
            <b>{"64px"}</b>
            <div>
              <span style={{ "--measure": "64px" } as CSSProperties} />
            </div>
            <p>{"큰 그룹 분리"}</p>
          </div>
          <div className={"ds-space-row"}>
            <b>{"96px"}</b>
            <div>
              <span style={{ "--measure": "96px" } as CSSProperties} />
            </div>
            <p>{"섹션 상하 여백"}</p>
          </div>
          <div className={"ds-space-row"}>
            <b>{"144px"}</b>
            <div>
              <span style={{ "--measure": "144px" } as CSSProperties} />
            </div>
            <p>{"데스크톱 좌우 여백"}</p>
          </div>
        </div>
        <h3 className={"ds-subtitle"}>{"Shape & detail"}</h3>
        <div className={"ds-shapes"}>
          <div>
            <i style={{ borderRadius: "4px" } as CSSProperties} />
            <b>{"4px"}</b>
            <small>{"프로젝트 미리보기"}</small>
          </div>
          <div>
            <i style={{ borderRadius: "6px" } as CSSProperties} />
            <b>{"6px"}</b>
            <small>{"모바일 메뉴"}</small>
          </div>
          <div>
            <i style={{ borderRadius: "8px" } as CSSProperties} />
            <b>{"8px"}</b>
            <small>{"정보 카드"}</small>
          </div>
          <div>
            <i style={{ borderRadius: "10px" } as CSSProperties} />
            <b>{"10px"}</b>
            <small>{"디바이스 프레임"}</small>
          </div>
          <div>
            <i style={{ borderRadius: "999px" } as CSSProperties} />
            <b>{"999px"}</b>
            <small>{"버튼 · 진행 막대"}</small>
          </div>
        </div>
        <p className={"ds-rule"}>
          {
            "섹션 여백은 데스크톱 96px, 태블릿 64px, 모바일 56px를 기본으로 합니다. 기능적 경계 외에 장식용 테두리와 그림자는 최소화하고 화면 캡처는 비율을 유지합니다."
          }
        </p>
      </div>
    </section>
  );
}

function ComponentsSection() {
  return (
    <section className={"ds-section"} id={"components"}>
      <div className={"container"}>
        <SectionHeading
          className={"ds-section-heading"}
          eyebrowProps={{ className: "eyebrow" }}
          eyebrow={<>{"04 / COMPONENTS"}</>}
          titleProps={{}}
          heading={<>{"Components"}</>}
          leadProps={{}}
          lead={
            <>
              {
                "실제 홈페이지의 공통 요소를 사용 예시와 함께 정리했습니다. 동일한 역할은 같은 구조를 재사용합니다."
              }
            </>
          }
        />
        <div className={"ds-component-grid"}>
          <article className={"ds-component"}>
            <span className={"ds-component-id"}>{"01 / Navigation"}</span>
            <h3>{"Header & Footer"}</h3>
            <div className={"ds-example ds-shell-example"}>
              <div className={"ds-shell-light"}>
                <span className={"wordmark"}>{"YERIN PARK"}</span>
                <span className={"ds-shell-nav"}>
                  <span className={"ds-shell-hover"}>{"Work"}</span>
                  <span>{"About"}</span>
                  <span>{"Skill"}</span>
                  <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 16 16"}
                    fill={"currentColor"}
                    aria-hidden={"true"}
                  >
                    <path
                      d={
                        "M14.6667 4H10.6667V0L14.6667 4ZM9.33333 5.33333V0H1.33333V16H14.6667V5.33333H9.33333Z"
                      }
                    />
                  </svg>
                  <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                  >
                    <path
                      d={
                        "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"
                      }
                    />
                    <circle
                      cx={"13.5"}
                      cy={"6.5"}
                      r={".5"}
                      fill={"currentColor"}
                    />
                    <circle
                      cx={"17.5"}
                      cy={"10.5"}
                      r={".5"}
                      fill={"currentColor"}
                    />
                    <circle
                      cx={"6.5"}
                      cy={"12.5"}
                      r={".5"}
                      fill={"currentColor"}
                    />
                    <circle
                      cx={"8.5"}
                      cy={"7.5"}
                      r={".5"}
                      fill={"currentColor"}
                    />
                  </svg>
                </span>
              </div>
              <div className={"ds-shell-dark"}>
                <span className={"wordmark"}>{"YERIN PARK"}</span>
                <span className={"ds-shell-nav"}>
                  <span className={"ds-shell-hover"}>{"Work"}</span>
                  <span>{"About"}</span>
                  <span>{"Skill"}</span>
                  <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 16 16"}
                    fill={"currentColor"}
                    aria-hidden={"true"}
                  >
                    <path
                      d={
                        "M14.6667 4H10.6667V0L14.6667 4ZM9.33333 5.33333V0H1.33333V16H14.6667V5.33333H9.33333Z"
                      }
                    />
                  </svg>
                  <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                  >
                    <path
                      d={
                        "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"
                      }
                    />
                    <circle
                      cx={"13.5"}
                      cy={"6.5"}
                      r={".5"}
                      fill={"currentColor"}
                    />
                    <circle
                      cx={"17.5"}
                      cy={"10.5"}
                      r={".5"}
                      fill={"currentColor"}
                    />
                    <circle
                      cx={"6.5"}
                      cy={"12.5"}
                      r={".5"}
                      fill={"currentColor"}
                    />
                    <circle
                      cx={"8.5"}
                      cy={"7.5"}
                      r={".5"}
                      fill={"currentColor"}
                    />
                  </svg>
                </span>
              </div>
              <div>
                <span className={"wordmark"}>{"YERIN PARK"}</span>
                <span>{"언제나 나아가기 위해 노력합니다."}</span>
              </div>
            </div>
            <p>
              {
                "100px 상단 고정 · 로고는 색상만 반응하고 메뉴는 색상·밑줄이 함께 반응합니다. 밝은 배경은 Ink/Charcoal Green, 어두운 배경은 White/Soft Sage를 사용합니다."
              }
            </p>
          </article>
          <article className={"ds-component"}>
            <span className={"ds-component-id"}>{"02 / Button & Links"}</span>
            <h3>{"Action"}</h3>
            <div className={"ds-example ds-action-demo"}>
              <a href={"../index.html#work"} className={"outline-button"}>
                {"프로젝트 보기"}
              </a>
              <a
                href={"../index.html#about"}
                className={"outline-button ds-hover-demo"}
              >
                {"Hover"}
              </a>
              <a
                href={"../index.html#work"}
                className={"outline-button ds-focus-demo"}
              >
                {"Focus"}
              </a>
            </div>
            <p>
              {
                "테두리형 버튼 · 텍스트 링크에는 명확한 목적을 표시합니다. Hover는 밝은 배경에서 Charcoal Green 또는 Deep Green, 어두운 배경에서 Soft Sage를 사용합니다. Focus는 외곽선으로 확인합니다."
              }
            </p>
          </article>
          <article className={"ds-component"}>
            <span className={"ds-component-id"}>{"03 / Project card"}</span>
            <h3>{"Project preview"}</h3>
            <div className={"ds-example ds-project-demo"}>
              <ProjectCard
                className={"work-card"}
                href={"projects/coupang-play.html"}
              >
                <div className={"project-preview"}>
                  <img
                    src={"../assets/projects/coupang-play/coupang-preview.png"}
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
            </div>
            <p>
              {"대표 화면 16:9 · 프로젝트명 · 기간 · 담당 역할."}
              <br className={"desktop-break"} />
              {
                " Featured / Compact 레이아웃으로 구성하고 이미지와 내용은 교체합니다."
              }
            </p>
          </article>
          <article className={"ds-component"}>
            <span className={"ds-component-id"}>{"04 / Heading & Point"}</span>
            <h3>{"Case heading"}</h3>
            <div className={"ds-example ds-case-demo"}>
              <p>{"03 / PLANNING"}</p>
              <h4>{"사용자 과제를 정의합니다."}</h4>
              <p>{"관찰한 문제를 설계 결정으로 연결합니다."}</p>
              <div>
                <small>{"01"}</small>
                <strong>{"구매 전 필요한 정보를 한곳에"}</strong>
                <p>{"탐색 흐름과 선택 조건을 구체화합니다."}</p>
              </div>
            </div>
            <p>
              {
                "시리즈 · 제목 · 리드 텍스트는 공통 컴포넌트의 속성으로 관리합니다."
              }
              <br className={"desktop-break"} />
              {" 포인트는 Wide / Compact로 구성합니다."}
            </p>
          </article>
          <article className={"ds-component"}>
            <span className={"ds-component-id"}>{"05 / Tool stack"}</span>
            <h3>{"Technology icons"}</h3>
            <div className={"ds-example ds-tool-demo"}>
              <ToolStack
                className={"tool-stack"}
                role={"group"}
                aria-label={"사용 도구"}
                tools={[
                  { src: "../assets/icons/c3ceb9cde8ff7756.svg", alt: "Figma" },
                  { src: "../assets/icons/afb3833ff4d30549.svg", alt: "HTML" },
                  { src: "../assets/icons/c0d9d7d94641becd.svg", alt: "CSS" },
                  { src: "../assets/icons/228e8f7a42d2f2e4.svg", alt: "JavaScript" },
                  { src: "../assets/icons/b64816df194edf66.svg", alt: "React" },
                  { src: "../assets/icons/2b7dbed7a3d466b0.svg", alt: "TypeScript" },
                  { src: "../assets/icons/643fbceb2fadca70.svg", alt: "ChatGPT" },
                  { src: "../assets/icons/9baf829cccd89f89.svg", alt: "Claude" },
                  { src: "../assets/icons/88148375d555f12b.svg", alt: "Blender" },
                ]}
              />
            </div>
            <p>
              {
                "24×24px · 간격 16px. 프로젝트마다 사용 도구만 노출하며 Boolean 속성으로 아이콘 표시를 관리합니다."
              }
            </p>
          </article>
          <article className={"ds-component"}>
            <span className={"ds-component-id"}>{"06 / Contribution"}</span>
            <h3>{"Role breakdown"}</h3>
            <div className={"ds-example ds-meter-demo"}>
              <div>
                <b>{"기획"}</b>
                <ContributionMeter
                  className={"meter"}
                  role={"meter"}
                  aria-label={"예시 기획 비율"}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={70}
                  barStyle={
                    { width: "70%", background: "#2d5239" } as CSSProperties
                  }
                />
                <strong>{"70%"}</strong>
              </div>
              <div>
                <b>{"디자인"}</b>
                <ContributionMeter
                  className={"meter"}
                  role={"meter"}
                  aria-label={"예시 디자인 비율"}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={30}
                  barStyle={
                    { width: "30%", background: "#98a39b" } as CSSProperties
                  }
                />
                <strong>{"30%"}</strong>
              </div>
            </div>
            <p>
              {
                "기획을 짙은 녹색으로 강조하고 다른 역할은 중립색을 사용합니다. 수치와 막대를 함께 표시합니다."
              }
            </p>
          </article>
        </div>
        <h3 className={"ds-subtitle"}>{"About & Skill layout"}</h3>
        <p className={"ds-rule"}>
          {
            "About은 6열 + 6열 구성, 강점 카드와 Skill 카드는 각 3열(1920px 기준 390px), 거터 24px입니다."
          }
          <br className={"desktop-break"} />
          {
            " Skill에는 제목·설명·사용 도구·활용 기술을 구분해 기록합니다. 모바일에는 카드가 순서대로 재배치됩니다."
          }
        </p>
        <p className={"ds-rule ds-credential-rule"}>
          {
            "About 이력 카드: 수상 기준으로 Education · Awards · Certifications 내부 간격 8px, 구분선 상하 간격 각 22px, 카드 안쪽 여백 32px, 본문 20px / 31px (1920px 기준). Skill 카드는 390 × 420px을 기준으로 동일 행의 제목·도구·기술 기준선을 정렬합니다."
          }
        </p>
        <h3 className={"ds-subtitle"}>{"Component architecture"}</h3>
        <div className={"ds-props"}>
          <div>
            <b>{"Text"}</b>
            <p>{"시리즈·제목·본문·기간·담당 역할을 인스턴스에서 편집"}</p>
          </div>
          <div>
            <b>{"Variant"}</b>
            <p>{"카드는 Featured / Compact, 기획 포인트는 Wide / Compact"}</p>
          </div>
          <div>
            <b>{"Boolean"}</b>
            <p>{"리드 문장·번호·보조 내용 및 도구 아이콘을 표시/숨김"}</p>
          </div>
          <div>
            <b>{"Instance Swap"}</b>
            <p>{"프로젝트 미리보기 교체, 레이아웃 크기별 슬롯 유지"}</p>
          </div>
          <div>
            <b>{"Variables"}</b>
            <p>{"프로젝트별 색상 모드와 기여도 막대 폭에 연결"}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function AccessibilitySection() {
  return (
    <section className={"ds-section"} id={"accessibility"}>
      <div className={"container"}>
        <SectionHeading
          className={"ds-section-heading"}
          eyebrowProps={{ className: "eyebrow" }}
          eyebrow={<>{"05 / ACCESSIBILITY & HANDOFF"}</>}
          titleProps={{}}
          heading={<>{"Accessibility & Handoff"}</>}
          leadProps={{}}
          lead={
            <>
              {
                "사용자에게 필요한 정보가 색이나 이미지에만 의존하지 않도록 설계하고, 디자인과 구현의 기준을 일치시킵니다."
              }
            </>
          }
        />
        <div className={"ds-access-grid"}>
          <div>
            <span>{"01 / CONTRAST"}</span>
            <h3>{"읽을 수 있는 색 조합"}</h3>
            <div
              className={"ds-contrast"}
              style={{ background: "#58705e", color: "#fff" } as CSSProperties}
            >
              {"White on Charcoal Green "}
              <b>{"5.4:1"}</b>
            </div>
            <div
              className={"ds-contrast"}
              style={{ background: "#fff", color: "#222" } as CSSProperties}
            >
              {"Ink on White "}
              <b>{"15.9:1"}</b>
            </div>
            <p>
              {"일반 본문 대비는 4.5:1 이상을 기준으로 관리합니다."}
              <br className={"desktop-break"} />
              {" 세부 프로젝트 테마에서도 제목은 명확하게 유지합니다."}
            </p>
          </div>
          <div>
            <span>{"02 / INTERACTION"}</span>
            <h3>{"키보드와 화면 탐색"}</h3>
            <ul>
              <li>{"Tab 순서 및 Focus 표시"}</li>
              <li>{"본문으로 건너뛰기 링크"}</li>
              <li>{"모바일 메뉴 닫기와 Escape 대응"}</li>
              <li>{"아이콘 대체 텍스트 및 기능 이름"}</li>
            </ul>
          </div>
          <div>
            <span>{"03 / DELIVERY"}</span>
            <h3>{"디자인과 코드의 연결"}</h3>
            <ul>
              <li>{"Figma 스타일 · 변수 · 공통 원본"}</li>
              <li>{"CSS 역할 토큰과 재사용 클래스"}</li>
              <li>{"실제 화면의 데스크톱·태블릿·모바일 확인"}</li>
              <li>{"Git 변경 이력으로 관리"}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function DsEndSection() {
  return (
    <section className={"ds-end"}>
      <div className={"container"}>
        <p className={"eyebrow"}>{"DESIGN SYSTEM / CHARCOAL GREEN"}</p>
        <h2>
          {"같은 기준으로,"}
          <br />
          {"더 명확한 경험을."}
        </h2>
        <a className={"outline-button"} href={"../index.html#work"}>
          {"← 프로젝트로 돌아가기"}
        </a>
      </div>
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <>
      <main id={"content"} tabIndex={-1}>
        <DsHeroSection />
        <DsIndexSection />
        <ColorSection />
        <TypographySection />
        <LayoutSection />
        <ComponentsSection />
        <AccessibilitySection />
        <DsEndSection />
      </main>
      <SiteFooter
        href={"../index.html#home"}
        message={"언제나 나아가기 위해 노력합니다."}
      />
    </>
  );
}
