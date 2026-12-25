import type { CSSProperties } from "react";
import { SiteFooter, DetailNavigation } from "../../components/layout/SiteLayout";
import { ToolStack } from "../../components/ui/Content";
import { ContributionMeter, RoleSummary } from "../../components/projects/ProjectCards";
import { CaseBoard, DesktopBoard, CaseHeading, ProjectMain } from "../../components/projects/CaseStudy";
import { EvidenceImage, ImageDialog } from "../../components/projects/Evidence";

// Figma Page master: 365:28248
function CaseCoverSection() {
  return (
    <section className={"case-cover"}>
      <div className={"container"}>
        <div className={"cover-banner coupang"}>
          <div className={"cover-brand"}>
            <p>{"SELECTED PROJECT / 2026.09.17–11.16"}</p>
            <strong>{"Coupang Play"}</strong>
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
                { src: "../../assets/icons/643fbceb2fadca70.svg", alt: "ChatGPT" },
                { src: "../../assets/icons/9baf829cccd89f89.svg", alt: "Claude" },
              ]}
            />
          </div>
          <img
            className={"cover-preview"}
            src={"../../assets/projects/coupang-play/coupang-preview.png"}
            alt={"Coupang Play 대표 시안"}
            width={"596"}
            height={"336"}
          />
        </div>
        <p className={"eyebrow case-category"}>
          {
            "\n            CASE STUDY / TEAM PROJECT / 2026.09.21 – 11.16\n          "
          }
        </p>
        <h1 className={"case-headline"}>
          {"시청에서 참여로 이어지는 OTT 경험"}
        </h1>
        <p className={"case-objective"}>
          {
            "\n            작품 정보와 회차를 통해 재생 및 참여를 연결하고, 고객센터와 정책\n            화면에서 사용자가 필요한 정보를 찾도록 설계했습니다.\n          "
          }
        </p>
        <RoleSummary
          heading={
            <>
              {
                "\n              기획 · 디자인 · 개발 / 작품 상세·회차 리뷰 · 고객센터 · 약관/정책\n              관리\n            "
              }
            </>
          }
        />
        <p className={"eyebrow"}>{"CONTRIBUTION / 자기평가"}</p>
        <div className={"contribution-grid"}>
          <aside className={"contribution-overall"}>
            <h3>{"전체 기여도"}</h3>
            <strong className={"contribution-number"}>{"50%"}</strong>
            <ContributionMeter
              className={"meter"}
              aria-hidden={"true"}
              barStyle={{ width: "50%" } as CSSProperties}
            />
            <h4>{"담당 업무"}</h4>
            <ul>
              <li>{"작품 상세·회차 리뷰 / 재생·공유"}</li>
              <li>{"스토어 / 고객센터·약관 및 정책 관리"}</li>
              <li>{"사용자 흐름·UI 설계 / 프론트엔드 구현"}</li>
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
                <p>{"OTT 리서치·참여 흐름·리뷰 규칙·FAQ/정책·검증"}</p>
              </div>
            </div>
            <div className={"role-row"}>
              <strong>{"디자인"}</strong>
              <div>
                <div className={"bar-row"}>
                  <ContributionMeter
                    className={"meter"}
                    role={"img"}
                    aria-label={"디자인 20%"}
                    barStyle={{ width: "20%" } as CSSProperties}
                  />
                  <b>{"20%"}</b>
                </div>
                <p>{"작품 상세/리뷰·영상/공유·스토어·고객센터/약관"}</p>
              </div>
            </div>
            <div className={"role-row"}>
              <strong>{"개발"}</strong>
              <div>
                <div className={"bar-row"}>
                  <ContributionMeter
                    className={"meter"}
                    role={"img"}
                    aria-label={"개발 30%"}
                    barStyle={{ width: "30%" } as CSSProperties}
                  />
                  <b>{"30%"}</b>
                </div>
                <p>{"시즌/회차·리뷰 CRUD·공유·재생/채팅·스토어/FAQ"}</p>
              </div>
            </div>
          </div>
        </div>
        <div className={"deployment"}>
          <a
            href={"https://coupangplay-ott.vercel.app/"}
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
      aria-label={"작품 정보와 회차별 참여를 한 흐름으로 보여주다."}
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
            data-node-id={"58:20288"}
            data-name={"02 | Problem & user flow"}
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
              data-node-id={"149:48525"}
              data-name={"Content / 02 | Problem & user flow"}
              className={"bg-[#192c3f] h-[1042px] relative shrink-0 w-full"}
              style={
                {
                  backgroundColor: "#192c3f",
                  height: "1042px",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39401"}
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
                  "data-node-id": "149:39402",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#6387f4] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#6387f4",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 02 / COUPANG PLAY"}</>}
                titleProps={{
                  "data-node-id": "149:39405",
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
                  <>{"작품 정보와 회차별 참여를 한 흐름으로 보여주다."}</>
                }
                leadProps={{
                  "data-node-id": "149:39406",
                  className:
                    "absolute figma-font-pretendard-regular leading-[30px] left-0 text-[#c5d7eb] text-[20px] top-[108px] w-[1632px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "30px",
                    left: "0",
                    color: "#c5d7eb",
                    fontSize: "20px",
                    top: "108px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                lead={
                  <>
                    {
                      "회차 선택, 재생 및 리뷰 접근은 이용 목적이 같아도 다른 화면에서 발생하는 사용자 과제입니다."
                    }
                  </>
                }
              />
              <div
                data-node-id={"149:48526"}
                data-name={"Evidence / 최종 발표 자료 · 통합 IA"}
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
                  data-node-id={"149:48527"}
                  data-name={"원본 이미지 / 원본 PNG / cpIA"}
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
                      "쿠팡플레이 최종 발표 자료: 통합 정보 구조 및 웹 이용 흐름."
                    }
                    src={"../../assets/projects/coupang-play/eee102306785500b.png"}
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
                data-node-id={"149:48529"}
                data-name={"Evidence / 원본 · 1화 작품 상세"}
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
                  data-node-id={"158:24139"}
                  data-name={"Portfolio / Responsive screen bezel"}
                  className={
                    "absolute border-6 border-[#3d4247] border-solid h-[452px] left-[4.89px] rounded-[10px] top-0 w-[794.222px]"
                  }
                  style={
                    {
                      position: "absolute",
                      borderWidth: "6px",
                      borderColor: "#3d4247",
                      borderStyle: "solid",
                      height: "452px",
                      left: "4.89px",
                      borderRadius: "10px",
                      top: "0",
                      width: "794.222px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:48530"}
                  data-name={"원본 이미지 / 원본 PNG / cpDetail"}
                  className={
                    "absolute h-[440px] left-[10.89px] rounded-[2px] top-[6px] w-[782.222px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "440px",
                      left: "10.89px",
                      borderRadius: "2px",
                      top: "6px",
                      width: "782.222px",
                    } as CSSProperties
                  }
                >
                  <EvidenceImage
                    alt={
                      "쿠팡플레이 작품 상세: 작품 정보 확인, 회차 선택 및 재생 진입."
                    }
                    src={"../../assets/projects/coupang-play/e600bf6f1d24e84e.png"}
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
                data-node-id={"228:24174"}
                data-name={"Point / 작품 탐색"}
                className={
                  "[word-break:break-word] absolute bg-white h-[158px] left-[144px] not-italic top-[788px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#fff",
                    height: "158px",
                    left: "144px",
                    fontStyle: "normal",
                    top: "788px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"I228:24174;228:24142"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[24px] left-[24px] text-[#305cdb] text-[16px] top-[24px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#305cdb",
                      fontSize: "16px",
                      top: "24px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"01 / 과제"}
                </p>
                <p
                  data-node-id={"I228:24174;228:24143"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[#192c3f] text-[24px] top-[60px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      color: "#192c3f",
                      fontSize: "24px",
                      top: "60px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"작품 탐색"}
                </p>
                <p
                  data-node-id={"I228:24174;228:24144"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#192c3f] text-[20px] top-[104px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#192c3f",
                      fontSize: "20px",
                      top: "104px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"내용을 이해하고 시청할 회차를 고른다."}
                </p>
              </div>
              <div
                data-node-id={"228:24178"}
                data-name={"Point / 회차 단위"}
                className={
                  "[word-break:break-word] absolute bg-white h-[158px] left-[calc(33.33%+56px)] not-italic top-[788px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#fff",
                    height: "158px",
                    left: "calc(33.33% + 56px)",
                    fontStyle: "normal",
                    top: "788px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"I228:24178;228:24142"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[24px] left-[24px] text-[#305cdb] text-[16px] top-[24px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#305cdb",
                      fontSize: "16px",
                      top: "24px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"02 / 설계"}
                </p>
                <p
                  data-node-id={"I228:24178;228:24143"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[#192c3f] text-[24px] top-[60px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      color: "#192c3f",
                      fontSize: "24px",
                      top: "60px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"회차 단위"}
                </p>
                <p
                  data-node-id={"I228:24178;228:24144"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#192c3f] text-[20px] top-[104px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#192c3f",
                      fontSize: "20px",
                      top: "104px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"회차 정보와 재생 진입, 관련 리뷰 접근 연결."}
                </p>
              </div>
              <div
                data-node-id={"228:24182"}
                data-name={"Point / 의견 남기기"}
                className={
                  "[word-break:break-word] absolute bg-white h-[158px] left-[calc(66.67%-32px)] not-italic top-[788px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#fff",
                    height: "158px",
                    left: "calc(66.67% - 32px)",
                    fontStyle: "normal",
                    top: "788px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"I228:24182;228:24142"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[24px] left-[24px] text-[#305cdb] text-[16px] top-[24px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#305cdb",
                      fontSize: "16px",
                      top: "24px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"03 / 참여"}
                </p>
                <p
                  data-node-id={"I228:24182;228:24143"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[#192c3f] text-[24px] top-[60px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      color: "#192c3f",
                      fontSize: "24px",
                      top: "60px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"의견 남기기"}
                </p>
                <p
                  data-node-id={"I228:24182;228:24144"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#192c3f] text-[20px] top-[104px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#192c3f",
                      fontSize: "20px",
                      top: "104px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"시청 맥락에서 리뷰·별점·좋아요 상태를 확인."}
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
      aria-label={"사용자 리뷰 (As-Is)"}
      data-board-height={"1117"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "1117",
            aspectRatio: "1920 / 1117",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "1117px" } as CSSProperties}
        >
          <div
            data-node-id={"58:20318"}
            data-name={"03 | 원본 · 01. As-Is"}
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
              data-node-id={"149:48585"}
              data-name={"Content / 03 | 원본 · 01. As-Is"}
              className={
                "bg-[#192c3f] h-[1117px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "#192c3f",
                  height: "1117px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39401"}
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
                  "data-node-id": "149:39402",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#6387f4] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#6387f4",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 02 / COUPANG PLAY · Review"}</>}
                titleProps={{
                  "data-node-id": "149:39405",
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
                heading={<>{"사용자 리뷰 (As-Is)"}</>}
              />
              <div
                data-node-id={"149:48594"}
                style={
                  {
                    position: "absolute",
                    left: "144px",
                    top: "240px",
                    width: "1632px",
                    height: "94px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"149:48595"}
                  style={
                    {
                      position: "absolute",
                      margin: "0",
                      left: "0",
                      top: "0px",
                      width: "1632px",
                      color: "#fff",
                      fontFamily: "Pretendard,sans-serif",
                      fontSize: "36px",
                      fontWeight: "500",
                      lineHeight: "48px",
                      textAlign: "left",
                    } as CSSProperties
                  }
                >
                  {"쿠팡플레이 리뷰에서 확인한 탐색 · 시청 불편"}
                </p>
                <p
                  data-node-id={"149:48596"}
                  style={
                    {
                      position: "absolute",
                      margin: "0",
                      left: "0",
                      top: "54px",
                      width: "1632px",
                      color: "#b8c9d9",
                      fontFamily: "Pretendard,sans-serif",
                      fontSize: "24px",
                      fontWeight: "500",
                      lineHeight: "36px",
                      textAlign: "left",
                    } as CSSProperties
                  }
                >
                  {"경기 찾기부터 이어보기까지"}
                </p>
              </div>
              <div
                data-node-id={"149:48597"}
                style={
                  {
                    position: "absolute",
                    left: "144px",
                    top: "384px",
                    width: "804px",
                    height: "560px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:48598"}
                  style={
                    {
                      position: "absolute",
                      left: "0",
                      top: "0px",
                      width: "804px",
                      height: "124px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:48599"}
                    style={
                      {
                        position: "absolute",
                        margin: "0",
                        left: "0",
                        top: "0px",
                        width: "804px",
                        color: "#59baff",
                        fontFamily: "Pretendard,sans-serif",
                        fontSize: "40px",
                        fontWeight: "700",
                        lineHeight: "52px",
                        textAlign: "left",
                      } as CSSProperties
                    }
                  >
                    {"경기 탐색"}
                  </p>
                  <p
                    data-node-id={"149:48600"}
                    style={
                      {
                        position: "absolute",
                        margin: "0",
                        left: "0",
                        top: "64px",
                        width: "804px",
                        color: "#f0f5fa",
                        fontFamily: "Pretendard,sans-serif",
                        fontSize: "28px",
                        fontWeight: "500",
                        lineHeight: "42px",
                        textAlign: "left",
                      } as CSSProperties
                    }
                  >
                    {"보고 싶은 팀이나 리그의 경기를 찾기 어려움"}
                  </p>
                </div>
                <div
                  data-node-id={"149:48601"}
                  style={
                    {
                      position: "absolute",
                      left: "0",
                      top: "176px",
                      width: "804px",
                      height: "124px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:48602"}
                    style={
                      {
                        position: "absolute",
                        margin: "0",
                        left: "0",
                        top: "0px",
                        width: "804px",
                        color: "#59baff",
                        fontFamily: "Pretendard,sans-serif",
                        fontSize: "40px",
                        fontWeight: "700",
                        lineHeight: "52px",
                        textAlign: "left",
                      } as CSSProperties
                    }
                  >
                    {"작품 분류"}
                  </p>
                  <p
                    data-node-id={"149:48603"}
                    style={
                      {
                        position: "absolute",
                        margin: "0",
                        left: "0",
                        top: "64px",
                        width: "804px",
                        color: "#f0f5fa",
                        fontFamily: "Pretendard,sans-serif",
                        fontSize: "28px",
                        fontWeight: "500",
                        lineHeight: "42px",
                        textAlign: "left",
                      } as CSSProperties
                    }
                  >
                    {"작품 분류가 뒤섞여 원하는 드라마를 고르기 어려움"}
                  </p>
                </div>
                <div
                  data-node-id={"149:48604"}
                  style={
                    {
                      position: "absolute",
                      left: "0",
                      top: "352px",
                      width: "804px",
                      height: "124px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:48605"}
                    style={
                      {
                        position: "absolute",
                        margin: "0",
                        left: "0",
                        top: "0px",
                        width: "804px",
                        color: "#59baff",
                        fontFamily: "Pretendard,sans-serif",
                        fontSize: "40px",
                        fontWeight: "700",
                        lineHeight: "52px",
                        textAlign: "left",
                      } as CSSProperties
                    }
                  >
                    {"이어보기"}
                  </p>
                  <p
                    data-node-id={"149:48606"}
                    style={
                      {
                        position: "absolute",
                        margin: "0",
                        left: "0",
                        top: "64px",
                        width: "804px",
                        color: "#f0f5fa",
                        fontFamily: "Pretendard,sans-serif",
                        fontSize: "28px",
                        fontWeight: "500",
                        lineHeight: "42px",
                        textAlign: "left",
                      } as CSSProperties
                    }
                  >
                    {"시청 기록이 남지 않아 마지막 회차를 다시 찾아야 함"}
                  </p>
                </div>
              </div>
              <div
                data-node-id={"149:48593"}
                style={
                  {
                    position: "absolute",
                    left: "984px",
                    top: "384px",
                    width: "384px",
                    height: "91.78px",
                    overflow: "hidden",
                    opacity: ".78",
                  } as CSSProperties
                }
              >
                <img
                  alt={
                    "쿠팡플레이 앱 리뷰: NFL 경기 검색, 이어보기 초기화, 다운로드 콘텐츠 자막에 관한 불편 의견."
                  }
                  src={"../../assets/projects/coupang-play/c12282c64c7de4d3.png"}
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
                data-node-id={"149:48592"}
                style={
                  {
                    position: "absolute",
                    left: "984px",
                    top: "500px",
                    width: "384px",
                    height: "75.21px",
                    overflow: "hidden",
                    opacity: ".78",
                  } as CSSProperties
                }
              >
                <img
                  alt={"쿠팡플레이 앱 리뷰: 별점 1점과 짧은 부정적 평가."}
                  src={"../../assets/projects/coupang-play/a2635631a1e7356f.png"}
                  className={
                    "absolute h-[132.69%] left-[-0.05%] max-w-none top-0 w-[100.09%]"
                  }
                  loading={"lazy"}
                  decoding={"async"}
                  style={
                    {
                      position: "absolute",
                      height: "132.69%",
                      left: "-0.05%",
                      maxWidth: "none",
                      top: "0",
                      width: "100.09%",
                    } as CSSProperties
                  }
                />
              </div>
              <div
                data-node-id={"149:48591"}
                style={
                  {
                    position: "absolute",
                    left: "984px",
                    top: "600px",
                    width: "384px",
                    height: "109.38px",
                    overflow: "hidden",
                    opacity: ".78",
                  } as CSSProperties
                }
              >
                <img
                  alt={
                    "쿠팡플레이 앱 리뷰: 이전 회원 혜택에 비해 일부 콘텐츠가 추가 구독을 요구한다는 불만."
                  }
                  src={"../../assets/projects/coupang-play/6bf96b6071f1d10d.png"}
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
                data-node-id={"149:48608"}
                style={
                  {
                    position: "absolute",
                    left: "984px",
                    top: "734px",
                    width: "384px",
                    height: "152.12px",
                    overflow: "hidden",
                    opacity: ".78",
                  } as CSSProperties
                }
              >
                <img
                  alt={
                    "OTT 서비스 선택 요인 조사: 콘텐츠 다양성 20.3%, 이용 요금 적절성 19.1%, 오리지널 콘텐츠 17.3%, 콘텐츠 재미 13.9%."
                  }
                  src={"../../assets/projects/coupang-play/0c03021efbdc6f7d.png"}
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
                data-node-id={"149:48611"}
                style={
                  {
                    position: "absolute",
                    left: "1392px",
                    top: "384px",
                    width: "384px",
                    height: "118.35px",
                    overflow: "hidden",
                    opacity: ".78",
                  } as CSSProperties
                }
              >
                <img
                  alt={
                    "쿠팡플레이 앱의 평점 및 리뷰 화면. 평점 2.8점과 별점별 분포가 표시됨."
                  }
                  src={"../../assets/projects/coupang-play/1d9934705d85ec5d.png"}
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
                data-node-id={"149:48609"}
                style={
                  {
                    position: "absolute",
                    left: "1392px",
                    top: "527px",
                    width: "384px",
                    height: "143.21px",
                    overflow: "hidden",
                    opacity: ".78",
                  } as CSSProperties
                }
              >
                <img
                  alt={
                    "OTT 업체별 종합 만족도, 5점 만점: 넷플릭스 3.75, 티빙 3.66, 쿠팡플레이 3.64, 웨이브 3.62, 디즈니플러스 3.51."
                  }
                  src={"../../assets/projects/coupang-play/71098aca88d4177c.png"}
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
                data-node-id={"149:48610"}
                style={
                  {
                    position: "absolute",
                    left: "1392px",
                    top: "694px",
                    width: "384px",
                    height: "263.24px",
                    overflow: "hidden",
                    opacity: ".78",
                  } as CSSProperties
                }
              >
                <img
                  alt={
                    "OTT 시장 경쟁 기사: 넷플릭스, 티빙, 쿠팡플레이의 이용자 규모와 경쟁 상황을 설명."
                  }
                  src={"../../assets/projects/coupang-play/a7f7b39b81b02d9e.png"}
                  className={
                    "absolute h-full left-[-0.04%] max-w-none top-0 w-[110.42%]"
                  }
                  loading={"lazy"}
                  decoding={"async"}
                  style={
                    {
                      position: "absolute",
                      height: "100%",
                      left: "-0.04%",
                      maxWidth: "none",
                      top: "0",
                      width: "110.42%",
                    } as CSSProperties
                  }
                />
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
      aria-label={"리뷰의 동작 규칙을 구체적인 구현 조건으로 전달"}
      data-board-height={"1010"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "1010",
            aspectRatio: "1920 / 1010",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "1010px" } as CSSProperties}
        >
          <div
            data-node-id={"58:20345"}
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
              data-node-id={"149:48639"}
              data-name={"Content / 04 | Planning & specification"}
              className={"bg-[#192c3f] h-[1010px] relative shrink-0 w-full"}
              style={
                {
                  backgroundColor: "#192c3f",
                  height: "1010px",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39401"}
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
                  "data-node-id": "149:39402",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#6387f4] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#6387f4",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 02 / COUPANG PLAY"}</>}
                titleProps={{
                  "data-node-id": "149:39405",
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
                  <>{"리뷰의 동작 규칙을 구체적인 구현 조건으로 전달"}</>
                }
                leadProps={{
                  "data-node-id": "149:39406",
                  className:
                    "absolute figma-font-pretendard-regular leading-[30px] left-0 text-[#c5d7eb] text-[20px] top-[108px] w-[1632px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "30px",
                    left: "0",
                    color: "#c5d7eb",
                    fontSize: "20px",
                    top: "108px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                lead={
                  <>
                    {
                      "사용자의 요구를 화면·상태·예외 조건으로 번역한 개인 작업 사례입니다."
                    }
                  </>
                }
              />
              <div
                data-node-id={"149:48640"}
                data-name={"Evidence / 회차 리뷰 펼침"}
                className={
                  "absolute h-[352px] left-[144px] top-[288px] w-[1632px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "352px",
                    left: "144px",
                    top: "288px",
                    width: "1632px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:48641"}
                  data-name={"원본 이미지 / 원본 PNG / cpEpisode"}
                  className={
                    "absolute h-[352px] left-[205.15px] top-0 w-[1221.692px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "352px",
                      left: "205.15px",
                      top: "0",
                      width: "1221.692px",
                    } as CSSProperties
                  }
                >
                  <EvidenceImage
                    alt={
                      "쿠팡플레이 회차별 리뷰를 펼쳐 평점과 의견을 확인하는 시안."
                    }
                    src={"../../assets/projects/coupang-play/94ff01d0cc394a07.png"}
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
                data-node-id={"149:48642"}
                className={
                  "[word-break:break-word] absolute block figma-font-pretendard-regular leading-[0] left-[144px] not-italic text-[#c5d7eb] text-[18px] top-[652px] w-[1632px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    display: "block",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "0",
                    left: "144px",
                    fontStyle: "normal",
                    color: "#c5d7eb",
                    fontSize: "18px",
                    top: "652px",
                    width: "1632px",
                  } as CSSProperties
                }
              >
                <p
                  className={"cursor-pointer leading-[26px]"}
                  style={{ lineHeight: "26px" } as CSSProperties}
                >
                  {"회차 리뷰 펼침"}
                </p>
              </div>
              <div
                data-node-id={"228:24186"}
                data-name={"Point / 리뷰 작성"}
                className={
                  "[word-break:break-word] absolute bg-white h-[188px] left-[144px] not-italic top-[726px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#fff",
                    height: "188px",
                    left: "144px",
                    fontStyle: "normal",
                    top: "726px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"I228:24186;228:24142"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[24px] left-[24px] text-[#305cdb] text-[16px] top-[24px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#305cdb",
                      fontSize: "16px",
                      top: "24px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"01 / 입력"}
                </p>
                <p
                  data-node-id={"I228:24186;228:24143"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[#192c3f] text-[24px] top-[60px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      color: "#192c3f",
                      fontSize: "24px",
                      top: "60px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"리뷰 작성"}
                </p>
                <p
                  data-node-id={"I228:24186;228:24144"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#192c3f] text-[20px] top-[104px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#192c3f",
                      fontSize: "20px",
                      top: "104px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {
                    "리뷰 입력 영역은 내용에 따라 커지되 최대 높이 240px 이후 내부 스크롤."
                  }
                </p>
              </div>
              <div
                data-node-id={"228:24190"}
                data-name={"Point / 별점 · 좋아요"}
                className={
                  "[word-break:break-word] absolute bg-white h-[188px] left-[calc(33.33%+56px)] not-italic top-[726px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#fff",
                    height: "188px",
                    left: "calc(33.33% + 56px)",
                    fontStyle: "normal",
                    top: "726px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"I228:24190;228:24142"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[24px] left-[24px] text-[#305cdb] text-[16px] top-[24px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#305cdb",
                      fontSize: "16px",
                      top: "24px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"02 / 상태"}
                </p>
                <p
                  data-node-id={"I228:24190;228:24143"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[#192c3f] text-[24px] top-[60px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      color: "#192c3f",
                      fontSize: "24px",
                      top: "60px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"별점 · 좋아요"}
                </p>
                <p
                  data-node-id={"I228:24190;228:24144"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#192c3f] text-[20px] top-[104px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#192c3f",
                      fontSize: "20px",
                      top: "104px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"반 점 단위 별점, 좋아요 토글, 삭제 확인 팝업을 정의."}
                </p>
              </div>
              <div
                data-node-id={"228:24194"}
                data-name={"Point / 로그인 · 미작성"}
                className={
                  "[word-break:break-word] absolute bg-white h-[188px] left-[calc(66.67%-32px)] not-italic top-[726px] w-[528px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    backgroundColor: "#fff",
                    height: "188px",
                    left: "calc(66.67% - 32px)",
                    fontStyle: "normal",
                    top: "726px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"I228:24194;228:24142"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[24px] left-[24px] text-[#305cdb] text-[16px] top-[24px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "24px",
                      left: "24px",
                      color: "#305cdb",
                      fontSize: "16px",
                      top: "24px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"03 / 예외"}
                </p>
                <p
                  data-node-id={"I228:24194;228:24143"}
                  className={
                    "absolute figma-font-pretendard-semibold leading-[32px] left-[24px] text-[#192c3f] text-[24px] top-[60px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      left: "24px",
                      color: "#192c3f",
                      fontSize: "24px",
                      top: "60px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"로그인 · 미작성"}
                </p>
                <p
                  data-node-id={"I228:24194;228:24144"}
                  className={
                    "absolute figma-font-pretendard-regular leading-[30px] left-[24px] text-[#192c3f] text-[20px] top-[104px] w-[480px]"
                  }
                  style={
                    {
                      position: "absolute",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "400",
                      lineHeight: "30px",
                      left: "24px",
                      color: "#192c3f",
                      fontSize: "20px",
                      top: "104px",
                      width: "480px",
                    } as CSSProperties
                  }
                >
                  {"로그인 필요 상태와 빈 입력의 안내/제약을 구분."}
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
      aria-label={"고객지원의 기본·응답·빈 상태를 한 흐름으로 설계"}
      data-board-height={"1141"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "1141",
            aspectRatio: "1920 / 1141",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "1141px" } as CSSProperties}
        >
          <div
            data-node-id={"58:20372"}
            data-name={"05 | CX & policy"}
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
              data-node-id={"149:48693"}
              data-name={"Content / 05 | CX & policy"}
              className={"bg-[#192c3f] h-[1141px] relative shrink-0 w-full"}
              style={
                {
                  backgroundColor: "#192c3f",
                  height: "1141px",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39401"}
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
                  "data-node-id": "149:39402",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#6387f4] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#6387f4",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 02 / COUPANG PLAY"}</>}
                titleProps={{
                  "data-node-id": "149:39405",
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
                  <>{"고객지원의 기본·응답·빈 상태를 한 흐름으로 설계"}</>
                }
                leadProps={{
                  "data-node-id": "149:39406",
                  className:
                    "absolute figma-font-pretendard-regular leading-[30px] left-0 text-[#c5d7eb] text-[20px] top-[108px] w-[1632px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "30px",
                    left: "0",
                    color: "#c5d7eb",
                    fontSize: "20px",
                    top: "108px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                lead={
                  <>
                    {
                      "개인 담당 케이스 | 답변 탐색을 돕고 검색 결과가 없을 때도 문의 경로를 유지합니다."
                    }
                  </>
                }
              />
              <div
                data-node-id={"160:28009"}
                className={
                  "absolute content-stretch flex flex-col gap-[10px] items-center left-[144px] top-[288px] w-[528px]"
                }
                style={
                  {
                    position: "absolute",
                    alignContent: "stretch",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    alignItems: "center",
                    left: "144px",
                    top: "288px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"177:24149"}
                  className={
                    "[word-break:break-word] figma-font-pretendard-semibold leading-[32px] not-italic relative shrink-0 text-[#85a4ff] text-[24px] text-center w-full"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      fontStyle: "normal",
                      position: "relative",
                      flexShrink: "0",
                      color: "#85a4ff",
                      fontSize: "24px",
                      textAlign: "center",
                      width: "100%",
                    } as CSSProperties
                  }
                >
                  {"01 · 기본"}
                </p>
                <div
                  data-node-id={"149:48694"}
                  data-name={"Evidence / 기본 · 주제별 FAQ"}
                  className={"h-[372px] relative shrink-0 w-full"}
                  style={
                    {
                      height: "372px",
                      position: "relative",
                      flexShrink: "0",
                      width: "100%",
                    } as CSSProperties
                  }
                >
                  <div
                    data-node-id={"158:24139"}
                    data-name={"Portfolio / Responsive screen bezel"}
                    className={
                      "absolute border-6 border-[#3d4247] border-solid h-[348.95px] left-[48.45px] rounded-[10px] top-[11.53px] w-[431.092px]"
                    }
                    style={
                      {
                        position: "absolute",
                        borderWidth: "6px",
                        borderColor: "#3d4247",
                        borderStyle: "solid",
                        height: "348.95px",
                        left: "48.45px",
                        borderRadius: "10px",
                        top: "11.53px",
                        width: "431.092px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:48695"}
                    data-name={"원본 이미지 / 실제 고객센터 시안 / 01 · 기본"}
                    className={
                      "absolute h-[336.95px] left-[54.45px] rounded-[2px] top-[17.53px] w-[419.092px]"
                    }
                    style={
                      {
                        position: "absolute",
                        height: "336.95px",
                        left: "54.45px",
                        borderRadius: "2px",
                        top: "17.53px",
                        width: "419.092px",
                      } as CSSProperties
                    }
                  >
                    <EvidenceImage
                      alt={"실제 고객센터 시안 / 01 · 기본"}
                      src={"../../assets/projects/coupang-play/11569339342b34f9.png"}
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
                <p
                  data-node-id={"160:28012"}
                  className={
                    "[word-break:break-word] figma-font-pretendard-semibold leading-[32px] not-italic relative shrink-0 text-[24px] text-center text-white w-full"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      fontStyle: "normal",
                      position: "relative",
                      flexShrink: "0",
                      fontSize: "24px",
                      textAlign: "center",
                      color: "#fff",
                      width: "100%",
                    } as CSSProperties
                  }
                >
                  {"검색과 주제 필터로 질문을 탐색"}
                </p>
              </div>
              <div
                data-node-id={"160:28010"}
                className={
                  "absolute content-stretch flex flex-col gap-[10px] items-center left-[calc(33.33%+56px)] top-[288px] w-[528px]"
                }
                style={
                  {
                    position: "absolute",
                    alignContent: "stretch",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    alignItems: "center",
                    left: "calc(33.33% + 56px)",
                    top: "288px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"177:24151"}
                  className={
                    "[word-break:break-word] figma-font-pretendard-semibold leading-[32px] not-italic relative shrink-0 text-[#85a4ff] text-[24px] text-center w-full"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      fontStyle: "normal",
                      position: "relative",
                      flexShrink: "0",
                      color: "#85a4ff",
                      fontSize: "24px",
                      textAlign: "center",
                      width: "100%",
                    } as CSSProperties
                  }
                >
                  {"02 · 답변 펼침"}
                </p>
                <div
                  data-node-id={"149:48697"}
                  data-name={"Evidence / 답변 펼침 · 내용 확인"}
                  className={"h-[372px] relative shrink-0 w-full"}
                  style={
                    {
                      height: "372px",
                      position: "relative",
                      flexShrink: "0",
                      width: "100%",
                    } as CSSProperties
                  }
                >
                  <div
                    data-node-id={"158:24139"}
                    data-name={"Portfolio / Responsive screen bezel"}
                    className={
                      "absolute border-6 border-[#3d4247] border-solid h-[372px] left-[48.45px] rounded-[10px] top-0 w-[431.092px]"
                    }
                    style={
                      {
                        position: "absolute",
                        borderWidth: "6px",
                        borderColor: "#3d4247",
                        borderStyle: "solid",
                        height: "372px",
                        left: "48.45px",
                        borderRadius: "10px",
                        top: "0",
                        width: "431.092px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:48698"}
                    data-name={
                      "원본 이미지 / 실제 고객센터 시안 / 02 · 답변 펼침"
                    }
                    className={
                      "absolute h-[360px] left-[54.45px] rounded-[2px] top-[6px] w-[419.092px]"
                    }
                    style={
                      {
                        position: "absolute",
                        height: "360px",
                        left: "54.45px",
                        borderRadius: "2px",
                        top: "6px",
                        width: "419.092px",
                      } as CSSProperties
                    }
                  >
                    <EvidenceImage
                      alt={"실제 고객센터 시안 / 02 · 답변 펼침"}
                      src={"../../assets/projects/coupang-play/d74c032066c1e956.png"}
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
                <p
                  data-node-id={"160:28013"}
                  className={
                    "[word-break:break-word] figma-font-pretendard-semibold leading-[32px] not-italic relative shrink-0 text-[24px] text-center text-white w-full"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      fontStyle: "normal",
                      position: "relative",
                      flexShrink: "0",
                      fontSize: "24px",
                      textAlign: "center",
                      color: "#fff",
                      width: "100%",
                    } as CSSProperties
                  }
                >
                  {"페이지 전환 없이 바로 답변 확인"}
                </p>
              </div>
              <div
                data-node-id={"160:28011"}
                className={
                  "absolute content-stretch flex flex-col gap-[10px] items-center left-[calc(66.67%-32px)] top-[288px] w-[528px]"
                }
                style={
                  {
                    position: "absolute",
                    alignContent: "stretch",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    alignItems: "center",
                    left: "calc(66.67% - 32px)",
                    top: "288px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <p
                  data-node-id={"177:24153"}
                  className={
                    "[word-break:break-word] figma-font-pretendard-semibold leading-[32px] not-italic relative shrink-0 text-[#85a4ff] text-[24px] text-center w-full"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      fontStyle: "normal",
                      position: "relative",
                      flexShrink: "0",
                      color: "#85a4ff",
                      fontSize: "24px",
                      textAlign: "center",
                      width: "100%",
                    } as CSSProperties
                  }
                >
                  {"03 · 검색 결과 없음"}
                </p>
                <div
                  data-node-id={"149:48700"}
                  data-name={"Evidence / 빈 결과 · 검색 회복"}
                  className={"h-[372px] relative shrink-0 w-full"}
                  style={
                    {
                      height: "372px",
                      position: "relative",
                      flexShrink: "0",
                      width: "100%",
                    } as CSSProperties
                  }
                >
                  <div
                    data-node-id={"158:24139"}
                    data-name={"Portfolio / Responsive screen bezel"}
                    className={
                      "absolute border-6 border-[#3d4247] border-solid h-[234.119px] left-[48.45px] rounded-[10px] top-[68.94px] w-[431.092px]"
                    }
                    style={
                      {
                        position: "absolute",
                        borderWidth: "6px",
                        borderColor: "#3d4247",
                        borderStyle: "solid",
                        height: "234.119px",
                        left: "48.45px",
                        borderRadius: "10px",
                        top: "68.94px",
                        width: "431.092px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:48701"}
                    data-name={
                      "원본 이미지 / 실제 고객센터 시안 / 03 · 검색 결과 없음"
                    }
                    className={
                      "absolute h-[222.119px] left-[54.45px] rounded-[2px] top-[74.94px] w-[419.092px]"
                    }
                    style={
                      {
                        position: "absolute",
                        height: "222.119px",
                        left: "54.45px",
                        borderRadius: "2px",
                        top: "74.94px",
                        width: "419.092px",
                      } as CSSProperties
                    }
                  >
                    <EvidenceImage
                      alt={"실제 고객센터 시안 / 03 · 검색 결과 없음"}
                      src={"../../assets/projects/coupang-play/7608085a7ed1c6b7.png"}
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
                <p
                  data-node-id={"160:28014"}
                  className={
                    "[word-break:break-word] figma-font-pretendard-semibold leading-[32px] not-italic relative shrink-0 text-[24px] text-center text-white w-full"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      fontFamily: "Pretendard, sans-serif",
                      fontWeight: "600",
                      lineHeight: "32px",
                      fontStyle: "normal",
                      position: "relative",
                      flexShrink: "0",
                      fontSize: "24px",
                      textAlign: "center",
                      color: "#fff",
                      width: "100%",
                    } as CSSProperties
                  }
                >
                  {"답이 없어도 고객센터 문의 경로 유지"}
                </p>
              </div>
              <div
                data-node-id={"160:28018"}
                className={
                  "-translate-x-1/2 absolute bg-[#00000040] content-stretch flex gap-[38px] items-center left-1/2 p-[12px] rounded-[12px] top-[831px]"
                }
                style={
                  {
                    translate: "-50% 0",
                    position: "absolute",
                    backgroundColor: "#00000040",
                    alignContent: "stretch",
                    display: "flex",
                    gap: "38px",
                    alignItems: "center",
                    left: "50%",
                    padding: "12px",
                    borderRadius: "12px",
                    top: "831px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:48703"}
                  data-name={"Evidence / 약관 팝업"}
                  className={"h-[190px] relative shrink-0 w-[250px]"}
                  style={
                    {
                      height: "190px",
                      position: "relative",
                      flexShrink: "0",
                      width: "250px",
                    } as CSSProperties
                  }
                >
                  <div
                    data-node-id={"149:48704"}
                    data-name={"원본 이미지 / 실제 약관 전문 팝업 시안"}
                    className={
                      "absolute h-[190px] left-[0.03px] top-0 w-[249.938px]"
                    }
                    style={
                      {
                        position: "absolute",
                        height: "190px",
                        left: "0.03px",
                        top: "0",
                        width: "249.938px",
                      } as CSSProperties
                    }
                  >
                    <EvidenceImage
                      alt={"실제 약관 전문 팝업 시안"}
                      src={"../../assets/projects/coupang-play/cc79fbbdeec40f89.png"}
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
                  data-node-id={"160:28016"}
                  className={
                    "[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start not-italic relative shrink-0"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      alignContent: "stretch",
                      display: "flex",
                      flexDirection: "column",
                      gap: "24px",
                      alignItems: "flex-start",
                      fontStyle: "normal",
                      position: "relative",
                      flexShrink: "0",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"177:24155"}
                    className={
                      "figma-font-pretendard-bold leading-[44px] relative shrink-0 text-[#85a4ff] text-[32px] w-full"
                    }
                    style={
                      {
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "700",
                        lineHeight: "44px",
                        position: "relative",
                        flexShrink: "0",
                        color: "#85a4ff",
                        fontSize: "32px",
                        width: "100%",
                      } as CSSProperties
                    }
                  >
                    {"정책 선택 → 요약 → 자세히 보기"}
                  </p>
                  <p
                    data-node-id={"160:28015"}
                    className={
                      "figma-font-pretendard-regular leading-[24px] relative shrink-0 text-[16px] text-white w-full"
                    }
                    style={
                      {
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        lineHeight: "24px",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "16px",
                        color: "#fff",
                        width: "100%",
                      } as CSSProperties
                    }
                  >
                    {
                      "정리되어 있지 않은 푸터 하단의 각 메뉴의 페이지를 만들어 관리합니다."
                    }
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

function CaseSection06() {
  return (
    <CaseBoard
      className={"case-board synced-board"}
      aria-label={"Design System"}
      data-board-height={"1038"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "1038",
            aspectRatio: "1920 / 1038",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "1038px" } as CSSProperties}
        >
          <div
            data-node-id={"58:20395"}
            data-name={"06 | 원본 · 01. 디자인 시스템"}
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
              data-node-id={"149:48906"}
              data-name={"Content / 06 | 원본 · 01. 디자인 시스템"}
              className={
                "bg-[#192c3f] h-[1038px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "#192c3f",
                  height: "1038px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39401"}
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
                  "data-node-id": "149:39402",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#6387f4] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#6387f4",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 02 / COUPANG PLAY"}</>}
                titleProps={{
                  "data-node-id": "149:39405",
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
                heading={<>{"Design System"}</>}
              />
              <div
                data-node-id={"149:48912"}
                className={
                  "absolute content-stretch flex gap-[19.429px] items-start left-[144px] top-[240px] w-[1632px]"
                }
                style={
                  {
                    position: "absolute",
                    alignContent: "stretch",
                    display: "flex",
                    gap: "19.429px",
                    alignItems: "flex-start",
                    left: "144px",
                    top: "240px",
                    width: "1632px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:48913"}
                  data-name={"서체 · 배지 · 모서리"}
                  className={
                    "content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[531.048px]"
                  }
                  style={
                    {
                      alignContent: "stretch",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      overflow: "clip",
                      position: "relative",
                      flexShrink: "0",
                      width: "531.048px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:48914"}
                    className={
                      "[word-break:break-word] figma-font-pretendard-medium leading-[normal] not-italic relative shrink-0 text-[24.286px] text-white w-[466.286px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "500",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "24.286px",
                        color: "#fff",
                        width: "466.286px",
                      } as CSSProperties
                    }
                  >
                    {"Typography"}
                  </p>
                  <div
                    data-node-id={"149:48915"}
                    data-name={"여백"}
                    className={"h-[23.314px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "23.314px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <p
                    data-node-id={"149:48916"}
                    className={
                      "[word-break:break-word] figma-font-pretendard-semibold leading-[normal] not-italic relative shrink-0 text-[63.143px] text-white w-[466.286px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "600",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "63.143px",
                        color: "#fff",
                        width: "466.286px",
                      } as CSSProperties
                    }
                  >
                    {"Pretendard"}
                  </p>
                  <div
                    data-node-id={"149:48917"}
                    data-name={"여백"}
                    className={"h-[9.714px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "9.714px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <p
                    data-node-id={"149:48918"}
                    className={
                      "[word-break:break-word] figma-font-pretendard-medium leading-[normal] not-italic relative shrink-0 text-[#bac8d6] text-[22.343px] w-[466.286px] whitespace-pre-wrap"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "500",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        position: "relative",
                        flexShrink: "0",
                        color: "#bac8d6",
                        fontSize: "22.343px",
                        width: "466.286px",
                        whiteSpace: "pre-wrap",
                      } as CSSProperties
                    }
                  >
                    {"Regular   Medium   SemiBold   Bold"}
                  </p>
                  <div
                    data-node-id={"149:48919"}
                    data-name={"여백"}
                    className={"h-[24.286px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "24.286px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:48920"}
                    data-name={"페이지 제목"}
                    className={
                      "[word-break:break-word] content-stretch flex gap-[15.543px] items-center leading-[normal] not-italic overflow-clip relative shrink-0"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        alignContent: "stretch",
                        display: "flex",
                        gap: "15.543px",
                        alignItems: "center",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        overflow: "clip",
                        position: "relative",
                        flexShrink: "0",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:48921"}
                      className={
                        "figma-font-pretendard-bold relative shrink-0 text-[31.086px] text-white w-[199.143px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "31.086px",
                          color: "#fff",
                          width: "199.143px",
                        } as CSSProperties
                      }
                    >
                      {"페이지 제목"}
                    </p>
                    <p
                      data-node-id={"149:48922"}
                      className={
                        "figma-font-pretendard-regular relative shrink-0 text-[#bac8d6] text-[18.457px] w-[140.857px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          position: "relative",
                          flexShrink: "0",
                          color: "#bac8d6",
                          fontSize: "18.457px",
                          width: "140.857px",
                        } as CSSProperties
                      }
                    >
                      {"32 / 40 px"}
                    </p>
                    <p
                      data-node-id={"149:48923"}
                      className={
                        "figma-font-pretendard-regular relative shrink-0 text-[#bac8d6] text-[16.514px] w-[104.914px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          position: "relative",
                          flexShrink: "0",
                          color: "#bac8d6",
                          fontSize: "16.514px",
                          width: "104.914px",
                        } as CSSProperties
                      }
                    >
                      {"Bold"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:48924"}
                    data-name={"여백"}
                    className={"h-[8.743px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "8.743px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:48925"}
                    data-name={"섹션 제목"}
                    className={
                      "[word-break:break-word] content-stretch flex gap-[15.543px] items-center leading-[normal] not-italic overflow-clip relative shrink-0"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        alignContent: "stretch",
                        display: "flex",
                        gap: "15.543px",
                        alignItems: "center",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        overflow: "clip",
                        position: "relative",
                        flexShrink: "0",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:48926"}
                      className={
                        "figma-font-pretendard-bold relative shrink-0 text-[27.2px] text-white w-[199.143px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "700",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "27.2px",
                          color: "#fff",
                          width: "199.143px",
                        } as CSSProperties
                      }
                    >
                      {"섹션 제목"}
                    </p>
                    <p
                      data-node-id={"149:48927"}
                      className={
                        "figma-font-pretendard-regular relative shrink-0 text-[#bac8d6] text-[18.457px] w-[140.857px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          position: "relative",
                          flexShrink: "0",
                          color: "#bac8d6",
                          fontSize: "18.457px",
                          width: "140.857px",
                        } as CSSProperties
                      }
                    >
                      {"28 / 36 px"}
                    </p>
                    <p
                      data-node-id={"149:48928"}
                      className={
                        "figma-font-pretendard-regular relative shrink-0 text-[#bac8d6] text-[16.514px] w-[104.914px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          position: "relative",
                          flexShrink: "0",
                          color: "#bac8d6",
                          fontSize: "16.514px",
                          width: "104.914px",
                        } as CSSProperties
                      }
                    >
                      {"Bold"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:48929"}
                    data-name={"여백"}
                    className={"h-[8.743px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "8.743px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:48930"}
                    data-name={"팝업 제목"}
                    className={
                      "[word-break:break-word] content-stretch flex gap-[15.543px] items-center leading-[normal] not-italic overflow-clip relative shrink-0"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        alignContent: "stretch",
                        display: "flex",
                        gap: "15.543px",
                        alignItems: "center",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        overflow: "clip",
                        position: "relative",
                        flexShrink: "0",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:48931"}
                      className={
                        "figma-font-pretendard-semibold relative shrink-0 text-[23.314px] text-white w-[199.143px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "23.314px",
                          color: "#fff",
                          width: "199.143px",
                        } as CSSProperties
                      }
                    >
                      {"팝업 제목"}
                    </p>
                    <p
                      data-node-id={"149:48932"}
                      className={
                        "figma-font-pretendard-regular relative shrink-0 text-[#bac8d6] text-[18.457px] w-[140.857px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          position: "relative",
                          flexShrink: "0",
                          color: "#bac8d6",
                          fontSize: "18.457px",
                          width: "140.857px",
                        } as CSSProperties
                      }
                    >
                      {"24 / 32 px"}
                    </p>
                    <p
                      data-node-id={"149:48933"}
                      className={
                        "figma-font-pretendard-regular relative shrink-0 text-[#bac8d6] text-[16.514px] w-[104.914px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          position: "relative",
                          flexShrink: "0",
                          color: "#bac8d6",
                          fontSize: "16.514px",
                          width: "104.914px",
                        } as CSSProperties
                      }
                    >
                      {"SemiBold"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:48934"}
                    data-name={"여백"}
                    className={"h-[8.743px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "8.743px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:48935"}
                    data-name={"카테고리"}
                    className={
                      "[word-break:break-word] content-stretch flex gap-[15.543px] items-center leading-[normal] not-italic overflow-clip relative shrink-0"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        alignContent: "stretch",
                        display: "flex",
                        gap: "15.543px",
                        alignItems: "center",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        overflow: "clip",
                        position: "relative",
                        flexShrink: "0",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:48936"}
                      className={
                        "figma-font-pretendard-semibold relative shrink-0 text-[19.429px] text-white w-[199.143px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "19.429px",
                          color: "#fff",
                          width: "199.143px",
                        } as CSSProperties
                      }
                    >
                      {"카테고리"}
                    </p>
                    <p
                      data-node-id={"149:48937"}
                      className={
                        "figma-font-pretendard-regular relative shrink-0 text-[#bac8d6] text-[18.457px] w-[140.857px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          position: "relative",
                          flexShrink: "0",
                          color: "#bac8d6",
                          fontSize: "18.457px",
                          width: "140.857px",
                        } as CSSProperties
                      }
                    >
                      {"20 / 28 px"}
                    </p>
                    <p
                      data-node-id={"149:48938"}
                      className={
                        "figma-font-pretendard-regular relative shrink-0 text-[#bac8d6] text-[16.514px] w-[104.914px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "400",
                          position: "relative",
                          flexShrink: "0",
                          color: "#bac8d6",
                          fontSize: "16.514px",
                          width: "104.914px",
                        } as CSSProperties
                      }
                    >
                      {"SemiBold"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:48939"}
                    data-name={"여백"}
                    className={"h-[8.743px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "8.743px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:48940"}
                    data-name={"본문"}
                    className={
                      "[word-break:break-word] content-stretch flex figma-font-pretendard-regular gap-[15.543px] items-center leading-[normal] not-italic overflow-clip relative shrink-0"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        alignContent: "stretch",
                        display: "flex",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        gap: "15.543px",
                        alignItems: "center",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        overflow: "clip",
                        position: "relative",
                        flexShrink: "0",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:48941"}
                      className={
                        "relative shrink-0 text-[15.543px] text-white w-[199.143px]"
                      }
                      style={
                        {
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "15.543px",
                          color: "#fff",
                          width: "199.143px",
                        } as CSSProperties
                      }
                    >
                      {"본문"}
                    </p>
                    <p
                      data-node-id={"149:48942"}
                      className={
                        "relative shrink-0 text-[#bac8d6] text-[18.457px] w-[140.857px]"
                      }
                      style={
                        {
                          position: "relative",
                          flexShrink: "0",
                          color: "#bac8d6",
                          fontSize: "18.457px",
                          width: "140.857px",
                        } as CSSProperties
                      }
                    >
                      {"16 / 24 px"}
                    </p>
                    <p
                      data-node-id={"149:48943"}
                      className={
                        "relative shrink-0 text-[#bac8d6] text-[16.514px] w-[104.914px]"
                      }
                      style={
                        {
                          position: "relative",
                          flexShrink: "0",
                          color: "#bac8d6",
                          fontSize: "16.514px",
                          width: "104.914px",
                        } as CSSProperties
                      }
                    >
                      {"Regular"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:48944"}
                    data-name={"여백"}
                    className={"h-[8.743px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "8.743px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:48945"}
                    data-name={"보조 정보"}
                    className={
                      "[word-break:break-word] content-stretch flex figma-font-pretendard-regular gap-[15.543px] items-center leading-[normal] not-italic overflow-clip relative shrink-0"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        alignContent: "stretch",
                        display: "flex",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "400",
                        gap: "15.543px",
                        alignItems: "center",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        overflow: "clip",
                        position: "relative",
                        flexShrink: "0",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:48946"}
                      className={
                        "relative shrink-0 text-[13.6px] text-white w-[199.143px]"
                      }
                      style={
                        {
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "13.6px",
                          color: "#fff",
                          width: "199.143px",
                        } as CSSProperties
                      }
                    >
                      {"보조 정보"}
                    </p>
                    <p
                      data-node-id={"149:48947"}
                      className={
                        "relative shrink-0 text-[#bac8d6] text-[18.457px] w-[140.857px]"
                      }
                      style={
                        {
                          position: "relative",
                          flexShrink: "0",
                          color: "#bac8d6",
                          fontSize: "18.457px",
                          width: "140.857px",
                        } as CSSProperties
                      }
                    >
                      {"14 / 20 px"}
                    </p>
                    <p
                      data-node-id={"149:48948"}
                      className={
                        "relative shrink-0 text-[#bac8d6] text-[16.514px] w-[104.914px]"
                      }
                      style={
                        {
                          position: "relative",
                          flexShrink: "0",
                          color: "#bac8d6",
                          fontSize: "16.514px",
                          width: "104.914px",
                        } as CSSProperties
                      }
                    >
                      {"Regular"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:48949"}
                    data-name={"여백"}
                    className={"h-[8.743px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "8.743px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:48950"}
                    data-name={"여백"}
                    className={"h-[24.286px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "24.286px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <p
                    data-node-id={"149:48951"}
                    className={
                      "[word-break:break-word] figma-font-pretendard-medium leading-[normal] not-italic relative shrink-0 text-[24.286px] text-white w-[466.286px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "500",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "24.286px",
                        color: "#fff",
                        width: "466.286px",
                      } as CSSProperties
                    }
                  >
                    {"Badge"}
                  </p>
                  <div
                    data-node-id={"149:48952"}
                    data-name={"여백"}
                    className={"h-[23.314px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "23.314px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:48953"}
                    data-name={"상태 배지"}
                    className={
                      "content-stretch flex gap-[9.714px] items-start overflow-clip relative shrink-0"
                    }
                    style={
                      {
                        alignContent: "stretch",
                        display: "flex",
                        gap: "9.714px",
                        alignItems: "flex-start",
                        overflow: "clip",
                        position: "relative",
                        flexShrink: "0",
                      } as CSSProperties
                    }
                  >
                    <div
                      data-node-id={"149:48954"}
                      data-name={"LIVE"}
                      className={
                        "bg-[#cd2626] content-stretch flex items-start overflow-clip px-[11.657px] py-[7.771px] relative rounded-[5.829px] shrink-0"
                      }
                      style={
                        {
                          backgroundColor: "#cd2626",
                          alignContent: "stretch",
                          display: "flex",
                          alignItems: "flex-start",
                          overflow: "clip",
                          paddingInline: "11.657px",
                          paddingBlock: "7.771px",
                          position: "relative",
                          borderRadius: "5.829px",
                          flexShrink: "0",
                        } as CSSProperties
                      }
                    >
                      <p
                        data-node-id={"149:48955"}
                        className={
                          "[word-break:break-word] figma-font-pretendard-bold leading-[normal] not-italic relative shrink-0 text-[18.457px] text-white whitespace-nowrap"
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
                            fontSize: "18.457px",
                            color: "#fff",
                            whiteSpace: "nowrap",
                          } as CSSProperties
                        }
                      >
                        {"LIVE"}
                      </p>
                    </div>
                    <div
                      data-node-id={"149:48956"}
                      data-name={"쿠팡시리즈"}
                      className={
                        "bg-[#0084ff] content-stretch flex items-start overflow-clip px-[11.657px] py-[7.771px] relative rounded-[5.829px] shrink-0"
                      }
                      style={
                        {
                          backgroundColor: "#0084ff",
                          alignContent: "stretch",
                          display: "flex",
                          alignItems: "flex-start",
                          overflow: "clip",
                          paddingInline: "11.657px",
                          paddingBlock: "7.771px",
                          position: "relative",
                          borderRadius: "5.829px",
                          flexShrink: "0",
                        } as CSSProperties
                      }
                    >
                      <p
                        data-node-id={"149:48957"}
                        className={
                          "[word-break:break-word] figma-font-pretendard-bold leading-[normal] not-italic relative shrink-0 text-[18.457px] text-[#0f1114] whitespace-nowrap"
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
                            fontSize: "18.457px",
                            color: "#0f1114",
                            whiteSpace: "nowrap",
                          } as CSSProperties
                        }
                      >
                        {"시리즈"}
                      </p>
                    </div>
                    <div
                      data-node-id={"149:48958"}
                      data-name={"개별구매"}
                      className={
                        "bg-[#ff6e00] content-stretch flex items-start overflow-clip px-[11.657px] py-[7.771px] relative rounded-[5.829px] shrink-0"
                      }
                      style={
                        {
                          backgroundColor: "#ff6e00",
                          alignContent: "stretch",
                          display: "flex",
                          alignItems: "flex-start",
                          overflow: "clip",
                          paddingInline: "11.657px",
                          paddingBlock: "7.771px",
                          position: "relative",
                          borderRadius: "5.829px",
                          flexShrink: "0",
                        } as CSSProperties
                      }
                    >
                      <p
                        data-node-id={"149:48959"}
                        className={
                          "[word-break:break-word] figma-font-pretendard-bold leading-[normal] not-italic relative shrink-0 text-[#0f1114] text-[18.457px] whitespace-nowrap"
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
                            color: "#0f1114",
                            fontSize: "18.457px",
                            whiteSpace: "nowrap",
                          } as CSSProperties
                        }
                      >
                        {"개별구매"}
                      </p>
                    </div>
                    <div
                      data-node-id={"149:48960"}
                      data-name={"구독"}
                      className={
                        "bg-black content-stretch flex items-start overflow-clip px-[11.657px] py-[7.771px] relative rounded-[5.829px] shrink-0"
                      }
                      style={
                        {
                          backgroundColor: "#000",
                          alignContent: "stretch",
                          display: "flex",
                          alignItems: "flex-start",
                          overflow: "clip",
                          paddingInline: "11.657px",
                          paddingBlock: "7.771px",
                          position: "relative",
                          borderRadius: "5.829px",
                          flexShrink: "0",
                        } as CSSProperties
                      }
                    >
                      <p
                        data-node-id={"149:48961"}
                        className={
                          "[word-break:break-word] figma-font-pretendard-bold leading-[normal] not-italic relative shrink-0 text-[18.457px] text-white whitespace-nowrap"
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
                            fontSize: "18.457px",
                            color: "#fff",
                            whiteSpace: "nowrap",
                          } as CSSProperties
                        }
                      >
                        {"신규"}
                      </p>
                    </div>
                  </div>
                  <div
                    data-node-id={"149:48962"}
                    data-name={"여백"}
                    className={"h-[32.057px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "32.057px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <p
                    data-node-id={"149:48963"}
                    className={
                      "[word-break:break-word] figma-font-pretendard-medium leading-[normal] not-italic relative shrink-0 text-[24.286px] text-white w-[466.286px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "500",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "24.286px",
                        color: "#fff",
                        width: "466.286px",
                      } as CSSProperties
                    }
                  >
                    {"Radius"}
                  </p>
                  <div
                    data-node-id={"149:48964"}
                    data-name={"여백"}
                    className={"h-[23.314px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "23.314px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:48965"}
                    data-name={"모서리 반경"}
                    className={
                      "content-stretch flex gap-[19.429px] items-start overflow-clip relative shrink-0"
                    }
                    style={
                      {
                        alignContent: "stretch",
                        display: "flex",
                        gap: "19.429px",
                        alignItems: "flex-start",
                        overflow: "clip",
                        position: "relative",
                        flexShrink: "0",
                      } as CSSProperties
                    }
                  >
                    <div
                      data-node-id={"149:48966"}
                      data-name={"4px"}
                      className={
                        "content-stretch flex flex-col gap-[8.743px] items-center overflow-clip relative shrink-0"
                      }
                      style={
                        {
                          alignContent: "stretch",
                          display: "flex",
                          flexDirection: "column",
                          gap: "8.743px",
                          alignItems: "center",
                          overflow: "clip",
                          position: "relative",
                          flexShrink: "0",
                        } as CSSProperties
                      }
                    >
                      <div
                        data-node-id={"149:48967"}
                        data-name={"반경 4px"}
                        className={
                          "border-[#bac8d6] border-[1.457px] border-solid relative rounded-[3.886px] shrink-0 size-[68px]"
                        }
                        style={
                          {
                            borderColor: "#bac8d6",
                            borderWidth: "1.457px",
                            borderStyle: "solid",
                            position: "relative",
                            borderRadius: "3.886px",
                            flexShrink: "0",
                            width: "68px",
                            height: "68px",
                          } as CSSProperties
                        }
                      />
                      <p
                        data-node-id={"149:48968"}
                        className={
                          "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bac8d6] text-[17.486px] text-center w-[68px]"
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
                            color: "#bac8d6",
                            fontSize: "17.486px",
                            textAlign: "center",
                            width: "68px",
                          } as CSSProperties
                        }
                      >
                        {"4px"}
                      </p>
                    </div>
                    <div
                      data-node-id={"149:48969"}
                      data-name={"8px"}
                      className={
                        "content-stretch flex flex-col gap-[8.743px] items-center overflow-clip relative shrink-0"
                      }
                      style={
                        {
                          alignContent: "stretch",
                          display: "flex",
                          flexDirection: "column",
                          gap: "8.743px",
                          alignItems: "center",
                          overflow: "clip",
                          position: "relative",
                          flexShrink: "0",
                        } as CSSProperties
                      }
                    >
                      <div
                        data-node-id={"149:48970"}
                        data-name={"반경 8px"}
                        className={
                          "border-[#bac8d6] border-[1.457px] border-solid relative rounded-[7.771px] shrink-0 size-[68px]"
                        }
                        style={
                          {
                            borderColor: "#bac8d6",
                            borderWidth: "1.457px",
                            borderStyle: "solid",
                            position: "relative",
                            borderRadius: "7.771px",
                            flexShrink: "0",
                            width: "68px",
                            height: "68px",
                          } as CSSProperties
                        }
                      />
                      <p
                        data-node-id={"149:48971"}
                        className={
                          "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bac8d6] text-[17.486px] text-center w-[68px]"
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
                            color: "#bac8d6",
                            fontSize: "17.486px",
                            textAlign: "center",
                            width: "68px",
                          } as CSSProperties
                        }
                      >
                        {"8px"}
                      </p>
                    </div>
                    <div
                      data-node-id={"149:48972"}
                      data-name={"12px"}
                      className={
                        "content-stretch flex flex-col gap-[8.743px] items-center overflow-clip relative shrink-0"
                      }
                      style={
                        {
                          alignContent: "stretch",
                          display: "flex",
                          flexDirection: "column",
                          gap: "8.743px",
                          alignItems: "center",
                          overflow: "clip",
                          position: "relative",
                          flexShrink: "0",
                        } as CSSProperties
                      }
                    >
                      <div
                        data-node-id={"149:48973"}
                        data-name={"반경 12px"}
                        className={
                          "border-[#bac8d6] border-[1.457px] border-solid relative rounded-[11.657px] shrink-0 size-[68px]"
                        }
                        style={
                          {
                            borderColor: "#bac8d6",
                            borderWidth: "1.457px",
                            borderStyle: "solid",
                            position: "relative",
                            borderRadius: "11.657px",
                            flexShrink: "0",
                            width: "68px",
                            height: "68px",
                          } as CSSProperties
                        }
                      />
                      <p
                        data-node-id={"149:48974"}
                        className={
                          "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bac8d6] text-[17.486px] text-center w-[68px]"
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
                            color: "#bac8d6",
                            fontSize: "17.486px",
                            textAlign: "center",
                            width: "68px",
                          } as CSSProperties
                        }
                      >
                        {"12px"}
                      </p>
                    </div>
                    <div
                      data-node-id={"149:48975"}
                      data-name={"16px"}
                      className={
                        "content-stretch flex flex-col gap-[8.743px] items-center overflow-clip relative shrink-0"
                      }
                      style={
                        {
                          alignContent: "stretch",
                          display: "flex",
                          flexDirection: "column",
                          gap: "8.743px",
                          alignItems: "center",
                          overflow: "clip",
                          position: "relative",
                          flexShrink: "0",
                        } as CSSProperties
                      }
                    >
                      <div
                        data-node-id={"149:48976"}
                        data-name={"반경 16px"}
                        className={
                          "border-[#bac8d6] border-[1.457px] border-solid relative rounded-[15.543px] shrink-0 size-[68px]"
                        }
                        style={
                          {
                            borderColor: "#bac8d6",
                            borderWidth: "1.457px",
                            borderStyle: "solid",
                            position: "relative",
                            borderRadius: "15.543px",
                            flexShrink: "0",
                            width: "68px",
                            height: "68px",
                          } as CSSProperties
                        }
                      />
                      <p
                        data-node-id={"149:48977"}
                        className={
                          "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bac8d6] text-[17.486px] text-center w-[68px]"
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
                            color: "#bac8d6",
                            fontSize: "17.486px",
                            textAlign: "center",
                            width: "68px",
                          } as CSSProperties
                        }
                      >
                        {"16px"}
                      </p>
                    </div>
                    <div
                      data-node-id={"149:48978"}
                      data-name={"20px"}
                      className={
                        "content-stretch flex flex-col gap-[8.743px] items-center overflow-clip relative shrink-0"
                      }
                      style={
                        {
                          alignContent: "stretch",
                          display: "flex",
                          flexDirection: "column",
                          gap: "8.743px",
                          alignItems: "center",
                          overflow: "clip",
                          position: "relative",
                          flexShrink: "0",
                        } as CSSProperties
                      }
                    >
                      <div
                        data-node-id={"149:48979"}
                        data-name={"반경 20px"}
                        className={
                          "border-[#bac8d6] border-[1.457px] border-solid relative rounded-[19.429px] shrink-0 size-[68px]"
                        }
                        style={
                          {
                            borderColor: "#bac8d6",
                            borderWidth: "1.457px",
                            borderStyle: "solid",
                            position: "relative",
                            borderRadius: "19.429px",
                            flexShrink: "0",
                            width: "68px",
                            height: "68px",
                          } as CSSProperties
                        }
                      />
                      <p
                        data-node-id={"149:48980"}
                        className={
                          "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bac8d6] text-[17.486px] text-center w-[68px]"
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
                            color: "#bac8d6",
                            fontSize: "17.486px",
                            textAlign: "center",
                            width: "68px",
                          } as CSSProperties
                        }
                      >
                        {"20px"}
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  data-node-id={"149:48981"}
                  data-name={"아이콘 · 로고"}
                  className={
                    "content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[531.048px]"
                  }
                  style={
                    {
                      alignContent: "stretch",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      overflow: "clip",
                      position: "relative",
                      flexShrink: "0",
                      width: "531.048px",
                    } as CSSProperties
                  }
                >
                  <div
                    data-node-id={"149:48982"}
                    className={
                      "content-stretch flex flex-col gap-[20.4px] items-start relative shrink-0"
                    }
                    style={
                      {
                        alignContent: "stretch",
                        display: "flex",
                        flexDirection: "column",
                        gap: "20.4px",
                        alignItems: "flex-start",
                        position: "relative",
                        flexShrink: "0",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:48983"}
                      className={
                        "[word-break:break-word] figma-font-pretendard-medium leading-[normal] not-italic relative shrink-0 text-[24.286px] text-white w-[354.571px]"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "500",
                          lineHeight: "normal",
                          fontStyle: "normal",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "24.286px",
                          color: "#fff",
                          width: "354.571px",
                        } as CSSProperties
                      }
                    >
                      {"Logo"}
                    </p>
                    <div
                      data-node-id={"149:48984"}
                      data-name={"쿠팡플레이 원본 로고 · 헤더"}
                      className={
                        "content-stretch flex items-start relative shrink-0"
                      }
                      style={
                        {
                          alignContent: "stretch",
                          display: "flex",
                          alignItems: "flex-start",
                          position: "relative",
                          flexShrink: "0",
                        } as CSSProperties
                      }
                    >
                      <div
                        data-node-id={"I149:48984;534:1603"}
                        data-name={"원본 로고 SVG"}
                        className={
                          "h-[45.849px] overflow-clip relative shrink-0 w-[297.257px]"
                        }
                        style={
                          {
                            height: "45.849px",
                            overflow: "clip",
                            position: "relative",
                            flexShrink: "0",
                            width: "297.257px",
                          } as CSSProperties
                        }
                      >
                        <div
                          data-node-id={"I149:48984;534:1604"}
                          data-name={"Vector"}
                          className={
                            "absolute inset-[1.94%_15.36%_22.8%_82.93%]"
                          }
                          style={
                            {
                              position: "absolute",
                              inset: "1.94% 15.36% 22.8% 82.93%",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/952ecba183aad0fb.svg"}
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
                          data-node-id={"I149:48984;534:1605"}
                          data-name={"Vector"}
                          className={
                            "absolute inset-[23.99%_45.11%_21.9%_48.58%]"
                          }
                          style={
                            {
                              position: "absolute",
                              inset: "23.99% 45.11% 21.9% 48.58%",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/4aaa6e8becc70738.svg"}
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
                          data-node-id={"I149:48984;534:1606"}
                          data-name={"Vector"}
                          className={
                            "absolute inset-[24.09%_74.68%_21.91%_19.13%]"
                          }
                          style={
                            {
                              position: "absolute",
                              inset: "24.09% 74.68% 21.91% 19.13%",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/3e7c9c89d53a3c0b.svg"}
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
                          data-node-id={"I149:48984;534:1607"}
                          data-name={"Vector"}
                          className={
                            "absolute inset-[24.11%_67.66%_21.94%_25.82%]"
                          }
                          style={
                            {
                              position: "absolute",
                              inset: "24.11% 67.66% 21.94% 25.82%",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/bf613a7b7dd4abc2.svg"}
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
                          data-node-id={"I149:48984;534:1608"}
                          data-name={"Vector"}
                          className={
                            "absolute inset-[24.14%_37.28%_22.94%_56.18%]"
                          }
                          style={
                            {
                              position: "absolute",
                              inset: "24.14% 37.28% 22.94% 56.18%",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/377dfe74ef8e334b.svg"}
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
                          data-node-id={"I149:48984;534:1609"}
                          data-name={"Vector"}
                          className={"absolute inset-[24.14%_28.79%_0_63.78%]"}
                          style={
                            {
                              position: "absolute",
                              inset: "24.14% 28.79% 0 63.78%",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/975b3c82655f88bf.svg"}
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
                          data-node-id={"I149:48984;534:1610"}
                          data-name={"Vector"}
                          className={
                            "absolute inset-[25.1%_60.04%_21.93%_33.42%]"
                          }
                          style={
                            {
                              position: "absolute",
                              inset: "25.1% 60.04% 21.93% 33.42%",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/c11f697d293cc9aa.svg"}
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
                          data-node-id={"I149:48984;534:1611"}
                          data-name={"Vector"}
                          className={
                            "absolute inset-[24.14%_52.26%_1.3%_41.21%]"
                          }
                          style={
                            {
                              position: "absolute",
                              inset: "24.14% 52.26% 1.3% 41.21%",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/fcac82b36f8a1e59.svg"}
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
                          data-node-id={"I149:48984;534:1612"}
                          data-name={"Vector"}
                          className={"absolute inset-[25.1%_0.12%_1.3%_92.57%]"}
                          style={
                            {
                              position: "absolute",
                              inset: "25.1% 0.12% 1.3% 92.57%",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/0dabb45c749d6b79.svg"}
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
                          data-node-id={"I149:48984;534:1613"}
                          data-name={"Vector"}
                          className={
                            "absolute inset-[23.99%_7.93%_21.9%_85.76%]"
                          }
                          style={
                            {
                              position: "absolute",
                              inset: "23.99% 7.93% 21.9% 85.76%",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/c1c18f6db0a9c046.svg"}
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
                          data-node-id={"I149:48984;534:1614"}
                          data-name={"Vector"}
                          className={
                            "absolute inset-[24.14%_18.19%_1.29%_75.28%]"
                          }
                          style={
                            {
                              position: "absolute",
                              inset: "24.14% 18.19% 1.29% 75.28%",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/95778be79977c1f8.svg"}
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
                          data-node-id={"I149:48984;534:1615"}
                          data-name={"Mask group"}
                          className={"absolute contents inset-[0_85.23%_0_0]"}
                          style={
                            {
                              position: "absolute",
                              display: "contents",
                              inset: "0 85.23% 0 0",
                            } as CSSProperties
                          }
                        >
                          <div
                            data-node-id={"I149:48984;534:1618"}
                            data-name={"Group"}
                            className={
                              "absolute contents inset-[-0.58%_85.14%_-0.58%_-0.09%]"
                            }
                            style={
                              {
                                position: "absolute",
                                display: "contents",
                                inset: "-0.58% 85.14% -0.58% -0.09%",
                              } as CSSProperties
                            }
                          >
                            <div
                              data-node-id={"I149:48984;534:1619"}
                              data-name={"Mask group"}
                              className={
                                "absolute contents inset-[-0.58%_85.14%_-0.58%_-0.09%]"
                              }
                              style={
                                {
                                  position: "absolute",
                                  display: "contents",
                                  inset: "-0.58% 85.14% -0.58% -0.09%",
                                } as CSSProperties
                              }
                            >
                              <div
                                data-node-id={"I149:48984;534:1622"}
                                data-name={"Group"}
                                className={
                                  "absolute contents inset-[-0.58%_85.14%_-0.58%_-0.09%]"
                                }
                                style={
                                  {
                                    position: "absolute",
                                    display: "contents",
                                    inset: "-0.58% 85.14% -0.58% -0.09%",
                                  } as CSSProperties
                                }
                              >
                                <div
                                  data-node-id={"I149:48984;534:1623"}
                                  data-name={"Mask group"}
                                  className={
                                    "absolute contents inset-[-0.58%_85.14%_-0.58%_-0.09%]"
                                  }
                                  style={
                                    {
                                      position: "absolute",
                                      display: "contents",
                                      inset: "-0.58% 85.14% -0.58% -0.09%",
                                    } as CSSProperties
                                  }
                                >
                                  <div
                                    data-node-id={"I149:48984;534:1626"}
                                    data-name={"Group"}
                                    className={
                                      "absolute contents inset-[-0.61%_85.13%_-0.73%_-0.11%]"
                                    }
                                    style={
                                      {
                                        position: "absolute",
                                        display: "contents",
                                        inset: "-0.61% 85.13% -0.73% -0.11%",
                                      } as CSSProperties
                                    }
                                  >
                                    <div
                                      data-node-id={"I149:48984;534:1627"}
                                      data-name={"Vector"}
                                      className={
                                        "absolute inset-[-0.61%_85.13%_-0.73%_-0.11%] mask-position-[0.333px_0.282px,_0.066px_0.014px,_0.066px_0.014px] mask-size-[43.9px_45.848px,_44.433px_46.383px,_44.433px_46.383px]"
                                      }
                                      style={
                                        {
                                          position: "absolute",
                                          inset: "-0.61% 85.13% -0.73% -0.11%",
                                          "--evidence-mask-positions":
                                            "0.333px 0.282px, 0.066px 0.014px, 0.066px 0.014px",
                                          maskPosition:
                                            "var(--evidence-mask-positions)",
                                          maskSize:
                                            "43.9px 45.848px, 44.433px 46.383px, 44.433px 46.383px",
                                          maskImage:
                                            'url("../../assets/projects/coupang-play/429cef85de113f7a.svg"), url("../../assets/projects/coupang-play/fbe091314967b00e.svg"), url("../../assets/projects/coupang-play/fbe091314967b00e.svg")',
                                        } as CSSProperties
                                      }
                                    >
                                      <img
                                        alt={"Vector"}
                                        height={"46"}
                                        src={"../../assets/projects/coupang-play/681db6be527395ff.png"}
                                        width={"45"}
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
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          data-node-id={"I149:48984;534:1628"}
                          data-name={"Vector"}
                          className={
                            "absolute inset-[0_85.23%_0_0] mix-blend-hard-light"
                          }
                          style={
                            {
                              position: "absolute",
                              inset: "0 85.23% 0 0",
                              mixBlendMode: "hard-light",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/05f45b93193c9d55.svg"}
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
                          data-node-id={"I149:48984;534:1629"}
                          data-name={"Vector"}
                          className={
                            "absolute inset-[0_85.23%_0_0] mix-blend-hard-light"
                          }
                          style={
                            {
                              position: "absolute",
                              inset: "0 85.23% 0 0",
                              mixBlendMode: "hard-light",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/0237d9b1b440a78f.svg"}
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
                  </div>
                  <div
                    data-node-id={"149:48985"}
                    data-name={"여백"}
                    className={"h-[23.314px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "23.314px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:48986"}
                    data-name={"여백"}
                    className={"h-[19.429px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "19.429px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:48987"}
                    data-name={"여백"}
                    className={"h-[19.429px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "19.429px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:48988"}
                    data-name={"여백"}
                    className={"h-[64.114px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "64.114px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:48989"}
                    data-name={"여백"}
                    className={"h-[23.314px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "23.314px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:48990"}
                    data-name={"여백"}
                    className={"h-[15.543px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "15.543px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:48991"}
                    className={
                      "content-stretch flex flex-col gap-[20.4px] items-start relative shrink-0"
                    }
                    style={
                      {
                        alignContent: "stretch",
                        display: "flex",
                        flexDirection: "column",
                        gap: "20.4px",
                        alignItems: "flex-start",
                        position: "relative",
                        flexShrink: "0",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:48992"}
                      className={
                        "[word-break:break-word] figma-font-pretendard-medium leading-[normal] not-italic relative shrink-0 text-[24.286px] text-white w-[354.571px]"
                      }
                      style={
                        {
                          wordBreak: "break-word",
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "500",
                          lineHeight: "normal",
                          fontStyle: "normal",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "24.286px",
                          color: "#fff",
                          width: "354.571px",
                        } as CSSProperties
                      }
                    >
                      {"Icon"}
                    </p>
                    <div
                      data-node-id={"149:48993"}
                      data-name={"아이콘 행"}
                      className={
                        "content-stretch flex gap-[7.771px] items-start overflow-clip relative shrink-0"
                      }
                      style={
                        {
                          alignContent: "stretch",
                          display: "flex",
                          gap: "7.771px",
                          alignItems: "flex-start",
                          overflow: "clip",
                          position: "relative",
                          flexShrink: "0",
                        } as CSSProperties
                      }
                    >
                      <div
                        data-node-id={"149:48994"}
                        data-name={"검색"}
                        className={
                          "content-stretch flex flex-col gap-[8.743px] items-center overflow-clip relative shrink-0"
                        }
                        style={
                          {
                            alignContent: "stretch",
                            display: "flex",
                            flexDirection: "column",
                            gap: "8.743px",
                            alignItems: "center",
                            overflow: "clip",
                            position: "relative",
                            flexShrink: "0",
                          } as CSSProperties
                        }
                      >
                        <div
                          data-node-id={"149:48995"}
                          data-name={"검색 아이콘"}
                          className={"relative shrink-0 size-[40.8px]"}
                          style={
                            {
                              position: "relative",
                              flexShrink: "0",
                              width: "40.8px",
                              height: "40.8px",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/dea787e162d27732.svg"}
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
                        <p
                          data-node-id={"149:48998"}
                          className={
                            "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bac8d6] text-[15.543px] text-center w-[81.6px]"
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
                              color: "#bac8d6",
                              fontSize: "15.543px",
                              textAlign: "center",
                              width: "81.6px",
                            } as CSSProperties
                          }
                        >
                          {"검색"}
                        </p>
                      </div>
                      <div
                        data-node-id={"149:48999"}
                        data-name={"재생"}
                        className={
                          "content-stretch flex flex-col gap-[8.743px] items-center overflow-clip relative shrink-0"
                        }
                        style={
                          {
                            alignContent: "stretch",
                            display: "flex",
                            flexDirection: "column",
                            gap: "8.743px",
                            alignItems: "center",
                            overflow: "clip",
                            position: "relative",
                            flexShrink: "0",
                          } as CSSProperties
                        }
                      >
                        <div
                          data-node-id={"149:49000"}
                          data-name={"재생 아이콘"}
                          className={"relative shrink-0 size-[40.8px]"}
                          style={
                            {
                              position: "relative",
                              flexShrink: "0",
                              width: "40.8px",
                              height: "40.8px",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/70ddbce7cf03ae3b.svg"}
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
                        <p
                          data-node-id={"149:49002"}
                          className={
                            "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bac8d6] text-[15.543px] text-center w-[81.6px]"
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
                              color: "#bac8d6",
                              fontSize: "15.543px",
                              textAlign: "center",
                              width: "81.6px",
                            } as CSSProperties
                          }
                        >
                          {"재생"}
                        </p>
                      </div>
                      <div
                        data-node-id={"149:49003"}
                        data-name={"상세 정보"}
                        className={
                          "content-stretch flex flex-col gap-[8.743px] items-center overflow-clip relative shrink-0"
                        }
                        style={
                          {
                            alignContent: "stretch",
                            display: "flex",
                            flexDirection: "column",
                            gap: "8.743px",
                            alignItems: "center",
                            overflow: "clip",
                            position: "relative",
                            flexShrink: "0",
                          } as CSSProperties
                        }
                      >
                        <div
                          data-node-id={"149:49004"}
                          data-name={"상세 정보 아이콘"}
                          className={"relative shrink-0 size-[40.8px]"}
                          style={
                            {
                              position: "relative",
                              flexShrink: "0",
                              width: "40.8px",
                              height: "40.8px",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/a4b534f12b381e86.svg"}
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
                        <p
                          data-node-id={"149:49008"}
                          className={
                            "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bac8d6] text-[15.543px] text-center w-[81.6px]"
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
                              color: "#bac8d6",
                              fontSize: "15.543px",
                              textAlign: "center",
                              width: "81.6px",
                            } as CSSProperties
                          }
                        >
                          {"상세 정보"}
                        </p>
                      </div>
                      <div
                        data-node-id={"149:49009"}
                        data-name={"좋아요"}
                        className={
                          "content-stretch flex flex-col gap-[8.743px] items-center overflow-clip relative shrink-0"
                        }
                        style={
                          {
                            alignContent: "stretch",
                            display: "flex",
                            flexDirection: "column",
                            gap: "8.743px",
                            alignItems: "center",
                            overflow: "clip",
                            position: "relative",
                            flexShrink: "0",
                          } as CSSProperties
                        }
                      >
                        <div
                          data-node-id={"149:49010"}
                          data-name={"좋아요 아이콘"}
                          className={"relative shrink-0 size-[40.8px]"}
                          style={
                            {
                              position: "relative",
                              flexShrink: "0",
                              width: "40.8px",
                              height: "40.8px",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/6dfab1745086caec.svg"}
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
                        <p
                          data-node-id={"149:49013"}
                          className={
                            "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bac8d6] text-[15.543px] text-center w-[81.6px]"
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
                              color: "#bac8d6",
                              fontSize: "15.543px",
                              textAlign: "center",
                              width: "81.6px",
                            } as CSSProperties
                          }
                        >
                          {"좋아요"}
                        </p>
                      </div>
                    </div>
                    <div
                      data-node-id={"149:49014"}
                      data-name={"아이콘 행"}
                      className={
                        "content-stretch flex gap-[7.771px] items-start overflow-clip relative shrink-0"
                      }
                      style={
                        {
                          alignContent: "stretch",
                          display: "flex",
                          gap: "7.771px",
                          alignItems: "flex-start",
                          overflow: "clip",
                          position: "relative",
                          flexShrink: "0",
                        } as CSSProperties
                      }
                    >
                      <div
                        data-node-id={"149:49015"}
                        data-name={"링크 복사"}
                        className={
                          "content-stretch flex flex-col gap-[8.743px] items-center overflow-clip relative shrink-0"
                        }
                        style={
                          {
                            alignContent: "stretch",
                            display: "flex",
                            flexDirection: "column",
                            gap: "8.743px",
                            alignItems: "center",
                            overflow: "clip",
                            position: "relative",
                            flexShrink: "0",
                          } as CSSProperties
                        }
                      >
                        <div
                          data-node-id={"149:49016"}
                          data-name={"링크 복사 아이콘"}
                          className={"relative shrink-0 size-[40.8px]"}
                          style={
                            {
                              position: "relative",
                              flexShrink: "0",
                              width: "40.8px",
                              height: "40.8px",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/fef3e0cadc794547.svg"}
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
                        <p
                          data-node-id={"149:49020"}
                          className={
                            "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bac8d6] text-[15.543px] text-center w-[81.6px]"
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
                              color: "#bac8d6",
                              fontSize: "15.543px",
                              textAlign: "center",
                              width: "81.6px",
                            } as CSSProperties
                          }
                        >
                          {"링크 복사"}
                        </p>
                      </div>
                      <div
                        data-node-id={"149:49021"}
                        data-name={"음소거"}
                        className={
                          "content-stretch flex flex-col gap-[8.743px] items-center overflow-clip relative shrink-0"
                        }
                        style={
                          {
                            alignContent: "stretch",
                            display: "flex",
                            flexDirection: "column",
                            gap: "8.743px",
                            alignItems: "center",
                            overflow: "clip",
                            position: "relative",
                            flexShrink: "0",
                          } as CSSProperties
                        }
                      >
                        <div
                          data-node-id={"149:49022"}
                          data-name={"음소거 아이콘"}
                          className={"relative shrink-0 size-[40.8px]"}
                          style={
                            {
                              position: "relative",
                              flexShrink: "0",
                              width: "40.8px",
                              height: "40.8px",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/e9090df6d0a8de68.svg"}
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
                        <p
                          data-node-id={"149:49025"}
                          className={
                            "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bac8d6] text-[15.543px] text-center w-[81.6px]"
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
                              color: "#bac8d6",
                              fontSize: "15.543px",
                              textAlign: "center",
                              width: "81.6px",
                            } as CSSProperties
                          }
                        >
                          {"음소거"}
                        </p>
                      </div>
                      <div
                        data-node-id={"149:49026"}
                        data-name={"자막"}
                        className={
                          "content-stretch flex flex-col gap-[8.743px] items-center overflow-clip relative shrink-0"
                        }
                        style={
                          {
                            alignContent: "stretch",
                            display: "flex",
                            flexDirection: "column",
                            gap: "8.743px",
                            alignItems: "center",
                            overflow: "clip",
                            position: "relative",
                            flexShrink: "0",
                          } as CSSProperties
                        }
                      >
                        <div
                          data-node-id={"149:49027"}
                          data-name={"자막 아이콘"}
                          className={"relative shrink-0 size-[40.8px]"}
                          style={
                            {
                              position: "relative",
                              flexShrink: "0",
                              width: "40.8px",
                              height: "40.8px",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/34985bbfc43a215e.svg"}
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
                        <p
                          data-node-id={"149:49030"}
                          className={
                            "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bac8d6] text-[15.543px] text-center w-[81.6px]"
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
                              color: "#bac8d6",
                              fontSize: "15.543px",
                              textAlign: "center",
                              width: "81.6px",
                            } as CSSProperties
                          }
                        >
                          {"자막"}
                        </p>
                      </div>
                      <div
                        data-node-id={"149:49031"}
                        data-name={"닫기"}
                        className={
                          "content-stretch flex flex-col gap-[8.743px] items-center overflow-clip relative shrink-0"
                        }
                        style={
                          {
                            alignContent: "stretch",
                            display: "flex",
                            flexDirection: "column",
                            gap: "8.743px",
                            alignItems: "center",
                            overflow: "clip",
                            position: "relative",
                            flexShrink: "0",
                          } as CSSProperties
                        }
                      >
                        <div
                          data-node-id={"149:49032"}
                          data-name={"닫기 아이콘"}
                          className={"relative shrink-0 size-[40.8px]"}
                          style={
                            {
                              position: "relative",
                              flexShrink: "0",
                              width: "40.8px",
                              height: "40.8px",
                            } as CSSProperties
                          }
                        >
                          <img
                            alt={""}
                            src={"../../assets/projects/coupang-play/6a75436afd805219.svg"}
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
                        <p
                          data-node-id={"149:49035"}
                          className={
                            "[word-break:break-word] figma-font-pretendard-regular leading-[normal] not-italic relative shrink-0 text-[#bac8d6] text-[15.543px] text-center w-[81.6px]"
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
                              color: "#bac8d6",
                              fontSize: "15.543px",
                              textAlign: "center",
                              width: "81.6px",
                            } as CSSProperties
                          }
                        >
                          {"닫기"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  data-node-id={"149:49036"}
                  data-name={"컬러 팔레트"}
                  className={
                    "content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[531.048px]"
                  }
                  style={
                    {
                      alignContent: "stretch",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      overflow: "clip",
                      position: "relative",
                      flexShrink: "0",
                      width: "531.048px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:49037"}
                    className={
                      "[word-break:break-word] figma-font-pretendard-medium leading-[normal] not-italic relative shrink-0 text-[24.286px] text-white w-[468.229px]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "500",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "24.286px",
                        color: "#fff",
                        width: "468.229px",
                      } as CSSProperties
                    }
                  >
                    {"Color"}
                  </p>
                  <div
                    data-node-id={"149:49038"}
                    data-name={"여백"}
                    className={"h-[23.314px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "23.314px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:49039"}
                    data-name={"Play Blue"}
                    className={
                      "[word-break:break-word] bg-[#0084ff] content-stretch flex gap-[11.657px] items-center leading-[normal] not-italic overflow-clip px-[19.429px] py-[9.714px] relative shrink-0"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        backgroundColor: "#0084ff",
                        alignContent: "stretch",
                        display: "flex",
                        gap: "11.657px",
                        alignItems: "center",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        overflow: "clip",
                        paddingInline: "19.429px",
                        paddingBlock: "9.714px",
                        position: "relative",
                        flexShrink: "0",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:49040"}
                      className={
                        "figma-font-pretendard-semibold relative shrink-0 text-[21.371px] text-[#0f1114] w-[253.543px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "21.371px",
                          color: "#0f1114",
                          width: "253.543px",
                        } as CSSProperties
                      }
                    >
                      {"Play Blue"}
                    </p>
                    <p
                      data-node-id={"149:49041"}
                      className={
                        "figma-font-pretendard-medium relative shrink-0 text-[#0f1114] text-[19.429px] text-right w-[164.171px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "500",
                          position: "relative",
                          flexShrink: "0",
                          color: "#0f1114",
                          fontSize: "19.429px",
                          textAlign: "right",
                          width: "164.171px",
                        } as CSSProperties
                      }
                    >
                      {"#0084FF"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:49042"}
                    data-name={"Live / Error"}
                    className={
                      "[word-break:break-word] bg-[#cd2626] content-stretch flex gap-[11.657px] items-center leading-[normal] not-italic overflow-clip px-[19.429px] py-[9.714px] relative shrink-0 text-white"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        backgroundColor: "#cd2626",
                        alignContent: "stretch",
                        display: "flex",
                        gap: "11.657px",
                        alignItems: "center",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        overflow: "clip",
                        paddingInline: "19.429px",
                        paddingBlock: "9.714px",
                        position: "relative",
                        flexShrink: "0",
                        color: "#fff",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:49043"}
                      className={
                        "figma-font-pretendard-semibold relative shrink-0 text-[21.371px] w-[253.543px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "21.371px",
                          width: "253.543px",
                        } as CSSProperties
                      }
                    >
                      {"Live / Error"}
                    </p>
                    <p
                      data-node-id={"149:49044"}
                      className={
                        "figma-font-pretendard-medium relative shrink-0 text-[19.429px] text-right w-[164.171px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "500",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "19.429px",
                          textAlign: "right",
                          width: "164.171px",
                        } as CSSProperties
                      }
                    >
                      {"#CD2626"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:49045"}
                    data-name={"Purchase"}
                    className={
                      "[word-break:break-word] bg-[#ff6e00] content-stretch flex gap-[11.657px] items-center leading-[normal] not-italic overflow-clip px-[19.429px] py-[9.714px] relative shrink-0 text-[#0f1114]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        backgroundColor: "#ff6e00",
                        alignContent: "stretch",
                        display: "flex",
                        gap: "11.657px",
                        alignItems: "center",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        overflow: "clip",
                        paddingInline: "19.429px",
                        paddingBlock: "9.714px",
                        position: "relative",
                        flexShrink: "0",
                        color: "#0f1114",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:49046"}
                      className={
                        "figma-font-pretendard-semibold relative shrink-0 text-[21.371px] w-[253.543px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "21.371px",
                          width: "253.543px",
                        } as CSSProperties
                      }
                    >
                      {"Purchase"}
                    </p>
                    <p
                      data-node-id={"149:49047"}
                      className={
                        "figma-font-pretendard-medium relative shrink-0 text-[19.429px] text-right w-[164.171px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "500",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "19.429px",
                          textAlign: "right",
                          width: "164.171px",
                        } as CSSProperties
                      }
                    >
                      {"#FF6E00"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:49048"}
                    data-name={"여백"}
                    className={"h-[19.429px] relative shrink-0 w-[0.971px]"}
                    style={
                      {
                        height: "19.429px",
                        position: "relative",
                        flexShrink: "0",
                        width: "0.971px",
                      } as CSSProperties
                    }
                  />
                  <div
                    data-node-id={"149:49049"}
                    data-name={"Page"}
                    className={
                      "[word-break:break-word] bg-[#0f1114] content-stretch flex gap-[11.657px] items-center leading-[normal] not-italic overflow-clip px-[19.429px] py-[9.714px] relative shrink-0 text-white"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        backgroundColor: "#0f1114",
                        alignContent: "stretch",
                        display: "flex",
                        gap: "11.657px",
                        alignItems: "center",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        overflow: "clip",
                        paddingInline: "19.429px",
                        paddingBlock: "9.714px",
                        position: "relative",
                        flexShrink: "0",
                        color: "#fff",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:49050"}
                      className={
                        "figma-font-pretendard-semibold relative shrink-0 text-[21.371px] w-[253.543px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "21.371px",
                          width: "253.543px",
                        } as CSSProperties
                      }
                    >
                      {"Page"}
                    </p>
                    <p
                      data-node-id={"149:49051"}
                      className={
                        "figma-font-pretendard-medium relative shrink-0 text-[19.429px] text-right w-[164.171px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "500",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "19.429px",
                          textAlign: "right",
                          width: "164.171px",
                        } as CSSProperties
                      }
                    >
                      {"#0F1114"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:49052"}
                    data-name={"Inset"}
                    className={
                      "[word-break:break-word] bg-[#13161a] content-stretch flex gap-[11.657px] items-center leading-[normal] not-italic overflow-clip px-[19.429px] py-[9.714px] relative shrink-0 text-white"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        backgroundColor: "#13161a",
                        alignContent: "stretch",
                        display: "flex",
                        gap: "11.657px",
                        alignItems: "center",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        overflow: "clip",
                        paddingInline: "19.429px",
                        paddingBlock: "9.714px",
                        position: "relative",
                        flexShrink: "0",
                        color: "#fff",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:49053"}
                      className={
                        "figma-font-pretendard-semibold relative shrink-0 text-[21.371px] w-[253.543px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "21.371px",
                          width: "253.543px",
                        } as CSSProperties
                      }
                    >
                      {"Inset"}
                    </p>
                    <p
                      data-node-id={"149:49054"}
                      className={
                        "figma-font-pretendard-medium relative shrink-0 text-[19.429px] text-right w-[164.171px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "500",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "19.429px",
                          textAlign: "right",
                          width: "164.171px",
                        } as CSSProperties
                      }
                    >
                      {"#13161A"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:49055"}
                    data-name={"Card"}
                    className={
                      "[word-break:break-word] bg-[#1b1e23] content-stretch flex gap-[11.657px] items-center leading-[normal] not-italic overflow-clip px-[19.429px] py-[9.714px] relative shrink-0 text-white"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        backgroundColor: "#1b1e23",
                        alignContent: "stretch",
                        display: "flex",
                        gap: "11.657px",
                        alignItems: "center",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        overflow: "clip",
                        paddingInline: "19.429px",
                        paddingBlock: "9.714px",
                        position: "relative",
                        flexShrink: "0",
                        color: "#fff",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:49056"}
                      className={
                        "figma-font-pretendard-semibold relative shrink-0 text-[21.371px] w-[253.543px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "21.371px",
                          width: "253.543px",
                        } as CSSProperties
                      }
                    >
                      {"Card"}
                    </p>
                    <p
                      data-node-id={"149:49057"}
                      className={
                        "figma-font-pretendard-medium relative shrink-0 text-[19.429px] text-right w-[164.171px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "500",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "19.429px",
                          textAlign: "right",
                          width: "164.171px",
                        } as CSSProperties
                      }
                    >
                      {"#1B1E23"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:49058"}
                    data-name={"Elevated"}
                    className={
                      "[word-break:break-word] bg-[#21252b] content-stretch flex gap-[11.657px] items-center leading-[normal] not-italic overflow-clip px-[19.429px] py-[9.714px] relative shrink-0 text-white"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        backgroundColor: "#21252b",
                        alignContent: "stretch",
                        display: "flex",
                        gap: "11.657px",
                        alignItems: "center",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        overflow: "clip",
                        paddingInline: "19.429px",
                        paddingBlock: "9.714px",
                        position: "relative",
                        flexShrink: "0",
                        color: "#fff",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:49059"}
                      className={
                        "figma-font-pretendard-semibold relative shrink-0 text-[21.371px] w-[253.543px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "21.371px",
                          width: "253.543px",
                        } as CSSProperties
                      }
                    >
                      {"Elevated"}
                    </p>
                    <p
                      data-node-id={"149:49060"}
                      className={
                        "figma-font-pretendard-medium relative shrink-0 text-[19.429px] text-right w-[164.171px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "500",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "19.429px",
                          textAlign: "right",
                          width: "164.171px",
                        } as CSSProperties
                      }
                    >
                      {"#21252B"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:49061"}
                    data-name={"Control"}
                    className={
                      "[word-break:break-word] bg-[#292d33] content-stretch flex gap-[11.657px] items-center leading-[normal] not-italic overflow-clip px-[19.429px] py-[9.714px] relative shrink-0 text-white"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        backgroundColor: "#292d33",
                        alignContent: "stretch",
                        display: "flex",
                        gap: "11.657px",
                        alignItems: "center",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        overflow: "clip",
                        paddingInline: "19.429px",
                        paddingBlock: "9.714px",
                        position: "relative",
                        flexShrink: "0",
                        color: "#fff",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:49062"}
                      className={
                        "figma-font-pretendard-semibold relative shrink-0 text-[21.371px] w-[253.543px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "21.371px",
                          width: "253.543px",
                        } as CSSProperties
                      }
                    >
                      {"Control"}
                    </p>
                    <p
                      data-node-id={"149:49063"}
                      className={
                        "figma-font-pretendard-medium relative shrink-0 text-[19.429px] text-right w-[164.171px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "500",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "19.429px",
                          textAlign: "right",
                          width: "164.171px",
                        } as CSSProperties
                      }
                    >
                      {"#292D33"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:49064"}
                    data-name={"Tertiary"}
                    className={
                      "[word-break:break-word] bg-[#a3a3a3] content-stretch flex gap-[11.657px] items-center leading-[normal] not-italic overflow-clip px-[19.429px] py-[9.714px] relative shrink-0 text-[#0f1114]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        backgroundColor: "#a3a3a3",
                        alignContent: "stretch",
                        display: "flex",
                        gap: "11.657px",
                        alignItems: "center",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        overflow: "clip",
                        paddingInline: "19.429px",
                        paddingBlock: "9.714px",
                        position: "relative",
                        flexShrink: "0",
                        color: "#0f1114",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:49065"}
                      className={
                        "figma-font-pretendard-semibold relative shrink-0 text-[21.371px] w-[253.543px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "21.371px",
                          width: "253.543px",
                        } as CSSProperties
                      }
                    >
                      {"Tertiary"}
                    </p>
                    <p
                      data-node-id={"149:49066"}
                      className={
                        "figma-font-pretendard-medium relative shrink-0 text-[19.429px] text-right w-[164.171px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "500",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "19.429px",
                          textAlign: "right",
                          width: "164.171px",
                        } as CSSProperties
                      }
                    >
                      {"#A3A3A3"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:49067"}
                    data-name={"Subtext"}
                    className={
                      "[word-break:break-word] bg-[#d4d4d4] content-stretch flex gap-[11.657px] items-center leading-[normal] not-italic overflow-clip px-[19.429px] py-[9.714px] relative shrink-0 text-[#0f1114]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        backgroundColor: "#d4d4d4",
                        alignContent: "stretch",
                        display: "flex",
                        gap: "11.657px",
                        alignItems: "center",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        overflow: "clip",
                        paddingInline: "19.429px",
                        paddingBlock: "9.714px",
                        position: "relative",
                        flexShrink: "0",
                        color: "#0f1114",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:49068"}
                      className={
                        "figma-font-pretendard-semibold relative shrink-0 text-[21.371px] w-[253.543px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "21.371px",
                          width: "253.543px",
                        } as CSSProperties
                      }
                    >
                      {"Subtext"}
                    </p>
                    <p
                      data-node-id={"149:49069"}
                      className={
                        "figma-font-pretendard-medium relative shrink-0 text-[19.429px] text-right w-[164.171px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "500",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "19.429px",
                          textAlign: "right",
                          width: "164.171px",
                        } as CSSProperties
                      }
                    >
                      {"#D4D4D4"}
                    </p>
                  </div>
                  <div
                    data-node-id={"149:49070"}
                    data-name={"White"}
                    className={
                      "[word-break:break-word] bg-white content-stretch flex gap-[11.657px] items-center leading-[normal] not-italic overflow-clip px-[19.429px] py-[9.714px] relative shrink-0 text-[#0f1114]"
                    }
                    style={
                      {
                        wordBreak: "break-word",
                        backgroundColor: "#fff",
                        alignContent: "stretch",
                        display: "flex",
                        gap: "11.657px",
                        alignItems: "center",
                        lineHeight: "normal",
                        fontStyle: "normal",
                        overflow: "clip",
                        paddingInline: "19.429px",
                        paddingBlock: "9.714px",
                        position: "relative",
                        flexShrink: "0",
                        color: "#0f1114",
                      } as CSSProperties
                    }
                  >
                    <p
                      data-node-id={"149:49071"}
                      className={
                        "figma-font-pretendard-semibold relative shrink-0 text-[21.371px] w-[253.543px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "600",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "21.371px",
                          width: "253.543px",
                        } as CSSProperties
                      }
                    >
                      {"White"}
                    </p>
                    <p
                      data-node-id={"149:49072"}
                      className={
                        "figma-font-pretendard-medium relative shrink-0 text-[19.429px] text-right w-[164.171px]"
                      }
                      style={
                        {
                          fontFamily: "Pretendard, sans-serif",
                          fontWeight: "500",
                          position: "relative",
                          flexShrink: "0",
                          fontSize: "19.429px",
                          textAlign: "right",
                          width: "164.171px",
                        } as CSSProperties
                      }
                    >
                      {"#FFFFFF"}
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
      className={"case-board synced-board"}
      aria-label={"디자인 의도를 작동 규칙과 함께 전달하다."}
      data-board-height={"974"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "974",
            aspectRatio: "1920 / 974",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "974px" } as CSSProperties}
        >
          <div
            data-node-id={"58:20562"}
            data-name={"07 | Design system & developer handoff"}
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
              data-node-id={"149:49073"}
              data-name={"Content / 07 | Design system & developer handoff"}
              className={"bg-[#192c3f] h-[974px] relative shrink-0 w-full"}
              style={
                {
                  backgroundColor: "#192c3f",
                  height: "974px",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39401"}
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
                  "data-node-id": "149:39402",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#6387f4] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#6387f4",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 02 / COUPANG PLAY"}</>}
                titleProps={{
                  "data-node-id": "149:39405",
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
                heading={<>{"디자인 의도를 작동 규칙과 함께 전달하다."}</>}
                leadProps={{
                  "data-node-id": "149:39406",
                  className:
                    "absolute figma-font-pretendard-regular leading-[30px] left-0 text-[#c5d7eb] text-[20px] top-[108px] w-[1632px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "30px",
                    left: "0",
                    color: "#c5d7eb",
                    fontSize: "20px",
                    top: "108px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                lead={
                  <>
                    {
                      "공통 팝업과 리뷰 레이아웃, 스크롤 기준은 디자인과 구현을 연결하는 협업 산출물입니다."
                    }
                  </>
                }
              />
              <div
                data-node-id={"149:49074"}
                data-name={"Evidence / 리뷰 팝업 원본"}
                className={
                  "absolute h-[590px] left-[144px] top-[288px] w-[528px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "590px",
                    left: "144px",
                    top: "288px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:49075"}
                  data-name={"원본 이미지 / 원본 PNG / cpPopup"}
                  className={
                    "absolute h-[590px] left-[61.95px] top-0 w-[404.11px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "590px",
                      left: "61.95px",
                      top: "0",
                      width: "404.11px",
                    } as CSSProperties
                  }
                >
                  <EvidenceImage
                    alt={
                      "쿠팡플레이 리뷰 팝업: 리뷰 내용을 열람하고 작성 동작을 확인하는 시안."
                    }
                    src={"../../assets/projects/coupang-play/065d8ba60f481543.png"}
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
                data-node-id={"149:49076"}
                data-name={"Evidence / 상세 컴포넌트 사용 가이드 원본"}
                className={
                  "absolute h-[250px] left-[calc(33.33%+56px)] top-[288px] w-[1080px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "250px",
                    left: "calc(33.33% + 56px)",
                    top: "288px",
                    width: "1080px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"149:49077"}
                  data-name={"원본 이미지 / 원본 PNG / cpComp"}
                  className={
                    "absolute h-[210.6px] left-0 top-[19.7px] w-[1080px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "210.6px",
                      left: "0",
                      top: "19.7px",
                      width: "1080px",
                    } as CSSProperties
                  }
                >
                  <EvidenceImage
                    alt={
                      "쿠팡플레이 상세 화면의 공통 컴포넌트 및 상태 관리 예시."
                    }
                    src={"../../assets/projects/coupang-play/c63512bd06d30f1e.png"}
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
                data-node-id={"149:49078"}
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[24px] left-[calc(33.33%+56px)] not-italic text-[#6387f4] text-[24px] top-[588px] w-[1080px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "calc(33.33% + 56px)",
                    fontStyle: "normal",
                    color: "#6387f4",
                    fontSize: "24px",
                    top: "588px",
                    width: "1080px",
                  } as CSSProperties
                }
              >
                {"구현 원리"}
              </p>
              <ol
                data-node-id={"149:49079"}
                start={1}
                className={
                  "[word-break:break-word] absolute block figma-font-pretendard-regular leading-[0] left-[calc(33.33%+56px)] list-decimal not-italic text-[32px] text-white top-[624px] w-[1191px]"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    display: "block",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "normal",
                    margin: "0",
                    padding: "0",
                    whiteSpace: "nowrap",
                    left: "calc(33.33% + 56px)",
                    listStyleType: "decimal",
                    fontStyle: "normal",
                    fontSize: "32px",
                    color: "#fff",
                    top: "624px",
                    width: "1191px",
                  } as CSSProperties
                }
              >
                <li
                  className={"mb-0 ms-[48px]"}
                  style={
                    {
                      marginBottom: "0",
                      marginInlineStart: "48px",
                    } as CSSProperties
                  }
                >
                  <span
                    className={"leading-[normal]"}
                    style={{ lineHeight: "normal" } as CSSProperties}
                  >
                    {
                      "상세 페이지 내부에서 회차별 리뷰를 달 수 있도록 구현하였습니다."
                    }
                  </span>
                </li>
                <li
                  className={"mb-0 ms-[48px]"}
                  style={
                    {
                      marginBottom: "0",
                      marginInlineStart: "48px",
                    } as CSSProperties
                  }
                >
                  <span
                    className={"leading-[normal]"}
                    style={{ lineHeight: "normal" } as CSSProperties}
                  >
                    {
                      "리뷰가 일정한 길이(240px)를 초과하면, 리뷰 창 내부에 스크롤이 생기도록 설계하였습니다."
                    }
                  </span>
                </li>
                <li
                  className={"ms-[48px]"}
                  style={{ marginInlineStart: "48px" } as CSSProperties}
                >
                  <span
                    className={"leading-[normal]"}
                    style={{ lineHeight: "normal" } as CSSProperties}
                  >
                    {
                      "팝업 형식을 이용하여 추가 페이지를 만들어 불필요한 용량을 늘리지 않도록 구성했습니다."
                    }
                  </span>
                </li>
              </ol>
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
      aria-label={"시청 · 참여 경험 | 리뷰"}
      data-board-height={"999"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "999",
            aspectRatio: "1920 / 999",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "999px" } as CSSProperties}
        >
          <div
            data-node-id={"58:20581"}
            data-name={"08 | 원본 · 04. 리뷰"}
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
              data-node-id={"149:49107"}
              data-name={"Content / 08 | 원본 · 04. 리뷰"}
              className={
                "bg-[#192c3f] h-[999px] overflow-clip relative shrink-0 w-full"
              }
              style={
                {
                  backgroundColor: "#192c3f",
                  height: "999px",
                  overflow: "clip",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39401"}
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
                  "data-node-id": "149:39402",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#6387f4] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#6387f4",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 02 / COUPANG PLAY · Result"}</>}
                titleProps={{
                  "data-node-id": "149:39405",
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
                heading={<>{"시청 · 참여 경험  |  리뷰"}</>}
              />
              <div
                data-node-id={"192:24100"}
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
                  data-node-id={"149:49113"}
                  className={
                    "[word-break:break-word] absolute content-stretch flex flex-col gap-[24.374px] items-start leading-[1.48] left-[177.62px] not-italic text-white top-[333.29px] w-[302.568px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      alignContent: "stretch",
                      display: "flex",
                      flexDirection: "column",
                      gap: "24.374px",
                      alignItems: "flex-start",
                      lineHeight: "1.48",
                      left: "177.62px",
                      fontStyle: "normal",
                      color: "#fff",
                      top: "333.29px",
                      width: "302.568px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:49114"}
                    className={
                      "figma-font-pretendard-medium relative shrink-0 text-[26.895px] w-full"
                    }
                    style={
                      {
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "500",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "26.895px",
                        width: "100%",
                      } as CSSProperties
                    }
                  >
                    {"시청한 컨텐츠의 회차마다"}
                  </p>
                  <p
                    data-node-id={"149:49115"}
                    className={
                      "figma-font-pretendard-bold relative shrink-0 text-[35.3px] w-full"
                    }
                    style={
                      {
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "700",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "35.3px",
                        width: "100%",
                      } as CSSProperties
                    }
                  >
                    {"나만의 리뷰 남기기"}
                  </p>
                </div>
                <div
                  data-node-id={"149:49116"}
                  className={
                    "[word-break:break-word] absolute content-stretch flex flex-col gap-[24.374px] items-start leading-[1.48] left-[calc(75%-63.04px)] not-italic text-right text-white top-[285.38px] w-[279.035px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      alignContent: "stretch",
                      display: "flex",
                      flexDirection: "column",
                      gap: "24.374px",
                      alignItems: "flex-start",
                      lineHeight: "1.48",
                      left: "calc(75% - 63.04px)",
                      fontStyle: "normal",
                      textAlign: "right",
                      color: "#fff",
                      top: "285.38px",
                      width: "279.035px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:49117"}
                    className={
                      "figma-font-pretendard-medium relative shrink-0 text-[26.895px] w-full"
                    }
                    style={
                      {
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "500",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "26.895px",
                        width: "100%",
                      } as CSSProperties
                    }
                  >
                    {"다른 사용자의 리뷰에"}
                  </p>
                  <p
                    data-node-id={"149:49118"}
                    className={
                      "figma-font-pretendard-bold relative shrink-0 text-[35.3px] w-full"
                    }
                    style={
                      {
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "700",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "35.3px",
                        width: "100%",
                      } as CSSProperties
                    }
                  >
                    {"좋아요로 공감"}
                  </p>
                </div>
                <div
                  data-node-id={"149:49119"}
                  className={
                    "[word-break:break-word] absolute content-stretch flex flex-col gap-[24.374px] items-start leading-[1.48] left-[calc(33.33%+68.79px)] not-italic text-white top-[725.79px] w-[392.498px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      alignContent: "stretch",
                      display: "flex",
                      flexDirection: "column",
                      gap: "24.374px",
                      alignItems: "flex-start",
                      lineHeight: "1.48",
                      left: "calc(33.33% + 68.79px)",
                      fontStyle: "normal",
                      color: "#fff",
                      top: "725.79px",
                      width: "392.498px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:49120"}
                    className={
                      "figma-font-pretendard-medium relative shrink-0 text-[26.895px] w-full"
                    }
                    style={
                      {
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "500",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "26.895px",
                        width: "100%",
                      } as CSSProperties
                    }
                  >
                    {"시청하고 리뷰 남기지 않은"}
                  </p>
                  <p
                    data-node-id={"149:49121"}
                    className={
                      "figma-font-pretendard-bold relative shrink-0 text-[35.3px] w-full"
                    }
                    style={
                      {
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "700",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "35.3px",
                        width: "100%",
                      } as CSSProperties
                    }
                  >
                    {"콘텐츠 확인"}
                  </p>
                </div>
                <div
                  data-node-id={"149:49122"}
                  className={
                    "absolute h-0 left-[calc(33.33%+34px)] top-[632px] w-[80px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "0",
                      left: "calc(33.33% + 34px)",
                      top: "632px",
                      width: "80px",
                    } as CSSProperties
                  }
                >
                  <div
                    className={"absolute inset-[-2px_0_0_0]"}
                    style={
                      {
                        position: "absolute",
                        inset: "-2px 0 0 0",
                      } as CSSProperties
                    }
                  >
                    <img
                      alt={""}
                      src={"../../assets/projects/coupang-play/cc77e92f4f9c4010.svg"}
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
                  data-node-id={"149:49123"}
                  className={
                    "absolute flex h-[55px] items-center justify-center left-[calc(58.33%+43px)] top-[800px] w-0"
                  }
                  style={
                    {
                      position: "absolute",
                      display: "flex",
                      height: "55px",
                      alignItems: "center",
                      justifyContent: "center",
                      left: "calc(58.33% + 43px)",
                      top: "800px",
                      width: "0",
                    } as CSSProperties
                  }
                >
                  <div
                    className={"-scale-y-100 flex-none rotate-90"}
                    style={
                      {
                        scale: "1 -1",
                        flex: "none",
                        rotate: "90deg",
                      } as CSSProperties
                    }
                  >
                    <div
                      className={"h-0 relative w-[55px]"}
                      style={
                        {
                          height: "0",
                          position: "relative",
                          width: "55px",
                        } as CSSProperties
                      }
                    >
                      <div
                        className={"absolute inset-[-2px_0_0_0]"}
                        style={
                          {
                            position: "absolute",
                            inset: "-2px 0 0 0",
                          } as CSSProperties
                        }
                      >
                        <img
                          alt={""}
                          src={"../../assets/projects/coupang-play/d1cd6114ab9a9753.svg"}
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
                <div
                  data-node-id={"149:49124"}
                  className={
                    "absolute flex h-[69px] items-center justify-center left-[calc(33.33%+115.86px)] top-[632.5px] w-0"
                  }
                  style={
                    {
                      position: "absolute",
                      display: "flex",
                      height: "69px",
                      alignItems: "center",
                      justifyContent: "center",
                      left: "calc(33.33% + 115.86px)",
                      top: "632.5px",
                      width: "0",
                    } as CSSProperties
                  }
                >
                  <div
                    className={"flex-none rotate-90"}
                    style={{ flex: "none", rotate: "90deg" } as CSSProperties}
                  >
                    <div
                      className={"h-0 relative w-[69px]"}
                      style={
                        {
                          height: "0",
                          position: "relative",
                          width: "69px",
                        } as CSSProperties
                      }
                    >
                      <div
                        className={"absolute inset-[-2px_0_0_0]"}
                        style={
                          {
                            position: "absolute",
                            inset: "-2px 0 0 0",
                          } as CSSProperties
                        }
                      >
                        <img
                          alt={""}
                          src={"../../assets/projects/coupang-play/9884be4a37a5ba65.svg"}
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
                <div
                  data-node-id={"149:49125"}
                  className={
                    "absolute flex h-0 items-center justify-center left-[calc(58.33%+42.65px)] top-[862.79px] w-[69px]"
                  }
                  style={
                    {
                      position: "absolute",
                      display: "flex",
                      height: "0",
                      alignItems: "center",
                      justifyContent: "center",
                      left: "calc(58.33% + 42.65px)",
                      top: "862.79px",
                      width: "69px",
                    } as CSSProperties
                  }
                >
                  <div
                    className={"-scale-y-100 flex-none"}
                    style={{ scale: "1 -1", flex: "none" } as CSSProperties}
                  >
                    <div
                      className={"h-0 relative w-[69px]"}
                      style={
                        {
                          height: "0",
                          position: "relative",
                          width: "69px",
                        } as CSSProperties
                      }
                    >
                      <div
                        className={"absolute inset-[-2px_0_0_0]"}
                        style={
                          {
                            position: "absolute",
                            inset: "-2px 0 0 0",
                          } as CSSProperties
                        }
                      >
                        <img
                          alt={""}
                          src={"../../assets/projects/coupang-play/e5d60af0a3df2313.svg"}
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
                <div
                  data-node-id={"149:49126"}
                  className={
                    "absolute flex items-center justify-center left-[calc(33.33%+110.82px)] size-[11.767px] top-[706.81px]"
                  }
                  style={
                    {
                      position: "absolute",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      left: "calc(33.33% + 110.82px)",
                      width: "11.767px",
                      height: "11.767px",
                      top: "706.81px",
                    } as CSSProperties
                  }
                >
                  <div
                    className={"flex-none rotate-180"}
                    style={{ flex: "none", rotate: "180deg" } as CSSProperties}
                  >
                    <div
                      className={"relative size-[11.767px]"}
                      style={
                        {
                          position: "relative",
                          width: "11.767px",
                          height: "11.767px",
                        } as CSSProperties
                      }
                    >
                      <img
                        alt={""}
                        src={"../../assets/projects/coupang-play/2249ae5a25e47db9.svg"}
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
                  data-node-id={"149:49127"}
                  className={
                    "absolute flex items-center justify-center left-[calc(58.33%+98.96px)] size-[11.767px] top-[857.74px]"
                  }
                  style={
                    {
                      position: "absolute",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      left: "calc(58.33% + 98.96px)",
                      width: "11.767px",
                      height: "11.767px",
                      top: "857.74px",
                    } as CSSProperties
                  }
                >
                  <div
                    className={"-rotate-90 -scale-y-100 flex-none"}
                    style={
                      {
                        rotate: "-90deg",
                        scale: "1 -1",
                        flex: "none",
                      } as CSSProperties
                    }
                  >
                    <div
                      className={"relative size-[11.767px]"}
                      style={
                        {
                          position: "relative",
                          width: "11.767px",
                          height: "11.767px",
                        } as CSSProperties
                      }
                    >
                      <img
                        alt={""}
                        src={"../../assets/projects/coupang-play/0e5c94e7492c3952.svg"}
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
                  data-node-id={"149:49128"}
                  data-name={"image 32"}
                  className={
                    "absolute h-[329.463px] left-[calc(16.67%+189.6px)] rounded-[8.405px] top-[240px] w-[791.83px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "329.463px",
                      left: "calc(16.67% + 189.6px)",
                      borderRadius: "8.405px",
                      top: "240px",
                      width: "791.83px",
                    } as CSSProperties
                  }
                >
                  <img
                    alt={
                      "회차 목록에서 회차별 리뷰와 평점을 펼쳐 확인할 수 있는 개선 시안."
                    }
                    src={"../../assets/projects/coupang-play/85dd6fd30dfde572.png"}
                    className={
                      "absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8.405px] size-full"
                    }
                    loading={"lazy"}
                    decoding={"async"}
                    style={
                      {
                        position: "absolute",
                        inset: "0",
                        maxWidth: "none",
                        objectFit: "cover",
                        borderRadius: "8.405px",
                        width: "100%",
                        height: "100%",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:49129"}
                  data-name={"image 33"}
                  className={
                    "absolute h-[310.973px] left-[144px] rounded-[8.405px] shadow-[6.724px_6.724px_26.727px_2.521px_#2f3d4b] top-[545.09px] w-[530.193px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "310.973px",
                      left: "144px",
                      borderRadius: "8.405px",
                      boxShadow: "6.724px 6.724px 26.727px 2.521px #2f3d4b",
                      top: "545.09px",
                      width: "530.193px",
                    } as CSSProperties
                  }
                >
                  <div
                    className={
                      "absolute inset-0 overflow-hidden pointer-events-none rounded-[8.405px]"
                    }
                    style={
                      {
                        position: "absolute",
                        inset: "0",
                        overflow: "hidden",
                        borderRadius: "8.405px",
                      } as CSSProperties
                    }
                  >
                    <img
                      alt={
                        "리뷰 관리 화면: 작성한 리뷰를 작품별로 탐색하고 확인하는 목록."
                      }
                      src={"../../assets/projects/coupang-play/91d66141bfe633b9.png"}
                      className={
                        "absolute h-full left-[-12.57%] max-w-none top-0 w-[125.84%]"
                      }
                      loading={"lazy"}
                      decoding={"async"}
                      style={
                        {
                          position: "absolute",
                          height: "100%",
                          left: "-12.57%",
                          maxWidth: "none",
                          top: "0",
                          width: "125.84%",
                        } as CSSProperties
                      }
                    />
                  </div>
                </div>
                <div
                  data-node-id={"149:49130"}
                  data-name={"image 35"}
                  className={
                    "absolute h-[136.156px] left-[calc(66.67%-55.16px)] rounded-[8.405px] shadow-[6.724px_6.724px_26.727px_2.521px_#2f3d4b] top-[404.73px] w-[316.856px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "136.156px",
                      left: "calc(66.67% - 55.16px)",
                      borderRadius: "8.405px",
                      boxShadow: "6.724px 6.724px 26.727px 2.521px #2f3d4b",
                      top: "404.73px",
                      width: "316.856px",
                    } as CSSProperties
                  }
                >
                  <img
                    alt={
                      "리뷰 상세의 좋아요, 5점 평점 및 리뷰 전체보기 조작 예시."
                    }
                    src={"../../assets/projects/coupang-play/cd74b0b68b69baf4.png"}
                    className={
                      "absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8.405px] size-full"
                    }
                    loading={"lazy"}
                    decoding={"async"}
                    style={
                      {
                        position: "absolute",
                        inset: "0",
                        maxWidth: "none",
                        objectFit: "cover",
                        borderRadius: "8.405px",
                        width: "100%",
                        height: "100%",
                      } as CSSProperties
                    }
                  />
                </div>
                <div
                  data-node-id={"149:49131"}
                  className={
                    "[word-break:break-word] absolute content-stretch flex flex-col gap-[24.374px] items-start leading-[1.48] left-[calc(66.67%-16.5px)] not-italic text-white top-[834.21px] w-[392.498px]"
                  }
                  style={
                    {
                      wordBreak: "break-word",
                      position: "absolute",
                      alignContent: "stretch",
                      display: "flex",
                      flexDirection: "column",
                      gap: "24.374px",
                      alignItems: "flex-start",
                      lineHeight: "1.48",
                      left: "calc(66.67% - 16.5px)",
                      fontStyle: "normal",
                      color: "#fff",
                      top: "834.21px",
                      width: "392.498px",
                    } as CSSProperties
                  }
                >
                  <p
                    data-node-id={"149:49132"}
                    className={
                      "figma-font-pretendard-medium relative shrink-0 text-[26.895px] w-full"
                    }
                    style={
                      {
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "500",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "26.895px",
                        width: "100%",
                      } as CSSProperties
                    }
                  >
                    {"내가 작성한 리뷰를"}
                  </p>
                  <p
                    data-node-id={"149:49133"}
                    className={
                      "figma-font-pretendard-bold relative shrink-0 text-[35.3px] w-full"
                    }
                    style={
                      {
                        fontFamily: "Pretendard, sans-serif",
                        fontWeight: "700",
                        position: "relative",
                        flexShrink: "0",
                        fontSize: "35.3px",
                        width: "100%",
                      } as CSSProperties
                    }
                  >
                    {"자유롭게 수정 · 삭제"}
                  </p>
                </div>
                <div
                  data-node-id={"149:49134"}
                  className={
                    "absolute h-0 left-[calc(83.33%-58px)] top-[485px] w-[50px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "0",
                      left: "calc(83.33% - 58px)",
                      top: "485px",
                      width: "50px",
                    } as CSSProperties
                  }
                >
                  <div
                    className={"absolute inset-[-2px_0_0_0]"}
                    style={
                      {
                        position: "absolute",
                        inset: "-2px 0 0 0",
                      } as CSSProperties
                    }
                  >
                    <img
                      alt={""}
                      src={"../../assets/projects/coupang-play/974ed370aae216b0.svg"}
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
                  data-node-id={"149:49135"}
                  className={
                    "absolute flex h-[90px] items-center justify-center left-[calc(83.33%-2px)] top-[395px] w-0"
                  }
                  style={
                    {
                      position: "absolute",
                      display: "flex",
                      height: "90px",
                      alignItems: "center",
                      justifyContent: "center",
                      left: "calc(83.33% - 2px)",
                      top: "395px",
                      width: "0",
                    } as CSSProperties
                  }
                >
                  <div
                    className={"-rotate-90 flex-none"}
                    style={{ rotate: "-90deg", flex: "none" } as CSSProperties}
                  >
                    <div
                      className={"h-0 relative w-[90px]"}
                      style={
                        {
                          height: "0",
                          position: "relative",
                          width: "90px",
                        } as CSSProperties
                      }
                    >
                      <div
                        className={"absolute inset-[-2px_0_0_0]"}
                        style={
                          {
                            position: "absolute",
                            inset: "-2px 0 0 0",
                          } as CSSProperties
                        }
                      >
                        <img
                          alt={""}
                          src={"../../assets/projects/coupang-play/8d1433d52712c969.svg"}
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
                <div
                  data-node-id={"149:49136"}
                  className={
                    "absolute flex items-center justify-center left-[calc(83.33%-8.72px)] size-[11.767px] top-[376.16px]"
                  }
                  style={
                    {
                      position: "absolute",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      left: "calc(83.33% - 8.72px)",
                      width: "11.767px",
                      height: "11.767px",
                      top: "376.16px",
                    } as CSSProperties
                  }
                >
                  <div
                    className={"-scale-y-100 flex-none rotate-180"}
                    style={
                      {
                        scale: "1 -1",
                        flex: "none",
                        rotate: "180deg",
                      } as CSSProperties
                    }
                  >
                    <div
                      className={"relative size-[11.767px]"}
                      style={
                        {
                          position: "relative",
                          width: "11.767px",
                          height: "11.767px",
                        } as CSSProperties
                      }
                    >
                      <img
                        alt={""}
                        src={"../../assets/projects/coupang-play/e69439ba56000b00.svg"}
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
                  data-node-id={"149:49137"}
                  data-name={"image 34"}
                  className={
                    "absolute h-[197.51px] left-[calc(50%+96.75px)] rounded-[8.405px] shadow-[6.724px_6.724px_26.727px_2.521px_#2f3d4b] top-[603.08px] w-[527.686px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "197.51px",
                      left: "calc(50% + 96.75px)",
                      borderRadius: "8.405px",
                      boxShadow: "6.724px 6.724px 26.727px 2.521px #2f3d4b",
                      top: "603.08px",
                      width: "527.686px",
                    } as CSSProperties
                  }
                >
                  <img
                    alt={
                      "리뷰 관리의 작성 가능 리뷰와 기존 리뷰 구분, 회차 정보 및 별점 표시 시안."
                    }
                    src={"../../assets/projects/coupang-play/fda7937795ae33c5.png"}
                    className={
                      "absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8.405px] size-full"
                    }
                    loading={"lazy"}
                    decoding={"async"}
                    style={
                      {
                        position: "absolute",
                        inset: "0",
                        maxWidth: "none",
                        objectFit: "cover",
                        borderRadius: "8.405px",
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

function CaseSection09() {
  return (
    <CaseBoard
      className={"case-board synced-board"}
      aria-label={"실제 구현된 인터랙션과 시연용 설계를 구분"}
      data-board-height={"966"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "966",
            aspectRatio: "1920 / 966",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "966px" } as CSSProperties}
        >
          <div
            data-node-id={"58:20612"}
            data-name={"09 | Final design & QA"}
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
              data-node-id={"149:49169"}
              data-name={"Content / 09 | Final design & QA"}
              className={"bg-[#192c3f] h-[966px] relative shrink-0 w-full"}
              style={
                {
                  backgroundColor: "#192c3f",
                  height: "966px",
                  position: "relative",
                  flexShrink: "0",
                  width: "100%",
                } as CSSProperties
              }
            >
              <CaseHeading
                data-node-id={"149:39401"}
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
                  "data-node-id": "149:39402",
                  className:
                    "absolute figma-font-pretendard-semibold leading-[24px] left-0 text-[#6387f4] text-[16px] top-0 w-[1200px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "600",
                    lineHeight: "24px",
                    left: "0",
                    color: "#6387f4",
                    fontSize: "16px",
                    top: "0",
                    width: "1200px",
                  } as CSSProperties,
                }}
                eyebrow={<>{"CASE 02 / COUPANG PLAY"}</>}
                titleProps={{
                  "data-node-id": "149:39405",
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
                heading={<>{"실제 구현된 인터랙션과 시연용 설계를 구분"}</>}
                leadProps={{
                  "data-node-id": "149:39406",
                  className:
                    "absolute figma-font-pretendard-regular leading-[30px] left-0 text-[#c5d7eb] text-[20px] top-[108px] w-[1632px]",
                  style: {
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "30px",
                    left: "0",
                    color: "#c5d7eb",
                    fontSize: "20px",
                    top: "108px",
                    width: "1632px",
                  } as CSSProperties,
                }}
                lead={
                  <>
                    {
                      "작품 상세·재생·스토어는 팀 기능이며, 최종 R&R로 확인된 개인 담당을 별도로 표시했습니다."
                    }
                  </>
                }
              />
              <div
                data-node-id={"149:49170"}
                data-name={"Evidence / 영상 재생·채팅 화면"}
                className={
                  "absolute h-[544px] left-[144px] top-[288px] w-[1080px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "544px",
                    left: "144px",
                    top: "288px",
                    width: "1080px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"158:24139"}
                  data-name={"Portfolio / Responsive screen bezel"}
                  className={
                    "absolute border-6 border-[#3d4247] border-solid h-[544px] left-[61.11px] rounded-[10px] top-0 w-[957.778px]"
                  }
                  style={
                    {
                      position: "absolute",
                      borderWidth: "6px",
                      borderColor: "#3d4247",
                      borderStyle: "solid",
                      height: "544px",
                      left: "61.11px",
                      borderRadius: "10px",
                      top: "0",
                      width: "957.778px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:49171"}
                  data-name={"원본 이미지 / 원본 PNG / cpVideo"}
                  className={
                    "absolute h-[532px] left-[67.11px] rounded-[2px] top-[6px] w-[945.778px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "532px",
                      left: "67.11px",
                      borderRadius: "2px",
                      top: "6px",
                      width: "945.778px",
                    } as CSSProperties
                  }
                >
                  <EvidenceImage
                    alt={
                      "쿠팡플레이 영상 재생 화면: 재생과 채팅 패널의 진입 및 닫기."
                    }
                    src={"../../assets/projects/coupang-play/7f8c83a37dd93d1e.png"}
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
              <p
                data-node-id={"149:49172"}
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-regular leading-[26px] left-[calc(25%+127px)] not-italic text-[#c5d7eb] text-[18px] top-[844px] whitespace-nowrap"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "26px",
                    left: "calc(25% + 127px)",
                    fontStyle: "normal",
                    color: "#c5d7eb",
                    fontSize: "18px",
                    top: "844px",
                    whiteSpace: "nowrap",
                  } as CSSProperties
                }
              >
                {"영상 재생·채팅 화면"}
              </p>
              <div
                data-node-id={"149:49173"}
                data-name={"Evidence / 스토어 시안"}
                className={
                  "absolute h-[544px] left-[calc(66.67%-32px)] top-[288px] w-[528px]"
                }
                style={
                  {
                    position: "absolute",
                    height: "544px",
                    left: "calc(66.67% - 32px)",
                    top: "288px",
                    width: "528px",
                  } as CSSProperties
                }
              >
                <div
                  data-node-id={"158:24139"}
                  data-name={"Portfolio / Responsive screen bezel"}
                  className={
                    "absolute border-6 border-[#3d4247] border-solid h-[544px] left-[90.75px] rounded-[10px] top-0 w-[346.495px]"
                  }
                  style={
                    {
                      position: "absolute",
                      borderWidth: "6px",
                      borderColor: "#3d4247",
                      borderStyle: "solid",
                      height: "544px",
                      left: "90.75px",
                      borderRadius: "10px",
                      top: "0",
                      width: "346.495px",
                    } as CSSProperties
                  }
                />
                <div
                  data-node-id={"149:49174"}
                  data-name={"원본 이미지 / 원본 PNG / cpStore"}
                  className={
                    "absolute h-[532px] left-[96.75px] rounded-[2px] top-[6px] w-[334.495px]"
                  }
                  style={
                    {
                      position: "absolute",
                      height: "532px",
                      left: "96.75px",
                      borderRadius: "2px",
                      top: "6px",
                      width: "334.495px",
                    } as CSSProperties
                  }
                >
                  <EvidenceImage
                    alt={
                      "쿠팡플레이 스토어 화면: 상품과 구독 패스 정보를 탐색하는 예시."
                    }
                    src={"../../assets/projects/coupang-play/b347c11b6a322f6a.png"}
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
              <p
                data-node-id={"149:49175"}
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-regular leading-[26px] left-[calc(75%+26px)] not-italic text-[#c5d7eb] text-[18px] top-[844px] whitespace-nowrap"
                }
                style={
                  {
                    wordBreak: "break-word",
                    position: "absolute",
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: "400",
                    lineHeight: "26px",
                    left: "calc(75% + 26px)",
                    fontStyle: "normal",
                    color: "#c5d7eb",
                    fontSize: "18px",
                    top: "844px",
                    whiteSpace: "nowrap",
                  } as CSSProperties
                }
              >
                {"스토어 시안"}
              </p>
            </div>
          </div>
        </div>
      </DesktopBoard>
    </CaseBoard>
  );
}

export default function CoupangPlayPage() {
  return (
    <>
      <ProjectMain
        id={"content"}
        className={"project-page coupang team-original-only"}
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
          <a href={"razer.html"}>{"← Razer"}</a>
          <a href={"balenciaga.html"}>{"BALENCIAGA →"}</a>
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
