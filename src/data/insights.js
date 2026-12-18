// 프로젝트별 기여 범위 · 직접 쓴 코드 · 고친 결정 · 회고
// 키는 content.js 의 프로젝트 id. 항목이 없는 섹션은 상세 페이지에서 자동으로 숨겨집니다.

const SB = "https://github.com/yhoon3002/schedule-bot/blob/4e284f2860d3d7f92ad492a2d5cbb4866b55f7e3/backend/routes";
const SBC = "https://github.com/yhoon3002/schedule-bot/commit";
const SF = "https://github.com/yhoon3002/snapforge/commit";

export const INSIGHTS = {
  /* ───────────── 실무 ───────────── */
  "public-dashboard": {
    part: {
      mine: "통합 대시보드 카드 10여 종, 개별 대시보드, 구역별 위험 상세 화면 퍼블리싱. 개별 대시보드 API 연동. SVG 차트와 히트맵. FSD 폴더 구조 정리와 ESLint 규칙",
      others: "나머지 화면, 백엔드, AI 모델",
    },
    decisions: [
      {
        title: "차트 곡선이 실제 값 범위를 벗어나 보이던 문제",
        decision: "라인 차트를 SVG로 그리면서 점과 점을 부드러운 곡선으로 이었습니다.",
        problem: "값이 갑자기 바뀌는 구간에서 곡선이 실제 값보다 위아래로 튀어나갔습니다. 0보다 작거나 최댓값보다 큰 값이 있는 것처럼 보였는데, 위험 지표를 보는 화면이라 그냥 둘 수 없었습니다.",
        fix: "곡선이 두 점 사이의 값을 넘지 않는 방식(단조 3차 보간)으로 바꿨습니다.",
        learned: "차트는 예쁜 것보다 틀리지 않는 게 먼저라는 걸 다시 느꼈습니다.",
      },
    ],
    retro: {
      good: "차트를 라이브러리 없이 그려서 디자인 시안과 똑같이 맞출 수 있었습니다.",
      bad: "대신 축, 툴팁, 화면 크기 대응을 차트마다 따로 챙겨야 했습니다. 공통으로 쓸 부분을 더 일찍 묶어 뒀으면 좋았을 것 같습니다.",
      next: "차트가 많을 땐 라이브러리를 쓸지 먼저 따져 보고, 직접 그린다면 공통 부분부터 만드는 게 좋다고 생각했습니다.",
    },
  },

  "pipeline-admin": {
    part: {
      mine: "공통 컴포넌트 30여 종과 다크/라이트 테마, 레이아웃과 라우팅, API 호출 구조(axios, useFetch 훅), SSO 로그인과 세션 처리, 대시보드와 관리 화면 대부분, 배포 후 오류 화면 문제 해결",
      others: "백엔드 API와 배치 시스템",
    },
    decisions: [
      {
        title: "새 버전을 배포하면 오류 화면이 뜨던 문제",
        decision: "처음 로딩을 줄이려고 화면 파일을 나눠서 필요할 때 불러오게(lazy loading) 했고, nginx는 기본 설정으로 배포했습니다.",
        problem: "배포를 하면 이전 버전을 열어 두고 있던 사용자 브라우저가 이미 지워진 옛날 파일을 찾다가 오류 화면을 띄웠습니다.",
        fix: "nginx 캐시 설정을 고쳐서 첫 HTML은 항상 새로 받게 했습니다. 그리고 파일을 못 불러오면 새 버전이 나왔는지 확인하고, 그렇다면 딱 한 번만 새로고침하도록 만들었습니다.",
        learned: "파일을 나눠 불러올 때는 배포와 캐시까지 같이 생각해야 한다는 걸 배웠습니다.",
      },
      {
        title: "응답이 늦은 요청이 두 번 실행될 수 있던 문제",
        decision: "전송이나 중지 요청에 응답이 안 오면 실패로 보고 버튼을 다시 누를 수 있게 했습니다.",
        problem: "화면에서는 시간 초과였지만 서버는 아직 처리 중일 수 있었습니다. 그 상태에서 다시 누르면 같은 작업이 두 번 돌 수 있었습니다.",
        fix: "요청을 보낸 줄의 버튼을 잠그고 남은 시간을 보여 줘서, 서버가 처리할 시간 동안은 다시 못 누르게 했습니다.",
        learned: "응답이 없다고 실패한 건 아니라는 걸 알게 됐습니다. 결과를 모를 땐 다시 보내기보다 두 번 실행되지 않게 막는 게 먼저였습니다.",
      },
    ],
    retro: {
      good: "공통 컴포넌트와 테마를 먼저 만들어 둔 덕분에 뒤의 화면들은 빠르게, 같은 모양으로 만들 수 있었습니다.",
      bad: "배포 후 오류는 운영 중에야 알았습니다. 처음 세팅할 때 배포 상황까지 생각했다면 미리 막을 수 있었습니다.",
      next: "프로젝트를 시작할 때 캐시, 재배포, 응답 지연 처리를 체크리스트에 넣어 두는 게 좋다고 생각했습니다.",
    },
  },

  "hyundai-control": {
    part: {
      mine: "인지 모듈, 차량, 차종 관리 화면과 모니터링 팝업 퍼블리싱. API 없이도 검색, 필터, 정렬, 입력값 검사가 되는 화면. macOS 깜빡임 문제 해결",
      others: "API 연동",
    },
    decisions: [
      {
        title: "모니터링 화면이 macOS에서만 깜빡이던 문제",
        decision: "시안대로 실시간 캔버스 위에 반투명 패널을 올리고 뒤를 흐리게 하는 효과(backdrop-filter)를 넣었습니다.",
        problem: "캔버스가 다시 그려질 때마다 흐림 효과도 다시 계산되면서 macOS에서 화면이 깜빡였습니다.",
        fix: "효과를 하나씩 꺼 보면서 원인을 찾았고, 흐림 효과를 뺐습니다. 접었다 펴는 헤더도 높이를 고정값 대신 실제로 재서(ResizeObserver) 캔버스와 맞췄습니다.",
        learned: "계속 다시 그려지는 화면 위에는 무거운 효과를 올리면 안 된다는 걸 배웠습니다.",
      },
    ],
    retro: {
      good: "더미 데이터로 실제처럼 동작하게 만들어 넘겨서, 연동을 맡은 팀원이 화면을 보면서 작업할 수 있었습니다.",
      bad: "퍼블리싱까지만 맡아서 API가 붙은 뒤의 모습은 확인하지 못했습니다.",
      next: "다음엔 화면을 넘길 때 필드 이름이나 상태값 같은 약속도 문서로 같이 넘기는 게 좋다고 생각했습니다.",
    },
  },

  "crawler-admin": {
    part: {
      mine: "수집 규칙 화면 새로 만들기(클릭하면 CSS selector 생성), PDF 파싱 화면과 반복 업데이트 화면 추가, 공통 테이블 기능 추가, 스타일과 API 주소 정리",
    },
    retro: {
      good: "운영자가 selector를 몰라도 페이지에서 클릭만으로 규칙을 만들 수 있게 됐습니다.",
      bad: "이어받은 코드는 스타일과 설정이 화면마다 달라서, 기능을 만들면서 정리까지 하느라 시간이 걸렸습니다.",
      next: "다음엔 정리할 범위를 먼저 팀과 정하고, 기능 작업과 따로 진행하는 게 좋다고 생각했습니다.",
    },
  },

  /* ───────────── 부트캠프 ───────────── */
  "si-follow": {
    part: {
      mine: "Next.js 화면 전부, GitHub 로그인 화면, 정적 배포 라우팅",
      others: "백엔드, AI 모델과 데이터, 자동 배포(CI/CD)",
    },
    retro: {
      good: "첫 화면부터 코드 생성 요청, 진행, 결과까지 서비스의 화면 흐름 전체를 처음부터 끝까지 만들었습니다.",
      bad: "첫 화면을 여러 번 엎느라 시간이 많이 들었습니다. 방향이 정해지기 전에 만들기부터 시작한 탓입니다.",
      next: "화면 방향은 간단한 시안으로 먼저 맞추고 나서 만드는 게 좋다고 생각했습니다.",
    },
  },

  "text-farmer": {
    part: {
      mine: "Vue.js 프론트엔드, Django와 MySQL 백엔드, 카카오 로그인과 세션, 자동 배포",
      others: "의료 데이터, 챗봇 모델 (팀원들과 분담)",
    },
    retro: {
      good: "한 달 안에 로그인과 자동 배포까지 갖춰 서비스를 마무리했습니다.",
      bad: "기본 틀을 세우는 데 시간을 많이 써서, 챗봇 답변을 사용자 입장에서 다듬을 시간이 부족했습니다.",
      next: "질문하고 답을 받는 흐름부터 먼저 다듬고 나머지 기능을 붙이는 게 좋다고 생각했습니다.",
    },
  },

  waiting: {
    part: {
      mine: "로그인·회원가입, 영화 목록·상세, 구독, 상단 메뉴",
      others: "관리자 분석 차트, 이탈 예측 모델, 백엔드, 장바구니·주문",
    },
    retro: {
      good: "로그인 여부에 따라 보여 줄 첫 화면을 나눠, 로그인한 사용자는 바로 영화 목록에서 시작하게 했습니다.",
      bad: "화면을 팀원끼리 나눠 만들다 보니 막판에 화면이 잘리는 문제가 생겨, 글꼴 크기와 여백을 다시 맞추느라 시간이 들었습니다.",
      next: "다음엔 시작할 때 화면 크기별 기준과 공통 스타일을 먼저 정하고 나눠 작업하는 게 좋다고 생각했습니다.",
    },
  },

  keystom: {
    part: {
      mine: "팀장(기획, 일정, 역할 분담), 3D 키보드 색 입히기(Three.js, GSAP), 상태 관리(Recoil), GraphQL 통신, 메인 페이지 반응형",
      others: "나머지 화면과 백엔드",
    },
    retro: {
      led: "부트캠프 팀 프로젝트에서 팀장을 맡아 4주 동안 기획부터 개발까지 이끌었습니다. 시작할 때 브랜치, 이슈, 커밋 메시지 규칙을 정해 README에 남기고 모두 그 규칙대로 작업하게 했습니다.",
      good: "고른 색이 3D 키보드에 바로 입혀지는 기능을 만들었고, 이게 프로젝트의 가장 큰 특징이 됐습니다.",
      bad: "프론트엔드와 백엔드 사이에 의견 충돌이 자주 있었는데, 팀장으로서 이를 시원하게 정리하고 중재하지 못했습니다.",
      next: "다시 맡는다면 API 명세를 초반에 프론트엔드와 백엔드가 같이 정하고, 의견이 갈리면 미루지 않고 바로 모여 결정하는 자리를 만드는 게 좋다고 생각했습니다.",
    },
  },

  /* ───────────── 토이 ───────────── */
  "schedule-bot": {
    part: {
      mine: "기획부터 Vue 3 프론트엔드, FastAPI 백엔드, OpenAI 연동, Google 로그인과 캘린더 연동, Docker 배포 설정",
      ai: "AI 코드 생성 없이 작성했습니다 (커밋 35개)",
    },
    code: [
      {
        title: "AI가 사용자 확인 없이 일정을 바꾸지 못하게 막는 부분",
        why: "AI가 알아서 도구를 연달아 쓰게 두면, '수정해줘' 한 마디에 일정을 찾고 고치는 것까지 사용자 확인 없이 끝나 버릴 수 있었습니다. 그래서 확인이나 선택이 필요한 순간이 오면 거기서 멈추고 사용자에게 물어보게 했습니다. 끝없이 반복되지 않도록 최대 10번으로 제한했습니다.",
        file: "backend/routes/schedule_openai.py",
        href: `${SB}/schedule_openai.py#L67-L121`,
        code: `while iteration < self.max_iterations:  # 상한 10
    iteration += 1
    response = self._call_openai(self.conversation_history)
    message = response["choices"][0]["message"]
    self.conversation_history.append(message)

    tool_calls = message.get("tool_calls", [])
    if not tool_calls:                      # 자연어 답이면 종료
        return self._sanitize_reply(message.get("content", "")), None

    need_user_confirmation = False
    for tool_call in tool_calls:
        result = self._execute_single_tool(tool_call)
        if tool_call["function"]["name"] in ["create_event", "update_event", "delete_event"]:
            for action in result.get("actions", []):
                if (action.get("need_confirm") or
                        action.get("need_notify_choice") or
                        action.get("need_index")):
                    need_user_confirmation = True
        self.conversation_history.append({"role": "tool", ...})

    if need_user_confirmation:              # 여기서 끊고 사용자에게 넘김
        return self._generate_final_response(), {...}
    continue                                # 조회만 했다면 모델이 다음 단계 결정`,
      },
      {
        title: "사용자가 확인한 내용 그대로 등록되게 하는 부분",
        why: "처음에 보여 준 미리보기를 서버에 저장해 두고, 사용자가 '응'이라고 하면 AI가 다시 보낸 값이 아니라 저장해 둔 미리보기로 등록합니다. 사용자가 본 것과 실제로 등록되는 것이 달라지지 않게 하려는 겁니다. 만들기, 수정, 삭제 모두 이렇게 했습니다.",
        file: "backend/routes/schedule.py",
        href: `${SB}/schedule.py#L187-L300`,
        code: `def handle_create_event(sid, args):
    pending = SESSION_PENDING_CREATE.get(sid)

    # 확정 단계: 모델이 보낸 인자가 아니라 저장해 둔 미리보기로 생성
    if args.get("confirmed", False) and pending:
        if pending.get("has_attendees") and args.get("notify_attendees") is None:
            return {"actions": [{"ok": False, "need_notify_choice": True, ...}]}
        try:
            e = gcal_insert_event(sid, pending["body"], send_updates=...)
            return {"actions": [{"created": _pack_g(e)}]}
        finally:
            SESSION_PENDING_CREATE.pop(sid, None)

    # 미리보기 단계: 검증 → 본문 구성 → 서버에 저장 후 확인 요청
    body = build_body(args)          # 참석자 이메일 검증, 종료 시각 보정
    SESSION_PENDING_CREATE[sid] = {"body": body, "has_attendees": ...}
    return {"actions": [{"ok": False, "need_confirm": True, "preview": body}]}`,
      },
    ],
    decisions: [
      {
        title: "AI가 보낸 id를 그대로 믿었던 문제",
        decision: "일정 수정이나 메일 발송을 할 때 AI가 넘겨준 일정 id를 그대로 썼습니다.",
        problem: "사용자가 '2번 일정'이라고 하면 AI가 진짜 id 대신 목록 번호 '2'를 보내는 경우가 있었고, 그러면 요청이 실패했습니다.",
        fix: "짧은 숫자가 오면 목록 번호로 보고, 방금 보여 준 목록에서 진짜 id를 찾아 쓰게 고쳤습니다.",
        learned: "AI가 주는 값도 사용자 입력처럼 한 번 더 확인해야 한다는 걸 배웠습니다.",
        links: [{ label: "수정 커밋", href: `${SBC}/a9eeca2` }],
      },
    ],
    retro: {
      good: "AI 코드 생성 없이 처음부터 짜 보면서, 모델에 맡길 부분과 코드로 막아야 할 부분을 나눠 볼 수 있었습니다.",
      bad: "로그인 정보와 대화 내용을 서버 메모리에만 둬서, 서버를 껐다 켜면 다 사라집니다. 실제 서비스라면 제일 먼저 고칠 부분입니다.",
      next: "다음엔 처음부터 Redis 같은 저장소를 쓰고, 프롬프트를 바꿀 때마다 확인할 대화 예시도 만들어 두는 게 좋다고 생각했습니다.",
    },
  },

  snapforge: {
    part: {
      mine: "기획, 기능별 설계 문서, 밸런스와 코스트 공식, AI로 카드와 그림을 만드는 과정 설계, 테스트 기준과 코드 리뷰, 실제 기기 테스트",
      ai: "코드는 Claude Code와 같이 작성했습니다 (커밋 대부분)",
    },
    decisions: [
      {
        title: "서버가 켜질 때 DB 테이블을 자동으로 만들던 방식",
        decision: "개발할 때 편하려고 서버가 켜지면 테이블을 자동으로 만들게(create_all) 했고, 운영에서는 마이그레이션 도구(Alembic)를 쓰기로 했습니다.",
        problem: "자동 생성은 없는 테이블만 만들고, 있는 테이블에 컬럼을 추가하지는 못했습니다. 컬럼이 늘 때마다 DB를 지우고 다시 만들어야 했고, 테이블을 만드는 방법이 두 가지라 서로 달라질 위험도 있었습니다.",
        fix: "자동 생성을 없애고 테이블은 Alembic으로만 바꾸게 했습니다. 코드와 DB가 달라지면 실패하는 테스트, 마이그레이션 후에도 데이터가 남아 있는지 보는 테스트를 추가했고, 그러다 DB 초기화 스크립트 버그도 하나 찾아 고쳤습니다.",
        result: "그 뒤로 컬럼을 여섯 번 더 추가했는데, 데이터를 한 번도 날리지 않았습니다.",
        learned: "개발용으로 잠깐 쓰는 편법도 나중엔 짐이 된다는 걸 알았습니다. 다음엔 처음부터 마이그레이션 하나로 가는 게 좋다고 생각했습니다.",
        links: [
          { label: "create_all 제거", href: `${SF}/3912e55` },
          { label: "초기화 버그 수정", href: `${SF}/407a3d5` },
        ],
      },
      {
        title: "희귀도가 카드 비용까지 정하던 밸런스 문제",
        decision: "카드 효과가 셀수록 희귀도를 높게 매기고, 희귀도가 높으면 덱에 넣는 비용(코스트)도 올라가게 했습니다.",
        problem: "효과 값이 능력치와 비용 양쪽에 두 번 들어가서 계산이 꼬였습니다. 어떤 효과가 더 센지도 제가 임의로 정한 순서였습니다. 그러다 보니 회복 효과가 강한 카드가 코스트 1, 거의 공짜가 됐습니다.",
        fix: "세 가지를 따로 떼어 냈습니다. 코스트는 능력치만 보고 1~9로 계산하고, 희귀도는 전투와 상관없이 그 물건이 얼마나 흔한지만 나타내게 바꿨습니다. 코스트 공식은 앱(Dart)과 서버(Python)에 똑같이 있어서, 같은 테스트 데이터로 두 쪽 결과가 같은지 확인합니다.",
        result: "같은 회복 카드가 코스트 3이 돼서 효과가 센 만큼 비싸졌습니다. 덱 예산도 실제 카드들을 보면서 다시 맞췄습니다.",
        learned: "값 하나에 의미를 두 개 담으면 하나를 고칠 때마다 다른 쪽이 같이 틀어진다는 걸 배웠습니다.",
        links: [
          { label: "설계 문서 커밋", href: `${SF}/9fa97d0` },
          { label: "희귀도 분리 커밋", href: `${SF}/bb79883` },
        ],
      },
    ],
    retro: {
      how: "기획서를 쓰고, 기능마다 설계 문서를 쓰고, 테스트를 먼저 정한 다음 만들었습니다. 큰 변경은 무엇을 하고 무엇을 안 할지부터 적었고, AI가 짠 코드는 테스트와 리뷰로 확인했습니다.",
      good: "전투 계산을 화면과 떼어 놓아서, 같은 입력이면 같은 결과가 나오는지 테스트로 계속 확인할 수 있었습니다.",
      bad: "6주 동안 사진 인식, 그림 생성, 밸런스, 전투를 다 하려다 보니 대전 기능과 계정은 설계에서 멈췄고, 전투 유닛 그림도 아직 임시 아이콘입니다.",
      next: "다음엔 찍고, 카드 받고, 한 판 하는 흐름 하나부터 제대로 다듬고 나서 넓히는 게 좋다고 생각했습니다.",
    },
  },

  norazoo: {
    part: {
      mine: "기획과 방향 결정, 성능 기준 정하기, 플레이 테스트",
      ai: "3D RPG 코드는 Claude Code와 같이 작성했습니다 (2026년 커밋 대부분)",
    },
    retro: {
      how: "미니게임 몇 개로 시작해서 3D 턴제 RPG(3막 20스테이지)까지 키웠고, 무엇을 만들지는 제가 정했습니다. 게임이 느려지지 않게 한 화면에 그리는 양과 조명 개수에 한도를 정해 두고 지켰습니다.",
      good: "콘텐츠가 많아져서 손으로 다 확인하기 힘들어졌을 때, 게임을 처음부터 엔딩까지 자동으로 돌려 보는 테스트 도구를 만든 게 가장 잘한 일이었습니다.",
      bad: "RPG에 빠져 있는 동안 메인 화면과 멀티플레이는 손을 못 댔습니다. 만들고 싶은 게 계속 늘어난 탓입니다.",
      next: "다음엔 어디까지 하면 완성인지 먼저 정하고, 반쯤 한 기능은 끝내거나 접는 게 좋다고 생각했습니다.",
    },
  },

  "rubber-pop": {
    part: {
      mine: "컨셉 기획, 게임 구조 설계(농장마다 제한시간, 판이 끝나면 강화), 플레이해 보고 방향 정하기",
      ai: "코드는 Claude Code가 작성하고, 저는 플레이해 보며 고칠 점을 정했습니다",
    },
    decisions: [
      {
        title: "해 보니 재미없던 첫 버전을 네 번 다시 만든 이야기",
        decision: "첫 버전은 스페이스바를 꾹 누르고 있으면 과일이 터지고, 번 돈으로 강화를 사는 게 전부였습니다.",
        problem: "해 보니 손맛이 없었습니다. 누르고 기다리는 것밖에 할 게 없어서, 결국 강화만 사는 게임이 됐습니다.",
        fix: "먼저 판 구조를 바꿔서 토마토 농장, 귤 과수원처럼 지역마다 제한시간 안에 목표 금액을 벌게 하고, 강화는 판이 끝난 뒤에만 사게 했습니다. 조작은 몇 번 더 바꾼 끝에, 가득 찬 과일은 2초 안에 안 터뜨리면 끊어지고, 가까운 과일을 한 번에 여러 개 터뜨리면 그 수만큼 배로 버는 방식이 됐습니다.",
        result: "지금은 네 번째 버전으로 농장 해금과 강화 6종까지 넣고 테스트하고 있습니다.",
        learned: "뭘 더 넣기 전에, 하는 사람이 계속 고민할 거리가 있는지부터 해 봐야 한다는 걸 배웠습니다.",
      },
    ],
    retro: {
      good: "코드는 AI에 맡기고 저는 플레이와 판단에 집중해서, 한 버전을 만들고 버리는 데 드는 시간이 짧았습니다.",
      bad: "재미 찾기에 집중하느라 저장이나 엔딩은 아직 없습니다.",
      next: "조작이 정해지면 저장과 엔딩부터 넣어서, 처음부터 끝까지 한 번 해 볼 수 있게 만드는 게 좋다고 생각했습니다.",
    },
  },
};

export const insightCounts = (id) => {
  const n = INSIGHTS[id];
  if (!n) return null;
  return {
    code: n.code?.length ?? 0,
    decisions: n.decisions?.length ?? 0,
    retro: !!n.retro,
    led: !!n.retro?.led,
  };
};
