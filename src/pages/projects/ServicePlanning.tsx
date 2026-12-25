import type { CSSProperties } from "react";
import { SiteFooter, DetailNavigation } from "../../components/layout/SiteLayout";

import { CaseBoard, DesktopBoard, ProjectMain, ReadingControls } from "../../components/projects/CaseStudy";
import { ZoomMedia, EvidenceImage, ImageDialog } from "../../components/projects/Evidence";

// Figma Page master: 372:29322
function CaseSection01() {
  return (
    <CaseBoard
      className={"case-board"}
      aria-label={"서비스의 정책을 운영 관점에서 다시 설계하다."}
      data-board-height={"928"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "928",
            aspectRatio: "1920 / 928",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "928px" } as CSSProperties}
        >
          <div
            className={"bg-white h-[1080px] w-[1920px] relative"}
            data-node-id={"52:13015"}
            data-name={"B1 · SaaS / AX"}
            style={
              {
                position: "relative",
                width: "1920px",
                height: "928px",
                background: "#fff",
              } as CSSProperties
            }
          >
            <p
              className={
                "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[1.45] left-[144px] not-italic text-[#58705e] text-[16px] top-[46px] w-[1200px] whitespace-pre-wrap"
              }
              data-node-id={"52:13016"}
              style={
                {
                  position: "absolute",
                  left: "144px",
                  top: "96px",
                  width: "1200px",
                  height: "24px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: "600",
                } as CSSProperties
              }
            >
              {"YERIN PARK   /   OPTIONAL / 직무 확장"}
            </p>
            <h2
              className={
                "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[144px] not-italic text-[#222] text-[48px] top-[116px] w-[1632px]"
              }
              data-node-id={"52:13019"}
              style={
                {
                  position: "absolute",
                  left: "144px",
                  top: "132px",
                  width: "1632px",
                  height: "60px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "48px",
                  lineHeight: "60px",
                  fontWeight: "700",
                } as CSSProperties
              }
            >
              {"서비스의 정책을 운영 관점에서 다시 설계하다."}
            </h2>
            <p
              className={
                "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.5] left-[144px] not-italic text-[#222222cc] text-[23px] top-[187px] w-[1632px]"
              }
              data-node-id={"52:13020"}
              style={
                {
                  position: "absolute",
                  left: "144px",
                  top: "204px",
                  width: "1632px",
                  height: "30px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "20px",
                  lineHeight: "30px",
                  fontWeight: "400",
                } as CSSProperties
              }
            >
              {"Razer 멤버십 정책을 운영자 콘솔로 확장한 후속 제안."}
            </p>
            <div
              className={
                "absolute bg-[#f1f1f1] h-[506px] left-[144px] top-[270px] w-[900px]"
              }
              data-node-id={"52:13021"}
              data-name={"Evidence / 원본 · 팀 멤버십 정책"}
              style={
                {
                  position: "absolute",
                  left: "144px",
                  top: "288px",
                  width: "900px",
                  height: "506px",
                } as CSSProperties
              }
            >
              <div
                className={
                  "absolute h-[506px] left-[0.22px] top-0 w-[899.556px]"
                }
                data-node-id={"52:13022"}
                data-name={"원본 이미지 / 원본 PNG / rzMembership"}
              >
                <EvidenceImage
                  alt={
                    "Razer 멤버십 정책: 회원 등급, 실적 기준, 혜택과 쿠폰 조건 비교."
                  }
                  className={
                    "absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                  }
                  src={"../../assets/projects/razer/c49b67dfe2f05741.png"}
                  loading={"lazy"}
                  decoding={"async"}
                />
              </div>
            </div>
            <span
              className={
                "[word-break:break-word] absolute block  figma-font-pretendard-regular leading-[1.45] left-[144px] not-italic text-[#222222cc] text-[18px] top-[788px] w-[900px]"
              }
              data-node-id={"52:13023"}
              style={
                {
                  position: "absolute",
                  left: "144px",
                  top: "806px",
                  width: "900px",
                  height: "26px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "18px",
                  lineHeight: "26px",
                  fontWeight: "400",
                } as CSSProperties
              }
            >
              {"멤버십 정책"}
            </span>
            <p
              className={
                "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[1.45] left-[calc(50%+120px)] not-italic text-[#58705e] text-[20px] top-[275px] w-[696px]"
              }
              data-node-id={"52:13024"}
              style={
                {
                  position: "absolute",
                  left: "1068px",
                  top: "288px",
                  width: "708px",
                  height: "32px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "24px",
                  lineHeight: "32px",
                  fontWeight: "600",
                } as CSSProperties
              }
            >
              {"멤버십 정책"}
            </p>
            <p
              className={
                "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.5] left-[calc(50%+120px)] not-italic text-[#222] text-[23px] top-[311px] w-[696px]"
              }
              data-node-id={"52:13025"}
              style={
                {
                  position: "absolute",
                  left: "1068px",
                  top: "332px",
                  width: "708px",
                  height: "60px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "20px",
                  lineHeight: "30px",
                  fontWeight: "400",
                } as CSSProperties
              }
            >
              {
                "등급별 혜택, 누적 구매액, 쿠폰 최초 발급 조건. PPT 내부 표기의 불일치 포함."
              }
            </p>
            <p
              className={
                "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[1.45] left-[calc(50%+120px)] not-italic text-[#58705e] text-[20px] top-[445px] w-[696px]"
              }
              data-node-id={"52:13026"}
              style={
                {
                  position: "absolute",
                  left: "1068px",
                  top: "440px",
                  width: "708px",
                  height: "32px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "24px",
                  lineHeight: "32px",
                  fontWeight: "600",
                } as CSSProperties
              }
            >
              {"운영 화면 제안"}
            </p>
            <p
              className={
                "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.5] left-[calc(50%+120px)] not-italic text-[#222] text-[23px] top-[481px] w-[696px]"
              }
              data-node-id={"52:13027"}
              style={
                {
                  position: "absolute",
                  left: "1068px",
                  top: "484px",
                  width: "708px",
                  height: "60px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "20px",
                  lineHeight: "30px",
                  fontWeight: "400",
                } as CSSProperties
              }
            >
              {
                "운영자가 구매 실적·등급·쿠폰 발급 상태를 조회하고 예외 건을 확인하는 콘솔."
              }
            </p>
            <p
              className={
                "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[1.45] left-[calc(50%+120px)] not-italic text-[#58705e] text-[20px] top-[618px] w-[696px]"
              }
              data-node-id={"52:13028"}
              style={
                {
                  position: "absolute",
                  left: "1068px",
                  top: "592px",
                  width: "708px",
                  height: "32px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "24px",
                  lineHeight: "32px",
                  fontWeight: "600",
                } as CSSProperties
              }
            >
              {"요구사항"}
            </p>
            <p
              className={
                "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.5] left-[calc(50%+120px)] not-italic text-[#222] text-[23px] top-[654px] w-[696px]"
              }
              data-node-id={"52:13029"}
              style={
                {
                  position: "absolute",
                  left: "1068px",
                  top: "636px",
                  width: "708px",
                  height: "90px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "20px",
                  lineHeight: "30px",
                  fontWeight: "400",
                } as CSSProperties
              }
            >
              {
                "조회 및 수정 권한 분리, 발급 중복 방지, 실패 사유·변경 이력 저장. API·운영 데이터 및 구현은 미검증."
              }
            </p>
          </div>
        </div>
      </DesktopBoard>
      <div
        className={"mobile-board"}
        style={{ "--reader-bg": "inherit" } as CSSProperties}
      >
        <div className={"reader-inner"}>
          <p className={"reader-meta"}>{"YERIN PARK / OPTIONAL / 직무 확장"}</p>
          <p className={"reader-meta"}>{"01"}</p>
          <h2 className={"reader-label"}>
            {
              "\n              서비스의 정책을 운영 관점에서 다시 설계하다.\n            "
            }
          </h2>
          <p className={"reader-copy"}>
            {
              "\n              Razer 멤버십 정책을 운영자 콘솔로 확장한 후속 제안.\n            "
            }
          </p>
          <figure className={"reader-figure"}>
            <ZoomMedia
              type={"button"}
              className={"zoom-media"}
              aria-label={"이미지 확대: Evidence / 원본 · 팀 멤버십 정책"}
            >
              <img
                src={"../../assets/projects/razer/c49b67dfe2f05741.png"}
                alt={"Evidence / 원본 · 팀 멤버십 정책"}
                loading={"lazy"}
                decoding={"async"}
              />
            </ZoomMedia>
            <figcaption>{"원본 · 팀 멤버십 정책"}</figcaption>
          </figure>
          <p className={"reader-label"}>{"멤버십 정책"}</p>
          <p className={"reader-copy"}>
            {
              "\n              등급별 혜택, 누적 구매액, 쿠폰 최초 발급 조건. PPT 내부 표기의\n              불일치 포함.\n            "
            }
          </p>
          <p className={"reader-label"}>{"운영 화면 제안"}</p>
          <p className={"reader-copy"}>
            {
              "\n              운영자가 구매 실적·등급·쿠폰 발급 상태를 조회하고 예외 건을\n              확인하는 콘솔.\n            "
            }
          </p>
          <p className={"reader-label"}>{"요구사항"}</p>
          <p className={"reader-copy"}>
            {
              "\n              조회 및 수정 권한 분리, 발급 중복 방지, 실패 사유·변경 이력 저장.\n              API·운영 데이터 및 구현은 미검증.\n            "
            }
          </p>
        </div>
      </div>
    </CaseBoard>
  );
}

