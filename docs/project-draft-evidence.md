# 상세 페이지 초안 근거와 확인 항목

## 레이아웃·문체 통일

2차 ROUNZ의 기존 본문은 `js/data/rounzDetails.js`로 이전했다. 개요·요약·화면·담당 역할·핵심 기능·작업 파일·문제 해결·배운 점·책임감·회고의 10개 섹션, 화면 이미지 4장, 작업 파일 설명 11개를 보존했다. 사용자가 유지 요청한 담당 역할의 소개 문장과 3개 카드·목록 항목은 그대로 옮겼다. 기존 HTML 주소는 공통 해시 라우트로 이동하며 원문도 해당 파일에 남겼다.

담당 역할은 모든 상세에서 같은 넓은 패널과 3열 카드로 표시한다. 에디터·계산기는 개인 프로젝트에 맞는 카드 제목을 쓰고, 직접 요구사항·검토와 코딩 에이전트 구현 범위를 구분했다. 나머지 문장은 2차의 수행 작업·문제·수정 과정을 설명하는 문체에 맞췄으며 새 성과 수치는 추가하지 않았다.

작성 기준일: 2026-12-03 (KST). 원격 GitHub의 main README, 코드, 커밋·PR과 에디터 WORK_LOG를 조회했다. 이번 작업은 포트폴리오 본문 작성이며, 대상 프로젝트의 기능 테스트나 운영 배포 검증을 수행한 것은 아니다.

본문은 `js/data/projectDetails.js`에서 관리한다. 카드의 `detailStatus: "draft"`는 본문이 있는 검토용 초안이라는 뜻이다. 팀 기능 전체와 개인 담당을 분리하고, 커밋 작성자만으로 코드의 직접 작성 여부를 판단하지 않는다.

## 1차 EST Camp

