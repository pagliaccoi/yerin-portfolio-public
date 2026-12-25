import type { CSSProperties } from "react";
import { SiteFooter, DetailNavigation } from "../../components/layout/SiteLayout";
import { ToolStack } from "../../components/ui/Content";
import { ContributionMeter, RoleSummary } from "../../components/projects/ProjectCards";
import { CaseBoard, DesktopBoard, CaseHeading, ProjectMain } from "../../components/projects/CaseStudy";
import { EvidenceImage, ImageDialog } from "../../components/projects/Evidence";

// Figma Page master: 365:28250
function CaseCoverSection() {
  return (
    <section className={"case-cover"}>
      <div className={"container"}>
        <div className={"cover-banner balenciaga"}>
          <div className={"cover-brand"}>
            <p>{"SELECTED PROJECT / 2026.07.07–09.07"}</p>
            <strong>{"BALENCIAGA"}</strong>
            <ToolStack
              className={"tool-stack"}
              role={"group"}
              aria-label={"사용 도구"}
              tools={[
                { src: "../../assets/icons/c3ceb9cde8ff7756.svg", alt: "Figma" },
                { src: "../../assets/icons/afb3833ff4d30549.svg", alt: "HTML" },
                { src: "../../assets/icons/c0d9d7d94641becd.svg", alt: "CSS" },
                { src: "../../assets/icons/228e8f7a42d2f2e4.svg", alt: "JavaScript" },
              ]}
            />
          </div>
          <img
            className={"cover-preview"}
            src={"../../assets/projects/balenciaga/balenciaga-preview.png"}
            alt={"BALENCIAGA 대표 시안"}
            width={"596"}
            height={"336"}
          />
        </div>
        <p className={"eyebrow case-category"}>
          {
            "\n            CASE STUDY / TEAM PROJECT / 2026.07.07 – 08.07\n          "
          }
        </p>
        <h1 className={"case-headline"}>
          {"\n            브랜드 탐색과 고객서비스를 통해 성장하다\n          "}
        </h1>
        <p className={"case-objective"}>
          {
            "\n            브랜드 감도를 유지하면서 고객이 정보와 지원을 탐색하는 구조를\n            정리했습니다. 초기 시안과 실제 배포 범위는 구분했습니다.\n          "
          }
        </p>
        <RoleSummary
          heading={
            <>{"팀장 · Git, Github 관리 / Footer · 고객서비스 시안 제작"}</>
          }
        />
        <p className={"eyebrow"}>{"CONTRIBUTION / 자기평가"}</p>
        <div className={"contribution-grid"}>
          <aside className={"contribution-overall"}>
            <h3>{"전체 기여도"}</h3>
            <strong className={"contribution-number"}>{"38%"}</strong>
            <ContributionMeter
              className={"meter"}
              aria-hidden={"true"}
              barStyle={{ width: "38%" } as CSSProperties}
            />
            <h4>{"담당 업무"}</h4>
            <ul>
              <li>{"팀장 / 일정·Git·GitHub 관리"}</li>
              <li>{"고객서비스·FAQ 정보구조 및 시안"}</li>
              <li>{"공통 Footer·부티크 시안 제작"}</li>
            </ul>
          </aside>
          <div className={"contribution-breakdown"}>
            <h3>{"개인 담당 업무 / 기획 · 디자인 · 개발"}</h3>
            <div className={"role-row"}>
              <strong>{"기획"}</strong>
              <div>
                <div className={"bar-row"}>
                  <ContributionMeter
                    className={"meter"}
                    role={"img"}
                    aria-label={"기획 50%"}
                    barStyle={{ width: "50%" } as CSSProperties}
                  />
                  <b>{"50%"}</b>
                </div>
                <p>{"팀장/일정 관리·인터뷰 기록/관찰·고객지원 정보구조"}</p>
              </div>
            </div>
            <div className={"role-row"}>
              <strong>{"디자인"}</strong>
              <div>
                <div className={"bar-row"}>
                  <ContributionMeter
                    className={"meter"}
                    role={"img"}
                    aria-label={"디자인 37.5%"}
                    barStyle={{ width: "37.5%" } as CSSProperties}
                  />
                  <b>{"37.5%"}</b>
                </div>
                <p>{"Footer·문의/FAQ·서비스·부티크 시안 제작"}</p>
              </div>
            </div>
            <div className={"role-row"}>
              <strong>{"개발"}</strong>
              <div>
                <div className={"bar-row"}>
                  <ContributionMeter
                    className={"meter"}
                    role={"img"}
                    aria-label={"개발 12.5%"}
                    barStyle={{ width: "12.5%" } as CSSProperties}
                  />
                  <b>{"12.5%"}</b>
                </div>
                <p>{"Git·GitHub 관리"}</p>
              </div>
            </div>
          </div>
        </div>
        <div className={"deployment"}>
          <a
            href={"https://pagliaccoi.github.io/balenciaga/"}
            target={"_blank"}
            rel={"noopener noreferrer"}
            className={"deploy-link"}
          >
            <img
              src={"../../assets/projects/balenciaga/7462b275f92dc44e.svg"}
              alt={""}
              width={"30"}
              height={"30"}
            />
            <span>{"GitHub Pages"}</span>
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
      aria-label={"상담을 시작하기 전 필요한 정보를 먼저 찾게 하다."}
      data-board-height={"954"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "954",
            aspectRatio: "1920 / 954",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "954px" } as CSSProperties}
        >
          <div
            data-node-id={"58:20822"}
            data-name={"02 | Research & structure"}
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
              data-node-id={"149:49643"}
              data-name={"Content / 02 | Research & structure"}
              className={"bg-black h-[954px] relative shrink-0 w-full"}
              style={
                {
                  backgroundColor: "#000",
                  height: "954px",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39407"}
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
                  "data-node-id": "149:39408",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#ccff59] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#ccff59",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 03 / BALENCIAGA"}</>}
                titleProps={{
                  "data-node-id": "149:39411",
                  className:
                    "absolute figma-font-pretendard-bold leading-[60px] left-0 text-[48px] text-white top-[36px] w-[1632px] case-section-title",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "700",
                    lineHeight: "60px",
                    left: "0",
                    fontSize: "48px",
                    color: "#fff",
                    top: "36px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                heading={
                  <>{"상담을 시작하기 전 필요한 정보를 먼저 찾게 하다."}</>
                }
                leadProps={{
                  "data-node-id": "149:39412",
                  className:
                    "absolute figma-font-pretendard-regular leading-[30px] left-0 text-[#b7b7b7] text-[20px] top-[108px] w-[1632px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "30px",
                    left: "0",
                    color: "#b7b7b7",
                    fontSize: "20px",
                    top: "108px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                lead={
                  <>
                    {
                      "문의하기 화면에서 자주 확인하는 주제를 분류하고, 질문과 답변을 찾을 수 있는 구조를 시안으로 설계했습니다."
                    }
                  </>
                }
              />
              <div
                data-node-id={"149:49644"}
                data-name={"Evidence / 원본 고객서비스 · 기본 FAQ 시안"}
                className={
                  "absolute h-[570px] left-[144px] top-[288px] w-[804px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "570px",
                    left: "144px",
                    top: "288px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"158:24139"}
                  data-name={"Portfolio / Responsive screen bezel"}
                  className={
                    "absolute border-6 border-[#3d4247] border-solid h-[570px] left-[88.14px] rounded-[10px] top-0 w-[627.724px]"
                  }
                  style={
                    {
                      position: "absolute",
                      borderWidth: "6px",
                      borderColor: "#3d4247",
                      borderStyle: "solid",
                      height: "570px",
                      left: "88.14px",
                      borderRadius: "10px",
                      top: "0",
                      width: "627.724px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:49645"}
                  data-name={"원본 이미지 / 원본 PNG / balFAQ"}
                  className={
                    "absolute h-[558px] left-[94.14px] rounded-[2px] top-[6px] w-[615.724px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "558px",
                      left: "94.14px",
                      borderRadius: "2px",
                      top: "6px",
                      width: "615.724px",
                    } as CSSProperties
                  }
                >
                  <EvidenceImage
                    alt={
                      "발렌시아가 고객서비스 FAQ 기본 시안: 자주 묻는 질문과 문의 항목."
                    }
                    src={"../../assets/projects/balenciaga/73718b6cb5f42d95.png"}
                    className={
                      "absolute inset-0 max-w-none object-contain pointer-events-none rounded-[2px] size-full"
                    }
                    loading={"lazy"}
                    decoding={"async"}
                    style={
                      {
                        position: "absolute",
                        inset: "0",
                        maxWidth: "none",
                        objectFit: "contain",
                        borderRadius: "2px",
                        width: "100%",
                        height: "100%",
                      } as CSSProperties
                    }
                  />
                </div>
              </div>
              <div
                data-node-id={"149:49646"}
                data-name={"Evidence / 원본 고객서비스 · 배송 FAQ 시안"}
                className={
                  "absolute h-[570px] left-[calc(50%+12px)] top-[288px] w-[804px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "570px",
                    left: "calc(50% + 12px)",
                    top: "288px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"158:24139"}
                  data-name={"Portfolio / Responsive screen bezel"}
                  className={
                    "absolute border-6 border-[#3d4247] border-solid h-[570px] left-[88.14px] rounded-[10px] top-0 w-[627.724px]"
                  }
                  style={
                    {
                      position: "absolute",
                      borderWidth: "6px",
                      borderColor: "#3d4247",
                      borderStyle: "solid",
                      height: "570px",
                      left: "88.14px",
                      borderRadius: "10px",
                      top: "0",
                      width: "627.724px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:49647"}
                  data-name={"원본 이미지 / 원본 PNG / balDelivery"}
                  className={
                    "absolute h-[558px] left-[94.14px] rounded-[2px] top-[6px] w-[615.724px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "558px",
                      left: "94.14px",
                      borderRadius: "2px",
                      top: "6px",
                      width: "615.724px",
                    } as CSSProperties
                  }
                >
                  <EvidenceImage
                    alt={
                      "발렌시아가 고객서비스 배송 FAQ 시안: 배송과 주문 관련 질문 및 답변."
                    }
                    src={"../../assets/projects/balenciaga/f9f09606009cf838.png"}
                    className={
                      "absolute inset-0 max-w-none object-contain pointer-events-none rounded-[2px] size-full"
                    }
                    loading={"lazy"}
                    decoding={"async"}
                    style={
                      {
                        position: "absolute",
                        inset: "0",
                        maxWidth: "none",
                        objectFit: "contain",
                        borderRadius: "2px",
                        width: "100%",
                        height: "100%",
                      } as CSSProperties
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </DesktopBoard>
    </CaseBoard>
  );
}

function CaseSection03() {
  return (
    <CaseBoard
      className={"case-board synced-board"}
      aria-label={"사이트맵 · 글로벌 탐색 구조"}
      data-board-height={"1029"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "1029",
            aspectRatio: "1920 / 1029",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "1029px" } as CSSProperties}
        >
          <div
            data-node-id={"58:20838"}
            data-name={"03 | 원본 · Site Map / 01 · 글로벌 탐색 구조"}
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
              data-node-id={"149:49672"}
              data-name={
                "Content / 03 | 원본 · Site Map / 01 · 글로벌 탐색 구조"
              }
              className={
                "bg-[var(--black,black)] h-[1029px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "var(--black,black)",
                  height: "1029px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39407"}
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
                  "data-node-id": "149:39408",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#ccff59] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#ccff59",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 03 / BALENCIAGA · SITE MAP"}</>}
                titleProps={{
                  "data-node-id": "149:39411",
                  className:
                    "absolute figma-font-pretendard-bold leading-[60px] left-0 text-[48px] text-white top-[36px] w-[1632px] case-section-title",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "700",
                    lineHeight: "60px",
                    left: "0",
                    fontSize: "48px",
                    color: "#fff",
                    top: "36px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                heading={<>{"사이트맵 · 글로벌 탐색 구조"}</>}
              />
              <div
                data-node-id={"192:24105"}
                data-name={"Source evidence / preserved native content"}
                className={"absolute contents left-[144px] top-[240px]"}
                style={
                  {
                    position: "absolute",
                    display: "contents",
                    left: "144px",
                    top: "240px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:49677"}
                  data-name={"홈 노드"}
                  className={
                    "absolute bg-[#ccfb55] h-[76.317px] left-[calc(33.33%+102.79px)] top-[240px] w-[430.504px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#ccfb55",
                      height: "76.317px",
                      left: "calc(33.33% + 102.79px)",
                      top: "240px",
                      width: "430.504px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49678"}
                  className={
                    "-translate-x-1/2 [word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(33.33%+318.04px)] not-italic text-[#111] text-[33.266px] text-center top-[257.61px] w-[391.367px] whitespace-pre-wrap"
                  }
                  style={
                    {
                      translate: "-50% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(33.33% + 318.04px)",
                      fontStyle: "normal",
                      color: "#111",
                      fontSize: "33.266px",
                      textAlign: "center",
                      top: "257.61px",
                      width: "391.367px",
                      whiteSpace: "pre-wrap",
                    } as CSSProperties
                  }
                >
                  {"INDEX  /  HOME"}
                </p>
                <div
                  data-node-id={"149:49679"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#777] h-[50.878px] left-[calc(50%-1.96px)] top-[316.32px] w-[1.957px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#777",
                      height: "50.878px",
                      left: "calc(50% - 1.96px)",
                      top: "316.32px",
                      width: "1.957px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:49680"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#777] h-[1.957px] left-[calc(8.33%+117.06px)] top-[366.22px] w-[1378.59px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#777",
                      height: "1.957px",
                      left: "calc(8.33% + 117.06px)",
                      top: "366.22px",
                      width: "1378.59px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:49681"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#777] h-[35.223px] left-[calc(8.33%+116.09px)] top-[366.22px] w-[1.957px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#777",
                      height: "35.223px",
                      left: "calc(8.33% + 116.09px)",
                      top: "366.22px",
                      width: "1.957px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:49682"}
                  data-name={"신제품 영역"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.978px] border-solid h-[331.683px] left-[144px] top-[401.44px] w-[248.518px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.978px",
                      borderStyle: "solid",
                      height: "331.683px",
                      left: "144px",
                      top: "401.44px",
                      width: "248.518px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49683"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[157.7px] not-italic text-[26.417px] text-white top-[422.96px] w-[221.122px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "157.7px",
                      fontStyle: "normal",
                      fontSize: "26.417px",
                      color: "#fff",
                      top: "422.96px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                >
                  {"신제품"}
                </p>
                <div
                  data-node-id={"149:49684"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.978px] left-[157.7px] top-[476.78px] w-[221.122px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.978px",
                      left: "157.7px",
                      top: "476.78px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:49685"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[0] left-[157.7px] not-italic text-[#ccfb55] text-[21.525px] top-[500.26px] w-[221.122px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "157.7px",
                      fontStyle: "normal",
                      color: "#ccfb55",
                      fontSize: "21.525px",
                      top: "500.26px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[1.28] mb-0"}
                    style={
                      { lineHeight: "1.28", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"여성 신제품 → 전체보기"}
                  </p>
                  <p
                    className={"leading-[1.28]"}
                    style={{ lineHeight: "1.28" } as CSSProperties}
                  >
                    {"가방 신제품 → 전체보기"}
                  </p>
                </div>
                <p
                  data-node-id={"149:49686"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[157.7px] not-italic text-[#b8b8b8] text-[20.547px] top-[614.73px] w-[221.122px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "157.7px",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.547px",
                      top: "614.73px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                >
                  {"남성 신제품 · 시즌별 메뉴"}
                </p>
                <div
                  data-node-id={"149:49687"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#777] h-[35.223px] left-[calc(25%+72px)] top-[366.22px] w-[1.957px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#777",
                      height: "35.223px",
                      left: "calc(25% + 72px)",
                      top: "366.22px",
                      width: "1.957px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:49688"}
                  data-name={"여성 영역"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.978px] border-solid h-[331.683px] left-[calc(16.67%+99.91px)] top-[401.44px] w-[248.518px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.978px",
                      borderStyle: "solid",
                      height: "331.683px",
                      left: "calc(16.67% + 99.91px)",
                      top: "401.44px",
                      width: "248.518px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49689"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(16.67%+113.61px)] not-italic text-[26.417px] text-white top-[422.96px] w-[221.122px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(16.67% + 113.61px)",
                      fontStyle: "normal",
                      fontSize: "26.417px",
                      color: "#fff",
                      top: "422.96px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                >
                  {"여성"}
                </p>
                <div
                  data-node-id={"149:49690"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.978px] left-[calc(16.67%+113.61px)] top-[476.78px] w-[221.122px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.978px",
                      left: "calc(16.67% + 113.61px)",
                      top: "476.78px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49691"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(16.67%+113.61px)] not-italic text-[#ccfb55] text-[21.525px] top-[500.26px] w-[221.122px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(16.67% + 113.61px)",
                      fontStyle: "normal",
                      color: "#ccfb55",
                      fontSize: "21.525px",
                      top: "500.26px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                >
                  {"상의 → 전체보기"}
                </p>
                <p
                  data-node-id={"149:49692"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(16.67%+113.61px)] not-italic text-[#b8b8b8] text-[20.547px] top-[614.73px] w-[221.122px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(16.67% + 113.61px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.547px",
                      top: "614.73px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                >
                  {"상의 소분류 · 하의 · 신발"}
                </p>
                <div
                  data-node-id={"149:49693"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#777] h-[35.223px] left-[calc(41.67%+27.91px)] top-[366.22px] w-[1.957px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#777",
                      height: "35.223px",
                      left: "calc(41.67% + 27.91px)",
                      top: "366.22px",
                      width: "1.957px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:49694"}
                  data-name={"남성 영역"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.978px] border-solid h-[331.683px] left-[calc(33.33%+55.83px)] top-[401.44px] w-[248.518px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.978px",
                      borderStyle: "solid",
                      height: "331.683px",
                      left: "calc(33.33% + 55.83px)",
                      top: "401.44px",
                      width: "248.518px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49695"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(33.33%+69.53px)] not-italic text-[26.417px] text-white top-[422.96px] w-[221.122px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(33.33% + 69.53px)",
                      fontStyle: "normal",
                      fontSize: "26.417px",
                      color: "#fff",
                      top: "422.96px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                >
                  {"남성"}
                </p>
                <div
                  data-node-id={"149:49696"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.978px] left-[calc(33.33%+69.53px)] top-[476.78px] w-[221.122px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.978px",
                      left: "calc(33.33% + 69.53px)",
                      top: "476.78px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49697"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(33.33%+69.53px)] not-italic text-[#b8b8b8] text-[21.525px] top-[500.26px] w-[221.122px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(33.33% + 69.53px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "21.525px",
                      top: "500.26px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                >
                  {"—"}
                </p>
                <p
                  data-node-id={"149:49698"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(33.33%+69.53px)] not-italic text-[#b8b8b8] text-[20.547px] top-[614.73px] w-[221.122px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(33.33% + 69.53px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.547px",
                      top: "614.73px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                >
                  {"상의 · 하의 · 신발"}
                </p>
                <div
                  data-node-id={"149:49699"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#777] h-[35.223px] left-[calc(58.33%-16.17px)] top-[366.22px] w-[1.957px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#777",
                      height: "35.223px",
                      left: "calc(58.33% - 16.17px)",
                      top: "366.22px",
                      width: "1.957px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:49700"}
                  data-name={"악세사리 영역"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.978px] border-solid h-[331.683px] left-[calc(50%+11.74px)] top-[401.44px] w-[248.518px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.978px",
                      borderStyle: "solid",
                      height: "331.683px",
                      left: "calc(50% + 11.74px)",
                      top: "401.44px",
                      width: "248.518px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49701"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(50%+25.44px)] not-italic text-[26.417px] text-white top-[422.96px] w-[221.122px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(50% + 25.44px)",
                      fontStyle: "normal",
                      fontSize: "26.417px",
                      color: "#fff",
                      top: "422.96px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                >
                  {"악세사리"}
                </p>
                <div
                  data-node-id={"149:49702"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.978px] left-[calc(50%+25.44px)] top-[476.78px] w-[221.122px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.978px",
                      left: "calc(50% + 25.44px)",
                      top: "476.78px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49703"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(50%+25.44px)] not-italic text-[#b8b8b8] text-[21.525px] top-[500.26px] w-[221.122px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(50% + 25.44px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "21.525px",
                      top: "500.26px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                >
                  {"—"}
                </p>
                <p
                  data-node-id={"149:49704"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(50%+25.44px)] not-italic text-[#b8b8b8] text-[20.547px] top-[614.73px] w-[221.122px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(50% + 25.44px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.547px",
                      top: "614.73px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                >
                  {"주얼리 · 모자 · 가방 · 지갑"}
                </p>
                <div
                  data-node-id={"149:49705"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#777] h-[35.223px] left-[calc(75%-60.26px)] top-[366.22px] w-[1.957px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#777",
                      height: "35.223px",
                      left: "calc(75% - 60.26px)",
                      top: "366.22px",
                      width: "1.957px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:49706"}
                  data-name={"브랜드 스토리 영역"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.978px] border-solid h-[331.683px] left-[calc(66.67%-32.35px)] top-[401.44px] w-[248.518px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.978px",
                      borderStyle: "solid",
                      height: "331.683px",
                      left: "calc(66.67% - 32.35px)",
                      top: "401.44px",
                      width: "248.518px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49707"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(66.67%-18.65px)] not-italic text-[26.417px] text-white top-[422.96px] w-[221.122px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(66.67% - 18.65px)",
                      fontStyle: "normal",
                      fontSize: "26.417px",
                      color: "#fff",
                      top: "422.96px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                >
                  {"브랜드 스토리"}
                </p>
                <div
                  data-node-id={"149:49708"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.978px] left-[calc(66.67%-18.65px)] top-[476.78px] w-[221.122px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.978px",
                      left: "calc(66.67% - 18.65px)",
                      top: "476.78px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49709"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%-18.65px)] not-italic text-[#ccfb55] text-[21.525px] top-[500.26px] w-[221.122px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% - 18.65px)",
                      fontStyle: "normal",
                      color: "#ccfb55",
                      fontSize: "21.525px",
                      top: "500.26px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                >
                  {"캠페인 → New York"}
                </p>
                <p
                  data-node-id={"149:49710"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%-18.65px)] not-italic text-[#b8b8b8] text-[20.547px] top-[614.73px] w-[221.122px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% - 18.65px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.547px",
                      top: "614.73px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                >
                  {"기타 캠페인 · 컬렉션 · 역사"}
                </p>
                <div
                  data-node-id={"149:49711"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#777] h-[35.223px] left-[calc(91.67%-104.35px)] top-[366.22px] w-[1.957px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#777",
                      height: "35.223px",
                      left: "calc(91.67% - 104.35px)",
                      top: "366.22px",
                      width: "1.957px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:49712"}
                  data-name={"고객서비스 영역"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.978px] border-solid h-[331.683px] left-[calc(83.33%-76.43px)] top-[401.44px] w-[248.518px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.978px",
                      borderStyle: "solid",
                      height: "331.683px",
                      left: "calc(83.33% - 76.43px)",
                      top: "401.44px",
                      width: "248.518px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49713"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(83.33%-62.73px)] not-italic text-[26.417px] text-white top-[422.96px] w-[221.122px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(83.33% - 62.73px)",
                      fontStyle: "normal",
                      fontSize: "26.417px",
                      color: "#fff",
                      top: "422.96px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                >
                  {"고객서비스"}
                </p>
                <div
                  data-node-id={"149:49714"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.978px] left-[calc(83.33%-62.73px)] top-[476.78px] w-[221.122px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.978px",
                      left: "calc(83.33% - 62.73px)",
                      top: "476.78px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49715"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(83.33%-62.73px)] not-italic text-[#b8b8b8] text-[21.525px] top-[500.26px] w-[221.122px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(83.33% - 62.73px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "21.525px",
                      top: "500.26px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                >
                  {"—"}
                </p>
                <p
                  data-node-id={"149:49716"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(83.33%-62.73px)] not-italic text-[#b8b8b8] text-[20.547px] top-[614.73px] w-[221.122px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(83.33% - 62.73px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.547px",
                      top: "614.73px",
                      width: "221.122px",
                    } as CSSProperties
                  }
                >
                  {"고객서비스 메뉴 (#)"}
                </p>
                <p
                  data-node-id={"149:49717"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[144px] not-italic text-[#b8b8b8] text-[23.482px] top-[782.04px] w-[1628.086px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "144px",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "23.482px",
                      top: "782.04px",
                      width: "1628.086px",
                    } as CSSProperties
                  }
                >
                  {"GLOBAL UTILITY"}
                </p>
                <div
                  data-node-id={"149:49718"}
                  data-name={"검색 공통 메뉴"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.978px] border-solid h-[103.712px] left-[144px] top-[829.01px] w-[393.324px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.978px",
                      borderStyle: "solid",
                      height: "103.712px",
                      left: "144px",
                      top: "829.01px",
                      width: "393.324px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49719"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[157.7px] not-italic text-[24.46px] text-white top-[840.75px] w-[365.928px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "157.7px",
                      fontStyle: "normal",
                      fontSize: "24.46px",
                      color: "#fff",
                      top: "840.75px",
                      width: "365.928px",
                    } as CSSProperties
                  }
                >
                  {"검색"}
                </p>
                <p
                  data-node-id={"149:49720"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[157.7px] not-italic text-[#b8b8b8] text-[19.568px] top-[878.91px] w-[365.928px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "157.7px",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "19.568px",
                      top: "878.91px",
                      width: "365.928px",
                    } as CSSProperties
                  }
                >
                  {"아이콘 노출 / #"}
                </p>
                <div
                  data-node-id={"149:49721"}
                  data-name={"계정 공통 메뉴"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.978px] border-solid h-[103.712px] left-[calc(25%+76.89px)] top-[829.01px] w-[393.324px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.978px",
                      borderStyle: "solid",
                      height: "103.712px",
                      left: "calc(25% + 76.89px)",
                      top: "829.01px",
                      width: "393.324px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49722"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(25%+90.59px)] not-italic text-[24.46px] text-white top-[840.75px] w-[365.928px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(25% + 90.59px)",
                      fontStyle: "normal",
                      fontSize: "24.46px",
                      color: "#fff",
                      top: "840.75px",
                      width: "365.928px",
                    } as CSSProperties
                  }
                >
                  {"계정"}
                </p>
                <p
                  data-node-id={"149:49723"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(25%+90.59px)] not-italic text-[#b8b8b8] text-[19.568px] top-[878.91px] w-[365.928px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(25% + 90.59px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "19.568px",
                      top: "878.91px",
                      width: "365.928px",
                    } as CSSProperties
                  }
                >
                  {"로그인 · 마이페이지"}
                </p>
                <div
                  data-node-id={"149:49724"}
                  data-name={"장바구니 공통 메뉴"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.978px] border-solid h-[103.712px] left-[calc(50%+9.78px)] top-[829.01px] w-[393.324px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.978px",
                      borderStyle: "solid",
                      height: "103.712px",
                      left: "calc(50% + 9.78px)",
                      top: "829.01px",
                      width: "393.324px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49725"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(50%+23.48px)] not-italic text-[24.46px] text-white top-[840.75px] w-[365.928px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(50% + 23.48px)",
                      fontStyle: "normal",
                      fontSize: "24.46px",
                      color: "#fff",
                      top: "840.75px",
                      width: "365.928px",
                    } as CSSProperties
                  }
                >
                  {"장바구니"}
                </p>
                <p
                  data-node-id={"149:49726"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(50%+23.48px)] not-italic text-[#b8b8b8] text-[19.568px] top-[878.91px] w-[365.928px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(50% + 23.48px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "19.568px",
                      top: "878.91px",
                      width: "365.928px",
                    } as CSSProperties
                  }
                >
                  {"payment.html"}
                </p>
                <div
                  data-node-id={"149:49727"}
                  data-name={"푸터 공통 메뉴"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.978px] border-solid h-[103.712px] left-[calc(75%-57.32px)] top-[829.01px] w-[393.324px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.978px",
                      borderStyle: "solid",
                      height: "103.712px",
                      left: "calc(75% - 57.32px)",
                      top: "829.01px",
                      width: "393.324px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49728"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(75%-43.63px)] not-italic text-[24.46px] text-white top-[840.75px] w-[365.928px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(75% - 43.63px)",
                      fontStyle: "normal",
                      fontSize: "24.46px",
                      color: "#fff",
                      top: "840.75px",
                      width: "365.928px",
                    } as CSSProperties
                  }
                >
                  {"푸터"}
                </p>
                <p
                  data-node-id={"149:49729"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(75%-43.63px)] not-italic text-[#b8b8b8] text-[19.568px] top-[878.91px] w-[365.928px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(75% - 43.63px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "19.568px",
                      top: "878.91px",
                      width: "365.928px",
                    } as CSSProperties
                  }
                >
                  {"문의 · SNS · 부티크 · 언어"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </DesktopBoard>
    </CaseBoard>
  );
}

function CaseSection04() {
  return (
    <CaseBoard
      className={"case-board synced-board"}
      aria-label={"사이트맵 · 주요 이용 흐름"}
      data-board-height={"968"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "968",
            aspectRatio: "1920 / 968",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "968px" } as CSSProperties}
        >
          <div
            data-node-id={"58:20898"}
            data-name={"04 | 원본 · Site Map / 02 · 주요 이용 흐름"}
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
              data-node-id={"149:49790"}
              data-name={"Content / 04 | 원본 · Site Map / 02 · 주요 이용 흐름"}
              className={
                "bg-[var(--black,black)] h-[968px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "var(--black,black)",
                  height: "968px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39407"}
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
                  "data-node-id": "149:39408",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#ccff59] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#ccff59",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 03 / BALENCIAGA · SITE MAP"}</>}
                titleProps={{
                  "data-node-id": "149:39411",
                  className:
                    "absolute figma-font-pretendard-bold leading-[60px] left-0 text-[48px] text-white top-[36px] w-[1632px] case-section-title",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "700",
                    lineHeight: "60px",
                    left: "0",
                    fontSize: "48px",
                    color: "#fff",
                    top: "36px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                heading={<>{"사이트맵 · 주요 이용 흐름"}</>}
                leadProps={{
                  "data-node-id": "149:39412",
                  className:
                    "absolute figma-font-pretendard-regular leading-[30px] left-0 text-[#b7b7b7] text-[20px] top-[108px] w-[1632px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "30px",
                    left: "0",
                    color: "#b7b7b7",
                    fontSize: "20px",
                    top: "108px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                lead={
                  <>
                    {
                      "탐색 → 상품 확인 → 구매 검토, 계정 및 고객지원 경로를 분리합니다."
                    }
                  </>
                }
              />
              <div
                data-node-id={"192:24110"}
                data-name={"Source evidence / preserved native content"}
                className={"absolute contents left-[144px] top-[288px]"}
                style={
                  {
                    position: "absolute",
                    display: "contents",
                    left: "144px",
                    top: "288px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:49796"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[144px] not-italic text-[#b8b8b8] text-[25.5px] top-[288px] w-[1632px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "144px",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "25.5px",
                      top: "288px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  {"상품 탐색"}
                </p>
                <div
                  data-node-id={"149:49797"}
                  data-name={"INDEX"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.981px] border-solid h-[115.731px] left-[144px] top-[336.06px] w-[372.692px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.981px",
                      borderStyle: "solid",
                      height: "115.731px",
                      left: "144px",
                      top: "336.06px",
                      width: "372.692px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49798"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[158.71px] not-italic text-[23.538px] text-white top-[347.83px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "158.71px",
                      fontStyle: "normal",
                      fontSize: "23.538px",
                      color: "#fff",
                      top: "347.83px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"INDEX"}
                </p>
                <p
                  data-node-id={"149:49799"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[158.71px] not-italic text-[#ccfb55] text-[17.654px] top-[386.08px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "158.71px",
                      fontStyle: "normal",
                      color: "#ccfb55",
                      fontSize: "17.654px",
                      top: "386.08px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"현재 상품 영역"}
                </p>
                <p
                  data-node-id={"149:49800"}
                  className={
                    "-translate-x-1/2 [word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(16.67%+220.72px)] not-italic text-[#b8b8b8] text-[27.462px] text-center top-[370.38px] w-[44.135px]"
                  }
                  style={
                    {
                      translate: "-50% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(16.67% + 220.72px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "27.462px",
                      textAlign: "center",
                      top: "370.38px",
                      width: "44.135px",
                    } as CSSProperties
                  }
                >
                  {"→"}
                </p>
                <div
                  data-node-id={"149:49801"}
                  data-name={"여성 신제품 / 가방 신제품"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.981px] border-solid h-[115.731px] left-[calc(25%+83.77px)] top-[336.06px] w-[372.692px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.981px",
                      borderStyle: "solid",
                      height: "115.731px",
                      left: "calc(25% + 83.77px)",
                      top: "336.06px",
                      width: "372.692px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49802"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(25%+98.48px)] not-italic text-[23.538px] text-white top-[347.83px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(25% + 98.48px)",
                      fontStyle: "normal",
                      fontSize: "23.538px",
                      color: "#fff",
                      top: "347.83px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"여성 신제품 / 홈 베스트셀러"}
                </p>
                <p
                  data-node-id={"149:49803"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(25%+98.48px)] not-italic text-[#ccfb55] text-[17.654px] top-[386.08px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(25% + 98.48px)",
                      fontStyle: "normal",
                      color: "#ccfb55",
                      fontSize: "17.654px",
                      top: "386.08px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"W-new-goods.html / INDEX"}
                </p>
                <p
                  data-node-id={"149:49804"}
                  className={
                    "-translate-x-1/2 [word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(41.67%+160.49px)] not-italic text-[#b8b8b8] text-[27.462px] text-center top-[370.38px] w-[44.135px]"
                  }
                  style={
                    {
                      translate: "-50% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(41.67% + 160.49px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "27.462px",
                      textAlign: "center",
                      top: "370.38px",
                      width: "44.135px",
                    } as CSSProperties
                  }
                >
                  {"→"}
                </p>
                <div
                  data-node-id={"149:49805"}
                  data-name={"상품 상세 · 일부 상품"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.981px] border-solid h-[115.731px] left-[calc(50%+23.54px)] top-[336.06px] w-[372.692px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.981px",
                      borderStyle: "solid",
                      height: "115.731px",
                      left: "calc(50% + 23.54px)",
                      top: "336.06px",
                      width: "372.692px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49806"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(50%+38.25px)] not-italic text-[23.538px] text-white top-[347.83px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(50% + 38.25px)",
                      fontStyle: "normal",
                      fontSize: "23.538px",
                      color: "#fff",
                      top: "347.83px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"상품 상세"}
                </p>
                <p
                  data-node-id={"149:49807"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(50%+38.25px)] not-italic text-[#ccfb55] text-[17.654px] top-[386.08px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(50% + 38.25px)",
                      fontStyle: "normal",
                      color: "#ccfb55",
                      fontSize: "17.654px",
                      top: "386.08px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"pay.html · 일부 상품 링크"}
                </p>
                <p
                  data-node-id={"149:49808"}
                  className={
                    "-translate-x-1/2 [word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(66.67%+100.26px)] not-italic text-[#b8b8b8] text-[27.462px] text-center top-[370.38px] w-[44.135px]"
                  }
                  style={
                    {
                      translate: "-50% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(66.67% + 100.26px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "27.462px",
                      textAlign: "center",
                      top: "370.38px",
                      width: "44.135px",
                    } as CSSProperties
                  }
                >
                  {"→"}
                </p>
                <div
                  data-node-id={"149:49809"}
                  data-name={"장바구니 / 결제 화면"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.981px] border-solid h-[115.731px] left-[calc(75%-36.69px)] top-[336.06px] w-[372.692px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.981px",
                      borderStyle: "solid",
                      height: "115.731px",
                      left: "calc(75% - 36.69px)",
                      top: "336.06px",
                      width: "372.692px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49810"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(75%-21.98px)] not-italic text-[23.538px] text-white top-[347.83px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(75% - 21.98px)",
                      fontStyle: "normal",
                      fontSize: "23.538px",
                      color: "#fff",
                      top: "347.83px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"장바구니 / 결제 화면"}
                </p>
                <p
                  data-node-id={"149:49811"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(75%-21.98px)] not-italic text-[#ccfb55] text-[17.654px] top-[386.08px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(75% - 21.98px)",
                      fontStyle: "normal",
                      color: "#ccfb55",
                      fontSize: "17.654px",
                      top: "386.08px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"payment.html"}
                </p>
                <p
                  data-node-id={"149:49812"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[144px] not-italic text-[#b8b8b8] text-[25.5px] top-[497.88px] w-[1632px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "144px",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "25.5px",
                      top: "497.88px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  {"계정"}
                </p>
                <div
                  data-node-id={"149:49813"}
                  data-name={"INDEX"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.981px] border-solid h-[115.731px] left-[144px] top-[545.94px] w-[372.692px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.981px",
                      borderStyle: "solid",
                      height: "115.731px",
                      left: "144px",
                      top: "545.94px",
                      width: "372.692px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49814"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[158.71px] not-italic text-[23.538px] text-white top-[557.71px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "158.71px",
                      fontStyle: "normal",
                      fontSize: "23.538px",
                      color: "#fff",
                      top: "557.71px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"INDEX"}
                </p>
                <p
                  data-node-id={"149:49815"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[158.71px] not-italic text-[#ccfb55] text-[17.654px] top-[595.96px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "158.71px",
                      fontStyle: "normal",
                      color: "#ccfb55",
                      fontSize: "17.654px",
                      top: "595.96px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"우측 계정 아이콘"}
                </p>
                <p
                  data-node-id={"149:49816"}
                  className={
                    "-translate-x-1/2 [word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(16.67%+220.72px)] not-italic text-[#b8b8b8] text-[27.462px] text-center top-[580.27px] w-[44.135px]"
                  }
                  style={
                    {
                      translate: "-50% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(16.67% + 220.72px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "27.462px",
                      textAlign: "center",
                      top: "580.27px",
                      width: "44.135px",
                    } as CSSProperties
                  }
                >
                  {"→"}
                </p>
                <div
                  data-node-id={"149:49817"}
                  data-name={"로그인"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.981px] border-solid h-[115.731px] left-[calc(25%+83.77px)] top-[545.94px] w-[372.692px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.981px",
                      borderStyle: "solid",
                      height: "115.731px",
                      left: "calc(25% + 83.77px)",
                      top: "545.94px",
                      width: "372.692px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49818"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(25%+98.48px)] not-italic text-[23.538px] text-white top-[557.71px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(25% + 98.48px)",
                      fontStyle: "normal",
                      fontSize: "23.538px",
                      color: "#fff",
                      top: "557.71px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"로그인"}
                </p>
                <p
                  data-node-id={"149:49819"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(25%+98.48px)] not-italic text-[#ccfb55] text-[17.654px] top-[595.96px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(25% + 98.48px)",
                      fontStyle: "normal",
                      color: "#ccfb55",
                      fontSize: "17.654px",
                      top: "595.96px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"login.html"}
                </p>
                <p
                  data-node-id={"149:49820"}
                  className={
                    "-translate-x-1/2 [word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(41.67%+160.49px)] not-italic text-[#b8b8b8] text-[27.462px] text-center top-[580.27px] w-[44.135px]"
                  }
                  style={
                    {
                      translate: "-50% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(41.67% + 160.49px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "27.462px",
                      textAlign: "center",
                      top: "580.27px",
                      width: "44.135px",
                    } as CSSProperties
                  }
                >
                  {"→"}
                </p>
                <div
                  data-node-id={"149:49821"}
                  data-name={"회원가입"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.981px] border-solid h-[115.731px] left-[calc(50%+23.54px)] top-[545.94px] w-[372.692px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.981px",
                      borderStyle: "solid",
                      height: "115.731px",
                      left: "calc(50% + 23.54px)",
                      top: "545.94px",
                      width: "372.692px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49822"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(50%+38.25px)] not-italic text-[23.538px] text-white top-[557.71px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(50% + 38.25px)",
                      fontStyle: "normal",
                      fontSize: "23.538px",
                      color: "#fff",
                      top: "557.71px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"회원가입"}
                </p>
                <p
                  data-node-id={"149:49823"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(50%+38.25px)] not-italic text-[#ccfb55] text-[17.654px] top-[595.96px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(50% + 38.25px)",
                      fontStyle: "normal",
                      color: "#ccfb55",
                      fontSize: "17.654px",
                      top: "595.96px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"signup.html · 로그인에서 연결"}
                </p>
                <p
                  data-node-id={"149:49824"}
                  className={
                    "-translate-x-1/2 [word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(66.67%+100.26px)] not-italic text-[#b8b8b8] text-[27.462px] text-center top-[580.27px] w-[44.135px]"
                  }
                  style={
                    {
                      translate: "-50% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(66.67% + 100.26px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "27.462px",
                      textAlign: "center",
                      top: "580.27px",
                      width: "44.135px",
                    } as CSSProperties
                  }
                >
                  {"·"}
                </p>
                <div
                  data-node-id={"149:49825"}
                  data-name={"마이페이지"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.981px] border-solid h-[115.731px] left-[calc(75%-36.69px)] top-[545.94px] w-[372.692px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.981px",
                      borderStyle: "solid",
                      height: "115.731px",
                      left: "calc(75% - 36.69px)",
                      top: "545.94px",
                      width: "372.692px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49826"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(75%-21.98px)] not-italic text-[23.538px] text-white top-[557.71px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(75% - 21.98px)",
                      fontStyle: "normal",
                      fontSize: "23.538px",
                      color: "#fff",
                      top: "557.71px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"마이페이지"}
                </p>
                <p
                  data-node-id={"149:49827"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(75%-21.98px)] not-italic text-[#ccfb55] text-[17.654px] top-[595.96px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(75% - 21.98px)",
                      fontStyle: "normal",
                      color: "#ccfb55",
                      fontSize: "17.654px",
                      top: "595.96px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"mypage.html · 공통 계정 메뉴 직접 링크"}
                </p>
                <p
                  data-node-id={"149:49828"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[144px] not-italic text-[#b8b8b8] text-[25.5px] top-[707.77px] w-[1632px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "144px",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "25.5px",
                      top: "707.77px",
                      width: "1632px",
                    } as CSSProperties
                  }
                >
                  {"브랜드 / 지원"}
                </p>
                <div
                  data-node-id={"149:49829"}
                  data-name={"INDEX"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.981px] border-solid h-[115.731px] left-[144px] top-[755.83px] w-[372.692px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.981px",
                      borderStyle: "solid",
                      height: "115.731px",
                      left: "144px",
                      top: "755.83px",
                      width: "372.692px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49830"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[158.71px] not-italic text-[23.538px] text-white top-[767.6px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "158.71px",
                      fontStyle: "normal",
                      fontSize: "23.538px",
                      color: "#fff",
                      top: "767.6px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"INDEX"}
                </p>
                <p
                  data-node-id={"149:49831"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[158.71px] not-italic text-[#ccfb55] text-[17.654px] top-[805.85px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "158.71px",
                      fontStyle: "normal",
                      color: "#ccfb55",
                      fontSize: "17.654px",
                      top: "805.85px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"브랜드 스토리 / 푸터"}
                </p>
                <p
                  data-node-id={"149:49832"}
                  className={
                    "-translate-x-1/2 [word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(16.67%+220.72px)] not-italic text-[#b8b8b8] text-[27.462px] text-center top-[790.15px] w-[44.135px]"
                  }
                  style={
                    {
                      translate: "-50% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(16.67% + 220.72px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "27.462px",
                      textAlign: "center",
                      top: "790.15px",
                      width: "44.135px",
                    } as CSSProperties
                  }
                >
                  {"→"}
                </p>
                <div
                  data-node-id={"149:49833"}
                  data-name={"캠페인 New York"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.981px] border-solid h-[115.731px] left-[calc(25%+83.77px)] top-[755.83px] w-[372.692px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.981px",
                      borderStyle: "solid",
                      height: "115.731px",
                      left: "calc(25% + 83.77px)",
                      top: "755.83px",
                      width: "372.692px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49834"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(25%+98.48px)] not-italic text-[23.538px] text-white top-[767.6px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(25% + 98.48px)",
                      fontStyle: "normal",
                      fontSize: "23.538px",
                      color: "#fff",
                      top: "767.6px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"캠페인 New York"}
                </p>
                <p
                  data-node-id={"149:49835"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(25%+98.48px)] not-italic text-[#ccfb55] text-[17.654px] top-[805.85px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(25% + 98.48px)",
                      fontStyle: "normal",
                      color: "#ccfb55",
                      fontSize: "17.654px",
                      top: "805.85px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"index-campaign-newyork.html"}
                </p>
                <p
                  data-node-id={"149:49836"}
                  className={
                    "-translate-x-1/2 [word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(41.67%+160.49px)] not-italic text-[#b8b8b8] text-[27.462px] text-center top-[790.15px] w-[44.135px]"
                  }
                  style={
                    {
                      translate: "-50% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(41.67% + 160.49px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "27.462px",
                      textAlign: "center",
                      top: "790.15px",
                      width: "44.135px",
                    } as CSSProperties
                  }
                >
                  {"·"}
                </p>
                <div
                  data-node-id={"149:49837"}
                  data-name={"푸터 문의"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.981px] border-solid h-[115.731px] left-[calc(50%+23.54px)] top-[755.83px] w-[372.692px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.981px",
                      borderStyle: "solid",
                      height: "115.731px",
                      left: "calc(50% + 23.54px)",
                      top: "755.83px",
                      width: "372.692px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49838"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(50%+38.25px)] not-italic text-[23.538px] text-white top-[767.6px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(50% + 38.25px)",
                      fontStyle: "normal",
                      fontSize: "23.538px",
                      color: "#fff",
                      top: "767.6px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"푸터 문의"}
                </p>
                <p
                  data-node-id={"149:49839"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(50%+38.25px)] not-italic text-[#ccfb55] text-[17.654px] top-[805.85px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(50% + 38.25px)",
                      fontStyle: "normal",
                      color: "#ccfb55",
                      fontSize: "17.654px",
                      top: "805.85px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"전화 · 이메일 · SNS 링크"}
                </p>
                <p
                  data-node-id={"149:49840"}
                  className={
                    "-translate-x-1/2 [word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(66.67%+100.26px)] not-italic text-[#b8b8b8] text-[27.462px] text-center top-[790.15px] w-[44.135px]"
                  }
                  style={
                    {
                      translate: "-50% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(66.67% + 100.26px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "27.462px",
                      textAlign: "center",
                      top: "790.15px",
                      width: "44.135px",
                    } as CSSProperties
                  }
                >
                  {"·"}
                </p>
                <div
                  data-node-id={"149:49841"}
                  data-name={"기타 서비스"}
                  className={
                    "absolute bg-[#111] border-[#353535] border-[0.981px] border-solid h-[115.731px] left-[calc(75%-36.69px)] top-[755.83px] w-[372.692px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#353535",
                      borderWidth: "0.981px",
                      borderStyle: "solid",
                      height: "115.731px",
                      left: "calc(75% - 36.69px)",
                      top: "755.83px",
                      width: "372.692px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49842"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(75%-21.98px)] not-italic text-[#b8b8b8] text-[23.538px] top-[767.6px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(75% - 21.98px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "23.538px",
                      top: "767.6px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"기타 서비스"}
                </p>
                <p
                  data-node-id={"149:49843"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(75%-21.98px)] not-italic text-[#b8b8b8] text-[17.654px] top-[805.85px] w-[343.269px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(75% - 21.98px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "17.654px",
                      top: "805.85px",
                      width: "343.269px",
                    } as CSSProperties
                  }
                >
                  {"FAQ·매장/예약 상세"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </DesktopBoard>
    </CaseBoard>
  );
}

function CaseSection05() {
  return (
    <CaseBoard
      className={"case-board synced-board"}
      aria-label={"Color · 브랜드의 대비와 포인트"}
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
            data-node-id={"58:20955"}
            data-name={"05 | 원본 · Style Guide / 01 · Color"}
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
              data-node-id={"149:49901"}
              data-name={"Content / 05 | 원본 · Style Guide / 01 · Color"}
              className={
                "bg-[var(--black,black)] h-[982px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "var(--black,black)",
                  height: "982px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39407"}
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
                  "data-node-id": "149:39408",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#ccff59] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#ccff59",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 03 / BALENCIAGA · STYLE GUIDE"}</>}
                titleProps={{
                  "data-node-id": "149:39411",
                  className:
                    "absolute figma-font-pretendard-bold leading-[60px] left-0 text-[48px] text-white top-[36px] w-[1632px] case-section-title",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "700",
                    lineHeight: "60px",
                    left: "0",
                    fontSize: "48px",
                    color: "#fff",
                    top: "36px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                heading={<>{"Color · 브랜드의 대비와 포인트"}</>}
              />
              <div
                data-node-id={"192:24115"}
                data-name={"Source evidence / preserved native content"}
                className={"absolute contents left-[144px] top-[240px]"}
                style={
                  {
                    position: "absolute",
                    display: "contents",
                    left: "144px",
                    top: "240px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:49906"}
                  data-name={"Primary"}
                  className={
                    "absolute bg-[#111] border-[#555] border-[0.977px] border-solid h-[170.041px] left-[144px] top-[240px] w-[257.993px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      borderColor: "#555",
                      borderWidth: "0.977px",
                      borderStyle: "solid",
                      height: "170.041px",
                      left: "144px",
                      top: "240px",
                      width: "257.993px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49907"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[158.66px] not-italic text-[27.363px] text-white top-[353.36px] w-[228.675px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "158.66px",
                      fontStyle: "normal",
                      fontSize: "27.363px",
                      color: "#fff",
                      top: "353.36px",
                      width: "228.675px",
                    } as CSSProperties
                  }
                >
                  {"#111111"}
                </p>
                <p
                  data-node-id={"149:49908"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[144px] not-italic text-[24.431px] text-white top-[430.56px] w-[257.993px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "144px",
                      fontStyle: "normal",
                      fontSize: "24.431px",
                      color: "#fff",
                      top: "430.56px",
                      width: "257.993px",
                    } as CSSProperties
                  }
                >
                  {"Primary"}
                </p>
                <p
                  data-node-id={"149:49909"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[144px] not-italic text-[#b8b8b8] text-[19.545px] top-[469.65px] w-[257.993px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "144px",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "19.545px",
                      top: "469.65px",
                      width: "257.993px",
                    } as CSSProperties
                  }
                >
                  {"헤더 · 푸터 · 제목"}
                </p>
                <div
                  data-node-id={"149:49910"}
                  data-name={"Secondary"}
                  className={
                    "absolute bg-white border-[#555] border-[0.977px] border-solid h-[170.041px] left-[calc(16.67%+97.63px)] top-[240px] w-[257.993px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#fff",
                      borderColor: "#555",
                      borderWidth: "0.977px",
                      borderStyle: "solid",
                      height: "170.041px",
                      left: "calc(16.67% + 97.63px)",
                      top: "240px",
                      width: "257.993px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49911"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(16.67%+112.29px)] not-italic text-[#111] text-[27.363px] top-[353.36px] w-[228.675px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(16.67% + 112.29px)",
                      fontStyle: "normal",
                      color: "#111",
                      fontSize: "27.363px",
                      top: "353.36px",
                      width: "228.675px",
                    } as CSSProperties
                  }
                >
                  {"#FFFFFF"}
                </p>
                <p
                  data-node-id={"149:49912"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(16.67%+97.63px)] not-italic text-[24.431px] text-white top-[430.56px] w-[257.993px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(16.67% + 97.63px)",
                      fontStyle: "normal",
                      fontSize: "24.431px",
                      color: "#fff",
                      top: "430.56px",
                      width: "257.993px",
                    } as CSSProperties
                  }
                >
                  {"Secondary"}
                </p>
                <p
                  data-node-id={"149:49913"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(16.67%+97.63px)] not-italic text-[#b8b8b8] text-[19.545px] top-[469.65px] w-[257.993px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(16.67% + 97.63px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "19.545px",
                      top: "469.65px",
                      width: "257.993px",
                    } as CSSProperties
                  }
                >
                  {"배경 · 반전 텍스트"}
                </p>
                <div
                  data-node-id={"149:49914"}
                  data-name={"Impact"}
                  className={
                    "absolute bg-[#ccfb55] border-[#555] border-[0.977px] border-solid h-[170.041px] left-[calc(33.33%+51.26px)] top-[240px] w-[257.993px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#ccfb55",
                      borderColor: "#555",
                      borderWidth: "0.977px",
                      borderStyle: "solid",
                      height: "170.041px",
                      left: "calc(33.33% + 51.26px)",
                      top: "240px",
                      width: "257.993px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49915"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(33.33%+65.92px)] not-italic text-[#111] text-[27.363px] top-[353.36px] w-[228.675px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(33.33% + 65.92px)",
                      fontStyle: "normal",
                      color: "#111",
                      fontSize: "27.363px",
                      top: "353.36px",
                      width: "228.675px",
                    } as CSSProperties
                  }
                >
                  {"#CCFB55"}
                </p>
                <p
                  data-node-id={"149:49916"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(33.33%+51.26px)] not-italic text-[24.431px] text-white top-[430.56px] w-[257.993px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(33.33% + 51.26px)",
                      fontStyle: "normal",
                      fontSize: "24.431px",
                      color: "#fff",
                      top: "430.56px",
                      width: "257.993px",
                    } as CSSProperties
                  }
                >
                  {"Impact"}
                </p>
                <p
                  data-node-id={"149:49917"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(33.33%+51.26px)] not-italic text-[#b8b8b8] text-[19.545px] top-[469.65px] w-[257.993px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(33.33% + 51.26px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "19.545px",
                      top: "469.65px",
                      width: "257.993px",
                    } as CSSProperties
                  }
                >
                  {"장바구니 수량 배지"}
                </p>
                <div
                  data-node-id={"149:49918"}
                  data-name={"Text Secondary"}
                  className={
                    "absolute bg-[#555] border-[#555] border-[0.977px] border-solid h-[170.041px] left-[calc(50%+4.89px)] top-[240px] w-[257.993px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#555",
                      borderColor: "#555",
                      borderWidth: "0.977px",
                      borderStyle: "solid",
                      height: "170.041px",
                      left: "calc(50% + 4.89px)",
                      top: "240px",
                      width: "257.993px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49919"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(50%+19.54px)] not-italic text-[27.363px] text-white top-[353.36px] w-[228.675px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(50% + 19.54px)",
                      fontStyle: "normal",
                      fontSize: "27.363px",
                      color: "#fff",
                      top: "353.36px",
                      width: "228.675px",
                    } as CSSProperties
                  }
                >
                  {"#555555"}
                </p>
                <p
                  data-node-id={"149:49920"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(50%+4.89px)] not-italic text-[24.431px] text-white top-[430.56px] w-[257.993px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(50% + 4.89px)",
                      fontStyle: "normal",
                      fontSize: "24.431px",
                      color: "#fff",
                      top: "430.56px",
                      width: "257.993px",
                    } as CSSProperties
                  }
                >
                  {"Text Secondary"}
                </p>
                <p
                  data-node-id={"149:49921"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(50%+4.89px)] not-italic text-[#b8b8b8] text-[19.545px] top-[469.65px] w-[257.993px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(50% + 4.89px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "19.545px",
                      top: "469.65px",
                      width: "257.993px",
                    } as CSSProperties
                  }
                >
                  {"본문"}
                </p>
                <div
                  data-node-id={"149:49922"}
                  data-name={"Text Tertiary"}
                  className={
                    "absolute bg-[#8a8a8a] border-[#555] border-[0.977px] border-solid h-[170.041px] left-[calc(66.67%-41.48px)] top-[240px] w-[257.993px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#8a8a8a",
                      borderColor: "#555",
                      borderWidth: "0.977px",
                      borderStyle: "solid",
                      height: "170.041px",
                      left: "calc(66.67% - 41.48px)",
                      top: "240px",
                      width: "257.993px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49923"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(66.67%-26.83px)] not-italic text-[#111] text-[27.363px] top-[353.36px] w-[228.675px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(66.67% - 26.83px)",
                      fontStyle: "normal",
                      color: "#111",
                      fontSize: "27.363px",
                      top: "353.36px",
                      width: "228.675px",
                    } as CSSProperties
                  }
                >
                  {"#8A8A8A"}
                </p>
                <p
                  data-node-id={"149:49924"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(66.67%-41.48px)] not-italic text-[24.431px] text-white top-[430.56px] w-[257.993px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(66.67% - 41.48px)",
                      fontStyle: "normal",
                      fontSize: "24.431px",
                      color: "#fff",
                      top: "430.56px",
                      width: "257.993px",
                    } as CSSProperties
                  }
                >
                  {"Text Tertiary"}
                </p>
                <p
                  data-node-id={"149:49925"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%-41.48px)] not-italic text-[#b8b8b8] text-[19.545px] top-[469.65px] w-[257.993px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% - 41.48px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "19.545px",
                      top: "469.65px",
                      width: "257.993px",
                    } as CSSProperties
                  }
                >
                  {"보조 정보"}
                </p>
                <div
                  data-node-id={"149:49926"}
                  data-name={"Disabled"}
                  className={
                    "absolute bg-[#cfcfcf] border-[#555] border-[0.977px] border-solid h-[170.041px] left-[calc(83.33%-87.86px)] top-[240px] w-[257.993px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#cfcfcf",
                      borderColor: "#555",
                      borderWidth: "0.977px",
                      borderStyle: "solid",
                      height: "170.041px",
                      left: "calc(83.33% - 87.86px)",
                      top: "240px",
                      width: "257.993px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49927"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(83.33%-73.2px)] not-italic text-[#111] text-[27.363px] top-[353.36px] w-[228.675px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(83.33% - 73.2px)",
                      fontStyle: "normal",
                      color: "#111",
                      fontSize: "27.363px",
                      top: "353.36px",
                      width: "228.675px",
                    } as CSSProperties
                  }
                >
                  {"#CFCFCF"}
                </p>
                <p
                  data-node-id={"149:49928"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(83.33%-87.86px)] not-italic text-[24.431px] text-white top-[430.56px] w-[257.993px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(83.33% - 87.86px)",
                      fontStyle: "normal",
                      fontSize: "24.431px",
                      color: "#fff",
                      top: "430.56px",
                      width: "257.993px",
                    } as CSSProperties
                  }
                >
                  {"Disabled"}
                </p>
                <p
                  data-node-id={"149:49929"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(83.33%-87.86px)] not-italic text-[#b8b8b8] text-[19.545px] top-[469.65px] w-[257.993px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(83.33% - 87.86px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "19.545px",
                      top: "469.65px",
                      width: "257.993px",
                    } as CSSProperties
                  }
                >
                  {"비활성 상태"}
                </p>
                <p
                  data-node-id={"149:49930"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[144px] not-italic text-[31.272px] text-white top-[567.38px] w-[1626.136px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "144px",
                      fontStyle: "normal",
                      fontSize: "31.272px",
                      color: "#fff",
                      top: "567.38px",
                      width: "1626.136px",
                    } as CSSProperties
                  }
                >
                  {"Neutral / Gray"}
                </p>
                <div
                  data-node-id={"149:49931"}
                  data-name={"Gray 800"}
                  className={
                    "absolute bg-[#2e2e2e] h-[138.769px] left-[144px] top-[632.85px] w-[218.903px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#2e2e2e",
                      height: "138.769px",
                      left: "144px",
                      top: "632.85px",
                      width: "218.903px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49932"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[144px] not-italic text-[#b8b8b8] text-[20.522px] top-[789.21px] w-[224.766px] whitespace-pre-wrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "144px",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.522px",
                      top: "789.21px",
                      width: "224.766px",
                      whiteSpace: "pre-wrap",
                    } as CSSProperties
                  }
                >
                  {"800  #2E2E2E"}
                </p>
                <div
                  data-node-id={"149:49933"}
                  data-name={"Gray 700"}
                  className={
                    "absolute bg-[#4a4a4a] h-[138.769px] left-[calc(8.33%+218.54px)] top-[632.85px] w-[218.903px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#4a4a4a",
                      height: "138.769px",
                      left: "calc(8.33% + 218.54px)",
                      top: "632.85px",
                      width: "218.903px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49934"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(8.33%+218.54px)] not-italic text-[#b8b8b8] text-[20.522px] top-[789.21px] w-[224.766px] whitespace-pre-wrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(8.33% + 218.54px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.522px",
                      top: "789.21px",
                      width: "224.766px",
                      whiteSpace: "pre-wrap",
                    } as CSSProperties
                  }
                >
                  {"700  #4A4A4A"}
                </p>
                <div
                  data-node-id={"149:49935"}
                  data-name={"Gray 600"}
                  className={
                    "absolute bg-[#666] h-[138.769px] left-[calc(25%+133.08px)] top-[632.85px] w-[218.903px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#666",
                      height: "138.769px",
                      left: "calc(25% + 133.08px)",
                      top: "632.85px",
                      width: "218.903px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49936"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(25%+133.08px)] not-italic text-[#b8b8b8] text-[20.522px] top-[789.21px] w-[224.766px] whitespace-pre-wrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(25% + 133.08px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.522px",
                      top: "789.21px",
                      width: "224.766px",
                      whiteSpace: "pre-wrap",
                    } as CSSProperties
                  }
                >
                  {"600  #666666"}
                </p>
                <div
                  data-node-id={"149:49937"}
                  data-name={"Gray 500"}
                  className={
                    "absolute bg-[#8a8a8a] h-[138.769px] left-[calc(41.67%+47.62px)] top-[632.85px] w-[218.903px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#8a8a8a",
                      height: "138.769px",
                      left: "calc(41.67% + 47.62px)",
                      top: "632.85px",
                      width: "218.903px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49938"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(41.67%+47.62px)] not-italic text-[#b8b8b8] text-[20.522px] top-[789.21px] w-[224.766px] whitespace-pre-wrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(41.67% + 47.62px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.522px",
                      top: "789.21px",
                      width: "224.766px",
                      whiteSpace: "pre-wrap",
                    } as CSSProperties
                  }
                >
                  {"500  #8A8A8A"}
                </p>
                <div
                  data-node-id={"149:49939"}
                  data-name={"Gray 400"}
                  className={
                    "absolute bg-[#a8a8a8] h-[138.769px] left-[calc(50%+122.16px)] top-[632.85px] w-[218.903px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#a8a8a8",
                      height: "138.769px",
                      left: "calc(50% + 122.16px)",
                      top: "632.85px",
                      width: "218.903px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49940"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(50%+122.16px)] not-italic text-[#b8b8b8] text-[20.522px] top-[789.21px] w-[224.766px] whitespace-pre-wrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(50% + 122.16px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.522px",
                      top: "789.21px",
                      width: "224.766px",
                      whiteSpace: "pre-wrap",
                    } as CSSProperties
                  }
                >
                  {"400  #A8A8A8"}
                </p>
                <div
                  data-node-id={"149:49941"}
                  data-name={"Gray 300"}
                  className={
                    "absolute bg-[#cfcfcf] h-[138.769px] left-[calc(66.67%+36.69px)] top-[632.85px] w-[218.903px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#cfcfcf",
                      height: "138.769px",
                      left: "calc(66.67% + 36.69px)",
                      top: "632.85px",
                      width: "218.903px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49942"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%+36.69px)] not-italic text-[#b8b8b8] text-[20.522px] top-[789.21px] w-[224.766px] whitespace-pre-wrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% + 36.69px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.522px",
                      top: "789.21px",
                      width: "224.766px",
                      whiteSpace: "pre-wrap",
                    } as CSSProperties
                  }
                >
                  {"300  #CFCFCF"}
                </p>
                <div
                  data-node-id={"149:49943"}
                  data-name={"Gray 200"}
                  className={
                    "absolute bg-[#e5e5e5] h-[138.769px] left-[calc(83.33%-48.77px)] top-[632.85px] w-[218.903px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#e5e5e5",
                      height: "138.769px",
                      left: "calc(83.33% - 48.77px)",
                      top: "632.85px",
                      width: "218.903px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:49944"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(83.33%-48.77px)] not-italic text-[#b8b8b8] text-[20.522px] top-[789.21px] w-[224.766px] whitespace-pre-wrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(83.33% - 48.77px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.522px",
                      top: "789.21px",
                      width: "224.766px",
                      whiteSpace: "pre-wrap",
                    } as CSSProperties
                  }
                >
                  {"200  #E5E5E5"}
                </p>
                <p
                  data-node-id={"149:49945"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[144px] not-italic text-[23.454px] text-white top-[855.66px] w-[1626.136px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "144px",
                      fontStyle: "normal",
                      fontSize: "23.454px",
                      color: "#fff",
                      top: "855.66px",
                      width: "1626.136px",
                    } as CSSProperties
                  }
                >
                  {
                    "강조색은 수량·선택 등 상태에 제한적으로 사용하고, 구매 및 회원가입의 기본 CTA는 검정과 흰색의 대비를 사용합니다."
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </DesktopBoard>
    </CaseBoard>
  );
}

function CaseSection06() {
  return (
    <CaseBoard
      className={"case-board synced-board"}
      aria-label={"Typography · Pretendard"}
      data-board-height={"980"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "980",
            aspectRatio: "1920 / 980",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "980px" } as CSSProperties}
        >
          <div
            data-node-id={"58:21002"}
            data-name={"06 | 원본 · Style Guide / 02 · Typography"}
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
              data-node-id={"149:49993"}
              data-name={"Content / 06 | 원본 · Style Guide / 02 · Typography"}
              className={
                "bg-[var(--black,black)] h-[980px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "var(--black,black)",
                  height: "980px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39407"}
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
                  "data-node-id": "149:39408",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#ccff59] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#ccff59",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 03 / BALENCIAGA · STYLE GUIDE"}</>}
                titleProps={{
                  "data-node-id": "149:39411",
                  className:
                    "absolute figma-font-pretendard-bold leading-[60px] left-0 text-[48px] text-white top-[36px] w-[1632px] case-section-title",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "700",
                    lineHeight: "60px",
                    left: "0",
                    fontSize: "48px",
                    color: "#fff",
                    top: "36px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                heading={<>{"Typography · Pretendard"}</>}
              />
              <div
                data-node-id={"192:24120"}
                data-name={"Source evidence / preserved native content"}
                className={"absolute contents left-[144px] top-[240px]"}
                style={
                  {
                    position: "absolute",
                    display: "contents",
                    left: "144px",
                    top: "240px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:49998"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[144px] not-italic text-[80.423px] text-white top-[240px] w-[706.154px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "144px",
                      fontStyle: "normal",
                      fontSize: "80.423px",
                      color: "#fff",
                      top: "240px",
                      width: "706.154px",
                    } as CSSProperties
                  }
                >
                  {"Pretendard"}
                </p>
                <p
                  data-node-id={"149:49999"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-medium leading-[1.28] left-[144px] not-italic text-[#b8b8b8] text-[30.404px] top-[347.88px] w-[706.154px] whitespace-pre-wrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "500",
                      lineHeight: "1.28",
                      left: "144px",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "30.404px",
                      top: "347.88px",
                      width: "706.154px",
                      whiteSpace: "pre-wrap",
                    } as CSSProperties
                  }
                >
                  {"Regular   Medium   SemiBold   Bold"}
                </p>
                <div
                  data-node-id={"149:50000"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[0] left-[144px] not-italic text-[47.077px] text-white top-[436.15px] w-[706.154px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "0",
                      left: "144px",
                      fontStyle: "normal",
                      fontSize: "47.077px",
                      color: "#fff",
                      top: "436.15px",
                      width: "706.154px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[1.28] mb-0"}
                    style={
                      { lineHeight: "1.28", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"BALENCIAGA"}
                  </p>
                  <p
                    className={"leading-[1.28]"}
                    style={{ lineHeight: "1.28" } as CSSProperties}
                  >
                    {"새로운 컬렉션을 만나보세요."}
                  </p>
                </div>
                <div
                  data-node-id={"149:50001"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[0] left-[144px] not-italic text-[#b8b8b8] text-[25.5px] top-[658.79px] w-[706.154px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "144px",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "25.5px",
                      top: "658.79px",
                      width: "706.154px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[1.28] mb-0"}
                    style={
                      { lineHeight: "1.28", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"배포 CSS · 기본 본문 16px (400)"}
                  </p>
                  <p
                    className={"leading-[1.28] mb-0"}
                    style={
                      { lineHeight: "1.28", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"메인 섹션 제목 32px (600)"}
                  </p>
                  <p
                    className={"leading-[1.28] mb-0"}
                    style={
                      { lineHeight: "1.28", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"헤더 메뉴 16px / 푸터 링크 약 14px"}
                  </p>
                  <p
                    className={"leading-[1.28]"}
                    style={{ lineHeight: "1.28" } as CSSProperties}
                  >
                    {"모바일 헤더 14px (≤789px)"}
                  </p>
                </div>
                <p
                  data-node-id={"149:50002"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(41.67%+52.12px)] not-italic text-[#b8b8b8] text-[23.538px] top-[243.92000000000002px] w-[923.885px] whitespace-pre-wrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(41.67% + 52.12px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "23.538px",
                      top: "243.92000000000002px",
                      width: "923.885px",
                      whiteSpace: "pre-wrap",
                    } as CSSProperties
                  }
                >
                  {
                    "역할                          크기 / 행간 (px)      굵기         사용처"
                  }
                </p>
                <div
                  data-node-id={"149:50003"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.981px] left-[calc(41.67%+52.12px)] top-[296.88px] w-[923.885px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.981px",
                      left: "calc(41.67% + 52.12px)",
                      top: "296.88px",
                      width: "923.885px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50004"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(41.67%+52.12px)] not-italic text-[22.558px] text-white top-[307.67px] w-[259.904px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(41.67% + 52.12px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "307.67px",
                      width: "259.904px",
                    } as CSSProperties
                  }
                >
                  {"Display / L"}
                </p>
                <p
                  data-node-id={"149:50005"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(58.33%-5.04px)] not-italic text-[22.558px] text-white top-[307.67px] w-[176.538px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(58.33% - 5.04px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "307.67px",
                      width: "176.538px",
                    } as CSSProperties
                  }
                >
                  {"64 / 76"}
                </p>
                <p
                  data-node-id={"149:50006"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%+28.17px)] not-italic text-[22.558px] text-white top-[307.67px] w-[166.731px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% + 28.17px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "307.67px",
                      width: "166.731px",
                    } as CSSProperties
                  }
                >
                  {"Bold"}
                </p>
                <p
                  data-node-id={"149:50007"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(83.33%-95.67px)] not-italic text-[#b8b8b8] text-[22.558px] top-[307.67px] w-[271.673px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(83.33% - 95.67px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "22.558px",
                      top: "307.67px",
                      width: "271.673px",
                    } as CSSProperties
                  }
                >
                  {"메인 비주얼"}
                </p>
                <div
                  data-node-id={"149:50008"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.981px] left-[calc(41.67%+52.12px)] top-[357.69px] w-[923.885px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.981px",
                      left: "calc(41.67% + 52.12px)",
                      top: "357.69px",
                      width: "923.885px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50009"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(41.67%+52.12px)] not-italic text-[22.558px] text-white top-[368.48px] w-[259.904px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(41.67% + 52.12px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "368.48px",
                      width: "259.904px",
                    } as CSSProperties
                  }
                >
                  {"Display / M"}
                </p>
                <p
                  data-node-id={"149:50010"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(58.33%-5.04px)] not-italic text-[22.558px] text-white top-[368.48px] w-[176.538px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(58.33% - 5.04px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "368.48px",
                      width: "176.538px",
                    } as CSSProperties
                  }
                >
                  {"56 / 68"}
                </p>
                <p
                  data-node-id={"149:50011"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%+28.17px)] not-italic text-[22.558px] text-white top-[368.48px] w-[166.731px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% + 28.17px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "368.48px",
                      width: "166.731px",
                    } as CSSProperties
                  }
                >
                  {"Bold"}
                </p>
                <p
                  data-node-id={"149:50012"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(83.33%-95.67px)] not-italic text-[#b8b8b8] text-[22.558px] top-[368.48px] w-[271.673px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(83.33% - 95.67px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "22.558px",
                      top: "368.48px",
                      width: "271.673px",
                    } as CSSProperties
                  }
                >
                  {"프로모션"}
                </p>
                <div
                  data-node-id={"149:50013"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.981px] left-[calc(41.67%+52.12px)] top-[418.5px] w-[923.885px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.981px",
                      left: "calc(41.67% + 52.12px)",
                      top: "418.5px",
                      width: "923.885px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50014"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(41.67%+52.12px)] not-italic text-[22.558px] text-white top-[429.29px] w-[259.904px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(41.67% + 52.12px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "429.29px",
                      width: "259.904px",
                    } as CSSProperties
                  }
                >
                  {"Heading / H1"}
                </p>
                <p
                  data-node-id={"149:50015"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(58.33%-5.04px)] not-italic text-[22.558px] text-white top-[429.29px] w-[176.538px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(58.33% - 5.04px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "429.29px",
                      width: "176.538px",
                    } as CSSProperties
                  }
                >
                  {"48 / 60"}
                </p>
                <p
                  data-node-id={"149:50016"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%+28.17px)] not-italic text-[22.558px] text-white top-[429.29px] w-[166.731px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% + 28.17px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "429.29px",
                      width: "166.731px",
                    } as CSSProperties
                  }
                >
                  {"Bold"}
                </p>
                <p
                  data-node-id={"149:50017"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(83.33%-95.67px)] not-italic text-[#b8b8b8] text-[22.558px] top-[429.29px] w-[271.673px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(83.33% - 95.67px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "22.558px",
                      top: "429.29px",
                      width: "271.673px",
                    } as CSSProperties
                  }
                >
                  {"페이지 제목"}
                </p>
                <div
                  data-node-id={"149:50018"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.981px] left-[calc(41.67%+52.12px)] top-[479.30999999999995px] w-[923.885px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.981px",
                      left: "calc(41.67% + 52.12px)",
                      top: "479.30999999999995px",
                      width: "923.885px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50019"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(41.67%+52.12px)] not-italic text-[22.558px] text-white top-[490.1px] w-[259.904px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(41.67% + 52.12px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "490.1px",
                      width: "259.904px",
                    } as CSSProperties
                  }
                >
                  {"Heading / H2"}
                </p>
                <p
                  data-node-id={"149:50020"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(58.33%-5.04px)] not-italic text-[22.558px] text-white top-[490.1px] w-[176.538px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(58.33% - 5.04px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "490.1px",
                      width: "176.538px",
                    } as CSSProperties
                  }
                >
                  {"40 / 52"}
                </p>
                <p
                  data-node-id={"149:50021"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%+28.17px)] not-italic text-[22.558px] text-white top-[490.1px] w-[166.731px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% + 28.17px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "490.1px",
                      width: "166.731px",
                    } as CSSProperties
                  }
                >
                  {"Bold"}
                </p>
                <p
                  data-node-id={"149:50022"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(83.33%-95.67px)] not-italic text-[#b8b8b8] text-[22.558px] top-[490.1px] w-[271.673px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(83.33% - 95.67px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "22.558px",
                      top: "490.1px",
                      width: "271.673px",
                    } as CSSProperties
                  }
                >
                  {"섹션 제목"}
                </p>
                <div
                  data-node-id={"149:50023"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.981px] left-[calc(41.67%+52.12px)] top-[540.12px] w-[923.885px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.981px",
                      left: "calc(41.67% + 52.12px)",
                      top: "540.12px",
                      width: "923.885px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50024"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(41.67%+52.12px)] not-italic text-[22.558px] text-white top-[550.9px] w-[259.904px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(41.67% + 52.12px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "550.9px",
                      width: "259.904px",
                    } as CSSProperties
                  }
                >
                  {"Heading / H3"}
                </p>
                <p
                  data-node-id={"149:50025"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(58.33%-5.04px)] not-italic text-[22.558px] text-white top-[550.9px] w-[176.538px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(58.33% - 5.04px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "550.9px",
                      width: "176.538px",
                    } as CSSProperties
                  }
                >
                  {"32 / 44"}
                </p>
                <p
                  data-node-id={"149:50026"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%+28.17px)] not-italic text-[22.558px] text-white top-[550.9px] w-[166.731px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% + 28.17px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "550.9px",
                      width: "166.731px",
                    } as CSSProperties
                  }
                >
                  {"SemiBold"}
                </p>
                <p
                  data-node-id={"149:50027"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(83.33%-95.67px)] not-italic text-[#b8b8b8] text-[22.558px] top-[550.9px] w-[271.673px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(83.33% - 95.67px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "22.558px",
                      top: "550.9px",
                      width: "271.673px",
                    } as CSSProperties
                  }
                >
                  {"카드 제목"}
                </p>
                <div
                  data-node-id={"149:50028"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.981px] left-[calc(41.67%+52.12px)] top-[600.92px] w-[923.885px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.981px",
                      left: "calc(41.67% + 52.12px)",
                      top: "600.92px",
                      width: "923.885px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50029"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(41.67%+52.12px)] not-italic text-[22.558px] text-white top-[611.71px] w-[259.904px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(41.67% + 52.12px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "611.71px",
                      width: "259.904px",
                    } as CSSProperties
                  }
                >
                  {"Heading / H4"}
                </p>
                <p
                  data-node-id={"149:50030"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(58.33%-5.04px)] not-italic text-[22.558px] text-white top-[611.71px] w-[176.538px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(58.33% - 5.04px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "611.71px",
                      width: "176.538px",
                    } as CSSProperties
                  }
                >
                  {"24 / 36"}
                </p>
                <p
                  data-node-id={"149:50031"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%+28.17px)] not-italic text-[22.558px] text-white top-[611.71px] w-[166.731px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% + 28.17px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "611.71px",
                      width: "166.731px",
                    } as CSSProperties
                  }
                >
                  {"SemiBold"}
                </p>
                <p
                  data-node-id={"149:50032"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(83.33%-95.67px)] not-italic text-[#b8b8b8] text-[22.558px] top-[611.71px] w-[271.673px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(83.33% - 95.67px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "22.558px",
                      top: "611.71px",
                      width: "271.673px",
                    } as CSSProperties
                  }
                >
                  {"소제목"}
                </p>
                <div
                  data-node-id={"149:50033"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.981px] left-[calc(41.67%+52.12px)] top-[661.73px] w-[923.885px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.981px",
                      left: "calc(41.67% + 52.12px)",
                      top: "661.73px",
                      width: "923.885px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50034"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(41.67%+52.12px)] not-italic text-[22.558px] text-white top-[672.52px] w-[259.904px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(41.67% + 52.12px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "672.52px",
                      width: "259.904px",
                    } as CSSProperties
                  }
                >
                  {"Heading / H5"}
                </p>
                <p
                  data-node-id={"149:50035"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(58.33%-5.04px)] not-italic text-[22.558px] text-white top-[672.52px] w-[176.538px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(58.33% - 5.04px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "672.52px",
                      width: "176.538px",
                    } as CSSProperties
                  }
                >
                  {"20 / 30"}
                </p>
                <p
                  data-node-id={"149:50036"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%+28.17px)] not-italic text-[22.558px] text-white top-[672.52px] w-[166.731px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% + 28.17px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "672.52px",
                      width: "166.731px",
                    } as CSSProperties
                  }
                >
                  {"SemiBold"}
                </p>
                <p
                  data-node-id={"149:50037"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(83.33%-95.67px)] not-italic text-[#b8b8b8] text-[22.558px] top-[672.52px] w-[271.673px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(83.33% - 95.67px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "22.558px",
                      top: "672.52px",
                      width: "271.673px",
                    } as CSSProperties
                  }
                >
                  {"리스트 제목"}
                </p>
                <div
                  data-node-id={"149:50038"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.981px] left-[calc(41.67%+52.12px)] top-[722.54px] w-[923.885px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.981px",
                      left: "calc(41.67% + 52.12px)",
                      top: "722.54px",
                      width: "923.885px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50039"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(41.67%+52.12px)] not-italic text-[22.558px] text-white top-[733.33px] w-[259.904px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(41.67% + 52.12px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "733.33px",
                      width: "259.904px",
                    } as CSSProperties
                  }
                >
                  {"Body / L"}
                </p>
                <p
                  data-node-id={"149:50040"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(58.33%-5.04px)] not-italic text-[22.558px] text-white top-[733.33px] w-[176.538px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(58.33% - 5.04px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "733.33px",
                      width: "176.538px",
                    } as CSSProperties
                  }
                >
                  {"18 / 28"}
                </p>
                <p
                  data-node-id={"149:50041"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%+28.17px)] not-italic text-[22.558px] text-white top-[733.33px] w-[166.731px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% + 28.17px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "733.33px",
                      width: "166.731px",
                    } as CSSProperties
                  }
                >
                  {"Regular"}
                </p>
                <p
                  data-node-id={"149:50042"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(83.33%-95.67px)] not-italic text-[#b8b8b8] text-[22.558px] top-[733.33px] w-[271.673px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(83.33% - 95.67px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "22.558px",
                      top: "733.33px",
                      width: "271.673px",
                    } as CSSProperties
                  }
                >
                  {"소개 문구"}
                </p>
                <div
                  data-node-id={"149:50043"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.981px] left-[calc(41.67%+52.12px)] top-[783.35px] w-[923.885px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.981px",
                      left: "calc(41.67% + 52.12px)",
                      top: "783.35px",
                      width: "923.885px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50044"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(41.67%+52.12px)] not-italic text-[22.558px] text-white top-[794.13px] w-[259.904px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(41.67% + 52.12px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "794.13px",
                      width: "259.904px",
                    } as CSSProperties
                  }
                >
                  {"Body / M"}
                </p>
                <p
                  data-node-id={"149:50045"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(58.33%-5.04px)] not-italic text-[22.558px] text-white top-[794.13px] w-[176.538px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(58.33% - 5.04px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "794.13px",
                      width: "176.538px",
                    } as CSSProperties
                  }
                >
                  {"16 / 26"}
                </p>
                <p
                  data-node-id={"149:50046"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%+28.17px)] not-italic text-[22.558px] text-white top-[794.13px] w-[166.731px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% + 28.17px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "794.13px",
                      width: "166.731px",
                    } as CSSProperties
                  }
                >
                  {"Regular"}
                </p>
                <p
                  data-node-id={"149:50047"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(83.33%-95.67px)] not-italic text-[#b8b8b8] text-[22.558px] top-[794.13px] w-[271.673px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(83.33% - 95.67px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "22.558px",
                      top: "794.13px",
                      width: "271.673px",
                    } as CSSProperties
                  }
                >
                  {"기본 본문"}
                </p>
                <div
                  data-node-id={"149:50048"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.981px] left-[calc(41.67%+52.12px)] top-[844.15px] w-[923.885px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.981px",
                      left: "calc(41.67% + 52.12px)",
                      top: "844.15px",
                      width: "923.885px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50049"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(41.67%+52.12px)] not-italic text-[22.558px] text-white top-[854.94px] w-[259.904px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(41.67% + 52.12px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "854.94px",
                      width: "259.904px",
                    } as CSSProperties
                  }
                >
                  {"Body / S"}
                </p>
                <p
                  data-node-id={"149:50050"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(58.33%-5.04px)] not-italic text-[22.558px] text-white top-[854.94px] w-[176.538px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(58.33% - 5.04px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "854.94px",
                      width: "176.538px",
                    } as CSSProperties
                  }
                >
                  {"14"}
                </p>
                <p
                  data-node-id={"149:50051"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%+28.17px)] not-italic text-[22.558px] text-white top-[854.94px] w-[166.731px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% + 28.17px)",
                      fontStyle: "normal",
                      fontSize: "22.558px",
                      color: "#fff",
                      top: "854.94px",
                      width: "166.731px",
                    } as CSSProperties
                  }
                >
                  {"Regular"}
                </p>
                <p
                  data-node-id={"149:50052"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(83.33%-95.67px)] not-italic text-[#b8b8b8] text-[22.558px] top-[854.94px] w-[271.673px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(83.33% - 95.67px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "22.558px",
                      top: "854.94px",
                      width: "271.673px",
                    } as CSSProperties
                  }
                >
                  {"보조 문구"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </DesktopBoard>
    </CaseBoard>
  );
}

function CaseSection07() {
  return (
    <CaseBoard
      className={"case-board synced-board"}
      aria-label={"Grid & Spacing · 화면 규격"}
      data-board-height={"969"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "969",
            aspectRatio: "1920 / 969",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "969px" } as CSSProperties}
        >
          <div
            data-node-id={"58:21064"}
            data-name={"07 | 원본 · Style Guide / 03 · Grid & Spacing"}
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
              data-node-id={"149:50115"}
              data-name={
                "Content / 07 | 원본 · Style Guide / 03 · Grid & Spacing"
              }
              className={
                "bg-[var(--black,black)] h-[969px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "var(--black,black)",
                  height: "969px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39407"}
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
                  "data-node-id": "149:39408",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#ccff59] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#ccff59",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 03 / BALENCIAGA · STYLE GUIDE"}</>}
                titleProps={{
                  "data-node-id": "149:39411",
                  className:
                    "absolute figma-font-pretendard-bold leading-[60px] left-0 text-[48px] text-white top-[36px] w-[1632px] case-section-title",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "700",
                    lineHeight: "60px",
                    left: "0",
                    fontSize: "48px",
                    color: "#fff",
                    top: "36px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                heading={<>{"Grid & Spacing · 화면 규격"}</>}
              />
              <div
                data-node-id={"192:24125"}
                data-name={"Source evidence / preserved native content"}
                className={"absolute contents left-[144px] top-[240px]"}
                style={
                  {
                    position: "absolute",
                    display: "contents",
                    left: "144px",
                    top: "240px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50120"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[144px] not-italic text-[29.423px] text-white top-[240px] w-[980.769px] whitespace-pre-wrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "144px",
                      fontStyle: "normal",
                      fontSize: "29.423px",
                      color: "#fff",
                      top: "240px",
                      width: "980.769px",
                      whiteSpace: "pre-wrap",
                    } as CSSProperties
                  }
                >
                  {"DESKTOP  /  1920px"}
                </p>
                <div
                  data-node-id={"149:50121"}
                  data-name={"전체 화면 1920"}
                  className={
                    "absolute bg-[#171717] border-[#777] border-[0.981px] border-solid h-[372.692px] left-[144px] top-[306.69px] w-[1012.154px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#171717",
                      borderColor: "#777",
                      borderWidth: "0.981px",
                      borderStyle: "solid",
                      height: "372.692px",
                      left: "144px",
                      top: "306.69px",
                      width: "1012.154px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:50122"}
                  data-name={"좌측 여백 120"}
                  className={
                    "absolute bg-[#262626] h-[372.692px] left-[144px] top-[306.69px] w-[63.26px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#262626",
                      height: "372.692px",
                      left: "144px",
                      top: "306.69px",
                      width: "63.26px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:50123"}
                  data-name={"우측 여백 120"}
                  className={
                    "absolute bg-[#262626] h-[372.692px] left-[calc(58.33%-27.11px)] top-[306.69px] w-[63.26px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#262626",
                      height: "372.692px",
                      left: "calc(58.33% - 27.11px)",
                      top: "306.69px",
                      width: "63.26px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:50124"}
                  data-name={"제안 12열 1"}
                  className={
                    "absolute bg-[#343c24] h-[289.327px] left-[207.26px] top-[329.25px] w-[62.205px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#343c24",
                      height: "289.327px",
                      left: "207.26px",
                      top: "329.25px",
                      width: "62.205px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:50125"}
                  data-name={"제안 12열 2"}
                  className={
                    "absolute bg-[#343c24] h-[289.327px] left-[calc(8.33%+122.12px)] top-[329.25px] w-[62.205px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#343c24",
                      height: "289.327px",
                      left: "calc(8.33% + 122.12px)",
                      top: "329.25px",
                      width: "62.205px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:50126"}
                  data-name={"제안 12열 3"}
                  className={
                    "absolute bg-[#343c24] h-[289.327px] left-[calc(8.33%+196.97px)] top-[329.25px] w-[62.205px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#343c24",
                      height: "289.327px",
                      left: "calc(8.33% + 196.97px)",
                      top: "329.25px",
                      width: "62.205px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:50127"}
                  data-name={"제안 12열 4"}
                  className={
                    "absolute bg-[#343c24] h-[289.327px] left-[calc(16.67%+111.83px)] top-[329.25px] w-[62.205px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#343c24",
                      height: "289.327px",
                      left: "calc(16.67% + 111.83px)",
                      top: "329.25px",
                      width: "62.205px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:50128"}
                  data-name={"제안 12열 5"}
                  className={
                    "absolute bg-[#343c24] h-[289.327px] left-[calc(16.67%+186.69px)] top-[329.25px] w-[62.205px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#343c24",
                      height: "289.327px",
                      left: "calc(16.67% + 186.69px)",
                      top: "329.25px",
                      width: "62.205px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:50129"}
                  data-name={"제안 12열 6"}
                  className={
                    "absolute bg-[#343c24] h-[289.327px] left-[calc(25%+101.55px)] top-[329.25px] w-[62.205px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#343c24",
                      height: "289.327px",
                      left: "calc(25% + 101.55px)",
                      top: "329.25px",
                      width: "62.205px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:50130"}
                  data-name={"제안 12열 7"}
                  className={
                    "absolute bg-[#343c24] h-[289.327px] left-[calc(25%+176.4px)] top-[329.25px] w-[62.205px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#343c24",
                      height: "289.327px",
                      left: "calc(25% + 176.4px)",
                      top: "329.25px",
                      width: "62.205px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:50131"}
                  data-name={"제안 12열 8"}
                  className={
                    "absolute bg-[#343c24] h-[289.327px] left-[calc(33.33%+91.26px)] top-[329.25px] w-[62.205px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#343c24",
                      height: "289.327px",
                      left: "calc(33.33% + 91.26px)",
                      top: "329.25px",
                      width: "62.205px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:50132"}
                  data-name={"제안 12열 9"}
                  className={
                    "absolute bg-[#343c24] h-[289.327px] left-[calc(33.33%+166.12px)] top-[329.25px] w-[62.205px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#343c24",
                      height: "289.327px",
                      left: "calc(33.33% + 166.12px)",
                      top: "329.25px",
                      width: "62.205px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:50133"}
                  data-name={"제안 12열 10"}
                  className={
                    "absolute bg-[#343c24] h-[289.327px] left-[calc(41.67%+80.97px)] top-[329.25px] w-[62.205px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#343c24",
                      height: "289.327px",
                      left: "calc(41.67% + 80.97px)",
                      top: "329.25px",
                      width: "62.205px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:50134"}
                  data-name={"제안 12열 11"}
                  className={
                    "absolute bg-[#343c24] h-[289.327px] left-[calc(50%-4.17px)] top-[329.25px] w-[62.205px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#343c24",
                      height: "289.327px",
                      left: "calc(50% - 4.17px)",
                      top: "329.25px",
                      width: "62.205px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:50135"}
                  data-name={"제안 12열 12"}
                  className={
                    "absolute bg-[#343c24] h-[289.327px] left-[calc(50%+70.69px)] top-[329.25px] w-[62.205px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#343c24",
                      height: "289.327px",
                      left: "calc(50% + 70.69px)",
                      top: "329.25px",
                      width: "62.205px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:50136"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#ccfb55] h-[1.962px] left-[207.26px] top-[649.96px] w-[885.635px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#ccfb55",
                      height: "1.962px",
                      left: "207.26px",
                      top: "649.96px",
                      width: "885.635px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50137"}
                  className={
                    "-translate-x-1/2 [word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[649.59px] not-italic text-[#ccfb55] text-[27.462px] text-center top-[689.19px] w-[885.635px]"
                  }
                  style={
                    {
                      translate: "-50% 0",
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "649.59px",
                      fontStyle: "normal",
                      color: "#ccfb55",
                      fontSize: "27.462px",
                      textAlign: "center",
                      top: "689.19px",
                      width: "885.635px",
                    } as CSSProperties
                  }
                >
                  {"본문 최대 1680"}
                </p>
                <p
                  data-node-id={"149:50138"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[144px] not-italic text-[#b8b8b8] text-[24.519px] top-[761.77px] w-[1012.154px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "144px",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "24.519px",
                      top: "761.77px",
                      width: "1012.154px",
                    } as CSSProperties
                  }
                >
                  {
                    "좌우 120px / 1920 기준 · 12열·거터 24px는 후속 공통 기준 제안"
                  }
                </p>
                <p
                  data-node-id={"149:50139"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(66.67%-53.23px)] not-italic text-[31.385px] text-white top-[240px] w-[549.231px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(66.67% - 53.23px)",
                      fontStyle: "normal",
                      fontSize: "31.385px",
                      color: "#fff",
                      top: "240px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                >
                  {"실측 / CSS"}
                </p>
                <div
                  data-node-id={"149:50140"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.981px] left-[calc(66.67%-53.23px)] top-[296.88px] w-[549.231px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.981px",
                      left: "calc(66.67% - 53.23px)",
                      top: "296.88px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50141"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(66.67%-53.23px)] not-italic text-[23.538px] text-white top-[308.65px] w-[549.231px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(66.67% - 53.23px)",
                      fontStyle: "normal",
                      fontSize: "23.538px",
                      color: "#fff",
                      top: "308.65px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                >
                  {"헤더"}
                </p>
                <p
                  data-node-id={"149:50142"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%-53.23px)] not-italic text-[#b8b8b8] text-[20.596px] top-[340.04px] w-[549.231px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% - 53.23px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.596px",
                      top: "340.04px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                >
                  {"1920 max / 높이 75"}
                </p>
                <div
                  data-node-id={"149:50143"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.981px] left-[calc(66.67%-53.23px)] top-[393px] w-[549.231px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.981px",
                      left: "calc(66.67% - 53.23px)",
                      top: "393px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50144"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(66.67%-53.23px)] not-italic text-[23.538px] text-white top-[404.77px] w-[549.231px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(66.67% - 53.23px)",
                      fontStyle: "normal",
                      fontSize: "23.538px",
                      color: "#fff",
                      top: "404.77px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                >
                  {"회원가입 폼"}
                </p>
                <p
                  data-node-id={"149:50145"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%-53.23px)] not-italic text-[#b8b8b8] text-[20.596px] top-[436.15px] w-[549.231px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% - 53.23px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.596px",
                      top: "436.15px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                >
                  {"488 max / 입력창 높이 50"}
                </p>
                <div
                  data-node-id={"149:50146"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.981px] left-[calc(66.67%-53.23px)] top-[489.12px] w-[549.231px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.981px",
                      left: "calc(66.67% - 53.23px)",
                      top: "489.12px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50147"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(66.67%-53.23px)] not-italic text-[23.538px] text-white top-[500.88px] w-[549.231px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(66.67% - 53.23px)",
                      fontStyle: "normal",
                      fontSize: "23.538px",
                      color: "#fff",
                      top: "500.88px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                >
                  {"상품 그리드"}
                </p>
                <p
                  data-node-id={"149:50148"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%-53.23px)] not-italic text-[#b8b8b8] text-[20.596px] top-[532.27px] w-[549.231px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% - 53.23px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.596px",
                      top: "532.27px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                >
                  {"열 4px · 행 24px (여성 상의)"}
                </p>
                <div
                  data-node-id={"149:50149"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.981px] left-[calc(66.67%-53.23px)] top-[585.23px] w-[549.231px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.981px",
                      left: "calc(66.67% - 53.23px)",
                      top: "585.23px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50150"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(66.67%-53.23px)] not-italic text-[23.538px] text-white top-[597px] w-[549.231px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(66.67% - 53.23px)",
                      fontStyle: "normal",
                      fontSize: "23.538px",
                      color: "#fff",
                      top: "597px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                >
                  {"상품 카드"}
                </p>
                <p
                  data-node-id={"149:50151"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%-53.23px)] not-italic text-[#b8b8b8] text-[20.596px] top-[628.38px] w-[549.231px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% - 53.23px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.596px",
                      top: "628.38px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                >
                  {"내부 패딩 20 (Figma 실측)"}
                </p>
                <div
                  data-node-id={"149:50152"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.981px] left-[calc(66.67%-53.23px)] top-[681.35px] w-[549.231px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.981px",
                      left: "calc(66.67% - 53.23px)",
                      top: "681.35px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50153"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(66.67%-53.23px)] not-italic text-[23.538px] text-white top-[693.12px] w-[549.231px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(66.67% - 53.23px)",
                      fontStyle: "normal",
                      fontSize: "23.538px",
                      color: "#fff",
                      top: "693.12px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                >
                  {"서비스 카드"}
                </p>
                <p
                  data-node-id={"149:50154"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(66.67%-53.23px)] not-italic text-[#b8b8b8] text-[20.596px] top-[724.5px] w-[549.231px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(66.67% - 53.23px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.596px",
                      top: "724.5px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                >
                  {"500 × 670 / 간격 10 (Figma)"}
                </p>
                <div
                  data-node-id={"149:50155"}
                  data-name={"구분선"}
                  className={
                    "absolute bg-[#353535] h-[0.981px] left-[calc(66.67%-53.23px)] top-[777.46px] w-[549.231px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#353535",
                      height: "0.981px",
                      left: "calc(66.67% - 53.23px)",
                      top: "777.46px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                />
                <p
                  data-node-id={"149:50156"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(66.67%-53.23px)] not-italic text-[23.538px] text-white top-[789.23px] w-[549.231px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(66.67% - 53.23px)",
                      fontStyle: "normal",
                      fontSize: "23.538px",
                      color: "#fff",
                      top: "789.23px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                >
                  {"반응형"}
                </p>
                <div
                  data-node-id={"149:50157"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[0] left-[calc(66.67%-53.23px)] not-italic text-[#b8b8b8] text-[20.596px] top-[820.62px] w-[549.231px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "calc(66.67% - 53.23px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "20.596px",
                      top: "820.62px",
                      width: "549.231px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[1.28] mb-0"}
                    style={
                      { lineHeight: "1.28", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"1280 / 789 / 480 (헤더)"}
                  </p>
                  <p
                    className={"leading-[1.28]"}
                    style={{ lineHeight: "1.28" } as CSSProperties}
                  >
                    {"1024 / 768 (결제)"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DesktopBoard>
    </CaseBoard>
  );
}

function CaseSection08() {
  return (
    <CaseBoard
      className={"case-board synced-board"}
      aria-label={"Components & States · 공통 구성"}
      data-board-height={"1017"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "1017",
            aspectRatio: "1920 / 1017",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "1017px" } as CSSProperties}
        >
          <div
            data-node-id={"58:21109"}
            data-name={"08 | 원본 · Style Guide / 04 · Components & States"}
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
              data-node-id={"149:50203"}
              data-name={
                "Content / 08 | 원본 · Style Guide / 04 · Components & States"
              }
              className={
                "bg-[var(--black,black)] h-[1017px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "var(--black,black)",
                  height: "1017px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39407"}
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
                  "data-node-id": "149:39408",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#ccff59] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#ccff59",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 03 / BALENCIAGA · STYLE GUIDE"}</>}
                titleProps={{
                  "data-node-id": "149:39411",
                  className:
                    "absolute figma-font-pretendard-bold leading-[60px] left-0 text-[48px] text-white top-[36px] w-[1632px] case-section-title",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "700",
                    lineHeight: "60px",
                    left: "0",
                    fontSize: "48px",
                    color: "#fff",
                    top: "36px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                heading={<>{"Components & States · 공통 구성"}</>}
              />
              <div
                data-node-id={"192:24130"}
                data-name={"Source evidence / preserved native content"}
                className={"absolute contents left-[144px] top-[240px]"}
                style={
                  {
                    position: "absolute",
                    display: "contents",
                    left: "144px",
                    top: "240px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:50208"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[144px] not-italic text-[29.423px] text-white top-[240px] w-[828.75px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "144px",
                      fontStyle: "normal",
                      fontSize: "29.423px",
                      color: "#fff",
                      top: "240px",
                      width: "828.75px",
                    } as CSSProperties
                  }
                >
                  {"공통 내비게이션 / Footer"}
                </p>
                <div
                  data-node-id={"149:50209"}
                  data-name={"배포 헤더 캡처"}
                  className={
                    "absolute h-[44.2px] left-[144px] top-[318.92px] w-[794.423px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "44.2px",
                      left: "144px",
                      top: "318.92px",
                      width: "794.423px",
                    } as CSSProperties
                  }
                >
                  <img
                    alt={"배포 헤더 캡처"}
                    src={"../../assets/projects/balenciaga/9627d5f119cd49e1.png"}
                    className={
                      "absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                    }
                    loading={"lazy"}
                    decoding={"async"}
                    style={
                      {
                        position: "absolute",
                        inset: "0",
                        maxWidth: "none",
                        objectFit: "contain",
                        width: "100%",
                        height: "100%",
                      } as CSSProperties
                    }
                  />
                </div>
                <p
                  data-node-id={"149:50210"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[144px] not-italic text-[#b8b8b8] text-[23.538px] top-[398.88px] w-[833.654px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "144px",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "23.538px",
                      top: "398.88px",
                      width: "833.654px",
                    } as CSSProperties
                  }
                >
                  {"Header 75px · 아이콘과 카테고리 메뉴 분리"}
                </p>
                <div
                  data-node-id={"149:50211"}
                  data-name={"배포 푸터 캡처"}
                  className={
                    "absolute h-[190.944px] left-[144px] top-[469.15999999999997px] w-[794.423px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "190.944px",
                      left: "144px",
                      top: "469.15999999999997px",
                      width: "794.423px",
                    } as CSSProperties
                  }
                >
                  <img
                    alt={"배포 푸터 캡처"}
                    src={"../../assets/projects/balenciaga/fd51a8e268db2bc9.png"}
                    className={
                      "absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                    }
                    loading={"lazy"}
                    decoding={"async"}
                    style={
                      {
                        position: "absolute",
                        inset: "0",
                        maxWidth: "none",
                        objectFit: "contain",
                        width: "100%",
                        height: "100%",
                      } as CSSProperties
                    }
                  />
                </div>
                <p
                  data-node-id={"149:50212"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[144px] not-italic text-[#b8b8b8] text-[23.538px] top-[686.25px] w-[833.654px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "144px",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "23.538px",
                      top: "686.25px",
                      width: "833.654px",
                    } as CSSProperties
                  }
                >
                  {"고객서비스 · 사업자 정보 · 하단 대형 로고"}
                </p>
                <div
                  data-node-id={"149:50213"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[0] left-[144px] not-italic text-[24.519px] text-white top-[772.56px] w-[794.423px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "0",
                      left: "144px",
                      fontStyle: "normal",
                      fontSize: "24.519px",
                      color: "#fff",
                      top: "772.56px",
                      width: "794.423px",
                    } as CSSProperties
                  }
                >
                  <p
                    className={"leading-[1.28] mb-0"}
                    style={
                      { lineHeight: "1.28", marginBottom: "0" } as CSSProperties
                    }
                  >
                    {"입력 50px / 가입 CTA 44px (CSS)"}
                  </p>
                  <p
                    className={"leading-[1.28]"}
                    style={{ lineHeight: "1.28" } as CSSProperties}
                  >
                    {"FAQ 탭 48×40 / 문의 버튼 50px (Figma 실측)"}
                  </p>
                </div>
                <p
                  data-node-id={"149:50214"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.28] left-[calc(50%+62.77px)] not-italic text-[29.423px] text-white top-[240px] w-[753.231px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "1.28",
                      left: "calc(50% + 62.77px)",
                      fontStyle: "normal",
                      fontSize: "29.423px",
                      color: "#fff",
                      top: "240px",
                      width: "753.231px",
                    } as CSSProperties
                  }
                >
                  {"버튼 · 탭 · 상품 카드 · 팝업"}
                </p>
                <p
                  data-node-id={"149:50215"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(50%+62.77px)] not-italic text-[#b8b8b8] text-[21.577px] top-[298.85px] w-[753.231px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(50% + 62.77px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "21.577px",
                      top: "298.85px",
                      width: "753.231px",
                    } as CSSProperties
                  }
                >
                  {"Default / Hover / Selected · 디자인 상태"}
                </p>
                <div
                  data-node-id={"149:50216"}
                  data-name={"동작 버튼 상태 / 기존 인스턴스"}
                  className={
                    "absolute content-stretch flex gap-[15.157px] items-start left-[calc(50%+83.19px)] overflow-clip top-[341.02px]"
                  }
                  style={
                    {
                      position: "absolute",
                      alignContent: "stretch",
                      display: "flex",
                      gap: "15.157px",
                      alignItems: "flex-start",
                      left: "calc(50% + 83.19px)",
                      overflow: "clip",
                      top: "341.02px",
                    } as CSSProperties
                  }
                >
                  <div
                    data-node-id={"149:50217"}
                    data-name={
                      "발렌시아가 / 팀 공통 / 02 컴포넌트 상태 · @디자인시스템 / 컴포넌트 상태 예시 / 동작 버튼 · 인스턴스"
                    }
                    className={
                      "bg-[var(--bal-surface-action,#111)] content-stretch flex h-[66.692px] items-center justify-center min-h-[66.69230651855469px] px-[30.315px] relative shrink-0 w-[227.36px]"
                    }
                    style={
                      {
                        backgroundColor: "var(--bal-surface-action,#111)",
                        alignContent: "stretch",
                        display: "flex",
                        height: "66.692px",
                        alignItems: "center",
                        justifyContent: "center",
                        minHeight: "66.69230651855469px",
                        paddingInline: "30.315px",
                        position: "relative",
                        flexShrink: "0",
                        width: "227.36px",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"I149:50217;5087:17"}
                      className={
                        "[word-break:break-word] figma-font-pretendard-bold leading-[normal] not-italic relative shrink-0 text-[24.252px] text-[color:var(--bal-text-on-action,white)] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          fontStyle: "normal",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "24.252px",
                          color: "var(--bal-text-on-action,white)",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"Default"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:50218"}
                    data-name={
                      "발렌시아가 / 팀 공통 / 02 컴포넌트 상태 · @디자인시스템 / 컴포넌트 상태 예시 / 동작 버튼 · 인스턴스 02"
                    }
                    className={
                      "bg-[var(--bal-accent-impact,#ccfb55)] content-stretch flex h-[66.692px] items-center justify-center min-h-[66.69230651855469px] px-[30.315px] relative shrink-0 w-[227.36px]"
                    }
                    style={
                      {
                        backgroundColor: "var(--bal-accent-impact,#ccfb55)",
                        alignContent: "stretch",
                        display: "flex",
                        height: "66.692px",
                        alignItems: "center",
                        justifyContent: "center",
                        minHeight: "66.69230651855469px",
                        paddingInline: "30.315px",
                        position: "relative",
                        flexShrink: "0",
                        width: "227.36px",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"I149:50218;5087:19"}
                      className={
                        "[word-break:break-word] figma-font-pretendard-bold leading-[normal] not-italic relative shrink-0 text-[24.252px] text-[color:var(--bal-text-primary,#111)] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          fontStyle: "normal",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "24.252px",
                          color: "var(--bal-text-primary,#111)",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"Hover"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:50219"}
                    data-name={
                      "발렌시아가 / 팀 공통 / 02 컴포넌트 상태 · @디자인시스템 / 컴포넌트 상태 예시 / 동작 버튼 · 인스턴스 03"
                    }
                    className={
                      "bg-[var(--bal-accent-impact,#ccfb55)] content-stretch flex h-[66.692px] items-center justify-center min-h-[66.69230651855469px] px-[30.315px] relative shrink-0 w-[227.36px]"
                    }
                    style={
                      {
                        backgroundColor: "var(--bal-accent-impact,#ccfb55)",
                        alignContent: "stretch",
                        display: "flex",
                        height: "66.692px",
                        alignItems: "center",
                        justifyContent: "center",
                        minHeight: "66.69230651855469px",
                        paddingInline: "30.315px",
                        position: "relative",
                        flexShrink: "0",
                        width: "227.36px",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"I149:50219;5087:21"}
                      className={
                        "[word-break:break-word] figma-font-pretendard-bold leading-[normal] not-italic relative shrink-0 text-[24.252px] text-[color:var(--bal-text-primary,#111)] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          fontStyle: "normal",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "24.252px",
                          color: "var(--bal-text-primary,#111)",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"Selected"}
                    </p>
                  </div>
                </div>
                <p
                  data-node-id={"149:50220"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.28] left-[calc(50%+62.77px)] not-italic text-[#b8b8b8] text-[22.558px] top-[436.15px] w-[753.231px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "1.28",
                      left: "calc(50% + 62.77px)",
                      fontStyle: "normal",
                      color: "#b8b8b8",
                      fontSize: "22.558px",
                      top: "436.15px",
                      width: "753.231px",
                    } as CSSProperties
                  }
                >
                  {"FAQ 탭 · 기본 / 선택"}
                </p>
                <div
                  data-node-id={"149:50221"}
                  data-name={"FAQ 탭 / 실제 밝은 표면 예시"}
                  className={
                    "absolute bg-white h-[76.5px] left-[calc(50%+62.77px)] top-[468.52px] w-[200.077px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#fff",
                      height: "76.5px",
                      left: "calc(50% + 62.77px)",
                      top: "468.52px",
                      width: "200.077px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:50222"}
                  data-name={"FAQ 기본"}
                  className={
                    "absolute border-b-[2.746px] border-black border-solid content-stretch flex h-[54.923px] items-center justify-center left-[calc(50%+71.11px)] px-[13.731px] py-[6.865px] top-[479.30999999999995px]"
                  }
                  style={
                    {
                      position: "absolute",
                      borderBottomWidth: "2.746px",
                      borderColor: "#000",
                      borderStyle: "solid",
                      alignContent: "stretch",
                      display: "flex",
                      height: "54.923px",
                      alignItems: "center",
                      justifyContent: "center",
                      left: "calc(50% + 71.11px)",
                      paddingInline: "13.731px",
                      paddingBlock: "6.865px",
                      top: "479.30999999999995px",
                    } as CSSProperties
                  }
                >
                  <div
                    data-node-id={"I149:50222;1599:3734"}
                    className={
                      "[word-break:break-word] flex flex-col figma-font-pretendard-regular justify-center leading-[0] not-italic relative shrink-0 text-[21.969px] text-black text-center whitespace-nowrap"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        display: "flex",
                        flexDirection: "column",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        justifyContent: "center",
                        lineHeight: "0",
                        fontStyle: "normal",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "21.969px",
                        color: "#000",
                        textAlign: "center",
                        whiteSpace: "nowrap",
                      } as CSSProperties
                    }
                  >
                    <p
                      className={"leading-[normal]"}
                      style={{ lineHeight: "normal" } as CSSProperties}
                    >
                      {"결제"}
                    </p>
                  </div>
                </div>
                <div
                  data-node-id={"149:50223"}
                  data-name={"FAQ 선택"}
                  className={
                    "absolute border-b-[2.746px] border-black border-solid content-stretch flex h-[54.923px] items-center justify-center left-[calc(58.33%+10.16px)] px-[13.731px] py-[6.865px] top-[479.30999999999995px]"
                  }
                  style={
                    {
                      position: "absolute",
                      borderBottomWidth: "2.746px",
                      borderColor: "#000",
                      borderStyle: "solid",
                      alignContent: "stretch",
                      display: "flex",
                      height: "54.923px",
                      alignItems: "center",
                      justifyContent: "center",
                      left: "calc(58.33% + 10.16px)",
                      paddingInline: "13.731px",
                      paddingBlock: "6.865px",
                      top: "479.30999999999995px",
                    } as CSSProperties
                  }
                >
                  <div
                    data-node-id={"I149:50223;1599:3740"}
                    className={
                      "[word-break:break-word] flex flex-col figma-font-pretendard-bold justify-center leading-[0] not-italic relative shrink-0 text-[21.969px] text-black text-center whitespace-nowrap"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        display: "flex",
                        flexDirection: "column",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "700",
                        justifyContent: "center",
                        lineHeight: "0",
                        fontStyle: "normal",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "21.969px",
                        color: "#000",
                        textAlign: "center",
                        whiteSpace: "nowrap",
                      } as CSSProperties
                    }
                  >
                    <p
                      className={"leading-[normal]"}
                      style={{ lineHeight: "normal" } as CSSProperties}
                    >
                      {"결제"}
                    </p>
                  </div>
                </div>
                <div
                  data-node-id={"149:50224"}
                  data-name={"예약 버튼"}
                  className={
                    "absolute bg-[#111] content-stretch flex items-center justify-center left-[calc(66.67%+71.7px)] overflow-clip px-[125.163px] py-[25.349px] top-[470.63px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "#111",
                      alignContent: "stretch",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      left: "calc(66.67% + 71.7px)",
                      overflow: "clip",
                      paddingInline: "125.163px",
                      paddingBlock: "25.349px",
                      top: "470.63px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"I149:50224;1469:4586"}
                    className={
                      "[word-break:break-word] figma-font-pretendard-semibold leading-[12.675px] not-italic relative shrink-0 text-[19.012px] text-white whitespace-nowrap"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "12.675px",
                        fontStyle: "normal",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "19.012px",
                        color: "#fff",
                        whiteSpace: "nowrap",
                      } as CSSProperties
                    }
                  >
                    {"예약하기"}
                  </p>
                </div>
                <div
                  data-node-id={"149:50225"}
                  data-name={"상품 카드 / 연결 인스턴스"}
                  className={
                    "absolute content-stretch flex flex-col gap-[5.448px] h-[319.731px] items-end left-[calc(50%+72.12px)] p-[10.896px] top-[600.92px] w-[224.538px]"
                  }
                  style={
                    {
                      position: "absolute",
                      alignContent: "stretch",
                      display: "flex",
                      flexDirection: "column",
                      gap: "5.448px",
                      height: "319.731px",
                      alignItems: "flex-end",
                      left: "calc(50% + 72.12px)",
                      padding: "10.896px",
                      top: "600.92px",
                      width: "224.538px",
                    } as CSSProperties
                  }
                >
                  <div
                    data-node-id={"I149:50225;2048:137"}
                    data-name={"@컴포넌트 / 찜 / 프레임"}
                    className={
                      "absolute content-stretch flex flex-col gap-[14.165px] items-center left-0 top-0 w-[224.538px]"
                    }
                    style={
                      {
                        position: "absolute",
                        alignContent: "stretch",
                        display: "flex",
                        flexDirection: "column",
                        gap: "14.165px",
                        alignItems: "center",
                        left: "0",
                        top: "0",
                        width: "224.538px",
                      } as CSSProperties
                    }
                  >
                    <div
                      data-node-id={"I149:50225;2029:11642"}
                      data-name={"@컴포넌트 / 찜 / 인스턴스 · 인스턴스"}
                      className={"h-[274.513px] relative shrink-0 w-full"}
                      style={
                        {
                          height: "274.513px",
                          position: "relative",
                          flexShrink: "0",
                          width: "100%",
                        } as CSSProperties
                      }
                    >
                      <img
                        alt={"@컴포넌트 / 찜 / 인스턴스 · 인스턴스"}
                        src={"../../assets/projects/balenciaga/6128d6eaac427a5a.png"}
                        className={
                          "absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                        }
                        loading={"lazy"}
                        decoding={"async"}
                        style={
                          {
                            position: "absolute",
                            inset: "0",
                            maxWidth: "none",
                            objectFit: "cover",
                            width: "100%",
                            height: "100%",
                          } as CSSProperties
                        }
                      />
                    </div>
                    <div
                      data-node-id={"I149:50225;2048:129"}
                      data-name={"@컴포넌트 / 찜 / 베이비돌 스트랩 드레스"}
                      className={
                        "[word-break:break-word] content-stretch flex flex-col gap-[4.903px] items-center leading-[normal] not-italic relative shrink-0 text-[10.896px] text-black text-center w-[159.626px]"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          alignContent: "stretch",
                          display: "flex",
                          flexDirection: "column",
                          gap: "4.903px",
                          alignItems: "center",
                          lineHeight: "normal",
                          fontStyle: "normal",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "10.896px",
                          color: "#000",
                          textAlign: "center",
                          width: "159.626px",
                        } as CSSProperties
                      }
                    >
                      <p
                        data-node-id={"I149:50225;2029:11644"}
                        className={
                          "figma-font-pretendard-semibold relative shrink-0 w-full"
                        }
                        style={
                          {
                            fontFamily: "Pretendard, sans-serif",
                            fontWeight: "600",
                            position: "relative",
                            flexShrink: "0",
                            width: "100%",
                          } as CSSProperties
                        }
                      >
                        {"베이비돌 스트랩 드레스"}
                      </p>
                      <p
                        data-node-id={"I149:50225;2048:128"}
                        className={
                          "figma-font-pretendard-regular relative shrink-0 w-full"
                        }
                        style={
                          {
                            fontFamily: "Pretendard, sans-serif",
                            fontWeight: "400",
                            position: "relative",
                            flexShrink: "0",
                            width: "100%",
                          } as CSSProperties
                        }
                      >
                        {"₩ 2,900,000"}
                      </p>
                    </div>
                  </div>
                  <div
                    data-node-id={"I149:50225;2048:134"}
                    data-name={"@컴포넌트 / 찜 / 프레임 02"}
                    className={
                      "content-stretch cursor-pointer flex items-center relative shrink-0"
                    }
                    style={
                      {
                        alignContent: "stretch",
                        display: "flex",
                        alignItems: "center",
                        position: "relative",
                        flexShrink: "0",
                      } as CSSProperties
                    }
                  >
                    <div
                      data-node-id={"I149:50225;2030:15145"}
                      data-name={"@컴포넌트 / 찜 / icon-bookmark · 인스턴스"}
                      className={"block relative shrink-0 size-[13.075px]"}
                      style={
                        {
                          display: "block",
                          position: "relative",
                          flexShrink: "0",
                          width: "13.075px",
                          height: "13.075px",
                        } as CSSProperties
                      }
                    >
                      <img
                        alt={""}
                        src={"../../assets/projects/balenciaga/6739cae6a2c4234e.svg"}
                        className={
                          "absolute block inset-0 max-w-none size-full"
                        }
                        loading={"lazy"}
                        decoding={"async"}
                        style={
                          {
                            position: "absolute",
                            display: "block",
                            inset: "0",
                            maxWidth: "none",
                            width: "100%",
                            height: "100%",
                          } as CSSProperties
                        }
                      />
                    </div>
                    <div
                      data-node-id={"I149:50225;2030:15144"}
                      data-name={"@컴포넌트 / 찜 / icon-bookmark · 인스턴스 02"}
                      className={"block relative shrink-0 size-[13.075px]"}
                      style={
                        {
                          display: "block",
                          position: "relative",
                          flexShrink: "0",
                          width: "13.075px",
                          height: "13.075px",
                        } as CSSProperties
                      }
                    >
                      <img
                        alt={""}
                        src={"../../assets/projects/balenciaga/9ee634e84f71cccf.svg"}
                        className={
                          "absolute block inset-0 max-w-none size-full"
                        }
                        loading={"lazy"}
                        decoding={"async"}
                        style={
                          {
                            position: "absolute",
                            display: "block",
                            inset: "0",
                            maxWidth: "none",
                            width: "100%",
                            height: "100%",
                          } as CSSProperties
                        }
                      />
                    </div>
                  </div>
                </div>
                <div
                  data-node-id={"149:50226"}
                  data-name={"안내 팝업 / 연결 인스턴스"}
                  className={
                    "absolute bg-[var(--bal-surface-default,white)] border-[1.007px] border-[var(--bal-border-subtle,#cfcfcf)] border-solid content-stretch flex flex-col gap-[20.132px] items-start left-[calc(66.67%+29.1px)] p-[32.211px] top-[599.97px] w-[463.03px]"
                  }
                  style={
                    {
                      position: "absolute",
                      backgroundColor: "var(--bal-surface-default,white)",
                      borderWidth: "1.007px",
                      borderColor: "var(--bal-border-subtle,#cfcfcf)",
                      borderStyle: "solid",
                      alignContent: "stretch",
                      display: "flex",
                      flexDirection: "column",
                      gap: "20.132px",
                      alignItems: "flex-start",
                      left: "calc(66.67% + 29.1px)",
                      padding: "32.211px",
                      top: "599.97px",
                      width: "463.03px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"I149:50226;5087:23"}
                    className={
                      "[word-break:break-word] figma-font-pretendard-bold leading-[normal] not-italic relative shrink-0 text-[26.171px] text-[color:var(--bal-text-primary,#111)] whitespace-nowrap"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "700",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "26.171px",
                        color: "var(--bal-text-primary,#111)",
                        whiteSpace: "nowrap",
                      } as CSSProperties
                    }
                  >
                    {"방문 예약 안내"}
                  </p>
                  <div
                    data-node-id={"I149:50226;5087:24"}
                    className={
                      "[word-break:break-word] figma-font-pretendard-regular leading-[0] not-italic relative shrink-0 text-[16.105px] text-[color:var(--bal-text-secondary,#555)] whitespace-nowrap"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "0",
                        fontStyle: "normal",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "16.105px",
                        color: "var(--bal-text-secondary,#555)",
                        whiteSpace: "nowrap",
                      } as CSSProperties
                    }
                  >
                    <p
                      className={"leading-[normal] mb-0"}
                      style={
                        {
                          lineHeight: "normal",
                          marginBottom: "0",
                        } as CSSProperties
                      }
                    >
                      {"이 화면은 예약 절차를 보여주는 시연입니다."}
                    </p>
                    <p
                      className={"leading-[normal]"}
                      style={{ lineHeight: "normal" } as CSSProperties}
                    >
                      {"예약 정보는 제출되지 않습니다."}
                    </p>
                  </div>
                  <div
                    data-node-id={"I149:50226;5087:25"}
                    data-name={"@컴포넌트 / 팝업 · 안내 / 동작 버튼 · 인스턴스"}
                    className={
                      "bg-[var(--bal-surface-action,#111)] content-stretch flex h-[44.29px] items-center justify-center min-h-[44.28984451293945px] px-[20.132px] relative shrink-0 w-[150.988px]"
                    }
                    style={
                      {
                        backgroundColor: "var(--bal-surface-action,#111)",
                        alignContent: "stretch",
                        display: "flex",
                        height: "44.29px",
                        alignItems: "center",
                        justifyContent: "center",
                        minHeight: "44.28984451293945px",
                        paddingInline: "20.132px",
                        position: "relative",
                        flexShrink: "0",
                        width: "150.988px",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"I149:50226;5087:25;5087:17"}
                      className={
                        "[word-break:break-word] figma-font-pretendard-bold leading-[normal] not-italic relative shrink-0 text-[16.105px] text-[color:var(--bal-text-on-action,white)] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          fontStyle: "normal",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "16.105px",
                          color: "var(--bal-text-on-action,white)",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"닫기"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DesktopBoard>
    </CaseBoard>
  );
}

function CaseSection09() {
  return (
    <CaseBoard
      className={"case-board synced-board"}
      aria-label={"푸터의 정보 위계를 비교하다."}
      data-board-height={"906"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "906",
            aspectRatio: "1920 / 906",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "906px" } as CSSProperties}
        >
          <div
            data-node-id={"58:21136"}
            data-name={"09 | Design system & final"}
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
              data-node-id={"149:50290"}
              data-name={"Content / 09 | Design system & final"}
              className={"bg-black h-[906px] relative shrink-0 w-full"}
              style={
                {
                  backgroundColor: "#000",
                  height: "906px",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39407"}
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
                  "data-node-id": "149:39408",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#ccff59] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#ccff59",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 03 / BALENCIAGA"}</>}
                titleProps={{
                  "data-node-id": "149:39411",
                  className:
                    "absolute figma-font-pretendard-bold leading-[60px] left-0 text-[48px] text-white top-[36px] w-[1632px] case-section-title",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "700",
                    lineHeight: "60px",
                    left: "0",
                    fontSize: "48px",
                    color: "#fff",
                    top: "36px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                heading={<>{"푸터의 정보 위계를 비교하다."}</>}
              />
              <p
                data-node-id={"149:50291"}
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-bold leading-[44px] left-[144px] not-italic text-[32px] text-white top-[240px] w-[804px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "700",
                    lineHeight: "44px",
                    left: "144px",
                    fontStyle: "normal",
                    fontSize: "32px",
                    color: "#fff",
                    top: "240px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                {"BEFORE"}
              </p>
              <p
                data-node-id={"149:50292"}
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-bold leading-[44px] left-[calc(50%+12px)] not-italic text-[32px] text-white top-[240px] w-[804px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "700",
                    lineHeight: "44px",
                    left: "calc(50% + 12px)",
                    fontStyle: "normal",
                    fontSize: "32px",
                    color: "#fff",
                    top: "240px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                {"AFTER"}
              </p>
              <div
                data-node-id={"149:50293"}
                data-name={"Evidence / 푸터 기존 기획 캡처"}
                className={
                  "absolute h-[360px] left-[144px] top-[308px] w-[804px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "360px",
                    left: "144px",
                    top: "308px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50294"}
                  data-name={"원본 이미지 / Before / 원본 기획서 캡처"}
                  className={
                    "absolute h-[244.089px] left-0 top-[57.96px] w-[804px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "244.089px",
                      left: "0",
                      top: "57.96px",
                      width: "804px",
                    } as CSSProperties
                  }
                >
                  <EvidenceImage
                    alt={"Before / 원본 기획서 캡처"}
                    src={"../../assets/projects/balenciaga/e6c1bd47496a48df.png"}
                    className={
                      "absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                    }
                    loading={"lazy"}
                    decoding={"async"}
                    style={
                      {
                        position: "absolute",
                        inset: "0",
                        maxWidth: "none",
                        objectFit: "contain",
                        width: "100%",
                        height: "100%",
                      } as CSSProperties
                    }
                  />
                </div>
              </div>
              <div
                data-node-id={"149:50295"}
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-regular leading-[0] left-[144px] not-italic text-[#b7b7b7] text-[18px] top-[680px] w-[804px] whitespace-pre-wrap"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "0",
                    left: "144px",
                    fontStyle: "normal",
                    color: "#b7b7b7",
                    fontSize: "18px",
                    top: "680px",
                    width: "804px",
                    whiteSpace: "pre-wrap",
                  } as CSSProperties
                }
              >
                <p
                  className={"leading-[26px] mb-0"}
                  style={
                    { lineHeight: "26px", marginBottom: "0" } as CSSProperties
                  }
                >
                  {"기존의 푸터의 경우,"}
                </p>
                <p
                  className={"leading-[26px] mb-0"}
                  style={
                    { lineHeight: "26px", marginBottom: "0" } as CSSProperties
                  }
                >
                  {"​"}
                </p>
                <p
                  className={"leading-[26px] mb-0"}
                  style={
                    { lineHeight: "26px", marginBottom: "0" } as CSSProperties
                  }
                >
                  {
                    "여백에 비해 과하게 작은 폰트 크기로 인해 가독성이 떨어졌습니다."
                  }
                </p>
                <p
                  className={"leading-[26px]"}
                  style={{ lineHeight: "26px" } as CSSProperties}
                >
                  {
                    "과한 스트로크의 사용으로 사용자가 가장 필요로 하는 정보가 구분되지 않았습니다."
                  }
                </p>
              </div>
              <div
                data-node-id={"149:50296"}
                data-name={"Evidence / 실제 배포 푸터"}
                className={
                  "absolute h-[360px] left-[calc(50%+12px)] top-[308px] w-[804px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "360px",
                    left: "calc(50% + 12px)",
                    top: "308px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:50297"}
                  data-name={"원본 이미지 / After / 실제 배포 캡처"}
                  className={
                    "absolute h-[193.246px] left-0 top-[83.38px] w-[804px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "193.246px",
                      left: "0",
                      top: "83.38px",
                      width: "804px",
                    } as CSSProperties
                  }
                >
                  <EvidenceImage
                    alt={"After / 실제 배포 캡처"}
                    src={"../../assets/projects/balenciaga/fd51a8e268db2bc9.png"}
                    className={
                      "absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                    }
                    loading={"lazy"}
                    decoding={"async"}
                    style={
                      {
                        position: "absolute",
                        inset: "0",
                        maxWidth: "none",
                        objectFit: "contain",
                        width: "100%",
                        height: "100%",
                      } as CSSProperties
                    }
                  />
                </div>
              </div>
              <div
                data-node-id={"149:50298"}
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-regular leading-[0] left-[calc(50%+12px)] not-italic text-[#b7b7b7] text-[18px] top-[680px] w-[804px] whitespace-pre-wrap"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "0",
                    left: "calc(50% + 12px)",
                    fontStyle: "normal",
                    color: "#b7b7b7",
                    fontSize: "18px",
                    top: "680px",
                    width: "804px",
                    whiteSpace: "pre-wrap",
                  } as CSSProperties
                }
              >
                <p
                  className={"leading-[26px] mb-0"}
                  style={
                    { lineHeight: "26px", marginBottom: "0" } as CSSProperties
                  }
                >
                  {"리뉴얼한 푸터의 경우,"}
                </p>
                <p
                  className={"leading-[26px] mb-0"}
                  style={
                    { lineHeight: "26px", marginBottom: "0" } as CSSProperties
                  }
                >
                  {"​"}
                </p>
                <p
                  className={"leading-[26px] mb-0"}
                  style={
                    { lineHeight: "26px", marginBottom: "0" } as CSSProperties
                  }
                >
                  {"푸터에 꼭 필요한 정보만을 최소한으로 압축하여 담았습니다."}
                </p>
                <p
                  className={"leading-[26px] mb-0"}
                  style={
                    { lineHeight: "26px", marginBottom: "0" } as CSSProperties
                  }
                >
                  {
                    "리뉴얼의 가장 목적인 오프라인 유도를 위해 기존 정보들을 생략하고,"
                  }
                </p>
                <p
                  className={"leading-[26px]"}
                  style={{ lineHeight: "26px" } as CSSProperties}
                >
                  {"부띠끄와 연락처를 남겨 두었습니다."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </DesktopBoard>
    </CaseBoard>
  );
}

export default function BalenciagaPage() {
  return (
    <>
      <ProjectMain
        id={"content"}
        className={"project-page balenciaga team-original-only"}
        tabIndex={-1}
        hasReading={false}
      >
        <CaseCoverSection />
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
          <a href={"coupang-play.html"}>{"← Coupang Play"}</a>
          <a href={"razer.html"}>{"Razer →"}</a>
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