function CaseSection02() {
  return (
    <CaseBoard
      className={"case-board"}
      aria-label={"고객 문의가 반복되기 전 정보 탐색의 막힘을 줄이다."}
      data-board-height={"1094"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "1094",
            aspectRatio: "1920 / 1094",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "1094px" } as CSSProperties}
        >
          <div
            className={"bg-white h-[1080px] w-[1920px] relative"}
            data-node-id={"52:13034"}
            data-name={"B2 · Service operations / CX"}
            style={
              {
                position: "relative",
                width: "1920px",
                height: "1094px",
                background: "#fff",
              } as CSSProperties
            }
          >
            <p
              className={
                "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[1.45] left-[144px] not-italic text-[#58705e] text-[16px] top-[46px] w-[1200px] whitespace-pre-wrap"
              }
              data-node-id={"52:13035"}
              style={
                {
                  position: "absolute",
                  left: "144px",
                  top: "96px",
                  width: "1200px",
                  height: "24px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: "600",
                } as CSSProperties
              }
            >
              {"YERIN PARK   /   OPTIONAL / 직무 확장"}
            </p>
            <h2
              className={
                "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[144px] not-italic text-[#222] text-[48px] top-[116px] w-[1632px]"
              }
              data-node-id={"52:13038"}
              style={
                {
                  position: "absolute",
                  left: "144px",
                  top: "132px",
                  width: "1632px",
                  height: "60px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "48px",
                  lineHeight: "60px",
                  fontWeight: "700",
                } as CSSProperties
              }
            >
              {"고객 문의가 반복되기 전 정보 탐색의 막힘을 줄이다."}
            </h2>
            <p
              className={
                "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.5] left-[144px] not-italic text-[#222222cc] text-[23px] top-[187px] w-[1632px]"
              }
              data-node-id={"52:13039"}
              style={
                {
                  position: "absolute",
                  left: "144px",
                  top: "204px",
                  width: "1632px",
                  height: "30px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "20px",
                  lineHeight: "30px",
                  fontWeight: "400",
                } as CSSProperties
              }
            >
              {"고객센터·약관 설계를 서비스 운영 관점으로 확장한 후속 제안."}
            </p>
            <div
              className={
                "absolute bg-[#f1f1f1] h-[564px] left-[144px] top-[270px] w-[804px]"
              }
              data-node-id={"52:13040"}
              data-name={"Evidence / 쿠팡플레이 FAQ 기본 상태"}
              style={
                {
                  position: "absolute",
                  left: "144px",
                  top: "288px",
                  width: "804px",
                  height: "564px",
                } as CSSProperties
              }
            >
              <div
                className={
                  "absolute h-[564px] left-[0.41px] top-0 w-[803.183px]"
                }
                data-node-id={"52:13041"}
                data-name={"원본 이미지 / 실제 고객센터 시안 / 01 · 기본"}
              >
                <EvidenceImage
                  alt={"실제 고객센터 시안 / 01 · 기본"}
                  className={
                    "absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                  }
                  src={"../../assets/projects/coupang-play/11569339342b34f9.png"}
                  loading={"lazy"}
                  decoding={"async"}
                />
              </div>
            </div>
            <span
              className={
                "[word-break:break-word] absolute block  figma-font-pretendard-regular leading-[1.45] left-[144px] not-italic text-[#222222cc] text-[18px] top-[846px] w-[804px]"
              }
              data-node-id={"52:13042"}
              style={
                {
                  position: "absolute",
                  left: "144px",
                  top: "864px",
                  width: "804px",
                  height: "26px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "18px",
                  lineHeight: "26px",
                  fontWeight: "400",
                } as CSSProperties
              }
            >
              {"쿠팡플레이 FAQ 기본 상태"}
            </span>
            <div
              className={
                "absolute bg-[#f1f1f1] h-[564px] left-[calc(50%+12px)] top-[270px] w-[804px]"
              }
              data-node-id={"52:13043"}
              data-name={"Evidence / 검색 결과 없음"}
              style={
                {
                  position: "absolute",
                  left: "972px",
                  top: "288px",
                  width: "804px",
                  height: "564px",
                } as CSSProperties
              }
            >
              <div
                className={
                  "absolute h-[564px] left-[0.41px] top-0 w-[803.183px]"
                }
                data-node-id={"52:13044"}
                data-name={
                  "원본 이미지 / 실제 고객센터 시안 / 03 · 검색 결과 없음"
                }
              >
                <EvidenceImage
                  alt={"실제 고객센터 시안 / 03 · 검색 결과 없음"}
                  className={
                    "absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                  }
                  src={"../../assets/projects/coupang-play/7608085a7ed1c6b7.png"}
                  loading={"lazy"}
                  decoding={"async"}
                />
              </div>
            </div>
            <span
              className={
                "[word-break:break-word] absolute block  figma-font-pretendard-regular leading-[1.45] left-[calc(50%+12px)] not-italic text-[#222222cc] text-[18px] top-[846px] w-[804px]"
              }
              data-node-id={"52:13045"}
              style={
                {
                  position: "absolute",
                  left: "972px",
                  top: "864px",
                  width: "804px",
                  height: "26px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "18px",
                  lineHeight: "26px",
                  fontWeight: "400",
                } as CSSProperties
              }
            >
              {"검색 결과 없음"}
            </span>
            <p
              className={
                "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.5] left-[144px] not-italic text-[#222222cc] text-[23px] top-[901px] w-[1632px] whitespace-pre-wrap"
              }
              data-node-id={"52:13046"}
              style={
                {
                  position: "absolute",
                  left: "144px",
                  top: "938px",
                  width: "1632px",
                  height: "60px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "20px",
                  lineHeight: "30px",
                  fontWeight: "400",
                } as CSSProperties
              }
            >
              {
                "검색 실패 → 관련 주제 재추천 → 문의 진입. 반복 문의를 분류하고 우선순위를 관리하는 운영 제안."
              }
            </p>
          </div>
        </div>
      </DesktopBoard>
      <div
        className={"mobile-board"}
        style={{ "--reader-bg": "inherit" } as CSSProperties}
      >
        <div className={"reader-inner"}>
          <p className={"reader-meta"}>{"YERIN PARK / OPTIONAL / 직무 확장"}</p>
          <p className={"reader-meta"}>{"02"}</p>
          <h2 className={"reader-label"}>
            {
              "\n              고객 문의가 반복되기 전 정보 탐색의 막힘을 줄이다.\n            "
            }
          </h2>
          <p className={"reader-copy"}>
            {
              "\n              고객센터·약관 설계를 서비스 운영 관점으로 확장한 후속 제안.\n            "
            }
          </p>
          <figure className={"reader-figure"}>
            <ZoomMedia
              type={"button"}
              className={"zoom-media"}
              aria-label={"이미지 확대: Evidence / 쿠팡플레이 FAQ 기본 상태"}
            >
              <img
                src={"../../assets/projects/coupang-play/11569339342b34f9.png"}
                alt={"Evidence / 쿠팡플레이 FAQ 기본 상태"}
                loading={"lazy"}
                decoding={"async"}
              />
            </ZoomMedia>
            <figcaption>{"쿠팡플레이 FAQ 기본 상태"}</figcaption>
          </figure>
          <figure className={"reader-figure"}>
            <ZoomMedia
              type={"button"}
              className={"zoom-media"}
              aria-label={"이미지 확대: Evidence / 검색 결과 없음"}
            >
              <img
                src={"../../assets/projects/coupang-play/7608085a7ed1c6b7.png"}
                alt={"Evidence / 검색 결과 없음"}
                loading={"lazy"}
                decoding={"async"}
              />
            </ZoomMedia>
            <figcaption>{"검색 결과 없음"}</figcaption>
          </figure>
          <p className={"reader-copy"}>
            {
              "\n              후속 제안 / 검색 실패 → 관련 주제 재추천 → 문의 진입. 반복 문의\n              분류와 우선순위 관리 기준은 실제 운영 데이터가 확보되면 검증.\n            "
            }
          </p>
        </div>
      </div>
    </CaseBoard>
  );
}

function CaseSection03() {
  return (
    <CaseBoard
      className={"case-board"}
      aria-label={"검증된 동작, 결함 후보, 미검증 항목을 분리하다."}
      data-board-height={"800"}
    >
      <DesktopBoard
        className={"desktop-board"}
        style={
          {
            "--board-height": "800",
            aspectRatio: "1920 / 800",
          } as CSSProperties
        }
      >
        <div
          className={"case-canvas"}
          style={{ width: "1920px", height: "800px" } as CSSProperties}
        >
          <div
            className={"bg-white h-[1080px] w-[1920px] relative"}
            data-node-id={"52:13050"}
            data-name={"B3 · QA / research"}
            style={
              {
                position: "relative",
                width: "1920px",
                height: "800px",
                background: "#fff",
              } as CSSProperties
            }
          >
            <p
              className={
                "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[1.45] left-[144px] not-italic text-[#58705e] text-[16px] top-[46px] w-[1200px] whitespace-pre-wrap"
              }
              data-node-id={"52:13051"}
              style={
                {
                  position: "absolute",
                  left: "144px",
                  top: "96px",
                  width: "1200px",
                  height: "24px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: "600",
                } as CSSProperties
              }
            >
              {"YERIN PARK   /   OPTIONAL / 직무 확장"}
            </p>
            <h2
              className={
                "[word-break:break-word] absolute figma-font-pretendard-bold leading-[normal] left-[144px] not-italic text-[#222] text-[48px] top-[116px] w-[1632px]"
              }
              data-node-id={"52:13054"}
              style={
                {
                  position: "absolute",
                  left: "144px",
                  top: "132px",
                  width: "1632px",
                  height: "60px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "48px",
                  lineHeight: "60px",
                  fontWeight: "700",
                } as CSSProperties
              }
            >
              {"검증된 동작, 결함 후보, 미검증 항목을 분리하다."}
            </h2>
            <p
              className={
                "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.5] left-[144px] not-italic text-[#222222cc] text-[23px] top-[187px] w-[1632px]"
              }
              data-node-id={"52:13055"}
              style={
                {
                  position: "absolute",
                  left: "144px",
                  top: "204px",
                  width: "1632px",
                  height: "30px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "20px",
                  lineHeight: "30px",
                  fontWeight: "400",
                } as CSSProperties
              }
            >
              {"프로젝트별 품질 확인 항목과 향후 사용자 테스트·측정 계획."}
            </p>
            <div
              className={
                "absolute bg-[#f1f1f1] h-[234px] left-[144px] top-[266px] w-[528px]"
              }
              data-node-id={"52:13056"}
              data-name={"Point / Razer"}
              style={
                {
                  position: "absolute",
                  left: "144px",
                  top: "288px",
                  width: "528px",
                  height: "234px",
                } as CSSProperties
              }
            >
              <div
                className={
                  "absolute bg-[#58705e] h-[4px] left-0 top-0 w-[528px]"
                }
                data-node-id={"52:13057"}
                data-name={"Accent line"}
              />
              <p
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[1.45] left-[24px] not-italic text-[#58705e] text-[18px] top-[22px] w-[480px]"
                }
                data-node-id={"52:13058"}
              >
                {"\n                  01 / CHECKED\n                "}
              </p>
              <p
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.3] left-[24px] not-italic text-[#222] text-[34px] top-[60px] w-[480px]"
                }
                data-node-id={"52:13059"}
              >
                {"\n                  Razer\n                "}
              </p>
              <p
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.5] left-[24px] not-italic text-[#222222cc] text-[23px] top-[117px] w-[480px]"
                }
                data-node-id={"52:13060"}
              >
                {
                  "\n                  3D 보기·키 반응, 상세 타건음 버튼 노출, 게스트 주문 진입\n                  로그인 안내.\n                "
                }
              </p>
            </div>
            <div
              className={
                "absolute bg-[#f1f1f1] h-[234px] left-[calc(33.33%+56px)] top-[266px] w-[528px]"
              }
              data-node-id={"52:13061"}
              data-name={"Point / Coupang Play"}
              style={
                {
                  position: "absolute",
                  left: "696px",
                  top: "288px",
                  width: "528px",
                  height: "234px",
                } as CSSProperties
              }
            >
              <div
                className={
                  "absolute bg-[#58705e] h-[4px] left-0 top-0 w-[528px]"
                }
                data-node-id={"52:13062"}
                data-name={"Accent line"}
              />
              <p
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[1.45] left-[24px] not-italic text-[#58705e] text-[18px] top-[22px] w-[480px]"
                }
                data-node-id={"52:13063"}
              >
                {"\n                  02 / CHECKED\n                "}
              </p>
              <p
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.3] left-[24px] not-italic text-[#222] text-[34px] top-[60px] w-[480px]"
                }
                data-node-id={"52:13064"}
              >
                {"\n                  Coupang Play\n                "}
              </p>
              <p
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.5] left-[24px] not-italic text-[#222222cc] text-[23px] top-[117px] w-[480px]"
                }
                data-node-id={"52:13065"}
              >
                {
                  "\n                  회차 리뷰 펼침, 채팅 열기/닫기, 공유 팝업 닫기와 홈 복귀.\n                "
                }
              </p>
            </div>
            <div
              className={
                "absolute bg-[#f1f1f1] h-[234px] left-[calc(66.67%-32px)] top-[266px] w-[528px]"
              }
              data-node-id={"52:13066"}
              data-name={"Point / Balenciaga"}
              style={
                {
                  position: "absolute",
                  left: "1248px",
                  top: "288px",
                  width: "528px",
                  height: "234px",
                } as CSSProperties
              }
            >
              <div
                className={
                  "absolute bg-[#58705e] h-[4px] left-0 top-0 w-[528px]"
                }
                data-node-id={"52:13067"}
                data-name={"Accent line"}
              />
              <p
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[1.45] left-[24px] not-italic text-[#58705e] text-[18px] top-[22px] w-[480px]"
                }
                data-node-id={"52:13068"}
              >
                {"\n                  03 / CANDIDATE\n                "}
              </p>
              <p
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-bold leading-[1.3] left-[24px] not-italic text-[#222] text-[34px] top-[60px] w-[480px]"
                }
                data-node-id={"52:13069"}
              >
                {"\n                  Balenciaga\n                "}
              </p>
              <p
                className={
                  "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.5] left-[24px] not-italic text-[#222222cc] text-[23px] top-[117px] w-[480px]"
                }
                data-node-id={"52:13070"}
              >
                {
                  "\n                  상품 표시 합산과 화면 총액 불일치. 원인·수정 여부 미확인.\n                "
                }
              </p>
            </div>
            <p
              className={
                "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[1.45] left-[144px] not-italic text-[#58705e] text-[20px] top-[590px] w-[804px]"
              }
              data-node-id={"52:13071"}
              style={
                {
                  position: "absolute",
                  left: "144px",
                  top: "570px",
                  width: "804px",
                  height: "32px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "24px",
                  lineHeight: "32px",
                  fontWeight: "600",
                } as CSSProperties
              }
            >
              {"사용자 테스트 계획"}
            </p>
            <p
              className={
                "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.5] left-[144px] not-italic text-[#222] text-[23px] top-[626px] w-[804px]"
              }
              data-node-id={"52:13072"}
              style={
                {
                  position: "absolute",
                  left: "144px",
                  top: "614px",
                  width: "804px",
                  height: "90px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "20px",
                  lineHeight: "30px",
                  fontWeight: "400",
                } as CSSProperties
              }
            >
              {
                "UT: 동일 사용자 과제 기반 성공 여부·완료 시간·재탐색 횟수. 참여자 모집 및 테스트는 아직 진행하지 않음."
              }
            </p>
            <p
              className={
                "[word-break:break-word] absolute figma-font-pretendard-semibold leading-[1.45] left-[calc(50%+12px)] not-italic text-[#58705e] text-[20px] top-[590px] w-[804px]"
              }
              data-node-id={"52:13073"}
              style={
                {
                  position: "absolute",
                  left: "972px",
                  top: "570px",
                  width: "804px",
                  height: "32px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "24px",
                  lineHeight: "32px",
                  fontWeight: "600",
                } as CSSProperties
              }
            >
              {"측정 계획"}
            </p>
            <p
              className={
                "[word-break:break-word] absolute figma-font-pretendard-regular leading-[1.5] left-[calc(50%+12px)] not-italic text-[#222] text-[23px] top-[626px] w-[804px]"
              }
              data-node-id={"52:13074"}
              style={
                {
                  position: "absolute",
                  left: "972px",
                  top: "614px",
                  width: "804px",
                  height: "90px",
                  fontFamily: "Pretendard,sans-serif",
                  fontSize: "20px",
                  lineHeight: "30px",
                  fontWeight: "400",
                } as CSSProperties
              }
            >
              {
                "GA4: 체험 진입, 상세 옵션 선택, 로그인 안내, 구매 전 이탈 이벤트 정의. 태그 설치 및 데이터 수집은 미진행."
              }
            </p>
          </div>
        </div>
      </DesktopBoard>
      <div
        className={"mobile-board"}
        style={{ "--reader-bg": "inherit" } as CSSProperties}
      >
        <div className={"reader-inner"}>
          <p className={"reader-meta"}>{"YERIN PARK / OPTIONAL / 직무 확장"}</p>
          <p className={"reader-meta"}>{"03"}</p>
          <h2 className={"reader-label"}>
            {
              "\n              검증된 동작, 결함 후보, 미검증 항목을 분리하다.\n            "
            }
          </h2>
          <p className={"reader-copy"}>
            {
              "\n              프로젝트별 품질 확인 항목과 향후 사용자 테스트·측정 계획.\n            "
            }
          </p>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"01 / CHECKED"}</p>
            <h3 className={"reader-label"}>{"Razer"}</h3>
            <p className={"reader-copy"}>
              {
                "\n                3D 보기·키 반응, 상세 타건음 버튼 노출, 게스트 주문 진입 로그인\n                안내.\n              "
              }
            </p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"02 / CHECKED"}</p>
            <h3 className={"reader-label"}>{"Coupang Play"}</h3>
            <p className={"reader-copy"}>
              {
                "\n                회차 리뷰 펼침, 채팅 열기/닫기, 공유 팝업 닫기와 홈 복귀.\n              "
              }
            </p>
          </div>
          <div className={"reader-card"}>
            <p className={"reader-meta"}>{"03 / CANDIDATE"}</p>
            <h3 className={"reader-label"}>{"Balenciaga"}</h3>
            <p className={"reader-copy"}>
              {
                "\n                상품 표시 합산과 화면 총액 불일치. 원인·수정 여부 미확인.\n              "
              }
            </p>
          </div>
          <p className={"reader-label"}>{"사용자 테스트 계획"}</p>
          <p className={"reader-copy"}>
            {
              "\n              UT: 동일 사용자 과제 기반 성공 여부·완료 시간·재탐색 횟수. 참여자\n              모집 및 테스트는 아직 진행하지 않음.\n            "
            }
          </p>
          <p className={"reader-label"}>{"측정 계획"}</p>
          <p className={"reader-copy"}>
            {
              "\n              GA4: 체험 진입, 상세 옵션 선택, 로그인 안내, 구매 전 이탈 이벤트\n              정의. 태그 설치 및 데이터 수집은 미진행.\n            "
            }
          </p>
        </div>
      </div>
    </CaseBoard>
  );
}

export default function ServicePlanningPage() {
  return (
    <>
      <ProjectMain
        id={"content"}
        className={"project-page btrack"}
        tabIndex={-1}
        hasReading={true}
      >
        <h1 className={"sr-only"}>
          {"Service Planning / B-Track · 서비스 기획"}
        </h1>
        <ReadingControls />
        <CaseSection01 />
        <CaseSection02 />
        <CaseSection03 />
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