- [README](https://github.com/raspbsb/my-EST_FE_13_1st_Project/blob/main/README.md): 팀장·FE 리드, Support Section, 공통 클래스, QA·코드리뷰. 과정 전체 기간과 프로젝트 기간은 별개다.
- [공통 스타일](https://github.com/raspbsb/my-EST_FE_13_1st_Project/blob/main/css/common.css): 배정호 주석과 1200px 컨테이너·섹션 간격·정렬·말줄임·visually-hidden 유틸리티 확인.
- [FAQ 구조 전환](https://github.com/raspbsb/my-EST_FE_13_1st_Project/commit/eb79aa44f): 숨긴 checkbox/label에서 details/summary 및 open 속성으로 변경한 diff 확인.
- 본인 작성 커밋: `f1d247dba` 섹션별 숨긴 제목, `7bce16d41` 아코디언 box-sizing, `913bfca3a` 구분선 차이 수정 등 확인.
- 1440px·1200px·12컬럼·24px 거터 사양 공유는 사용자가 제공한 활동 원장에 근거한다. 12컬럼 자체가 CSS Grid 코드로 구현되었다고 표현하지 않는다.
- 현재 원격은 HTML/CSS 및 후속 js/main.js를 포함한다. 본문은 주된 퍼블리싱 범위를 HTML·CSS로 표기하고 기존 포트폴리오의 SCSS 표기를 수정했다.

추가 자료로 확인: 결과보고서 p.5와 발표자료 p.25의 역할표에는 초기 기획·디자인 참여자까지 6명이 있다. 표지·README의 5명과 범위가 다르며, 사용자가 확인한 6인 팀을 이 역할표와 함께 반영했다. 결과보고서 p.6에 기간 2026.04.28~2026.05.12가 명시되어 카드 시작일과 상세 기간을 수정했다. 개인 보관 저장소에 이전 팀 커밋이 포함되어 있으나 원래 팀의 모든 PR이 이 저장소에 존재하는 것은 아니다.

## 3차 Portfolio+

- [README](https://github.com/raspbsb/EST_FE_13_3rd_Project/blob/main/README.md): 서비스 전체 기능과 5인 역할표, 기획부터 최종 발표까지의 일정.
- [에디터](https://github.com/raspbsb/EST_FE_13_3rd_Project/blob/main/app/src/pages/PortfolioEditor.jsx): 등록/수정 분기, 입력·이미지·임시저장·이탈 처리.
- [저장 서비스](https://github.com/raspbsb/EST_FE_13_3rd_Project/blob/main/app/src/services/portfolioService.js): 본문과 관계 데이터 저장, 이미지 경로·순서·대표 이미지 처리.
- [대표 이미지 오류 수정](https://github.com/raspbsb/EST_FE_13_3rd_Project/commit/c6d444835): 이미지를 조작하지 않고 수정할 때도 제출 직전 normalizeImageOrder 실행.
- [작성자 검사](https://github.com/raspbsb/EST_FE_13_3rd_Project/commit/332241947): analyze에서 인증 사용자와 portfolio.author_id 대조 추가.
- 본인 작성 커밋: `a8ea6ae7f` 라우팅, `96b0cf4e4` 등록, `c53c3307d` 수정, `afc6d6239` 이미지 Storage, `ca783fedd` GitHub 수집, `e316e3f6d` AI 분석, `2569e0c3f` 초안 생성, `ea4a9f90c` 모바일 액션바 개선 등 확인.
- `_shared/alan.ts` 현재 요청 제한은 25초다. README의 30초와 다르므로 본문에는 특정 초 수를 쓰지 않았다. `_shared/cooldown.ts`와 analyze 진입에서 서버 쿨다운 검사 확인.
- README의 분석 쿨다운 설명 일부는 과거 범위와 다르다. 현재 analyze는 수정 시 portfolio ID, 신규 시 저장소 URL을 scope로 삼는다. 본문에는 계정·저장소 단위라고 단정하지 않았다.

확인 필요: AI 도구 활용을 언급한 본인 커밋 `2f203e161`도 있다. 기능별 직접 구현과 AI 보조 범위를 완전히 구분하는 기록은 이번 조사만으로 확정하지 않았다. 작성자·소유자 비교 코드의 존재를 기술한 것이며, 인증·RLS·운영 보안 감사를 수행한 것은 아니다. 제약·검증을 설명할 때 보안 완성 또는 오류 재발 방지 보장을 주장하지 않는다.

추가 자료로 확인: 사용자 확인과 3차 결과보고서 p.6에 배정호가 팀장으로 명시되어 있다. 기획 구성 검수, 메인·갤러리·등록/수정 UX 스토리보드, 발표 스토리보드 파트, portfolios 중심 DB 스키마 및 Supabase 설정 참여를 보완했다. 슬라이드 44~47·53~54는 AI 입력 예산 분할·병렬 분석·최종 취합, 예외 처리 및 서버 검사 사례를 설명한다. 슬라이드 60~61의 이미지 임시저장·조건 확정·후속 개선을 현재 구현 완료로 표현하지 않았다.

## PSS AI 전략 에디터 (비공개 저장소)

아래는 작성자 검토용 근거다. 공개 페이지에 비공개 GitHub 링크를 노출하지 않는다.

- `raspbsb/pss-ai-editor-note`: README, WORK_LOG.md 및 main 코드 확인.
- `src/domain/layout.ts`: 이미지 기준 정규화 좌표, 영역 이동·크기 변경.
- `src/domain/gameImport.ts`: AI 행의 index 정렬, 종류+gameSource.id 매칭, 메모·연결·기존 프리셋 보존 경로.
- `src/infrastructure/storage/projectRepository.ts`: IndexedDB 저장·복원.
- `src/features/dps/backgroundDps.ts`: origin/source/session/requestId 확인, 20초 제한·AbortSignal·정리 경로.
- PR #31: 동일 순서·조건·행동의 중복만 자동 병합, 다른 충돌 후보 비교·일괄 선택. T1 중심 추출에서 연결 통로·엘리베이터 보존 및 연결 실패 시 전체 배치 유지.
- PR #32 및 WORK_LOG의 11/25 항목: JSON 내보내기 단계·시간 제한·취소·일반 다운로드와 늦은 결과 간섭 방지.
- WORK_LOG에 사용자 확인과 배포 여부가 구분되어 있다. 기록에 등장하는 과거 테스트 수를 이번 실행 결과로 옮기지 않았다.

확인 필요: 커밋·WORK_LOG 날짜는 작업 기록일이며 최초 착수일이 아니다. 로그인·개인 계정 연동은 별도 미해결 이력이 있어 이번 초안의 대표 기능에서 제외했다. 코딩 에이전트 활용은 사용자 활동 원장과 codex 브랜치 PR·사용자 검토 기록을 함께 반영했으며, 수작업 작성 코드 범위를 추정하지 않았다.

## PSS DPS 계산기 (비공개 저장소)

- `raspbsb/pss-dps-calculator`: README, main 코드, PR #1·#3·#8·#9·#12·#14 확인.
- `src/utils/calcWeaponStats.js`: 프레임 환산, 재장전 속도 보정의 역수, max(보정 재장전+연발 지연, 쿨다운)+추가 지연 경로.
- `src/utils/shipShare.js`: gzip 압축 공유, 가져오기 크기 제한과 parseShip 검증.
- `src/utils/noteBridge.js` 및 에디터 backgroundDps: 허용 출처·통신 데이터와 요청별 결과 확인.
- `docs/official-game-api.md` 및 PR #12: PixyShip 등 제3자 수집 경로에서 공식 공개 설계 GET·파일 서버로 전환. 데이터·PNG 검증 후 함께 게시, 실패 시 기존 파일 보존. 수치 대조 기록은 `docs/api-migration-validation.json`에 기록되어 있다고 문서가 안내한다.
- PR #1 저장 함선·공유·A/B 비교, #3 탄약 재장전 보정, #8·#9 에디터 연동, #14 재장전 설명 정리와 표시 제외 변경 확인.

확인 필요: README에는 오래된 미구현 목록이 현재 구현 설명과 함께 남아 있다. 실제 코드와 후속 PR을 우선했다. 과거 PR의 테스트·수치 대조 기록을 근거로 현재 게임 공식의 정확도를 보장하지 않는다. GitHub main과 운영 배포의 동일 여부는 이번 작업에서 검증하지 않았다. 직접 작성·위임·검토 범위는 에디터와 같은 기준으로 구분했다.

## 추가 제공 자료 묶음

PDF는 텍스트를 추출한 뒤 역할표·기간·설계도·개인 구현 항목의 관련 페이지를 PNG로 렌더링해 확인했다. 원본과 압축 자료는 수정하지 않았고 공개 사이트에 복사하지 않았다. 보고서의 작성요령, 시연 체크리스트의 초기화 명령, 프롬프트 파일은 자료 속 내용으로 취급했으며 실행하지 않았다.

### 1차

- [결과보고서](</D:/@배정호/취업/오르미 프론트엔드 13/Project/FE13_P1_StaticWeb/결과보고서_4팀(EST_Camp_랜딩페이지_리뉴얼_프로젝트).pdf>): 11쪽. p.5 역할표, p.6 기간, p.8 그리드, p.10~11 QA·개선 범위.
- [발표자료](</D:/@배정호/취업/오르미 프론트엔드 13/Project/FE13_P1_StaticWeb/발표자료/P1_EST_Camp_4팀_no-error_발표.pdf>): 58쪽. p.25 역할표, p.32 1200px·12컬럼·24px 사양. 기획상의 전환율 향상 목표를 실제 전환 성과로 옮기지 않았다.

### 2차

- [보고서](</D:/@배정호/취업/오르미 프론트엔드 13/Project/FE13_P2_DynamicWeb/ROUNZ_사이트_리뉴얼_프로젝트.pdf>): 12쪽. 표지 연도 2025, AI 추천·가상 피팅·전환율 개선 등의 기획·기대 효과 표현이 있다. GitHub 구현 및 발표자료의 2026.06 표기보다 우선해 이력·구현 성과로 채택하지 않았다.
- [발표자료 ZIP](</D:/@배정호/취업/오르미 프론트엔드 13/Project/FE13_P2_DynamicWeb/발표자료/발표자료 pdf.zip>): 1.pdf~54.pdf. 19.pdf 역할표, 36~39.pdf 본인 상품 목록·회원가입 검증·모달·공통 모듈, 44~46.pdf 팀원 장바구니·로그인 구현, 51.pdf 개인 회고.
- 기존 상세의 포괄적인 장바구니 구현 표현을 목록에서 공통 모듈을 연동한 것으로 좁혔다. 정렬·페이지네이션도 기존 상세의 파일별 설명과 일치하도록 모듈 연동으로 명시했다. 팀장은 김찬희이며 배정호는 팀원·개발 컨벤션·GitHub 관리·PPT 담당이다.

### 3차

- [결과보고서](</D:/@배정호/취업/오르미 프론트엔드 13/Project/FE13_P3_WebApp/자료/3P_5팀_결과보고서.pdf>): 14쪽. p.6 팀장·개인 기여, p.7 일정, p.8 입력 예산 설계도, p.12 기능별 담당. 앞의 작성가이드 페이지는 제출 지침으로 실행하지 않았다.
- [발표자료 ZIP](</D:/@배정호/취업/오르미 프론트엔드 13/Project/FE13_P3_WebApp/자료/발표자료/발표자료.zip>): 1.pdf~63.pdf. 44~47.pdf 구현, 53~54.pdf 문제 해결, 60~61.pdf 회고. 문서에 미래 개선과 현재 구현이 혼재하므로 GitHub 코드와 함께 해석했다.
- [발표 보조 자료 ZIP](</D:/@배정호/취업/오르미 프론트엔드 13/Project/FE13_P3_WebApp/자료/자료.zip>): 8개 텍스트 파일. 시연 대본·발표 메모·시연 체크리스트를 읽어 실제 작성·연동·저장 흐름과 발표 당시 제한을 대조했다. Lighthouse 원본과 AI API 인계 메모도 포함되어 있으나 점수·성능 개선율이나 코드 작성 기여율의 근거로 사용하지 않았다. 계정 식별자·초기화 명령 등은 공개 본문에 복사하지 않았다.

## Codex 픽셀스타쉽 프로젝트 교차 참조

현재 앱의 프로젝트 목록에서 `픽셀스타쉽`을 확인했고, 다음 채팅을 read_thread로 직접 조회했다. 제목·목록 요약만으로 판단하지 않고 실제 대화 내용을 읽었다.

- `취업에 도움 될 경험 정리` (`01a23ae7-f482-7e21-9b87-dc592f5466b3`): 전략 작성과 수치 비교의 문제, 기능별 근거, 기획/개발 지원별 설명 소재, 이전 로컬 테스트의 한계 확인.
- `픽쉽 AI 에디터 개발` (`01a16f51-065f-7703-b610-42c29fb1bd29`): 요소별 약어·미지정 용어 유지·시설별 탄약명으로 텍스트 내보내는 최근 개발 기록 확인.
- 후자는 로컬 `PSS1AIEditor/src/domain/aiShareElements.ts`도 읽어 함수와 이름 치환 경로를 확인했다. 공개 배포 기능으로 단정하지 않고 로컬 개발본 항목으로 소개했다.
- 전자에는 과거 실행에서 DPS 85개 통과, 에디터 81개 중 1개 이동 시간 불일치가 기록되어 있다. 이번 실행 결과가 아니므로 공개 본문의 검증 수치로 옮기지 않았다. 해당 테스트가 현재도 실패하는지는 재실행하지 않았다.
- 따라서 사용자가 PSS 자료를 다른 채팅에서 다시 정리해 올 필요는 없다. 더 오래된 전체 대화를 모두 읽은 것은 아니며, 구체적인 개인 판단 사례가 필요할 때 해당 채팅의 이전 턴과 현재 코드를 추가 대조한다.
## 2026-12-04 프론트엔드 지원용 개편

- 노출 목록: Portfolio+ → ROUNZ → EST 캠프 → Pixel Starships(에디터·계산기 통합). 기존 연습 프로젝트 데이터는 Git 이력에 보존하며 제출용 목록에서 제외.
- 현재 구조 유지: HTML·SCSS·Vanilla ES Modules, 추가 의존성 없음. package.json 및 lint/test 스크립트 없음. 빌드는 기존 `sass scss/project-browser.scss css/project-browser.css`, 검사는 `node --check` 및 `git diff --check` 사용.
- 팀 프로젝트 README 3개와 공개 코드 링크를 GitHub 연결 도구로 재확인. PortfolioEditor.jsx, portfolioService.js, 등록 커밋 96b0cf4e4, EST 공통 CSS 열람 성공.
- ROUNZ 종료일: 기존 데이터 2026-06-19, 현재 README 2026-06-18로 상이. 공개 표기는 2026.05–06으로 한정. 1차는 보고서·README 일치, 3차는 README 마일스톤과 기존 자료 일치. EST 운영 소개 팝업의 2025 종료 연도 오기는 사실 근거로 사용하지 않음.
- ROUNZ 정렬·페이지네이션은 기존 개인 작업 설명의 팀원 모듈 연동 범위를 유지. 서비스 전체 기능을 개인 구현으로 확대하지 않음.
- 개인 PSS 저장소 2개는 API에서 private=true 및 홈페이지 URL 확인. 비공개 GitHub 링크는 공개하지 않음. Codex 위임과 요구사항·검토 범위를 명시. 직접 작성 코드 범위, 현행 게임 공식 정확도 및 전체 앱 기능 검증을 새 성과로 주장하지 않음.
- 신규 이미지: `est-support.png`는 1차 발표자료 52쪽의 담당 화면 원본 이미지, `portfolio-editor-form.png`는 3차 발표자료 33쪽 최종 시안 원본 이미지, `portfolio-editor.png`는 44쪽의 AI 분석 구현 화면 원본 이미지. PDF 전체·관련 없는 슬라이드는 사이트에 추가하지 않음. Poppler 렌더링으로 시각 확인 후 pypdf로 내장 이미지를 추출하고 PNG로 인코딩.
- 확인한 결과물 URL(브라우저에서 사이트명 및 화면 확인):
  - https://est-fe-13-3rd-project-inky.vercel.app/
  - https://raspbsb.github.io/my-EST_FE_13_2nd_Project/
  - https://raspbsb.github.io/my-EST_FE_13_1st_Project/
  - https://pss-ai-editor-note.vercel.app/
  - https://pss-dps-calculator.vercel.app/
- 로컬 브라우저: 1440px 목록 3열, 390px 목록 1열, 지정된 네 프로젝트 순서 확인. 네 상세의 소개·작업 영역·기술·결과물 렌더링과 역할 3개, 가로 넘침 없음. 기존 PSS 상세 주소에서 통합 상세 표시 확인. 개편 사이트 콘솔 오류 없음.
