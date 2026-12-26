// 14기 아이디어톤 프로젝트. 문구는 각 팀이 만든 포스터의 ABOUT 면에서 옮겼다.
// 참여자 이름은 싣지 않는다. 구성은 역할별 인원수로만 적는다.
export type Project = {
  id: number;
  slug: string;
  title: string;
  titleEn?: string;
  team: string;
  question: string;
  summary: string;
  about: string[];
  makeup: string;
  mark: { width: number; height: number; bleed: boolean };
};

export const IDEATHON_PERIOD = '2026년 4월 30일부터 5월 30일까지';

export const projects: Project[] = [
  {
    id: 1,
    slug: 'dottory',
    title: '돗토리',
    titleEn: 'dot.tory',
    team: '아하',
    question: '상담받기 전, 말 대신 그림으로 마음을 꺼낼 수 있을까?',
    summary: '그림으로 오늘의 마음을 표현하고 AI의 공감 문장을 받는 미술 일기 서비스',
    about: [
      '돗토리는 상담을 시작하기 전의 주저함을 낮추는 AI 기반 미술 일기 서비스입니다.',
      '사용자는 흰 스케치북 위에 점, 선, 색으로 오늘의 마음을 표현하고, AI는 이를 바탕으로 진단이 아닌 공감의 문장으로 응답합니다. 말로 설명하기 어려운 감정도 부담 없이 꺼내볼 수 있도록, 돗토리는 마음을 표현하는 가장 작은 시작을 제공합니다.',
    ],
    makeup: '백엔드 2명, 프론트엔드 2명, 디자인 1명, AI 1명',
    mark: { width: 335, height: 520, bleed: false },
  },
  {
    id: 2,
    slug: 'onhere',
    title: 'OnHere',
    team: '우당탕설계단',
    question: '실종 문자를 정말 봐야 할 사람에게만 보낼 수 있을까?',
    summary: '실종, 재난 정보를 AI 이미지로 보여 주고 상황에 맞는 대상에게 전달하는 B2G 알림 서비스',
    about: [
      'OnHere는 실종경보 메시지를 AI 이미지 기술을 통해 더욱 직관적으로 전달하고, 상황에 맞는 대상에게 정확하게 알림을 전송하는 B2G 서비스입니다.',
    ],
    makeup: '백엔드 2명, 디자인 2명, 프론트엔드 1명, AI 1명',
    mark: { width: 497, height: 520, bleed: true },
  },
  {
    id: 3,
    slug: 'jipgo',
    title: 'JIPGO',
    team: '멋사마을방범대',
    question: '자취방을 감이 아니라 데이터로 고를 수 있을까?',
    summary: '사용자의 우선순위와 객관적 데이터를 분석해 적합한 지역과 매물을 추천하는 AI 주거 서비스',
    about: [
      '집고(JIPGO)는 AI가 사용자의 우선순위를 반영해 자취하기 좋은 지역과 매물을 추천하는 맞춤형 주거 추천 서비스입니다.',
      '환경, 안전, 교통, 경제 등 다양한 요소를 분석해 매물의 적합도를 점수화하고, 객관적인 데이터를 기반으로 대학생과 사회초년생이 더 합리적인 주거 선택을 할 수 있도록 돕습니다.',
    ],
    makeup: '백엔드 2명, 디자인 2명, 프론트엔드 1명, AI 1명',
    mark: { width: 605, height: 520, bleed: false },
  },
  {
    id: 4,
    slug: 'persona-studio',
    title: 'Persona Studio',
    team: '뽀글뽀글',
    question: '이 아이디어, 어떤 고객에게 먼저 물어봐야 할까?',
    summary: '고객 타깃 추천부터 인터뷰 설계와 인사이트 요약까지 지원하는 AI 고객 리서치 서비스',
    about: [
      'Persona Studio는 AI를 활용해 고객 타깃을 추천하고, 인터뷰 질문을 설계하며, 인사이트를 요약해주는 고객 리서치 자동화 서비스입니다.',
      '추천된 타깃별 페르소나는 인터뷰를 통해 고객 반응을 확인하고, 핵심 인사이트를 요약 리포트로 정리합니다. 이를 통해 창업 초기의 타깃 설정과 고객 검증 과정을 더 빠르고 간단하게 진행할 수 있습니다.',
    ],
    makeup: '백엔드 2명, 프론트엔드 1명, 디자인 1명, AI 1명',
    mark: { width: 647, height: 520, bleed: true },
  },
  {
    id: 5,
    slug: 'paintospec',
    title: 'PainToSpec',
    team: 'Five',
    question: '팀을 못 구해 포기한 아이디어를 되살릴 수 있을까?',
    summary: '아이디어와 참여자의 역량을 분석해 프로젝트 팀을 구성하고 역할을 배분하는 AI 팀 빌딩 플랫폼',
    about: [
      'PainToSpec은 대학생의 아이디어와 페인포인트를 기반으로 프로젝트 팀을 구성해주는 AI 팀 빌딩 플랫폼입니다.',
      'AI가 전공, 역할, 기술 스택, 성향 등을 분석해 적합한 팀원을 매칭하고 역할을 배분하여, 혼자라서 또는 팀을 구하지 못해 포기되던 아이디어가 실제 프로젝트와 스펙으로 이어질 수 있도록 돕습니다.',
    ],
    makeup: '백엔드 2명, AI 2명',
    mark: { width: 1029, height: 520, bleed: true },
  },
  {
    id: 6,
    slug: 'check-out',
    title: 'Check Out',
    team: '불협화음',
    question: '수많은 옷 중에서 나에게 맞는 한 벌을 어떻게 찾을까?',
    summary: '취향, 체형, 상황, 계절을 분석해 개인에게 맞는 코디와 제품을 추천하는 AI 패션 서비스',
    about: [
      'Check Out은 어떤 옷을 구매해야 할지 고민하는 사용자를 위해 AI를 활용해 개인의 취향과 스타일에 맞는 옷을 추천해주는 서비스입니다.',
      '사용자의 선호 스타일, 체형, 상황, 계절 등을 종합적으로 분석해 어울리는 코디와 제품을 제안하며, 수많은 선택지 속에서 자신에게 가장 잘 맞는 옷을 쉽고 빠르게 찾을 수 있도록 돕습니다.',
    ],
    makeup: '백엔드 2명, 프론트엔드 1명, 디자인 1명, AI 1명',
    mark: { width: 452, height: 520, bleed: true },
  },
];
