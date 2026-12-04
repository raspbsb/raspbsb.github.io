// 제출용 상세. 서비스 전체 기능과 개인 작업을 구분한다.
const block = (title, paragraphs = [], bullets = []) => ({ title, paragraphs, bullets });
const section = (title, blocks) => ({ title, blocks });
export const projectDetails = {
  "portfolio-plus": {
    sections: {
      overview: section("프로젝트 소개", [block("프로젝트를 등록하고 탐색하는 포트폴리오 서비스", ["창작자와 개발자가 프로젝트를 등록하고 방문자가 갤러리에서 탐색하는 서비스입니다. GitHub 저장소 정보를 활용한 AI 분석 기능을 포함합니다. 오르미 3차 프로젝트에서 5인 팀장과 React 프론트엔드 개발을 맡았습니다."])]),
      contribution: { title: "배정호 작업 영역", layout: "roles", blocks: [
        block("팀장·기획", [], ["스토리보드 초안을 총괄하고 메인·갤러리·등록 및 수정 화면의 스토리보드를 작성했습니다.", "기획 발표 슬라이드의 구성을 설계하고 자료를 검수했습니다."]),
        block("등록·수정 화면", [], ["React·Vite 환경에서 포트폴리오 등록·수정 에디터를 개발했습니다.", "기본 정보와 이미지 입력 UI, 입력값 검증, 저장 요청에 필요한 데이터 구조를 다뤘습니다."]),
        block("데이터·AI 연동", [], ["작품 정보와 이미지를 Supabase DB·Storage에 연결하고 관련 스키마와 접근 정책 작업에 참여했습니다.", "GitHub 저장소 정보를 활용하는 Alan AI 분석·초안 생성 기능의 Edge Functions 연동에 참여했습니다."])
      ] },
      features: section("사용 기술과 구현 흐름", [
        block("React · Vite · MUI", ["등록과 수정에서 공통 입력 화면을 사용하며 프로젝트 기본 정보와 이미지 상태를 저장 요청 데이터로 구성했습니다."]),
        block("Supabase DB · Storage · Edge Functions", ["작품 본문과 이미지 데이터를 연결하고 GitHub 분석·초안 생성 결과를 에디터에 반영하는 흐름에 참여했습니다. AI 응답 지연·실패 대응은 최종 반영 범위를 확정하지 않아 구현 성과로 기재하지 않았습니다."])
      ]),
      results: section("결과물", [block("등록·수정 에디터", ["상단의 배포 사이트에서 서비스를, GitHub에서 에디터와 저장 로직을 확인할 수 있습니다. 등록·수정은 로그인 후 이용하는 기능입니다. 대표 이미지는 발표자료 33쪽의 최종 화면 시안이며, 아래 이미지는 44쪽의 구현 화면입니다."], []), { images: [{src:"./images/projects/portfolio-editor.png",alt:"발표자료에 기록된 에디터의 GitHub AI 분석 결과 화면"}] }])
    },
    references: [
      {label:"등록·수정 에디터 코드",url:"https://github.com/raspbsb/EST_FE_13_3rd_Project/blob/main/app/src/pages/PortfolioEditor.jsx"},
      {label:"작품·이미지 저장 코드",url:"https://github.com/raspbsb/EST_FE_13_3rd_Project/blob/main/app/src/services/portfolioService.js"},
      {label:"등록 기능 작업 커밋",url:"https://github.com/raspbsb/EST_FE_13_3rd_Project/commit/96b0cf4e4"}
    ]
  },
  rounz: {
    sections: {
      overview: section("프로젝트 소개", [block("데이터 기반 상품 탐색", ["오르미 2차 팀 프로젝트로 ROUNZ 사이트를 리뉴얼했습니다. 상품 목록을 데이터로 렌더링하고 사용자가 여러 조건을 조합해 상품을 탐색하는 흐름을 Vanilla JavaScript로 구성했습니다."])]),
      contribution: {title:"배정호 작업 영역",layout:"roles",blocks:[
        block("상품 데이터·목록",[],["상품 데이터를 수집·구조화하고 JSON 데이터를 사용해 상품 목록을 렌더링했습니다.","선택 조건을 조합하는 복합 필터를 구현했습니다."]),
        block("기능 구현·연동",[],["팀원이 작성한 정렬·페이지네이션 모듈을 상품 목록에 연동했습니다.","회원가입 폼 입력값 검증과 실시간 피드백을 구현했습니다."]),
        block("협업 운영 지원",[],["개발 컨벤션과 파일 구조를 정리했습니다.","GitHub 코드 리뷰와 일정 관리를 지원했습니다."])
      ]},
      features: section("사용 기술과 구현 흐름", [
        block("JavaScript · JSON · HTML · SCSS",["상품 배열과 필터 조건 객체를 분리하고 필터 → 정렬 → 페이지네이션 → 렌더링 순서로 연결했습니다. 입력 조건을 바꿔도 같은 처리 순서를 유지하도록 구성했습니다."]),
        block("회원가입 입력값 검증",["이메일·비밀번호·비밀번호 확인·이름·전화번호의 입력값을 검사하고 입력 상태에 따른 피드백을 표시했습니다."])
      ]),
      results: section("결과물",[block("상품 목록 · 복합 필터",["상단 사이트 보기에서 상품 목록과 필터를 확인할 수 있습니다. 대표 화면은 직접 담당한 복합 필터 화면이며, 아래는 회원가입 검증 화면입니다." ]),{images:[{src:"./images/projects/rounz-signup-validation.png",alt:"직접 구현한 ROUNZ 회원가입 폼 유효성 검사 화면"}]}])
    }
  },
  "est-camp": {
    sections: {
      overview: section("프로젝트 소개",[block("교육 플랫폼 랜딩 페이지 리뉴얼",["오르미 1차 팀 프로젝트에서 6인 팀장을 맡았습니다. 팀원이 같은 기준으로 화면을 구현할 수 있도록 공통 레이아웃 사양을 정하고, 담당 자료 안내 섹션 하나를 구현했습니다."])]),
      contribution: {title:"배정호 작업 영역",layout:"roles",blocks:[
        block("공통 레이아웃 설계",[],["1440px 데스크톱을 기준으로 1200px 컨테이너·12열 그리드·24px 거터를 공통 사양으로 정했습니다.","팀에 사양을 공유해 개별 페이지의 작업 기준을 맞췄습니다."]),
        block("직접 구현",[],["담당 페이지에서 자료 안내 섹션 하나를 HTML·CSS로 구현했습니다.","전체 사이트의 화면 구현과 공통 설계 기여는 구분했습니다."]),
        block("팀장",[],["6인 팀의 화면 작업 기준을 조율했습니다.","공통 레이아웃을 각 담당 화면에 적용할 수 있도록 정리했습니다."])
      ]},
      features: section("사용 기술과 구현 흐름",[block("HTML · CSS",["컨테이너·정렬·간격과 같은 반복 속성을 공통 클래스로 정리했습니다. 공통 사양 설계와 개별 섹션 퍼블리싱을 함께 경험했습니다."])]),
      results: section("결과물",[block("자료 안내 섹션",["상단의 대표 화면은 발표자료 52쪽에 포함된 담당 영역 캡처입니다. 전체 페이지는 배포 사이트에서, 공통 클래스와 섹션 마크업은 GitHub에서 확인할 수 있습니다."])])
    },
    references:[{label:"공통 레이아웃 CSS",url:"https://github.com/raspbsb/my-EST_FE_13_1st_Project/blob/main/css/common.css"}]
  },
  "pixel-starships": {
    sections: {
      overview: section("프로젝트 소개",[block("전략 편집과 전투 조건 비교를 위한 개인 웹 도구",["Pixel Starships를 플레이하며 필요한 배치·행동 규칙 편집과 전투 조건 비교를 웹 도구로 구성했습니다. 전략 에디터와 DPS 계산기는 각각 실행할 수 있으며 postMessage로 선택한 크루 스탯과 계산 결과를 전달합니다. 여기서 AI는 게임 안의 조건부 행동 규칙을 뜻합니다."])]),
      contribution: {title:"배정호 작업 영역",layout:"roles",blocks:[
        block("직접 정한 요구사항",[],["함선 이미지 위 시설·크루 배치, 행동 규칙 순서 편집과 저장·복원 흐름의 요구사항을 정리했습니다.","계산기에서 비교할 시설·탄약·전력·크루 조건과 에디터 연동 흐름을 정리했습니다."]),
        block("Codex 활용 개발",[],["Codex에 구현·수정 작업을 위임하며 기능을 구체화했습니다.","아래 프로젝트 기능 전체를 직접 단독 구현한 것으로 표기하지 않습니다. 직접 작성한 코드의 범위는 작업별 근거가 확정된 항목에 한해 설명합니다."]),
        block("직접 검토·검증",[],["입력 조건과 시설별 표시값, 에디터·계산기 연동 결과를 검토하고 수정 사항을 요청했습니다.","저장·복원과 백업 동작의 사용자 확인 기록을 바탕으로 요구사항을 보완했습니다. 현재 게임 공식에 대한 계산 정확도를 보장하는 성과로 쓰지 않습니다."])
      ]},
      features: section("사용 기술과 프로젝트 기능",[
        block("React · TypeScript · SVG | 전략 에디터",["함선 이미지 위 시설·크루 배치와 행동 규칙 편집을 지원합니다. SVG와 좌표 변환을 사용해 확대·이동 중에도 배치 위치를 유지합니다."]),
        block("IndexedDB · JSON | 저장과 복원",["자동 저장과 새로고침 후 복원, 실행 취소·다시 실행, JSON 백업을 지원합니다."]),
        block("React · Vite | DPS 계산기",["시설별 DPS와 크루 스탯별 변화, 함선 전체 합계를 표시하고 계산 설정을 저장·공유합니다."]),
        block("postMessage | 두 앱 연결",["에디터에서 선택한 지원 크루 스탯을 계산기에 전달하고 결과를 돌려받습니다. 메시지 출처·발신 창·세션·요청 ID를 확인하며 취소와 시간 초과를 처리하는 기능 범위입니다."])
      ]),
      results: section("결과물",[block("전략 에디터와 DPS 계산기",["상단의 두 링크로 각각의 도구를 바로 열 수 있습니다. 저장소는 비공개이므로 접근할 수 없는 GitHub 링크를 노출하지 않습니다. 기능 설명은 작업 기록의 범위이며 이번 사이트 개편에서 계산 공식이나 전체 앱 동작을 재검증한 결과는 아닙니다."]),{images:[{src:"./images/projects/pss-dps-calculator.png",alt:"DPS 계산기의 시설별 입력과 피해 유형별 합계 화면"}]}])
    }
  }
};
