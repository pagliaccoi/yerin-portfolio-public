import type { CSSProperties } from "react";
import { SiteFooter, DetailNavigation } from "../../components/layout/SiteLayout";
import { ToolStack } from "../../components/ui/Content";
import { ContributionMeter, RoleSummary } from "../../components/projects/ProjectCards";
import { CaseBoard, DesktopBoard, CaseHeading, ProjectMain } from "../../components/projects/CaseStudy";
import { EvidenceImage, ImageDialog } from "../../components/projects/Evidence";

// Figma Page master: 365:28246
function CaseCoverSection() {
  return (
    <section className={"case-cover"}>
      <div className={"container"}>
        <div className={"cover-banner razer"}>
          <div className={"cover-brand"}>
            <p>{"SELECTED PROJECT / 2026.11.16–12.14"}</p>
            <strong>{"Razer"}</strong>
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
                { src: "../../assets/icons/88148375d555f12b.svg", alt: "Blender" },
              ]}
            />
          </div>
          <img
            className={"cover-preview"}
            src={"../../assets/projects/razer/9f0ef6d55ffa009e.png"}
            alt={"Razer 대표 시안"}
            width={"596"}
            height={"336"}
          />
        </div>
        <p className={"eyebrow case-category"}>
          {
            "\n            CASE STUDY / TEAM PROJECT / 2026.11.16 – 12.14\n          "
          }
        </p>
        <h1 className={"case-headline"}>
          {
            "\n            제품 선택의 불확실성을 줄이는 공식몰 경험\n          "
          }
        </h1>
        <p className={"case-objective"}>
          {
            "\n            제품을 발견하고 성능·옵션을 비교한 뒤 선택한 구성과 최종 금액을\n            공식몰 안에서 확인하도록 설계했습니다.\n          "
          }
        </p>
        <RoleSummary
          heading={
            <>{"기획 및 컴포넌트 관리 / 전체 일정 관리 및 사용성 테스트"}</>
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
              <li>{"시장·사용자 리서치 / 타깃·정보구조 설계"}</li>
              <li>{"수행일지·회의록 / 기획서·발표 대본 작성"}</li>
              <li>{"일정·컴포넌트 관리 / 사용성 테스트"}</li>
            </ul>
          </aside>
          <div className={"contribution-breakdown"}>
            <h3>{"개인 담당 업무 / 기획 · 디자인"}</h3>
            <div className={"role-row"}>
              <strong>{"기획"}</strong>
              <div>
                <div className={"bar-row"}>
                  <ContributionMeter
                    className={"meter"}
                    role={"img"}
                    aria-label={"기획 70%"}
                    barStyle={{ width: "70%" } as CSSProperties}
                  />
                  <b>{"70%"}</b>
                </div>
                <p>{"리서치·타깃·IA·기능/정책·일정·기획서·검증"}</p>
              </div>
            </div>
            <div className={"role-row"}>
              <strong>{"디자인"}</strong>
              <div>
                <div className={"bar-row"}>
                  <ContributionMeter
                    className={"meter"}
                    role={"img"}
                    aria-label={"디자인 30%"}
                    barStyle={{ width: "30%" } as CSSProperties}
                  />
                  <b>{"30%"}</b>
                </div>
                <p>{"원본 컴포넌트 검수·분류/연결 관리·태블릿 커스텀"}</p>
              </div>
            </div>
          </div>
        </div>
        <div className={"deployment"}>
          <a
            href={"https://razer-renewal-project.vercel.app/"}
            target={"_blank"}
            rel={"noopener noreferrer"}
            className={"deploy-link"}
          >
            <span className={"vercel-symbol"} aria-hidden={"true"}>
              {"▲"}
            </span>
            <span>{"Vercel"}</span>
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
      aria-label={"구매 계기는 달라도 확인해야 하는 정보가 분산되어 있었다."}
      data-board-height={"990"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "990",
            aspectRatio: "1920 / 990",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "990px" } as CSSProperties}
        >
          <div
            data-node-id={"58:16269"}
            data-name={"02 | Research & problem"}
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
              data-node-id={"149:40381"}
              data-name={"Content / 02 | Research & problem"}
              className={"bg-black h-[990px] relative shrink-0 w-full"}
              style={
                {
                  backgroundColor: "#000",
                  height: "990px",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39395"}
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
                  "data-node-id": "149:39396",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#aeff00] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#aeff00",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 01 / RAZER"}</>}
                titleProps={{
                  "data-node-id": "149:39399",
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
                  <>
                    {"구매 계기는 달라도 확인해야 하는 정보가 분산되어 있었다."}
                  </>
                }
              />
              <div
                data-node-id={"149:40382"}
                data-name={"Evidence / 팀 최종 PPT 08 · 사례 조사"}
                className={
                  "absolute h-[448px] left-[144px] top-[240px] w-[804px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "448px",
                    left: "144px",
                    top: "240px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:40383"}
                  data-name={"원본 이미지 / 원본 PNG / rzResearch"}
                  className={
                    "absolute h-[448px] left-[3.78px] top-0 w-[796.444px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "448px",
                      left: "3.78px",
                      top: "0",
                      width: "796.444px",
                    } as CSSProperties
                  }
                >
                  <EvidenceImage
                    alt={
                      "Razer 최종 PPT 사례 조사: 구매 결정에 필요한 성능·옵션 및 정보 확인 문제의 근거."
                    }
                    src={"../../assets/projects/razer/7d0d504e1bbbaf2c.png"}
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
                data-node-id={"149:40385"}
                data-name={"Evidence / 팀 최종 PPT 16 · 장비 매니아 구매 여정"}
                className={
                  "absolute h-[448px] left-[calc(50%+12px)] top-[240px] w-[804px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "448px",
                    left: "calc(50% + 12px)",
                    top: "240px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:40386"}
                  data-name={"원본 이미지 / 원본 PNG / rzFlow"}
                  className={
                    "absolute h-[448px] left-[3.78px] top-0 w-[796.444px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "448px",
                      left: "3.78px",
                      top: "0",
                      width: "796.444px",
                    } as CSSProperties
                  }
                >
                  <EvidenceImage
                    alt={
                      "Razer 장비 매니아 사용자 여정: 제품 탐색, 성능 비교, 구매 판단 흐름과 문제 지점."
                    }
                    src={"../../assets/projects/razer/a3d1ef1475d6553c.png"}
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
                data-node-id={"228:24150"}
                data-name={"Point / 입력 성능"}
                className={
                  "[word-break:break-word] absolute bg-[#171717] h-[158px] left-[144px] not-italic top-[736px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#171717",
                    height: "158px",
                    left: "144px",
                    fontStyle: "normal",
                    top: "736px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"I228:24150;228:24142"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[24px] left-[24px] text-[#aeff00] text-[16px] top-[24px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#aeff00",
                      fontSize: "16px",
                      top: "24px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"01 / 관찰"}
                </p>
                <p
                  data-node-id={"I228:24150;228:24143"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[24px] text-white top-[60px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      fontSize: "24px",
                      color: "#fff",
                      top: "60px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"입력 성능"}
                </p>
                <p
                  data-node-id={"I228:24150;228:24144"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#b7b7b7] text-[20px] top-[104px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#b7b7b7",
                      fontSize: "20px",
                      top: "104px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"사양만으로 입력 반응·타건음을 판단하기 어려움."}
                </p>
              </div>
              <div
                data-node-id={"228:24154"}
                data-name={"Point / 판매·호환"}
                className={
                  "[word-break:break-word] absolute bg-[#171717] h-[158px] left-[calc(33.33%+56px)] not-italic top-[736px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#171717",
                    height: "158px",
                    left: "calc(33.33% + 56px)",
                    fontStyle: "normal",
                    top: "736px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"I228:24154;228:24142"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[24px] left-[24px] text-[#aeff00] text-[16px] top-[24px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#aeff00",
                      fontSize: "16px",
                      top: "24px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"02 / 관찰"}
                </p>
                <p
                  data-node-id={"I228:24154;228:24143"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[24px] text-white top-[60px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      fontSize: "24px",
                      color: "#fff",
                      top: "60px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"판매·호환"}
                </p>
                <p
                  data-node-id={"I228:24154;228:24144"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#b7b7b7] text-[20px] top-[104px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#b7b7b7",
                      fontSize: "20px",
                      top: "104px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"콜라보 상품 국내 판매 및 호환 여부 재확인."}
                </p>
              </div>
              <div
                data-node-id={"228:24158"}
                data-name={"Point / 모델·출처"}
                className={
                  "[word-break:break-word] absolute bg-[#171717] h-[158px] left-[calc(66.67%-32px)] not-italic top-[736px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#171717",
                    height: "158px",
                    left: "calc(66.67% - 32px)",
                    fontStyle: "normal",
                    top: "736px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"I228:24158;228:24142"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[24px] left-[24px] text-[#aeff00] text-[16px] top-[24px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#aeff00",
                      fontSize: "16px",
                      top: "24px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"03 / 관찰"}
                </p>
                <p
                  data-node-id={"I228:24158;228:24143"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[24px] text-white top-[60px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      fontSize: "24px",
                      color: "#fff",
                      top: "60px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"모델·출처"}
                </p>
                <p
                  data-node-id={"I228:24158;228:24144"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#b7b7b7] text-[20px] top-[104px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#b7b7b7",
                      fontSize: "20px",
                      top: "104px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"선수 사용 모델과 국내 판매 배열을 별도 확인."}
                </p>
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
      aria-label={"구매 전 반복 확인의 문제를 줄이다"}
      data-board-height={"1272"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "1272",
            aspectRatio: "1920 / 1272",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "1272px" } as CSSProperties}
        >
          <div
            data-node-id={"58:16299"}
            data-name={"03 | 원본 · 10 | 문제 정의 · AS-IS / TO-BE"}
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
              data-node-id={"149:40441"}
              data-name={"Content / 03 | 원본 · 10 | 문제 정의 · AS-IS / TO-BE"}
              className={
                "bg-black h-[1272px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "#000",
                  height: "1272px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39395"}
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
                  "data-node-id": "149:39396",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#aeff00] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#aeff00",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 01 / RAZER · UX STRATEGY"}</>}
                titleProps={{
                  "data-node-id": "149:39399",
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
                heading={<>{"구매 전 반복 확인의 문제를 줄이다"}</>}
              />
              <div
                data-node-id={"149:40443"}
                data-name={"AS-IS / TO-BE 비교 본문"}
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
                  data-node-id={"149:40444"}
                  data-name={"기존 문제 · AS-IS"}
                  className={
                    "[word-break:break-word] absolute content-stretch flex flex-col gap-[71.266px] h-[377.712px] items-start leading-[normal] left-[calc(8.33%+129.59px)] not-italic top-[512.85px] w-[512.1px] whitespace-nowrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      alignContent: "stretch",
                      display: "flex",
                      flexDirection: "column",
                      gap: "71.266px",
                      height: "377.712px",
                      alignItems: "flex-start",
                      lineHeight: "normal",
                      left: "calc(8.33% + 129.59px)",
                      fontStyle: "normal",
                      top: "512.85px",
                      width: "512.1px",
                      whiteSpace: "nowrap",
                    } as CSSProperties
                  }
                >
                  <div
                    data-node-id={"149:40445"}
                    data-name={"모델·성능 · 설명 묶음"}
                    className={
                      "content-stretch flex flex-col gap-[17.308px] items-start relative shrink-0 w-full"
                    }
                    style={
                      {
                        alignContent: "stretch",
                        display: "flex",
                        flexDirection: "column",
                        gap: "17.308px",
                        alignItems: "flex-start",
                        position: "relative",
                        flexShrink: "0",
                        width: "100%",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:40446"}
                      className={
                        "figma-font-pretendard-bold relative shrink-0 text-[26.47px] text-white"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "26.47px",
                          color: "#fff",
                        } as CSSProperties
                      }
                    >
                      {"모델·성능"}
                    </p>
                    <p
                      data-node-id={"149:40447"}
                      className={
                        "figma-font-pretendard-regular relative shrink-0 text-[#a5a5a5] text-[24.434px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          position: "relative",
                          flexShrink: "0",
                          color: "#a5a5a5",
                          fontSize: "24.434px",
                        } as CSSProperties
                      }
                    >
                      {"사양과 다른 모델의 녹음으로 체감 차이 판단 어려움"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:40448"}
                    data-name={"커스텀·주문 · 설명 묶음"}
                    className={
                      "content-stretch flex flex-col gap-[17.308px] items-start relative shrink-0 w-[512.1px]"
                    }
                    style={
                      {
                        alignContent: "stretch",
                        display: "flex",
                        flexDirection: "column",
                        gap: "17.308px",
                        alignItems: "flex-start",
                        position: "relative",
                        flexShrink: "0",
                        width: "512.1px",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:40449"}
                      className={
                        "figma-font-pretendard-bold relative shrink-0 text-[26.47px] text-white"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "26.47px",
                          color: "#fff",
                        } as CSSProperties
                      }
                    >
                      {"커스텀·주문"}
                    </p>
                    <p
                      data-node-id={"149:40450"}
                      className={
                        "figma-font-pretendard-regular relative shrink-0 text-[#a5a5a5] text-[24.434px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          position: "relative",
                          flexShrink: "0",
                          color: "#a5a5a5",
                          fontSize: "24.434px",
                        } as CSSProperties
                      }
                    >
                      {"미리보기와 구매 구성 도구가 분리됨"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:40451"}
                    data-name={"인물 콘텐츠 · 설명 묶음"}
                    className={
                      "content-stretch flex flex-col gap-[17.308px] items-start relative shrink-0 w-[594.565px]"
                    }
                    style={
                      {
                        alignContent: "stretch",
                        display: "flex",
                        flexDirection: "column",
                        gap: "17.308px",
                        alignItems: "flex-start",
                        position: "relative",
                        flexShrink: "0",
                        width: "594.565px",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:40452"}
                      className={
                        "figma-font-pretendard-bold relative shrink-0 text-[26.47px] text-white"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "26.47px",
                          color: "#fff",
                        } as CSSProperties
                      }
                    >
                      {"인물 콘텐츠"}
                    </p>
                    <p
                      data-node-id={"149:40453"}
                      className={
                        "figma-font-pretendard-regular relative shrink-0 text-[#a5a5a5] text-[24.434px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          position: "relative",
                          flexShrink: "0",
                          color: "#a5a5a5",
                          fontSize: "24.434px",
                        } as CSSProperties
                      }
                    >
                      {"정확한 모델과 국내 판매 여부를 반복 검색"}
                    </p>
                  </div>
                </div>
                <div
                  data-node-id={"149:40454"}
                  data-name={"개선 방향 · TO-BE"}
                  className={
                    "[word-break:break-word] absolute content-stretch flex flex-col gap-[71.266px] h-[405.2px] items-start leading-[normal] left-[calc(50%+67.7px)] not-italic top-[524.05px] w-[549.769px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      alignContent: "stretch",
                      display: "flex",
                      flexDirection: "column",
                      gap: "71.266px",
                      height: "405.2px",
                      alignItems: "flex-start",
                      lineHeight: "normal",
                      left: "calc(50% + 67.7px)",
                      fontStyle: "normal",
                      top: "524.05px",
                      width: "549.769px",
                    } as CSSProperties
                  }
                >
                  <div
                    data-node-id={"149:40455"}
                    data-name={"모델·성능 · 설명 묶음"}
                    className={
                      "content-stretch flex flex-col gap-[17.308px] items-start relative shrink-0 w-full"
                    }
                    style={
                      {
                        alignContent: "stretch",
                        display: "flex",
                        flexDirection: "column",
                        gap: "17.308px",
                        alignItems: "flex-start",
                        position: "relative",
                        flexShrink: "0",
                        width: "100%",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:40456"}
                      className={
                        "figma-font-pretendard-bold relative shrink-0 text-[#aeff00] text-[30.543px] w-full"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          position: "relative",
                          flexShrink: "0",
                          color: "#aeff00",
                          fontSize: "30.543px",
                          width: "100%",
                        } as CSSProperties
                      }
                    >
                      {"모델·성능"}
                    </p>
                    <p
                      data-node-id={"149:40457"}
                      className={
                        "figma-font-pretendard-semibold relative shrink-0 text-[28.507px] text-white w-full"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "28.507px",
                          color: "#fff",
                          width: "100%",
                        } as CSSProperties
                      }
                    >
                      {"입력 시작·해제 체험 및 녹음 모델·조건 안내"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:40458"}
                    data-name={"커스텀·주문 · 설명 묶음"}
                    className={
                      "content-stretch flex flex-col gap-[17.308px] items-start relative shrink-0"
                    }
                    style={
                      {
                        alignContent: "stretch",
                        display: "flex",
                        flexDirection: "column",
                        gap: "17.308px",
                        alignItems: "flex-start",
                        position: "relative",
                        flexShrink: "0",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:40459"}
                      className={
                        "figma-font-pretendard-bold relative shrink-0 text-[#aeff00] text-[30.543px] w-full"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          position: "relative",
                          flexShrink: "0",
                          color: "#aeff00",
                          fontSize: "30.543px",
                          width: "100%",
                        } as CSSProperties
                      }
                    >
                      {"커스텀·주문"}
                    </p>
                    <p
                      data-node-id={"149:40460"}
                      className={
                        "figma-font-pretendard-semibold relative shrink-0 text-[28.507px] text-white w-full"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "28.507px",
                          color: "#fff",
                          width: "100%",
                        } as CSSProperties
                      }
                    >
                      {"선택 모델 유지 및 외관·구성·합계 연결"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:40461"}
                    data-name={"인물 콘텐츠 · 설명 묶음"}
                    className={
                      "content-stretch flex flex-col gap-[17.308px] items-start relative shrink-0"
                    }
                    style={
                      {
                        alignContent: "stretch",
                        display: "flex",
                        flexDirection: "column",
                        gap: "17.308px",
                        alignItems: "flex-start",
                        position: "relative",
                        flexShrink: "0",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:40462"}
                      className={
                        "figma-font-pretendard-bold relative shrink-0 text-[#aeff00] text-[30.543px] w-full"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          position: "relative",
                          flexShrink: "0",
                          color: "#aeff00",
                          fontSize: "30.543px",
                          width: "100%",
                        } as CSSProperties
                      }
                    >
                      {"인물 콘텐츠"}
                    </p>
                    <p
                      data-node-id={"149:40463"}
                      className={
                        "figma-font-pretendard-semibold relative shrink-0 text-[28.507px] text-white w-full"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "28.507px",
                          color: "#fff",
                          width: "100%",
                        } as CSSProperties
                      }
                    >
                      {"모델·크기·출처·확인 시점과 상품 링크 가까이 배치"}
                    </p>
                  </div>
                </div>
                <p
                  data-node-id={"149:40464"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[calc(66.67%-54.79px)] not-italic text-[#aeff00] text-[50.905px] top-[998.48px] whitespace-nowrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "normal",
                      left: "calc(66.67% - 54.79px)",
                      fontStyle: "normal",
                      color: "#aeff00",
                      fontSize: "50.905px",
                      top: "998.48px",
                      whiteSpace: "nowrap",
                    } as CSSProperties
                  }
                >
                  {"TO-BE"}
                </p>
                <p
                  data-node-id={"149:40465"}
                  className={
                    "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[calc(16.67%+160.99px)] not-italic text-[32.579px] text-white top-[400.86px] whitespace-nowrap"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "700",
                      lineHeight: "normal",
                      left: "calc(16.67% + 160.99px)",
                      fontStyle: "normal",
                      fontSize: "32.579px",
                      color: "#fff",
                      top: "400.86px",
                      whiteSpace: "nowrap",
                    } as CSSProperties
                  }
                >
                  {"AS-IS"}
                </p>
                <div
                  data-node-id={"149:40466"}
                  data-name={"AS-IS / TO-BE 비교 배경 도형 · 01"}
                  className={
                    "absolute h-[697.741px] left-[144px] top-[361.59px] w-[761.316px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "697.741px",
                      left: "144px",
                      top: "361.59px",
                      width: "761.316px",
                    } as CSSProperties
                  }
                >
                  <div
                    className={"absolute inset-[-0.29%_-1.97%_-0.29%_-0.27%]"}
                    style={
                      {
                        position: "absolute",
                        inset: "-0.29% -1.97% -0.29% -0.27%",
                      } as CSSProperties
                    }
                  >
                    <img
                      alt={""}
                      src={"../../assets/projects/razer/2cf089e456f2439a.svg"}
                      className={"block max-w-none size-full"}
                      loading={"lazy"}
                      decoding={"async"}
                      style={
                        {
                          display: "block",
                          maxWidth: "none",
                          width: "100%",
                          height: "100%",
                        } as CSSProperties
                      }
                    />
                  </div>
                </div>
                <div
                  data-node-id={"149:40467"}
                  className={
                    "absolute flex h-[935.02px] items-center justify-center left-[calc(41.67%+49.69px)] top-[240px] w-[926.312px]"
                  }
                  style={
                    {
                      position: "absolute",
                      display: "flex",
                      height: "935.02px",
                      alignItems: "center",
                      justifyContent: "center",
                      left: "calc(41.67% + 49.69px)",
                      top: "240px",
                      width: "926.312px",
                    } as CSSProperties
                  }
                >
                  <div
                    className={"-scale-y-100 flex-none rotate-[70.38deg]"}
                    style={
                      {
                        scale: "1 -1",
                        flex: "none",
                        rotate: "70.38deg",
                      } as CSSProperties
                    }
                  >
                    <div
                      data-name={"AS-IS / TO-BE 비교 배경 도형 · 02"}
                      className={"h-[721.194px] relative w-[735.559px]"}
                      style={
                        {
                          height: "721.194px",
                          position: "relative",
                          width: "735.559px",
                        } as CSSProperties
                      }
                    >
                      <div
                        className={"absolute inset-[-0.28%]"}
                        style={
                          {
                            position: "absolute",
                            inset: "-0.28%",
                          } as CSSProperties
                        }
                      >
                        <img
                          alt={""}
                          src={"../../assets/projects/razer/2d9d6db9eecf2be5.svg"}
                          className={"block max-w-none size-full"}
                          loading={"lazy"}
                          decoding={"async"}
                          style={
                            {
                              display: "block",
                              maxWidth: "none",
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
      aria-label={"외부 검색을 줄이는 흐름을 공식몰 안에 설계"}
      data-board-height={"1042"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "1042",
            aspectRatio: "1920 / 1042",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "1042px" } as CSSProperties}
        >
          <div
            data-node-id={"58:16326"}
            data-name={"04 | Planning & specification"}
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
              data-node-id={"149:40503"}
              data-name={"Content / 04 | Planning & specification"}
              className={"bg-black h-[1042px] relative shrink-0 w-full"}
              style={
                {
                  backgroundColor: "#000",
                  height: "1042px",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39395"}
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
                  "data-node-id": "149:39396",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#aeff00] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#aeff00",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 01 / RAZER"}</>}
                titleProps={{
                  "data-node-id": "149:39399",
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
                heading={<>{"외부 검색을 줄이는 흐름을 공식몰 안에 설계"}</>}
                leadProps={{
                  "data-node-id": "149:39400",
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
                      "체험 → 상세 확인 → 구성 확인 | 팀 구현 범위와 차후 개선을 분리했습니다."
                    }
                  </>
                }
              />
              <div
                data-node-id={"149:40504"}
                data-name={"Evidence / 최종 PPT 11 · 정보 구조"}
                className={
                  "absolute h-[452px] left-[144px] top-[288px] w-[804px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "452px",
                    left: "144px",
                    top: "288px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:40505"}
                  data-name={"원본 이미지 / 원본 PNG / rzIA"}
                  className={
                    "absolute h-[452px] left-[0.22px] top-0 w-[803.556px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "452px",
                      left: "0.22px",
                      top: "0",
                      width: "803.556px",
                    } as CSSProperties
                  }
                >
                  <EvidenceImage
                    alt={
                      "Razer 공식몰 정보 구조와 주요 메뉴 및 기능 간 이동 관계."
                    }
                    src={"../../assets/projects/razer/18554685f9b21fc2.png"}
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
                data-node-id={"149:40506"}
                data-name={"Evidence / 최종 PPT 07 · 설계 및 구현 범위"}
                className={
                  "absolute h-[452px] left-[calc(50%+12px)] top-[288px] w-[804px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "452px",
                    left: "calc(50% + 12px)",
                    top: "288px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:40507"}
                  data-name={"원본 이미지 / 원본 PNG / rzScope"}
                  className={
                    "absolute h-[452px] left-[0.22px] top-0 w-[803.556px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "452px",
                      left: "0.22px",
                      top: "0",
                      width: "803.556px",
                    } as CSSProperties
                  }
                >
                  <EvidenceImage
                    alt={
                      "Razer 설계 및 구현 범위: 커스터마이징, 타건음, 구매 옵션, 혜택 등 주요 기능."
                    }
                    src={"../../assets/projects/razer/b26e73f4ffb317be.png"}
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
                data-node-id={"228:24162"}
                data-name={"Point / 커스터마이징 허브"}
                className={
                  "[word-break:break-word] absolute bg-[#171717] h-[158px] left-[144px] not-italic top-[788px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#171717",
                    height: "158px",
                    left: "144px",
                    fontStyle: "normal",
                    top: "788px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"I228:24162;228:24142"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[24px] left-[24px] text-[#aeff00] text-[16px] top-[24px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#aeff00",
                      fontSize: "16px",
                      top: "24px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"01 / DISCOVER"}
                </p>
                <p
                  data-node-id={"I228:24162;228:24143"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[24px] text-white top-[60px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      fontSize: "24px",
                      color: "#fff",
                      top: "60px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"커스터마이징 허브"}
                </p>
                <p
                  data-node-id={"I228:24162;228:24144"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#b7b7b7] text-[20px] top-[104px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#b7b7b7",
                      fontSize: "20px",
                      top: "104px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"제품군 체험 진입에서 마우스·키보드 기능으로 연결."}
                </p>
              </div>
              <div
                data-node-id={"228:24166"}
                data-name={"Point / 제품 상세"}
                className={
                  "[word-break:break-word] absolute bg-[#171717] h-[158px] left-[calc(33.33%+56px)] not-italic top-[788px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#171717",
                    height: "158px",
                    left: "calc(33.33% + 56px)",
                    fontStyle: "normal",
                    top: "788px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"I228:24166;228:24142"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[24px] left-[24px] text-[#aeff00] text-[16px] top-[24px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#aeff00",
                      fontSize: "16px",
                      top: "24px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"02 / EVALUATE"}
                </p>
                <p
                  data-node-id={"I228:24166;228:24143"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[24px] text-white top-[60px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      fontSize: "24px",
                      color: "#fff",
                      top: "60px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"제품 상세"}
                </p>
                <p
                  data-node-id={"I228:24166;228:24144"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#b7b7b7] text-[20px] top-[104px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#b7b7b7",
                      fontSize: "20px",
                      top: "104px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"타건음 버튼·모델·배열 등 선택에 필요한 정보 제공."}
                </p>
              </div>
              <div
                data-node-id={"228:24170"}
                data-name={"Point / 장바구니"}
                className={
                  "[word-break:break-word] absolute bg-[#171717] h-[158px] left-[calc(66.67%-32px)] not-italic top-[788px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#171717",
                    height: "158px",
                    left: "calc(66.67% - 32px)",
                    fontStyle: "normal",
                    top: "788px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"I228:24170;228:24142"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[24px] left-[24px] text-[#aeff00] text-[16px] top-[24px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#aeff00",
                      fontSize: "16px",
                      top: "24px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"03 / DECIDE"}
                </p>
                <p
                  data-node-id={"I228:24170;228:24143"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[24px] text-white top-[60px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      fontSize: "24px",
                      color: "#fff",
                      top: "60px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"장바구니"}
                </p>
                <p
                  data-node-id={"I228:24170;228:24144"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#b7b7b7] text-[20px] top-[104px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#b7b7b7",
                      fontSize: "20px",
                      top: "104px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"모델·배열·수량·금액을 구매 직전에 재확인."}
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
      aria-label={"회원 혜택을 한곳에서 이해하도록 정리"}
      data-board-height={"921"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "921",
            aspectRatio: "1920 / 921",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "921px" } as CSSProperties}
        >
          <div
            data-node-id={"58:16356"}
            data-name={"05 | Service policy"}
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
              data-node-id={"149:40561"}
              data-name={"Content / 05 | Service policy"}
              className={"bg-black h-[921px] relative shrink-0 w-full"}
              style={
                {
                  backgroundColor: "#000",
                  height: "921px",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39395"}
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
                  "data-node-id": "149:39396",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#aeff00] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#aeff00",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 01 / RAZER"}</>}
                titleProps={{
                  "data-node-id": "149:39399",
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
                heading={<>{"회원 혜택을 한곳에서 이해하도록 정리"}</>}
              />
              <div
                data-node-id={"149:40562"}
                className={
                  "absolute content-stretch flex gap-[24px] items-center justify-center left-[144px] top-[240px]"
                }
                style={
                  {
                    position: "absolute",
                    alignContent: "stretch",
                    display: "flex",
                    gap: "24px",
                    alignItems: "center",
                    justifyContent: "center",
                    left: "144px",
                    top: "240px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:40563"}
                  data-name={"Evidence / 최종 PPT 28 · 멤버십 등급 및 혜택"}
                  className={"h-[585px] relative shrink-0 w-[1080px]"}
                  style={
                    {
                      height: "585px",
                      position: "relative",
                      flexShrink: "0",
                      width: "1080px",
                    } as CSSProperties
                  }
                >
                  <div
                    data-node-id={"149:40564"}
                    data-name={"원본 이미지 / 원본 PNG / rzMembership"}
                    className={
                      "absolute h-[585px] left-[20px] top-0 w-[1040px]"
                    }
                    style={
                      {
                        position: "absolute",
                        height: "585px",
                        left: "20px",
                        top: "0",
                        width: "1040px",
                      } as CSSProperties
                    }
                  >
                    <EvidenceImage
                      alt={
                        "Razer 멤버십 정책: 회원 등급, 실적 기준, 혜택과 쿠폰 조건 비교."
                      }
                      src={"../../assets/projects/razer/c49b67dfe2f05741.png"}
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
                  data-node-id={"149:40565"}
                  className={
                    "[word-break:break-word] content-stretch flex flex-col gap-[22px] items-start not-italic relative shrink-0 w-[528px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      alignContent: "stretch",
                      display: "flex",
                      flexDirection: "column",
                      gap: "22px",
                      alignItems: "flex-start",
                      fontStyle: "normal",
                      position: "relative",
                      flexShrink: "0",
                      width: "528px",
                    } as CSSProperties
                  }
                >
                  <div
                    data-node-id={"149:40566"}
                    className={
                      "content-stretch flex flex-col gap-[7px] items-start relative shrink-0 w-full"
                    }
                    style={
                      {
                        alignContent: "stretch",
                        display: "flex",
                        flexDirection: "column",
                        gap: "7px",
                        alignItems: "flex-start",
                        position: "relative",
                        flexShrink: "0",
                        width: "100%",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:40567"}
                      className={
                        "figma-font-pretendard-semibold leading-[24px] relative shrink-0 text-[#aeff00] text-[16px] w-full"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          lineHeight: "24px",
                          position: "relative",
                          flexShrink: "0",
                          color: "#aeff00",
                          fontSize: "16px",
                          width: "100%",
                        } as CSSProperties
                      }
                    >
                      {"등급 진입"}
                    </p>
                    <p
                      data-node-id={"149:40568"}
                      className={
                        "figma-font-pretendard-regular leading-[30px] relative shrink-0 text-[20px] text-white w-full"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          lineHeight: "30px",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "20px",
                          color: "#fff",
                          width: "100%",
                        } as CSSProperties
                      }
                    >
                      {"WELCOME → 첫 주문 SILVER"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:40569"}
                    className={
                      "content-stretch flex flex-col gap-[7px] items-start relative shrink-0 w-full"
                    }
                    style={
                      {
                        alignContent: "stretch",
                        display: "flex",
                        flexDirection: "column",
                        gap: "7px",
                        alignItems: "flex-start",
                        position: "relative",
                        flexShrink: "0",
                        width: "100%",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:40570"}
                      className={
                        "figma-font-pretendard-semibold leading-[24px] relative shrink-0 text-[#aeff00] text-[16px] w-full"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          lineHeight: "24px",
                          position: "relative",
                          flexShrink: "0",
                          color: "#aeff00",
                          fontSize: "16px",
                          width: "100%",
                        } as CSSProperties
                      }
                    >
                      {"누적 구매"}
                    </p>
                    <p
                      data-node-id={"149:40571"}
                      className={
                        "figma-font-pretendard-regular leading-[30px] relative shrink-0 text-[20px] text-white w-full"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          lineHeight: "30px",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "20px",
                          color: "#fff",
                          width: "100%",
                        } as CSSProperties
                      }
                    >
                      {"GOLD 20만 원 / VIP 60만 원"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:40572"}
                    className={
                      "content-stretch flex flex-col gap-[7px] items-start relative shrink-0 w-full"
                    }
                    style={
                      {
                        alignContent: "stretch",
                        display: "flex",
                        flexDirection: "column",
                        gap: "7px",
                        alignItems: "flex-start",
                        position: "relative",
                        flexShrink: "0",
                        width: "100%",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:40573"}
                      className={
                        "figma-font-pretendard-semibold leading-[24px] relative shrink-0 text-[#aeff00] text-[16px] w-full"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          lineHeight: "24px",
                          position: "relative",
                          flexShrink: "0",
                          color: "#aeff00",
                          fontSize: "16px",
                          width: "100%",
                        } as CSSProperties
                      }
                    >
                      {"쿠폰"}
                    </p>
                    <p
                      data-node-id={"149:40574"}
                      className={
                        "figma-font-pretendard-regular leading-[30px] relative shrink-0 text-[20px] text-white w-full"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          lineHeight: "30px",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "20px",
                          color: "#fff",
                          width: "100%",
                        } as CSSProperties
                      }
                    >
                      {"등급 최초 달성 시 2종 안내"}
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

function CaseSection06() {
  return (
    <CaseBoard
      id={"razer-style-guide-colors"}
      className={"case-board synced-board"}
      aria-label={"스타일 가이드 · 색상과 폰트"}
      data-board-height={"970"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "970",
            aspectRatio: "1920 / 970",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "970px" } as CSSProperties}
        >
          <div
            data-node-id={"58:16377"}
            data-name={"06 | 원본 · 20 | 스타일 가이드 · 색상과 폰트"}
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
              data-node-id={"149:40604"}
              data-name={
                "Content / 06 | 원본 · 20 | 스타일 가이드 · 색상과 폰트"
              }
              className={
                "bg-black h-[970px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "#000",
                  height: "970px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39395"}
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
                  "data-node-id": "149:39396",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#aeff00] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#aeff00",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={
                  <>
                    {
                      "CASE 01 / RAZER · RAZER UX/UI RENEWAL   /   디자인 시스템"
                    }
                  </>
                }
                titleProps={{
                  "data-node-id": "149:39399",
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
                heading={<>{"스타일 가이드 · 색상과 폰트"}</>}
              />
              <div
                data-node-id={"149:40605"}
                data-name={"초안 원본 · 스타일 예시"}
                className={
                  "absolute bg-black h-[970px] left-0 overflow-clip top-0 w-[1920px]"
                }
                style={
                  {
                    position: "absolute",
                    backgroundColor: "#000",
                    height: "970px",
                    left: "0",
                    overflow: "clip",
                    top: "0",
                    width: "1920px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"192:24081"}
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
                    data-node-id={"149:40606"}
                    data-name={"색상"}
                    className={
                      "absolute h-[281.641px] left-[144.95px] top-[240px] w-[1594.069px]"
                    }
                    style={
                      {
                        position: "absolute",
                        height: "281.641px",
                        left: "144.95px",
                        top: "240px",
                        width: "1594.069px",
                      } as CSSProperties
                    }
                  >
                    <div
                      data-node-id={"149:40607"}
                      data-name={"주요 행동"}
                      className={
                        "absolute h-[174.485px] left-[-0.95px] top-[64.48px] w-[290.175px]"
                      }
                      style={
                        {
                          position: "absolute",
                          height: "174.485px",
                          left: "-0.95px",
                          top: "64.48px",
                          width: "290.175px",
                        } as CSSProperties
                      }
                    >
                      <div
                        data-node-id={"149:40608"}
                        data-name={"견본 테두리"}
                        className={
                          "absolute bg-[#3a3d41] h-[84.397px] left-0 top-0 w-[290.175px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#3a3d41",
                            height: "84.397px",
                            left: "0",
                            top: "0",
                            width: "290.175px",
                          } as CSSProperties
                        }
                      />
                      <div
                        data-node-id={"149:40609"}
                        data-name={"Main/Primary"}
                        className={
                          "absolute bg-[#aeff00] h-[82.501px] left-[0.95px] top-[0.95px] w-[288.279px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#aeff00",
                            height: "82.501px",
                            left: "0.95px",
                            top: "0.95px",
                            width: "288.279px",
                          } as CSSProperties
                        }
                      />
                      <p
                        data-node-id={"149:40610"}
                        className={
                          "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[14.22px] not-italic text-[#e4e4e4] text-[20.862px] top-[94.83px] whitespace-nowrap"
                        }
                        style={
                          {
                            wordBreak: "break-word",
                            position: "absolute",
                            fontFamily: "Pretendard, sans-serif",
                            fontWeight: "700",
                            lineHeight: "normal",
                            left: "14.22px",
                            fontStyle: "normal",
                            color: "#e4e4e4",
                            fontSize: "20.862px",
                            top: "94.83px",
                            whiteSpace: "nowrap",
                          } as CSSProperties
                        }
                      >
                        {"Primary"}
                      </p>
                      <p
                        data-node-id={"149:40611"}
                        className={
                          "[word-break:break-word] absolute figma-font-pretendard-regular leading-[normal] left-[14.22px] not-italic text-[#bdc1c2] text-[18.017px] top-[132.76px] whitespace-nowrap"
                        }
                        style={
                          {
                            wordBreak: "break-word",
                            position: "absolute",
                            fontFamily: "Pretendard, sans-serif",
                            fontWeight: "400",
                            lineHeight: "normal",
                            left: "14.22px",
                            fontStyle: "normal",
                            color: "#bdc1c2",
                            fontSize: "18.017px",
                            top: "132.76px",
                            whiteSpace: "nowrap",
                          } as CSSProperties
                        }
                      >
                        {"#AEFF00"}
                      </p>
                    </div>
                    <div
                      data-node-id={"149:40612"}
                      data-name={"주요 행동"}
                      className={
                        "absolute h-[174.485px] left-[317.68px] top-[64.48px] w-[290.175px]"
                      }
                      style={
                        {
                          position: "absolute",
                          height: "174.485px",
                          left: "317.68px",
                          top: "64.48px",
                          width: "290.175px",
                        } as CSSProperties
                      }
                    >
                      <div
                        data-node-id={"149:40613"}
                        data-name={"견본 테두리"}
                        className={
                          "absolute bg-[#3a3d41] h-[84.397px] left-0 top-0 w-[290.175px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#3a3d41",
                            height: "84.397px",
                            left: "0",
                            top: "0",
                            width: "290.175px",
                          } as CSSProperties
                        }
                      />
                      <div
                        data-node-id={"149:40614"}
                        data-name={"Main/Primary"}
                        className={
                          "absolute h-[82.501px] left-[0.95px] top-[0.95px] w-[288.279px]"
                        }
                        style={
                          {
                            position: "absolute",
                            height: "82.501px",
                            left: "0.95px",
                            top: "0.95px",
                            width: "288.279px",
                            backgroundImage:
                              "linear-gradient(99.57663774738491deg, rgb(174, 255, 0) 2.551%, rgb(0, 255, 166) 97.945%)",
                          } as CSSProperties
                        }
                      />
                      <p
                        data-node-id={"149:40615"}
                        className={
                          "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[14.22px] not-italic text-[#e4e4e4] text-[20.862px] top-[94.83px] whitespace-nowrap"
                        }
                        style={
                          {
                            wordBreak: "break-word",
                            position: "absolute",
                            fontFamily: "Pretendard, sans-serif",
                            fontWeight: "700",
                            lineHeight: "normal",
                            left: "14.22px",
                            fontStyle: "normal",
                            color: "#e4e4e4",
                            fontSize: "20.862px",
                            top: "94.83px",
                            whiteSpace: "nowrap",
                          } as CSSProperties
                        }
                      >
                        {"Gradiant"}
                      </p>
                      <p
                        data-node-id={"149:40616"}
                        className={
                          "[word-break:break-word] absolute figma-font-pretendard-regular leading-[normal] left-[14.22px] not-italic text-[#bdc1c2] text-[18.017px] top-[132.76px] whitespace-nowrap"
                        }
                        style={
                          {
                            wordBreak: "break-word",
                            position: "absolute",
                            fontFamily: "Pretendard, sans-serif",
                            fontWeight: "400",
                            lineHeight: "normal",
                            left: "14.22px",
                            fontStyle: "normal",
                            color: "#bdc1c2",
                            fontSize: "18.017px",
                            top: "132.76px",
                            whiteSpace: "nowrap",
                          } as CSSProperties
                        }
                      >
                        {"#AEFF00 → #00FFA6"}
                      </p>
                    </div>
                    <div
                      data-node-id={"149:40617"}
                      data-name={"화면 배경"}
                      className={
                        "absolute left-[636.3px] size-[174.485px] top-[64.48px]"
                      }
                      style={
                        {
                          position: "absolute",
                          left: "636.3px",
                          width: "174.485px",
                          height: "174.485px",
                          top: "64.48px",
                        } as CSSProperties
                      }
                    >
                      <div
                        data-node-id={"149:40618"}
                        data-name={"견본 테두리"}
                        className={
                          "absolute bg-[#3a3d41] h-[84.397px] left-0 top-0 w-[174.485px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#3a3d41",
                            height: "84.397px",
                            left: "0",
                            top: "0",
                            width: "174.485px",
                          } as CSSProperties
                        }
                      />
                      <div
                        data-node-id={"149:40619"}
                        data-name={"Background/Bg"}
                        className={
                          "absolute bg-[#111] h-[82.501px] left-[0.95px] top-[0.95px] w-[174.485px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#111",
                            height: "82.501px",
                            left: "0.95px",
                            top: "0.95px",
                            width: "174.485px",
                          } as CSSProperties
                        }
                      />
                      <p
                        data-node-id={"149:40620"}
                        className={
                          "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[14.22px] not-italic text-[#e4e4e4] text-[20.862px] top-[94.83px] whitespace-nowrap"
                        }
                        style={
                          {
                            wordBreak: "break-word",
                            position: "absolute",
                            fontFamily: "Pretendard, sans-serif",
                            fontWeight: "700",
                            lineHeight: "normal",
                            left: "14.22px",
                            fontStyle: "normal",
                            color: "#e4e4e4",
                            fontSize: "20.862px",
                            top: "94.83px",
                            whiteSpace: "nowrap",
                          } as CSSProperties
                        }
                      >
                        {"Background"}
                      </p>
                      <p
                        data-node-id={"149:40621"}
                        className={
                          "[word-break:break-word] absolute figma-font-pretendard-regular leading-[normal] left-[14.22px] not-italic text-[#bdc1c2] text-[18.017px] top-[132.76px] whitespace-nowrap"
                        }
                        style={
                          {
                            wordBreak: "break-word",
                            position: "absolute",
                            fontFamily: "Pretendard, sans-serif",
                            fontWeight: "400",
                            lineHeight: "normal",
                            left: "14.22px",
                            fontStyle: "normal",
                            color: "#bdc1c2",
                            fontSize: "18.017px",
                            top: "132.76px",
                            whiteSpace: "nowrap",
                          } as CSSProperties
                        }
                      >
                        {"#111111"}
                      </p>
                    </div>
                    <div
                      data-node-id={"149:40622"}
                      data-name={"카드·패널"}
                      className={
                        "absolute left-[840.18px] size-[174.485px] top-[64.48px]"
                      }
                      style={
                        {
                          position: "absolute",
                          left: "840.18px",
                          width: "174.485px",
                          height: "174.485px",
                          top: "64.48px",
                        } as CSSProperties
                      }
                    >
                      <div
                        data-node-id={"149:40623"}
                        data-name={"견본 테두리"}
                        className={
                          "absolute bg-[#3a3d41] h-[84.397px] left-0 top-0 w-[174.485px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#3a3d41",
                            height: "84.397px",
                            left: "0",
                            top: "0",
                            width: "174.485px",
                          } as CSSProperties
                        }
                      />
                      <div
                        data-node-id={"149:40624"}
                        data-name={"Neutral/Panel"}
                        className={
                          "absolute bg-[#171717] h-[82.501px] left-[0.95px] top-[0.95px] w-[174.485px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#171717",
                            height: "82.501px",
                            left: "0.95px",
                            top: "0.95px",
                            width: "174.485px",
                          } as CSSProperties
                        }
                      />
                      <p
                        data-node-id={"149:40625"}
                        className={
                          "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[14.22px] not-italic text-[#e4e4e4] text-[20.862px] top-[94.83px] whitespace-nowrap"
                        }
                        style={
                          {
                            wordBreak: "break-word",
                            position: "absolute",
                            fontFamily: "Pretendard, sans-serif",
                            fontWeight: "700",
                            lineHeight: "normal",
                            left: "14.22px",
                            fontStyle: "normal",
                            color: "#e4e4e4",
                            fontSize: "20.862px",
                            top: "94.83px",
                            whiteSpace: "nowrap",
                          } as CSSProperties
                        }
                      >
                        {"Card·Panel"}
                      </p>
                      <p
                        data-node-id={"149:40626"}
                        className={
                          "[word-break:break-word] absolute figma-font-pretendard-regular leading-[normal] left-[14.22px] not-italic text-[#bdc1c2] text-[18.017px] top-[132.76px] whitespace-nowrap"
                        }
                        style={
                          {
                            wordBreak: "break-word",
                            position: "absolute",
                            fontFamily: "Pretendard, sans-serif",
                            fontWeight: "400",
                            lineHeight: "normal",
                            left: "14.22px",
                            fontStyle: "normal",
                            color: "#bdc1c2",
                            fontSize: "18.017px",
                            top: "132.76px",
                            whiteSpace: "nowrap",
                          } as CSSProperties
                        }
                      >
                        {"#171717"}
                      </p>
                    </div>
                    <div
                      data-node-id={"149:40627"}
                      data-name={"주요 텍스트"}
                      className={
                        "absolute left-[1044.06px] size-[174.485px] top-[64.48px]"
                      }
                      style={
                        {
                          position: "absolute",
                          left: "1044.06px",
                          width: "174.485px",
                          height: "174.485px",
                          top: "64.48px",
                        } as CSSProperties
                      }
                    >
                      <div
                        data-node-id={"149:40628"}
                        data-name={"견본 테두리"}
                        className={
                          "absolute bg-[#3a3d41] h-[84.397px] left-0 top-0 w-[175.433px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#3a3d41",
                            height: "84.397px",
                            left: "0",
                            top: "0",
                            width: "175.433px",
                          } as CSSProperties
                        }
                      />
                      <div
                        data-node-id={"149:40629"}
                        data-name={"Neutral/White"}
                        className={
                          "absolute bg-white h-[82.501px] left-[0.95px] top-[0.95px] w-[174.485px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#fff",
                            height: "82.501px",
                            left: "0.95px",
                            top: "0.95px",
                            width: "174.485px",
                          } as CSSProperties
                        }
                      />
                      <p
                        data-node-id={"149:40630"}
                        className={
                          "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[14.22px] not-italic text-[#e4e4e4] text-[20.862px] top-[94.83px] whitespace-nowrap"
                        }
                        style={
                          {
                            wordBreak: "break-word",
                            position: "absolute",
                            fontFamily: "Pretendard, sans-serif",
                            fontWeight: "700",
                            lineHeight: "normal",
                            left: "14.22px",
                            fontStyle: "normal",
                            color: "#e4e4e4",
                            fontSize: "20.862px",
                            top: "94.83px",
                            whiteSpace: "nowrap",
                          } as CSSProperties
                        }
                      >
                        {"Text"}
                      </p>
                      <p
                        data-node-id={"149:40631"}
                        className={
                          "[word-break:break-word] absolute figma-font-pretendard-regular leading-[normal] left-[14.22px] not-italic text-[#bdc1c2] text-[18.017px] top-[132.76px] whitespace-nowrap"
                        }
                        style={
                          {
                            wordBreak: "break-word",
                            position: "absolute",
                            fontFamily: "Pretendard, sans-serif",
                            fontWeight: "400",
                            lineHeight: "normal",
                            left: "14.22px",
                            fontStyle: "normal",
                            color: "#bdc1c2",
                            fontSize: "18.017px",
                            top: "132.76px",
                            whiteSpace: "nowrap",
                          } as CSSProperties
                        }
                      >
                        {"#FFFFFF"}
                      </p>
                    </div>
                    <div
                      data-node-id={"149:40632"}
                      data-name={"삭제 확인"}
                      className={
                        "absolute left-[1247.94px] size-[174.485px] top-[64.48px]"
                      }
                      style={
                        {
                          position: "absolute",
                          left: "1247.94px",
                          width: "174.485px",
                          height: "174.485px",
                          top: "64.48px",
                        } as CSSProperties
                      }
                    >
                      <div
                        data-node-id={"149:40633"}
                        data-name={"견본 테두리"}
                        className={
                          "absolute bg-[#3a3d41] h-[84.397px] left-0 top-0 w-[174.485px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#3a3d41",
                            height: "84.397px",
                            left: "0",
                            top: "0",
                            width: "174.485px",
                          } as CSSProperties
                        }
                      />
                      <div
                        data-node-id={"149:40634"}
                        data-name={"Account / Danger"}
                        className={
                          "absolute bg-[#c73c40] h-[82.501px] left-[0.95px] top-[0.95px] w-[174.485px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#c73c40",
                            height: "82.501px",
                            left: "0.95px",
                            top: "0.95px",
                            width: "174.485px",
                          } as CSSProperties
                        }
                      />
                      <p
                        data-node-id={"149:40635"}
                        className={
                          "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[14.22px] not-italic text-[#e4e4e4] text-[20.862px] top-[94.83px] whitespace-nowrap"
                        }
                        style={
                          {
                            wordBreak: "break-word",
                            position: "absolute",
                            fontFamily: "Pretendard, sans-serif",
                            fontWeight: "700",
                            lineHeight: "normal",
                            left: "14.22px",
                            fontStyle: "normal",
                            color: "#e4e4e4",
                            fontSize: "20.862px",
                            top: "94.83px",
                            whiteSpace: "nowrap",
                          } as CSSProperties
                        }
                      >
                        {"Danger"}
                      </p>
                      <p
                        data-node-id={"149:40636"}
                        className={
                          "[word-break:break-word] absolute figma-font-pretendard-regular leading-[normal] left-[14.22px] not-italic text-[#bdc1c2] text-[18.017px] top-[132.76px] whitespace-nowrap"
                        }
                        style={
                          {
                            wordBreak: "break-word",
                            position: "absolute",
                            fontFamily: "Pretendard, sans-serif",
                            fontWeight: "400",
                            lineHeight: "normal",
                            left: "14.22px",
                            fontStyle: "normal",
                            color: "#bdc1c2",
                            fontSize: "18.017px",
                            top: "132.76px",
                            whiteSpace: "nowrap",
                          } as CSSProperties
                        }
                      >
                        {"#C73C40"}
                      </p>
                    </div>
                    <p
                      data-node-id={"149:40637"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[-0.95px] not-italic text-[#aeff00] text-[26.552px] top-[18.97px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "-0.95px",
                          fontStyle: "normal",
                          color: "#aeff00",
                          fontSize: "26.552px",
                          top: "18.97px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"색상"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:40638"}
                    data-name={"타이포그래피"}
                    className={
                      "absolute h-[324.314px] left-[144px] top-[549.14px] w-[770.008px]"
                    }
                    style={
                      {
                        position: "absolute",
                        height: "324.314px",
                        left: "144px",
                        top: "549.14px",
                        width: "770.008px",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:40639"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-0 not-italic text-[#bdc1c2] text-[18.017px] top-[86.29px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "0",
                          fontStyle: "normal",
                          color: "#bdc1c2",
                          fontSize: "18.017px",
                          top: "86.29px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"Display/44_B"}
                    </p>
                    <p
                      data-node-id={"149:40640"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[49.311px] left-[241.81px] not-italic text-[#e4e4e4] text-[41.725px] top-[77.76px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "49.311px",
                          left: "241.81px",
                          fontStyle: "normal",
                          color: "#e4e4e4",
                          fontSize: "41.725px",
                          top: "77.76px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"나만의 키보드"}
                    </p>
                    <p
                      data-node-id={"149:40641"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-regular leading-[normal] left-[595.52px] not-italic text-[#bdc1c2] text-[17.069px] top-[86.29px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          lineHeight: "normal",
                          left: "595.52px",
                          fontStyle: "normal",
                          color: "#bdc1c2",
                          fontSize: "17.069px",
                          top: "86.29px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"44 / 52 px"}
                    </p>
                    <div
                      data-node-id={"149:40642"}
                      data-name={"타이포그래피 행 구분선"}
                      className={
                        "absolute bg-[#3a3d41] h-[0.948px] left-0 top-[139.4px] w-[715.956px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#3a3d41",
                          height: "0.948px",
                          left: "0",
                          top: "139.4px",
                          width: "715.956px",
                        } as CSSProperties
                      }
                    />
                    <p
                      data-node-id={"149:40643"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-0 not-italic text-[#bdc1c2] text-[18.017px] top-[174.48px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "0",
                          fontStyle: "normal",
                          color: "#bdc1c2",
                          fontSize: "18.017px",
                          top: "174.48px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"Heading/24_B"}
                    </p>
                    <p
                      data-node-id={"149:40644"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[30.345px] left-[241.81px] not-italic text-[#e4e4e4] text-[22.759px] top-[165.95px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "30.345px",
                          left: "241.81px",
                          fontStyle: "normal",
                          color: "#e4e4e4",
                          fontSize: "22.759px",
                          top: "165.95px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"제품 탐색"}
                    </p>
                    <p
                      data-node-id={"149:40645"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-regular leading-[normal] left-[595.52px] not-italic text-[#bdc1c2] text-[17.069px] top-[174.48px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          lineHeight: "normal",
                          left: "595.52px",
                          fontStyle: "normal",
                          color: "#bdc1c2",
                          fontSize: "17.069px",
                          top: "174.48px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"24 / 32 px"}
                    </p>
                    <div
                      data-node-id={"149:40646"}
                      data-name={"타이포그래피 행 구분선"}
                      className={
                        "absolute bg-[#3a3d41] h-[0.948px] left-0 top-[227.59px] w-[715.956px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#3a3d41",
                          height: "0.948px",
                          left: "0",
                          top: "227.59px",
                          width: "715.956px",
                        } as CSSProperties
                      }
                    />
                    <p
                      data-node-id={"149:40647"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-0 not-italic text-[#bdc1c2] text-[18.017px] top-[262.68px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "0",
                          fontStyle: "normal",
                          color: "#bdc1c2",
                          fontSize: "18.017px",
                          top: "262.68px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"Body/16_R"}
                    </p>
                    <p
                      data-node-id={"149:40648"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-regular leading-[22.759px] left-[241.81px] not-italic text-[#e4e4e4] text-[15.173px] top-[254.14px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          lineHeight: "22.759px",
                          left: "241.81px",
                          fontStyle: "normal",
                          color: "#e4e4e4",
                          fontSize: "15.173px",
                          top: "254.14px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"색상과 디자인을 선택하세요."}
                    </p>
                    <p
                      data-node-id={"149:40649"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-regular leading-[normal] left-[595.52px] not-italic text-[#bdc1c2] text-[17.069px] top-[262.68px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          lineHeight: "normal",
                          left: "595.52px",
                          fontStyle: "normal",
                          color: "#bdc1c2",
                          fontSize: "17.069px",
                          top: "262.68px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"16 / 24 px"}
                    </p>
                    <div
                      data-node-id={"149:40650"}
                      data-name={"타이포그래피 행 구분선"}
                      className={
                        "absolute bg-[#3a3d41] h-[0.948px] left-0 top-[315.78px] w-[715.956px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#3a3d41",
                          height: "0.948px",
                          left: "0",
                          top: "315.78px",
                          width: "715.956px",
                        } as CSSProperties
                      }
                    />
                    <p
                      data-node-id={"149:40651"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-0 not-italic text-[26.552px] text-[color:var(--razer-tablet-text,#f4f4f4)] top-[19.91px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "0",
                          fontStyle: "normal",
                          fontSize: "26.552px",
                          color: "var(--razer-tablet-text,#f4f4f4)",
                          top: "19.91px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"Pretendard"}
                    </p>
                  </div>
                  <p
                    data-node-id={"149:40652"}
                    className={
                      "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[144px] not-italic text-[#aeff00] text-[26.552px] top-[521.64px] whitespace-nowrap"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        position: "absolute",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "700",
                        lineHeight: "normal",
                        left: "144px",
                        fontStyle: "normal",
                        color: "#aeff00",
                        fontSize: "26.552px",
                        top: "521.64px",
                        whiteSpace: "nowrap",
                      } as CSSProperties
                    }
                  >
                    {"타이포그래피"}
                  </p>
                  <div
                    data-node-id={"149:40653"}
                    data-name={"타이포그래피"}
                    className={
                      "absolute h-[324.314px] left-[952.89px] top-[549.14px] w-[786.129px]"
                    }
                    style={
                      {
                        position: "absolute",
                        height: "324.314px",
                        left: "952.89px",
                        top: "549.14px",
                        width: "786.129px",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:40654"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-0 not-italic text-[#bdc1c2] text-[18.017px] top-[86.29px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "0",
                          fontStyle: "normal",
                          color: "#bdc1c2",
                          fontSize: "18.017px",
                          top: "86.29px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"Display/80_B"}
                    </p>
                    <p
                      data-node-id={"149:40655"}
                      className={
                        "[word-break:break-word] absolute font-['Stalinist_One:Regular'] leading-[49.311px] left-[165px] not-italic text-[#e4e4e4] text-[75.863px] top-[73.02px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Stalinist, Pretendard, sans-serif",
                          fontWeight: "400",
                          lineHeight: "49.311px",
                          left: "165px",
                          fontStyle: "normal",
                          color: "#e4e4e4",
                          fontSize: "75.863px",
                          top: "73.02px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"Razer"}
                    </p>
                    <p
                      data-node-id={"149:40656"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-regular leading-[normal] left-[595.52px] not-italic text-[#bdc1c2] text-[17.069px] top-[86.29px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          lineHeight: "normal",
                          left: "595.52px",
                          fontStyle: "normal",
                          color: "#bdc1c2",
                          fontSize: "17.069px",
                          top: "86.29px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"80 / 52 px"}
                    </p>
                    <div
                      data-node-id={"149:40657"}
                      data-name={"타이포그래피 행 구분선"}
                      className={
                        "absolute bg-[#3a3d41] h-[0.948px] left-0 top-[139.4px] w-[715.956px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#3a3d41",
                          height: "0.948px",
                          left: "0",
                          top: "139.4px",
                          width: "715.956px",
                        } as CSSProperties
                      }
                    />
                    <p
                      data-node-id={"149:40658"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-0 not-italic text-[#bdc1c2] text-[18.017px] top-[174.48px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "0",
                          fontStyle: "normal",
                          color: "#bdc1c2",
                          fontSize: "18.017px",
                          top: "174.48px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"Heading/60_B"}
                    </p>
                    <p
                      data-node-id={"149:40659"}
                      className={
                        "[word-break:break-word] absolute font-['Stalinist_One:Regular'] leading-[30.345px] left-[165px] not-italic text-[#e4e4e4] text-[56.897px] top-[170.69px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Stalinist, Pretendard, sans-serif",
                          fontWeight: "400",
                          lineHeight: "30.345px",
                          left: "165px",
                          fontStyle: "normal",
                          color: "#e4e4e4",
                          fontSize: "56.897px",
                          top: "170.69px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"Razer"}
                    </p>
                    <p
                      data-node-id={"149:40660"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-regular leading-[normal] left-[595.52px] not-italic text-[#bdc1c2] text-[17.069px] top-[174.48px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          lineHeight: "normal",
                          left: "595.52px",
                          fontStyle: "normal",
                          color: "#bdc1c2",
                          fontSize: "17.069px",
                          top: "174.48px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"60 / 52 px"}
                    </p>
                    <div
                      data-node-id={"149:40661"}
                      data-name={"타이포그래피 행 구분선"}
                      className={
                        "absolute bg-[#3a3d41] h-[0.948px] left-0 top-[227.59px] w-[715.956px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#3a3d41",
                          height: "0.948px",
                          left: "0",
                          top: "227.59px",
                          width: "715.956px",
                        } as CSSProperties
                      }
                    />
                    <p
                      data-node-id={"149:40662"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-0 not-italic text-[#bdc1c2] text-[18.017px] top-[262.68px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "0",
                          fontStyle: "normal",
                          color: "#bdc1c2",
                          fontSize: "18.017px",
                          top: "262.68px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"Body/28_B"}
                    </p>
                    <p
                      data-node-id={"149:40663"}
                      className={
                        "[word-break:break-word] absolute font-['Stalinist_One:Regular'] leading-[22.759px] left-[165px] not-italic text-[#e4e4e4] text-[26.552px] top-[262.68px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Stalinist, Pretendard, sans-serif",
                          fontWeight: "400",
                          lineHeight: "22.759px",
                          left: "165px",
                          fontStyle: "normal",
                          color: "#e4e4e4",
                          fontSize: "26.552px",
                          top: "262.68px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"Razer"}
                    </p>
                    <p
                      data-node-id={"149:40664"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-regular leading-[normal] left-[595.52px] not-italic text-[#bdc1c2] text-[17.069px] top-[262.68px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          lineHeight: "normal",
                          left: "595.52px",
                          fontStyle: "normal",
                          color: "#bdc1c2",
                          fontSize: "17.069px",
                          top: "262.68px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"28 / 32 px"}
                    </p>
                    <div
                      data-node-id={"149:40665"}
                      data-name={"타이포그래피 행 구분선"}
                      className={
                        "absolute bg-[#3a3d41] h-[0.948px] left-0 top-[315.78px] w-[715.956px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#3a3d41",
                          height: "0.948px",
                          left: "0",
                          top: "315.78px",
                          width: "715.956px",
                        } as CSSProperties
                      }
                    />
                    <p
                      data-node-id={"149:40666"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-0 not-italic text-[26.552px] text-white top-[19.91px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "0",
                          fontStyle: "normal",
                          fontSize: "26.552px",
                          color: "#fff",
                          top: "19.91px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"Stalinist One"}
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

function CaseSection07() {
  return (
    <CaseBoard
      id={"razer-style-guide-layout"}
      className={"case-board synced-board"}
      aria-label={"스타일 가이드 · 간격과 반경"}
      data-board-height={"1047"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "1047",
            aspectRatio: "1920 / 1047",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "1047px" } as CSSProperties}
        >
          <div
            data-node-id={"58:16441"}
            data-name={"07 | 원본 · 21 | 스타일 가이드 · 간격과 반경"}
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
              data-node-id={"149:40844"}
              data-name={
                "Content / 07 | 원본 · 21 | 스타일 가이드 · 간격과 반경"
              }
              className={
                "bg-black h-[1047px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "#000",
                  height: "1047px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39395"}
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
                  "data-node-id": "149:39396",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#aeff00] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#aeff00",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={
                  <>
                    {
                      "CASE 01 / RAZER · RAZER UX/UI RENEWAL   /   디자인 시스템"
                    }
                  </>
                }
                titleProps={{
                  "data-node-id": "149:39399",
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
                heading={<>{"스타일 가이드 · 간격과 반경"}</>}
              />
              <div
                data-node-id={"149:40845"}
                data-name={"Razer · 디자인 시스템 / 간격·그리드·반경"}
                className={
                  "absolute bg-black h-[1047px] left-0 overflow-clip top-0 w-[1920px]"
                }
                style={
                  {
                    position: "absolute",
                    backgroundColor: "#000",
                    height: "1047px",
                    left: "0",
                    overflow: "clip",
                    top: "0",
                    width: "1920px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"192:24086"}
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
                    data-node-id={"149:40846"}
                    data-name={"02 / 데스크톱 기준선"}
                    className={
                      "-translate-x-1/2 absolute h-[192.873px] left-[calc(50%+13.91px)] overflow-clip top-[546.93px] w-[1604.182px]"
                    }
                    style={
                      {
                        translate: "-50% 0",
                        position: "absolute",
                        height: "192.873px",
                        left: "calc(50% + 13.91px)",
                        overflow: "clip",
                        top: "546.93px",
                        width: "1604.182px",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:40847"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-0 not-italic text-[#aeff00] text-[25.964px] top-0 whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "0",
                          fontStyle: "normal",
                          color: "#aeff00",
                          fontSize: "25.964px",
                          top: "0",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"데스크톱 기준선 · 1920px"}
                    </p>
                    <p
                      data-node-id={"149:40848"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-0 not-italic text-[#f3f4f4] text-[20.4px] top-[47.29px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "0",
                          fontStyle: "normal",
                          color: "#f3f4f4",
                          fontSize: "20.4px",
                          top: "47.29px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"일반 데스크톱"}
                    </p>
                    <div
                      data-node-id={"149:40849"}
                      data-name={"전체 1920px"}
                      className={
                        "absolute bg-[#383b39] h-[60.273px] left-0 top-[82.53px] w-[778.909px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#383b39",
                          height: "60.273px",
                          left: "0",
                          top: "82.53px",
                          width: "778.909px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40850"}
                      data-name={"그리드 열 1"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[48.68px] top-[82.53px] w-[47.87px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "48.68px",
                          top: "82.53px",
                          width: "47.87px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40851"}
                      data-name={"그리드 열 2"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[106.29px] top-[82.53px] w-[47.87px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "106.29px",
                          top: "82.53px",
                          width: "47.87px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40852"}
                      data-name={"그리드 열 3"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[163.9px] top-[82.53px] w-[47.87px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "163.9px",
                          top: "82.53px",
                          width: "47.87px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40853"}
                      data-name={"그리드 열 4"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[221.5px] top-[82.53px] w-[47.87px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "221.5px",
                          top: "82.53px",
                          width: "47.87px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40854"}
                      data-name={"그리드 열 5"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[279.11px] top-[82.53px] w-[47.87px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "279.11px",
                          top: "82.53px",
                          width: "47.87px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40855"}
                      data-name={"그리드 열 6"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[336.72px] top-[82.53px] w-[47.87px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "336.72px",
                          top: "82.53px",
                          width: "47.87px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40856"}
                      data-name={"그리드 열 7"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[394.32px] top-[82.53px] w-[47.87px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "394.32px",
                          top: "82.53px",
                          width: "47.87px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40857"}
                      data-name={"그리드 열 8"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[451.93px] top-[82.53px] w-[47.87px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "451.93px",
                          top: "82.53px",
                          width: "47.87px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40858"}
                      data-name={"그리드 열 9"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[509.54px] top-[82.53px] w-[47.87px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "509.54px",
                          top: "82.53px",
                          width: "47.87px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40859"}
                      data-name={"그리드 열 10"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[567.14px] top-[82.53px] w-[47.87px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "567.14px",
                          top: "82.53px",
                          width: "47.87px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40860"}
                      data-name={"그리드 열 11"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[624.75px] top-[82.53px] w-[47.87px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "624.75px",
                          top: "82.53px",
                          width: "47.87px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40861"}
                      data-name={"그리드 열 12"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[682.36px] top-[82.53px] w-[47.87px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "682.36px",
                          top: "82.53px",
                          width: "47.87px",
                        } as CSSProperties
                      }
                    />
                    <p
                      data-node-id={"149:40862"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-regular leading-[normal] left-0 not-italic text-[#bec4be] text-[17.618px] top-[158.56px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          lineHeight: "normal",
                          left: "0",
                          fontStyle: "normal",
                          color: "#bec4be",
                          fontSize: "17.618px",
                          top: "158.56px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"12열 · 거터 24px · 양쪽 120px · 콘텐츠 1680px"}
                    </p>
                    <p
                      data-node-id={"149:40863"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[834.55px] not-italic text-[#f3f4f4] text-[20.4px] top-[47.29px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "834.55px",
                          fontStyle: "normal",
                          color: "#f3f4f4",
                          fontSize: "20.4px",
                          top: "47.29px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"커뮤니티 상세"}
                    </p>
                    <div
                      data-node-id={"149:40864"}
                      data-name={"전체 1920px"}
                      className={
                        "absolute bg-[#383b39] h-[60.273px] left-[834.55px] top-[82.53px] w-[778.909px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#383b39",
                          height: "60.273px",
                          left: "834.55px",
                          top: "82.53px",
                          width: "778.909px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40865"}
                      data-name={"그리드 열 1"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[931.91px] top-[82.53px] w-[39.757px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "931.91px",
                          top: "82.53px",
                          width: "39.757px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40866"}
                      data-name={"그리드 열 2"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[981.4px] top-[82.53px] w-[39.757px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "981.4px",
                          top: "82.53px",
                          width: "39.757px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40867"}
                      data-name={"그리드 열 3"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[1030.9px] top-[82.53px] w-[39.757px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "1030.9px",
                          top: "82.53px",
                          width: "39.757px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40868"}
                      data-name={"그리드 열 4"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[1080.39px] top-[82.53px] w-[39.757px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "1080.39px",
                          top: "82.53px",
                          width: "39.757px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40869"}
                      data-name={"그리드 열 5"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[1129.88px] top-[82.53px] w-[39.757px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "1129.88px",
                          top: "82.53px",
                          width: "39.757px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40870"}
                      data-name={"그리드 열 6"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[1179.38px] top-[82.53px] w-[39.757px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "1179.38px",
                          top: "82.53px",
                          width: "39.757px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40871"}
                      data-name={"그리드 열 7"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[1228.87px] top-[82.53px] w-[39.757px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "1228.87px",
                          top: "82.53px",
                          width: "39.757px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40872"}
                      data-name={"그리드 열 8"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[1278.36px] top-[82.53px] w-[39.757px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "1278.36px",
                          top: "82.53px",
                          width: "39.757px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40873"}
                      data-name={"그리드 열 9"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[1327.85px] top-[82.53px] w-[39.757px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "1327.85px",
                          top: "82.53px",
                          width: "39.757px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40874"}
                      data-name={"그리드 열 10"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[1377.35px] top-[82.53px] w-[39.757px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "1377.35px",
                          top: "82.53px",
                          width: "39.757px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40875"}
                      data-name={"그리드 열 11"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[1426.84px] top-[82.53px] w-[39.757px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "1426.84px",
                          top: "82.53px",
                          width: "39.757px",
                        } as CSSProperties
                      }
                    />
                    <div
                      data-node-id={"149:40876"}
                      data-name={"그리드 열 12"}
                      className={
                        "absolute bg-[#aeff0047] h-[60.273px] left-[1476.33px] top-[82.53px] w-[39.757px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0047",
                          height: "60.273px",
                          left: "1476.33px",
                          top: "82.53px",
                          width: "39.757px",
                        } as CSSProperties
                      }
                    />
                    <p
                      data-node-id={"149:40877"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-regular leading-[normal] left-[834.55px] not-italic text-[#bec4be] text-[17.618px] top-[158.56px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          lineHeight: "normal",
                          left: "834.55px",
                          fontStyle: "normal",
                          color: "#bec4be",
                          fontSize: "17.618px",
                          top: "158.56px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"12열 · 거터 24px · 양쪽 240px · 콘텐츠 1440px"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:40878"}
                    data-name={"03 / 코너 반경"}
                    className={
                      "absolute h-[184.527px] left-[171.82px] overflow-clip top-[765.76px] w-[1604.182px]"
                    }
                    style={
                      {
                        position: "absolute",
                        height: "184.527px",
                        left: "171.82px",
                        overflow: "clip",
                        top: "765.76px",
                        width: "1604.182px",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:40879"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-0 not-italic text-[#aeff00] text-[25.964px] top-0 whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "0",
                          fontStyle: "normal",
                          color: "#aeff00",
                          fontSize: "25.964px",
                          top: "0",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"코너 반경"}
                    </p>
                    <div
                      data-node-id={"149:40880"}
                      data-name={"Radius/0"}
                      className={
                        "absolute bg-[#aeff0017] border-[#aeff00] border-[0.927px] border-solid h-[59.345px] left-0 top-[48.22px] w-[135.382px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0017",
                          borderColor: "#aeff00",
                          borderWidth: "0.927px",
                          borderStyle: "solid",
                          height: "59.345px",
                          left: "0",
                          top: "48.22px",
                          width: "135.382px",
                        } as CSSProperties
                      }
                    />
                    <p
                      data-node-id={"149:40881"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-0 not-italic text-[#f3f4f4] text-[19.473px] top-[122.4px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "0",
                          fontStyle: "normal",
                          color: "#f3f4f4",
                          fontSize: "19.473px",
                          top: "122.4px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"0px"}
                    </p>
                    <div
                      data-node-id={"149:40882"}
                      data-name={"Radius/4"}
                      className={
                        "absolute bg-[#aeff0017] border-[#aeff00] border-[0.927px] border-solid h-[59.345px] left-[278.18px] rounded-[3.709px] top-[48.22px] w-[135.382px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0017",
                          borderColor: "#aeff00",
                          borderWidth: "0.927px",
                          borderStyle: "solid",
                          height: "59.345px",
                          left: "278.18px",
                          borderRadius: "3.709px",
                          top: "48.22px",
                          width: "135.382px",
                        } as CSSProperties
                      }
                    />
                    <p
                      data-node-id={"149:40883"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[278.18px] not-italic text-[#f3f4f4] text-[19.473px] top-[122.4px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "278.18px",
                          fontStyle: "normal",
                          color: "#f3f4f4",
                          fontSize: "19.473px",
                          top: "122.4px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"4px"}
                    </p>
                    <div
                      data-node-id={"149:40884"}
                      data-name={"Radius/8"}
                      className={
                        "absolute bg-[#aeff0017] border-[#aeff00] border-[0.927px] border-solid h-[59.345px] left-[556.36px] rounded-[7.418px] top-[48.22px] w-[135.382px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0017",
                          borderColor: "#aeff00",
                          borderWidth: "0.927px",
                          borderStyle: "solid",
                          height: "59.345px",
                          left: "556.36px",
                          borderRadius: "7.418px",
                          top: "48.22px",
                          width: "135.382px",
                        } as CSSProperties
                      }
                    />
                    <p
                      data-node-id={"149:40885"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[556.36px] not-italic text-[#f3f4f4] text-[19.473px] top-[122.4px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "556.36px",
                          fontStyle: "normal",
                          color: "#f3f4f4",
                          fontSize: "19.473px",
                          top: "122.4px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"8px"}
                    </p>
                    <div
                      data-node-id={"149:40886"}
                      data-name={"Radius/10"}
                      className={
                        "absolute bg-[#aeff0017] border-[#aeff00] border-[0.927px] border-solid h-[59.345px] left-[834.55px] rounded-[9.273px] top-[48.22px] w-[135.382px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0017",
                          borderColor: "#aeff00",
                          borderWidth: "0.927px",
                          borderStyle: "solid",
                          height: "59.345px",
                          left: "834.55px",
                          borderRadius: "9.273px",
                          top: "48.22px",
                          width: "135.382px",
                        } as CSSProperties
                      }
                    />
                    <p
                      data-node-id={"149:40887"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[834.55px] not-italic text-[#f3f4f4] text-[19.473px] top-[122.4px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "834.55px",
                          fontStyle: "normal",
                          color: "#f3f4f4",
                          fontSize: "19.473px",
                          top: "122.4px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"10px"}
                    </p>
                    <div
                      data-node-id={"149:40888"}
                      data-name={"Radius/12"}
                      className={
                        "absolute bg-[#aeff0017] border-[#aeff00] border-[0.927px] border-solid h-[59.345px] left-[1112.73px] rounded-[11.127px] top-[48.22px] w-[135.382px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0017",
                          borderColor: "#aeff00",
                          borderWidth: "0.927px",
                          borderStyle: "solid",
                          height: "59.345px",
                          left: "1112.73px",
                          borderRadius: "11.127px",
                          top: "48.22px",
                          width: "135.382px",
                        } as CSSProperties
                      }
                    />
                    <p
                      data-node-id={"149:40889"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[1112.73px] not-italic text-[#f3f4f4] text-[19.473px] top-[122.4px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "1112.73px",
                          fontStyle: "normal",
                          color: "#f3f4f4",
                          fontSize: "19.473px",
                          top: "122.4px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"12px"}
                    </p>
                    <div
                      data-node-id={"149:40890"}
                      data-name={"Radius/999"}
                      className={
                        "absolute bg-[#aeff0017] border-[#aeff00] border-[0.927px] border-solid h-[59.345px] left-[1390.91px] rounded-[926.345px] top-[48.22px] w-[135.382px]"
                      }
                      style={
                        {
                          position: "absolute",
                          backgroundColor: "#aeff0017",
                          borderColor: "#aeff00",
                          borderWidth: "0.927px",
                          borderStyle: "solid",
                          height: "59.345px",
                          left: "1390.91px",
                          borderRadius: "926.345px",
                          top: "48.22px",
                          width: "135.382px",
                        } as CSSProperties
                      }
                    />
                    <p
                      data-node-id={"149:40891"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[1390.91px] not-italic text-[#f3f4f4] text-[19.473px] top-[122.4px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "1390.91px",
                          fontStyle: "normal",
                          color: "#f3f4f4",
                          fontSize: "19.473px",
                          top: "122.4px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"999px · 캡슐형"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:40892"}
                    data-name={"레이아웃 그리드"}
                    className={
                      "absolute h-[291.164px] left-[144px] top-[240px] w-[824.345px]"
                    }
                    style={
                      {
                        position: "absolute",
                        height: "291.164px",
                        left: "144px",
                        top: "240px",
                        width: "824.345px",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:40893"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[27.82px] not-italic text-[#aeff00] text-[25.964px] top-[20.4px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "27.82px",
                          fontStyle: "normal",
                          color: "#aeff00",
                          fontSize: "25.964px",
                          top: "20.4px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"레이아웃 그리드"}
                    </p>
                    <p
                      data-node-id={"149:40894"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-regular leading-[normal] left-[27.82px] not-italic text-[#bdc1c2] text-[19.473px] top-[57.49px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          lineHeight: "normal",
                          left: "27.82px",
                          fontStyle: "normal",
                          color: "#bdc1c2",
                          fontSize: "19.473px",
                          top: "57.49px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"커뮤니티 상세 · 1920 px 기준"}
                    </p>
                    <div
                      data-node-id={"149:40895"}
                      data-name={"12열 가이드"}
                      className={
                        "absolute h-[231.818px] left-[27.82px] top-0 w-[681.545px]"
                      }
                      style={
                        {
                          position: "absolute",
                          height: "231.818px",
                          left: "27.82px",
                          top: "0",
                          width: "681.545px",
                        } as CSSProperties
                      }
                    >
                      <div
                        data-node-id={"149:40896"}
                        data-name={"콘텐츠 그리드 배경"}
                        className={
                          "absolute bg-[#303338] h-[118.691px] left-0 top-[102.93px] w-[644.455px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#303338",
                            height: "118.691px",
                            left: "0",
                            top: "102.93px",
                            width: "644.455px",
                          } as CSSProperties
                        }
                      />
                      <div
                        data-node-id={"149:40897"}
                        data-name={"커뮤니티 상세 열 1"}
                        className={
                          "absolute bg-[#56722c] h-[118.691px] left-[78.82px] top-[102.93px] w-[32.455px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#56722c",
                            height: "118.691px",
                            left: "78.82px",
                            top: "102.93px",
                            width: "32.455px",
                          } as CSSProperties
                        }
                      />
                      <div
                        data-node-id={"149:40898"}
                        data-name={"커뮤니티 상세 열 2"}
                        className={
                          "absolute bg-[#56722c] h-[118.691px] left-[119.62px] top-[102.93px] w-[32.455px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#56722c",
                            height: "118.691px",
                            left: "119.62px",
                            top: "102.93px",
                            width: "32.455px",
                          } as CSSProperties
                        }
                      />
                      <div
                        data-node-id={"149:40899"}
                        data-name={"커뮤니티 상세 열 3"}
                        className={
                          "absolute bg-[#56722c] h-[118.691px] left-[160.42px] top-[102.93px] w-[32.455px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#56722c",
                            height: "118.691px",
                            left: "160.42px",
                            top: "102.93px",
                            width: "32.455px",
                          } as CSSProperties
                        }
                      />
                      <div
                        data-node-id={"149:40900"}
                        data-name={"커뮤니티 상세 열 4"}
                        className={
                          "absolute bg-[#56722c] h-[118.691px] left-[201.22px] top-[102.93px] w-[32.455px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#56722c",
                            height: "118.691px",
                            left: "201.22px",
                            top: "102.93px",
                            width: "32.455px",
                          } as CSSProperties
                        }
                      />
                      <div
                        data-node-id={"149:40901"}
                        data-name={"커뮤니티 상세 열 5"}
                        className={
                          "absolute bg-[#56722c] h-[118.691px] left-[242.02px] top-[102.93px] w-[32.455px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#56722c",
                            height: "118.691px",
                            left: "242.02px",
                            top: "102.93px",
                            width: "32.455px",
                          } as CSSProperties
                        }
                      />
                      <div
                        data-node-id={"149:40902"}
                        data-name={"커뮤니티 상세 열 6"}
                        className={
                          "absolute bg-[#56722c] h-[118.691px] left-[282.82px] top-[102.93px] w-[32.455px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#56722c",
                            height: "118.691px",
                            left: "282.82px",
                            top: "102.93px",
                            width: "32.455px",
                          } as CSSProperties
                        }
                      />
                      <div
                        data-node-id={"149:40903"}
                        data-name={"커뮤니티 상세 열 7"}
                        className={
                          "absolute bg-[#56722c] h-[118.691px] left-[323.62px] top-[102.93px] w-[32.455px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#56722c",
                            height: "118.691px",
                            left: "323.62px",
                            top: "102.93px",
                            width: "32.455px",
                          } as CSSProperties
                        }
                      />
                      <div
                        data-node-id={"149:40904"}
                        data-name={"커뮤니티 상세 열 8"}
                        className={
                          "absolute bg-[#56722c] h-[118.691px] left-[364.42px] top-[102.93px] w-[32.455px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#56722c",
                            height: "118.691px",
                            left: "364.42px",
                            top: "102.93px",
                            width: "32.455px",
                          } as CSSProperties
                        }
                      />
                      <div
                        data-node-id={"149:40905"}
                        data-name={"커뮤니티 상세 열 9"}
                        className={
                          "absolute bg-[#56722c] h-[118.691px] left-[405.22px] top-[102.93px] w-[32.455px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#56722c",
                            height: "118.691px",
                            left: "405.22px",
                            top: "102.93px",
                            width: "32.455px",
                          } as CSSProperties
                        }
                      />
                      <div
                        data-node-id={"149:40906"}
                        data-name={"커뮤니티 상세 열 10"}
                        className={
                          "absolute bg-[#56722c] h-[118.691px] left-[446.02px] top-[102.93px] w-[32.455px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#56722c",
                            height: "118.691px",
                            left: "446.02px",
                            top: "102.93px",
                            width: "32.455px",
                          } as CSSProperties
                        }
                      />
                      <div
                        data-node-id={"149:40907"}
                        data-name={"커뮤니티 상세 열 11"}
                        className={
                          "absolute bg-[#56722c] h-[118.691px] left-[486.82px] top-[102.93px] w-[32.455px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#56722c",
                            height: "118.691px",
                            left: "486.82px",
                            top: "102.93px",
                            width: "32.455px",
                          } as CSSProperties
                        }
                      />
                      <div
                        data-node-id={"149:40908"}
                        data-name={"커뮤니티 상세 열 12"}
                        className={
                          "absolute bg-[#56722c] h-[118.691px] left-[527.62px] top-[102.93px] w-[32.455px]"
                        }
                        style={
                          {
                            position: "absolute",
                            backgroundColor: "#56722c",
                            height: "118.691px",
                            left: "527.62px",
                            top: "102.93px",
                            width: "32.455px",
                          } as CSSProperties
                        }
                      />
                    </div>
                    <p
                      data-node-id={"149:40909"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-regular leading-[normal] left-[27.82px] not-italic text-[#bdc1c2] text-[19.473px] top-[247.58px] whitespace-pre"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          lineHeight: "normal",
                          left: "27.82px",
                          fontStyle: "normal",
                          color: "#bdc1c2",
                          fontSize: "19.473px",
                          top: "247.58px",
                          whiteSpace: "pre",
                        } as CSSProperties
                      }
                    >
                      {"12열  ·  거터 24 px  ·  좌우 여백 240 px"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:40910"}
                    data-name={"레이아웃 그리드"}
                    className={
                      "absolute h-[317.127px] left-[940.53px] top-[243.70999999999998px] w-[824.345px]"
                    }
                    style={
                      {
                        position: "absolute",
                        height: "317.127px",
                        left: "940.53px",
                        top: "243.70999999999998px",
                        width: "824.345px",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:40911"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[27.82px] not-italic text-[#aeff00] text-[25.964px] top-[20.4px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          lineHeight: "normal",
                          left: "27.82px",
                          fontStyle: "normal",
                          color: "#aeff00",
                          fontSize: "25.964px",
                          top: "20.4px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"마진 · 간격"}
                    </p>
                    <p
                      data-node-id={"149:40912"}
                      className={
                        "[word-break:break-word] absolute figma-font-pretendard-regular leading-[normal] left-[27.82px] not-italic text-[#bdc1c2] text-[19.473px] top-[57.49px] whitespace-nowrap"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          position: "absolute",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          lineHeight: "normal",
                          left: "27.82px",
                          fontStyle: "normal",
                          color: "#bdc1c2",
                          fontSize: "19.473px",
                          top: "57.49px",
                          whiteSpace: "nowrap",
                        } as CSSProperties
                      }
                    >
                      {"여백 및 간격 기준"}
                    </p>
                    <div
                      data-node-id={"149:40913"}
                      data-name={"간격 토큰 · 견본 목록"}
                      className={
                        "absolute content-stretch flex flex-col gap-[28.745px] items-start left-[27.82px] top-[103.85px] w-[766.855px]"
                      }
                      style={
                        {
                          position: "absolute",
                          alignContent: "stretch",
                          display: "flex",
                          flexDirection: "column",
                          gap: "28.745px",
                          alignItems: "flex-start",
                          left: "27.82px",
                          top: "103.85px",
                          width: "766.855px",
                        } as CSSProperties
                      }
                    >
                      <div
                        data-node-id={"149:40914"}
                        data-name={"간격 토큰 · 4–40px"}
                        className={
                          "content-stretch flex gap-[40.8px] items-center relative shrink-0 w-full"
                        }
                        style={
                          {
                            alignContent: "stretch",
                            display: "flex",
                            gap: "40.8px",
                            alignItems: "center",
                            position: "relative",
                            flexShrink: "0",
                            width: "100%",
                          } as CSSProperties
                        }
                      >
                        <div
                          data-node-id={"149:40915"}
                          data-name={"간격 4px · 견본"}
                          className={
                            "content-stretch flex gap-[7.418px] items-center justify-center relative shrink-0"
                          }
                          style={
                            {
                              alignContent: "stretch",
                              display: "flex",
                              gap: "7.418px",
                              alignItems: "center",
                              justifyContent: "center",
                              position: "relative",
                              flexShrink: "0",
                            } as CSSProperties
                          }
                        >
                          <div
                            data-node-id={"149:40916"}
                            data-name={"간격 4px · 간격 막대"}
                            className={
                              "bg-[#597229] h-[11.127px] relative shrink-0 w-[3.709px]"
                            }
                            style={
                              {
                                backgroundColor: "#597229",
                                height: "11.127px",
                                position: "relative",
                                flexShrink: "0",
                                width: "3.709px",
                              } as CSSProperties
                            }
                          />
                          <p
                            data-node-id={"149:40917"}
                            className={
                              "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bdc1c2] text-[11.127px] whitespace-nowrap"
                            }
                            style={
                              {
                                wordBreak: "break-word",
                                fontFamily: "Pretendard, sans-serif",
                                fontWeight: "400",
                                lineHeight: "normal",
                                fontStyle: "normal",
                                position: "relative",
                                flexShrink: "0",
                                color: "#bdc1c2",
                                fontSize: "11.127px",
                                whiteSpace: "nowrap",
                              } as CSSProperties
                            }
                          >
                            {"4px"}
                          </p>
                        </div>
                        <div
                          data-node-id={"149:40918"}
                          data-name={"간격 8px · 견본"}
                          className={
                            "content-stretch flex gap-[7.418px] items-center justify-center relative shrink-0"
                          }
                          style={
                            {
                              alignContent: "stretch",
                              display: "flex",
                              gap: "7.418px",
                              alignItems: "center",
                              justifyContent: "center",
                              position: "relative",
                              flexShrink: "0",
                            } as CSSProperties
                          }
                        >
                          <div
                            data-node-id={"149:40919"}
                            data-name={"간격 8px · 간격 막대"}
                            className={
                              "bg-[#597229] h-[11.127px] relative shrink-0 w-[7.418px]"
                            }
                            style={
                              {
                                backgroundColor: "#597229",
                                height: "11.127px",
                                position: "relative",
                                flexShrink: "0",
                                width: "7.418px",
                              } as CSSProperties
                            }
                          />
                          <p
                            data-node-id={"149:40920"}
                            className={
                              "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bdc1c2] text-[11.127px] whitespace-nowrap"
                            }
                            style={
                              {
                                wordBreak: "break-word",
                                fontFamily: "Pretendard, sans-serif",
                                fontWeight: "400",
                                lineHeight: "normal",
                                fontStyle: "normal",
                                position: "relative",
                                flexShrink: "0",
                                color: "#bdc1c2",
                                fontSize: "11.127px",
                                whiteSpace: "nowrap",
                              } as CSSProperties
                            }
                          >
                            {"8px"}
                          </p>
                        </div>
                        <div
                          data-node-id={"149:40921"}
                          data-name={"간격 12px · 견본"}
                          className={
                            "content-stretch flex gap-[7.418px] items-center justify-center relative shrink-0"
                          }
                          style={
                            {
                              alignContent: "stretch",
                              display: "flex",
                              gap: "7.418px",
                              alignItems: "center",
                              justifyContent: "center",
                              position: "relative",
                              flexShrink: "0",
                            } as CSSProperties
                          }
                        >
                          <div
                            data-node-id={"149:40922"}
                            data-name={"간격 12px · 간격 막대"}
                            className={
                              "bg-[#597229] relative shrink-0 size-[11.127px]"
                            }
                            style={
                              {
                                backgroundColor: "#597229",
                                position: "relative",
                                flexShrink: "0",
                                width: "11.127px",
                                height: "11.127px",
                              } as CSSProperties
                            }
                          />
                          <p
                            data-node-id={"149:40923"}
                            className={
                              "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bdc1c2] text-[11.127px] whitespace-nowrap"
                            }
                            style={
                              {
                                wordBreak: "break-word",
                                fontFamily: "Pretendard, sans-serif",
                                fontWeight: "400",
                                lineHeight: "normal",
                                fontStyle: "normal",
                                position: "relative",
                                flexShrink: "0",
                                color: "#bdc1c2",
                                fontSize: "11.127px",
                                whiteSpace: "nowrap",
                              } as CSSProperties
                            }
                          >
                            {"12px"}
                          </p>
                        </div>
                        <div
                          data-node-id={"149:40924"}
                          data-name={"간격 16px · 견본"}
                          className={
                            "content-stretch flex gap-[7.418px] items-center justify-center relative shrink-0"
                          }
                          style={
                            {
                              alignContent: "stretch",
                              display: "flex",
                              gap: "7.418px",
                              alignItems: "center",
                              justifyContent: "center",
                              position: "relative",
                              flexShrink: "0",
                            } as CSSProperties
                          }
                        >
                          <div
                            data-node-id={"149:40925"}
                            data-name={"간격 16px · 간격 막대"}
                            className={
                              "bg-[#597229] h-[11.127px] relative shrink-0 w-[14.836px]"
                            }
                            style={
                              {
                                backgroundColor: "#597229",
                                height: "11.127px",
                                position: "relative",
                                flexShrink: "0",
                                width: "14.836px",
                              } as CSSProperties
                            }
                          />
                          <p
                            data-node-id={"149:40926"}
                            className={
                              "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bdc1c2] text-[11.127px] whitespace-nowrap"
                            }
                            style={
                              {
                                wordBreak: "break-word",
                                fontFamily: "Pretendard, sans-serif",
                                fontWeight: "400",
                                lineHeight: "normal",
                                fontStyle: "normal",
                                position: "relative",
                                flexShrink: "0",
                                color: "#bdc1c2",
                                fontSize: "11.127px",
                                whiteSpace: "nowrap",
                              } as CSSProperties
                            }
                          >
                            {"16px"}
                          </p>
                        </div>
                        <div
                          data-node-id={"149:40927"}
                          data-name={"간격 18px · 견본"}
                          className={
                            "content-stretch flex gap-[7.418px] items-center justify-center relative shrink-0"
                          }
                          style={
                            {
                              alignContent: "stretch",
                              display: "flex",
                              gap: "7.418px",
                              alignItems: "center",
                              justifyContent: "center",
                              position: "relative",
                              flexShrink: "0",
                            } as CSSProperties
                          }
                        >
                          <div
                            data-node-id={"149:40928"}
                            data-name={"간격 18px · 간격 막대"}
                            className={
                              "bg-[#597229] h-[11.127px] relative shrink-0 w-[16.691px]"
                            }
                            style={
                              {
                                backgroundColor: "#597229",
                                height: "11.127px",
                                position: "relative",
                                flexShrink: "0",
                                width: "16.691px",
                              } as CSSProperties
                            }
                          />
                          <p
                            data-node-id={"149:40929"}
                            className={
                              "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bdc1c2] text-[11.127px] whitespace-nowrap"
                            }
                            style={
                              {
                                wordBreak: "break-word",
                                fontFamily: "Pretendard, sans-serif",
                                fontWeight: "400",
                                lineHeight: "normal",
                                fontStyle: "normal",
                                position: "relative",
                                flexShrink: "0",
                                color: "#bdc1c2",
                                fontSize: "11.127px",
                                whiteSpace: "nowrap",
                              } as CSSProperties
                            }
                          >
                            {"18px"}
                          </p>
                        </div>
                        <div
                          data-node-id={"149:40930"}
                          data-name={"간격 20px · 견본"}
                          className={
                            "content-stretch flex gap-[7.418px] items-center justify-center relative shrink-0"
                          }
                          style={
                            {
                              alignContent: "stretch",
                              display: "flex",
                              gap: "7.418px",
                              alignItems: "center",
                              justifyContent: "center",
                              position: "relative",
                              flexShrink: "0",
                            } as CSSProperties
                          }
                        >
                          <div
                            data-node-id={"149:40931"}
                            data-name={"간격 20px · 간격 막대"}
                            className={
                              "bg-[#597229] h-[11.127px] relative shrink-0 w-[18.545px]"
                            }
                            style={
                              {
                                backgroundColor: "#597229",
                                height: "11.127px",
                                position: "relative",
                                flexShrink: "0",
                                width: "18.545px",
                              } as CSSProperties
                            }
                          />
                          <p
                            data-node-id={"149:40932"}
                            className={
                              "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bdc1c2] text-[11.127px] whitespace-nowrap"
                            }
                            style={
                              {
                                wordBreak: "break-word",
                                fontFamily: "Pretendard, sans-serif",
                                fontWeight: "400",
                                lineHeight: "normal",
                                fontStyle: "normal",
                                position: "relative",
                                flexShrink: "0",
                                color: "#bdc1c2",
                                fontSize: "11.127px",
                                whiteSpace: "nowrap",
                              } as CSSProperties
                            }
                          >
                            {"20px"}
                          </p>
                        </div>
                        <div
                          data-node-id={"149:40933"}
                          data-name={"간격 24px · 견본"}
                          className={
                            "content-stretch flex gap-[7.418px] items-center justify-center relative shrink-0"
                          }
                          style={
                            {
                              alignContent: "stretch",
                              display: "flex",
                              gap: "7.418px",
                              alignItems: "center",
                              justifyContent: "center",
                              position: "relative",
                              flexShrink: "0",
                            } as CSSProperties
                          }
                        >
                          <div
                            data-node-id={"149:40934"}
                            data-name={"간격 24px · 간격 막대"}
                            className={
                              "bg-[#597229] h-[11.127px] relative shrink-0 w-[22.255px]"
                            }
                            style={
                              {
                                backgroundColor: "#597229",
                                height: "11.127px",
                                position: "relative",
                                flexShrink: "0",
                                width: "22.255px",
                              } as CSSProperties
                            }
                          />
                          <p
                            data-node-id={"149:40935"}
                            className={
                              "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bdc1c2] text-[11.127px] whitespace-nowrap"
                            }
                            style={
                              {
                                wordBreak: "break-word",
                                fontFamily: "Pretendard, sans-serif",
                                fontWeight: "400",
                                lineHeight: "normal",
                                fontStyle: "normal",
                                position: "relative",
                                flexShrink: "0",
                                color: "#bdc1c2",
                                fontSize: "11.127px",
                                whiteSpace: "nowrap",
                              } as CSSProperties
                            }
                          >
                            {"24px"}
                          </p>
                        </div>
                        <div
                          data-node-id={"149:40936"}
                          data-name={"간격 32px · 견본"}
                          className={
                            "content-stretch flex gap-[7.418px] items-center justify-center relative shrink-0"
                          }
                          style={
                            {
                              alignContent: "stretch",
                              display: "flex",
                              gap: "7.418px",
                              alignItems: "center",
                              justifyContent: "center",
                              position: "relative",
                              flexShrink: "0",
                            } as CSSProperties
                          }
                        >
                          <div
                            data-node-id={"149:40937"}
                            data-name={"간격 32px · 간격 막대"}
                            className={
                              "bg-[#597229] h-[11.127px] relative shrink-0 w-[29.673px]"
                            }
                            style={
                              {
                                backgroundColor: "#597229",
                                height: "11.127px",
                                position: "relative",
                                flexShrink: "0",
                                width: "29.673px",
                              } as CSSProperties
                            }
                          />
                          <p
                            data-node-id={"149:40938"}
                            className={
                              "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bdc1c2] text-[11.127px] whitespace-nowrap"
                            }
                            style={
                              {
                                wordBreak: "break-word",
                                fontFamily: "Pretendard, sans-serif",
                                fontWeight: "400",
                                lineHeight: "normal",
                                fontStyle: "normal",
                                position: "relative",
                                flexShrink: "0",
                                color: "#bdc1c2",
                                fontSize: "11.127px",
                                whiteSpace: "nowrap",
                              } as CSSProperties
                            }
                          >
                            {"32px"}
                          </p>
                        </div>
                        <div
                          data-node-id={"149:40939"}
                          data-name={"간격 40px · 견본"}
                          className={
                            "content-stretch flex gap-[7.418px] items-center justify-center relative shrink-0"
                          }
                          style={
                            {
                              alignContent: "stretch",
                              display: "flex",
                              gap: "7.418px",
                              alignItems: "center",
                              justifyContent: "center",
                              position: "relative",
                              flexShrink: "0",
                            } as CSSProperties
                          }
                        >
                          <div
                            data-node-id={"149:40940"}
                            data-name={"간격 40px · 간격 막대"}
                            className={
                              "bg-[#597229] h-[11.127px] relative shrink-0 w-[37.091px]"
                            }
                            style={
                              {
                                backgroundColor: "#597229",
                                height: "11.127px",
                                position: "relative",
                                flexShrink: "0",
                                width: "37.091px",
                              } as CSSProperties
                            }
                          />
                          <p
                            data-node-id={"149:40941"}
                            className={
                              "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bdc1c2] text-[11.127px] whitespace-nowrap"
                            }
                            style={
                              {
                                wordBreak: "break-word",
                                fontFamily: "Pretendard, sans-serif",
                                fontWeight: "400",
                                lineHeight: "normal",
                                fontStyle: "normal",
                                position: "relative",
                                flexShrink: "0",
                                color: "#bdc1c2",
                                fontSize: "11.127px",
                                whiteSpace: "nowrap",
                              } as CSSProperties
                            }
                          >
                            {"40px"}
                          </p>
                        </div>
                      </div>
                      <div
                        data-node-id={"149:40942"}
                        data-name={"간격 토큰 · 48–96px"}
                        className={
                          "content-stretch flex gap-[40.8px] items-center relative shrink-0"
                        }
                        style={
                          {
                            alignContent: "stretch",
                            display: "flex",
                            gap: "40.8px",
                            alignItems: "center",
                            position: "relative",
                            flexShrink: "0",
                          } as CSSProperties
                        }
                      >
                        <div
                          data-node-id={"149:40943"}
                          data-name={"간격 48px · 견본"}
                          className={
                            "content-stretch flex gap-[7.418px] items-center justify-center relative shrink-0"
                          }
                          style={
                            {
                              alignContent: "stretch",
                              display: "flex",
                              gap: "7.418px",
                              alignItems: "center",
                              justifyContent: "center",
                              position: "relative",
                              flexShrink: "0",
                            } as CSSProperties
                          }
                        >
                          <div
                            data-node-id={"149:40944"}
                            data-name={"간격 48px · 간격 막대"}
                            className={
                              "bg-[#597229] h-[11.127px] relative shrink-0 w-[44.509px]"
                            }
                            style={
                              {
                                backgroundColor: "#597229",
                                height: "11.127px",
                                position: "relative",
                                flexShrink: "0",
                                width: "44.509px",
                              } as CSSProperties
                            }
                          />
                          <p
                            data-node-id={"149:40945"}
                            className={
                              "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bdc1c2] text-[11.127px] whitespace-nowrap"
                            }
                            style={
                              {
                                wordBreak: "break-word",
                                fontFamily: "Pretendard, sans-serif",
                                fontWeight: "400",
                                lineHeight: "normal",
                                fontStyle: "normal",
                                position: "relative",
                                flexShrink: "0",
                                color: "#bdc1c2",
                                fontSize: "11.127px",
                                whiteSpace: "nowrap",
                              } as CSSProperties
                            }
                          >
                            {"48px"}
                          </p>
                        </div>
                        <div
                          data-node-id={"149:40946"}
                          data-name={"간격 64px · 견본"}
                          className={
                            "content-stretch flex gap-[7.418px] items-center justify-center relative shrink-0"
                          }
                          style={
                            {
                              alignContent: "stretch",
                              display: "flex",
                              gap: "7.418px",
                              alignItems: "center",
                              justifyContent: "center",
                              position: "relative",
                              flexShrink: "0",
                            } as CSSProperties
                          }
                        >
                          <div
                            data-node-id={"149:40947"}
                            data-name={"간격 64px · 간격 막대"}
                            className={
                              "bg-[#597229] h-[11.127px] relative shrink-0 w-[59.345px]"
                            }
                            style={
                              {
                                backgroundColor: "#597229",
                                height: "11.127px",
                                position: "relative",
                                flexShrink: "0",
                                width: "59.345px",
                              } as CSSProperties
                            }
                          />
                          <p
                            data-node-id={"149:40948"}
                            className={
                              "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bdc1c2] text-[11.127px] whitespace-nowrap"
                            }
                            style={
                              {
                                wordBreak: "break-word",
                                fontFamily: "Pretendard, sans-serif",
                                fontWeight: "400",
                                lineHeight: "normal",
                                fontStyle: "normal",
                                position: "relative",
                                flexShrink: "0",
                                color: "#bdc1c2",
                                fontSize: "11.127px",
                                whiteSpace: "nowrap",
                              } as CSSProperties
                            }
                          >
                            {"64px"}
                          </p>
                        </div>
                        <div
                          data-node-id={"149:40949"}
                          data-name={"간격 80px · 견본"}
                          className={
                            "content-stretch flex gap-[7.418px] items-center justify-center relative shrink-0"
                          }
                          style={
                            {
                              alignContent: "stretch",
                              display: "flex",
                              gap: "7.418px",
                              alignItems: "center",
                              justifyContent: "center",
                              position: "relative",
                              flexShrink: "0",
                            } as CSSProperties
                          }
                        >
                          <div
                            data-node-id={"149:40950"}
                            data-name={"간격 80px · 간격 막대"}
                            className={
                              "bg-[#597229] h-[11.127px] relative shrink-0 w-[74.182px]"
                            }
                            style={
                              {
                                backgroundColor: "#597229",
                                height: "11.127px",
                                position: "relative",
                                flexShrink: "0",
                                width: "74.182px",
                              } as CSSProperties
                            }
                          />
                          <p
                            data-node-id={"149:40951"}
                            className={
                              "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bdc1c2] text-[11.127px] whitespace-nowrap"
                            }
                            style={
                              {
                                wordBreak: "break-word",
                                fontFamily: "Pretendard, sans-serif",
                                fontWeight: "400",
                                lineHeight: "normal",
                                fontStyle: "normal",
                                position: "relative",
                                flexShrink: "0",
                                color: "#bdc1c2",
                                fontSize: "11.127px",
                                whiteSpace: "nowrap",
                              } as CSSProperties
                            }
                          >
                            {"80px"}
                          </p>
                        </div>
                        <div
                          data-node-id={"149:40952"}
                          data-name={"간격 96px · 견본"}
                          className={
                            "content-stretch flex gap-[7.418px] items-center justify-center relative shrink-0"
                          }
                          style={
                            {
                              alignContent: "stretch",
                              display: "flex",
                              gap: "7.418px",
                              alignItems: "center",
                              justifyContent: "center",
                              position: "relative",
                              flexShrink: "0",
                            } as CSSProperties
                          }
                        >
                          <div
                            data-node-id={"149:40953"}
                            data-name={"간격 96px · 간격 막대"}
                            className={
                              "bg-[#597229] h-[11.127px] relative shrink-0 w-[89.018px]"
                            }
                            style={
                              {
                                backgroundColor: "#597229",
                                height: "11.127px",
                                position: "relative",
                                flexShrink: "0",
                                width: "89.018px",
                              } as CSSProperties
                            }
                          />
                          <p
                            data-node-id={"149:40954"}
                            className={
                              "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bdc1c2] text-[11.127px] whitespace-nowrap"
                            }
                            style={
                              {
                                wordBreak: "break-word",
                                fontFamily: "Pretendard, sans-serif",
                                fontWeight: "400",
                                lineHeight: "normal",
                                fontStyle: "normal",
                                position: "relative",
                                flexShrink: "0",
                                color: "#bdc1c2",
                                fontSize: "11.127px",
                                whiteSpace: "nowrap",
                              } as CSSProperties
                            }
                          >
                            {"96px"}
                          </p>
                        </div>
                      </div>
                    </div>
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

function CaseSection08() {
  return (
    <CaseBoard
      className={"case-board synced-board"}
      aria-label={"반복 요소를 원본 중심으로 관리하고 연결을 보존"}
      data-board-height={"995"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "995",
            aspectRatio: "1920 / 995",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "995px" } as CSSProperties}
        >
          <div
            data-node-id={"58:16553"}
            data-name={"08 | Design system & handoff"}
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
              data-node-id={"149:40956"}
              data-name={"Content / 08 | Design system & handoff"}
              className={"bg-black h-[995px] relative shrink-0 w-full"}
              style={
                {
                  backgroundColor: "#000",
                  height: "995px",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39395"}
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
                  "data-node-id": "149:39396",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#aeff00] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#aeff00",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 01 / RAZER"}</>}
                titleProps={{
                  "data-node-id": "149:39399",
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
                  <>{"반복 요소를 원본 중심으로 관리하고 연결을 보존"}</>
                }
              />
              <div
                data-node-id={"149:40957"}
                data-name={"Evidence / 최종 PPT 22 · 디자인 시스템 / 컴포넌트"}
                className={
                  "absolute h-[585px] left-[144px] top-[240px] w-[1080px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "585px",
                    left: "144px",
                    top: "240px",
                    width: "1080px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:40958"}
                  data-name={"원본 이미지 / 원본 PNG / rzComp"}
                  className={"absolute h-[585px] left-[20px] top-0 w-[1040px]"}
                  style={
                    {
                      position: "absolute",
                      height: "585px",
                      left: "20px",
                      top: "0",
                      width: "1040px",
                    } as CSSProperties
                  }
                >
                  <EvidenceImage
                    alt={
                      "Razer 디자인 시스템: 반복 UI와 공통 컴포넌트의 구성 예시."
                    }
                    src={"../../assets/projects/razer/bd27e208e1124cb5.png"}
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
              <p
                data-node-id={"149:40959"}
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[24px] left-[calc(66.67%-32px)] not-italic text-[#aeff00] text-[16px] top-[250px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "calc(66.67% - 32px)",
                    fontStyle: "normal",
                    color: "#aeff00",
                    fontSize: "16px",
                    top: "250px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                {"구조"}
              </p>
              <p
                data-node-id={"149:40960"}
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[calc(66.67%-32px)] not-italic text-[20px] text-white top-[286px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "30px",
                    left: "calc(66.67% - 32px)",
                    fontStyle: "normal",
                    fontSize: "20px",
                    color: "#fff",
                    top: "286px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                {"기능/용도 기준 원본 명명, 모바일 요소 별도 구분."}
              </p>
              <p
                data-node-id={"149:40961"}
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[24px] left-[calc(66.67%-32px)] not-italic text-[#aeff00] text-[16px] top-[395px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "calc(66.67% - 32px)",
                    fontStyle: "normal",
                    color: "#aeff00",
                    fontSize: "16px",
                    top: "395px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                {"협업 기준"}
              </p>
              <p
                data-node-id={"149:40962"}
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-regular leading-[30px] left-[calc(66.67%-32px)] not-italic text-[20px] text-white top-[431px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "30px",
                    left: "calc(66.67% - 32px)",
                    fontStyle: "normal",
                    fontSize: "20px",
                    color: "#fff",
                    top: "431px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                {
                  "같은 상태가 다른 화면에서 반복될 때 공통 컴포넌트와 연결 상태를 유지."
                }
              </p>
              <p
                data-node-id={"149:40963"}
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-regular leading-[26px] left-[144px] not-italic text-[#b7b7b7] text-[18px] top-[873px] w-[1632px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "26px",
                    left: "144px",
                    fontStyle: "normal",
                    color: "#b7b7b7",
                    fontSize: "18px",
                    top: "873px",
                    width: "1632px",
                  } as CSSProperties
                }
              >
                {"기획서의 규칙을 화면·컴포넌트와 연결해 관리합니다."}
              </p>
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
      aria-label={"화면에서 확인한 결과와 남은 과제는 다르다."}
      data-board-height={"994"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "994",
            aspectRatio: "1920 / 994",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "994px" } as CSSProperties}
        >
          <div
            data-node-id={"58:16572"}
            data-name={"09 | Final design & validation"}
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
              data-node-id={"149:40991"}
              data-name={"Content / 09 | Final design & validation"}
              className={"bg-black h-[994px] relative shrink-0 w-full"}
              style={
                {
                  backgroundColor: "#000",
                  height: "994px",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39395"}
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
                  "data-node-id": "149:39396",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#aeff00] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#aeff00",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 01 / RAZER"}</>}
                titleProps={{
                  "data-node-id": "149:39399",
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
                heading={<>{"화면에서 확인한 결과와 남은 과제는 다르다."}</>}
              />
              <div
                data-node-id={"149:40992"}
                data-name={"Evidence / 실제 포차코 태블릿 최종 시안"}
                className={
                  "absolute h-[452px] left-[144px] top-[240px] w-[804px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "452px",
                    left: "144px",
                    top: "240px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:40993"}
                  data-name={"원본 이미지 / 팀 원본 캡처 / 06 포차코 태블릿"}
                  className={
                    "absolute h-[452px] left-[8.47px] top-0 w-[787.065px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "452px",
                      left: "8.47px",
                      top: "0",
                      width: "787.065px",
                    } as CSSProperties
                  }
                >
                  <EvidenceImage
                    alt={"팀 원본 캡처 / 06 포차코 태블릿"}
                    src={"../../assets/projects/razer/877ea70f1b5ddc53.png"}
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
                data-node-id={"149:40994"}
                data-name={"Evidence / 최종 PPT 25 · 챗봇 및 FAQ 접근"}
                className={
                  "absolute h-[452px] left-[calc(50%+12px)] top-[240px] w-[804px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "452px",
                    left: "calc(50% + 12px)",
                    top: "240px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:40995"}
                  data-name={"원본 이미지 / 원본 PNG / rzChat"}
                  className={
                    "absolute h-[452px] left-[0.22px] top-0 w-[803.556px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "452px",
                      left: "0.22px",
                      top: "0",
                      width: "803.556px",
                    } as CSSProperties
                  }
                >
                  <EvidenceImage
                    alt={
                      "Razer 챗봇과 FAQ: 문의 주제 선택부터 관련 도움말로 이동하는 흐름."
                    }
                    src={"../../assets/projects/razer/658259d82c53c277.png"}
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
                data-node-id={"149:40996"}
                data-name={"Point / 체험·구매 진입"}
                className={
                  "[word-break:break-word] absolute bg-[#171717] h-[158px] left-[144px] not-italic top-[740px] w-[804px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#171717",
                    height: "158px",
                    left: "144px",
                    fontStyle: "normal",
                    top: "740px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:40998"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[24px] left-[24px] text-[#aeff00] text-[16px] top-[24px] w-[756px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#aeff00",
                      fontSize: "16px",
                      top: "24px",
                      width: "756px",
                    } as CSSProperties
                  }
                >
                  {"확인됨"}
                </p>
                <p
                  data-node-id={"149:40999"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[24px] text-white top-[60px] w-[756px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      fontSize: "24px",
                      color: "#fff",
                      top: "60px",
                      width: "756px",
                    } as CSSProperties
                  }
                >
                  {"체험·구매 진입"}
                </p>
                <p
                  data-node-id={"149:41000"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#b7b7b7] text-[20px] top-[104px] w-[756px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#b7b7b7",
                      fontSize: "20px",
                      top: "104px",
                      width: "756px",
                    } as CSSProperties
                  }
                >
                  {
                    "3D 보기 전환·키 반응, 타건음 버튼 노출, 게스트 로그인 안내 및 등급 화면 확인."
                  }
                </p>
              </div>
              <div
                data-node-id={"149:41001"}
                data-name={"Point / 실제 동작·정량 성과"}
                className={
                  "[word-break:break-word] absolute bg-[#171717] h-[158px] left-[calc(50%+12px)] not-italic top-[740px] w-[804px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#171717",
                    height: "158px",
                    left: "calc(50% + 12px)",
                    fontStyle: "normal",
                    top: "740px",
                    width: "804px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:41003"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[24px] left-[24px] text-[#aeff00] text-[16px] top-[24px] w-[756px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#aeff00",
                      fontSize: "16px",
                      top: "24px",
                      width: "756px",
                    } as CSSProperties
                  }
                >
                  {"차후 검증"}
                </p>
                <p
                  data-node-id={"149:41004"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[24px] text-white top-[60px] w-[756px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      fontSize: "24px",
                      color: "#fff",
                      top: "60px",
                      width: "756px",
                    } as CSSProperties
                  }
                >
                  {"실제 동작·정량 성과"}
                </p>
                <p
                  data-node-id={"149:41005"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#b7b7b7] text-[20px] top-[104px] w-[756px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#b7b7b7",
                      fontSize: "20px",
                      top: "104px",
                      width: "756px",
                    } as CSSProperties
                  }
                >
                  {
                    "타건음 비교·선택 파츠 주문 연동·쿠폰 실제 발급 및 구매 전환율은 미확인."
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

export default function RazerPage() {
  return (
    <>
      <ProjectMain
        id={"content"}
        className={"project-page razer team-original-only"}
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
          <a href={"balenciaga.html"}>{"← BALENCIAGA"}</a>
          <a href={"coupang-play.html"}>{"Coupang Play →"}</a>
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
