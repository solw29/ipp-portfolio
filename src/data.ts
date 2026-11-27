import scopionResults from './scopion-results.json';
export const profile = {
  name: '정유진', englishName: 'Chung Yujin',
  university: '동덕여자대학교', major: '데이터사이언스 전공 · 컴퓨터학 복수전공 승인 (2027학년도 1학기부터 이수 예정)',
  role: 'SW Development / Data & AI', email: 'minteugene59@gmail.com',
  github: 'https://github.com/solw29',
  introduction: '필요한 기술을 하나씩 배우며 아이디어를 실제 기능으로 만들어 갑니다.',
};
// Company-neutral public defaults; optional application copy must be explicitly configured.
export const contentSettings = {
  application: { enabled: false, company: null as string | null, role: null as string | null, program: null as string | null },
};
export const projectFilters = [
  {key:'all',label:'All'}, {key:'ai',label:'AI / ML'}, {key:'data',label:'Data'},
  {key:'web',label:'Web'}, {key:'automation',label:'Automation / DevTools'},
] as const;
export type ProjectCategory = Exclude<typeof projectFilters[number]['key'], 'all'>;
export interface Project {
  slug: string; number?: string; category: string; filters: ProjectCategory[]; title: string; subtitle: string;
  cardTags?: string[];
  engineering?: string[];
  demo?: {src: string; poster?: string; caption: string; description: string};
  period: string; team: string; status: string; ongoing: boolean;
  summary: string; role: string; tags: string[]; outcome: string;
  context: string; responsibilities: string[]; flow: string[];
  results: string[]; limits: string[]; learning: string;
  visuals?: {kind: 'screenshot' | 'chart' | 'diagram'; src: string; alt: string; caption: string; width: number; height: number}[];
  image?: {src: string; alt: string; caption: string};
  links?: {label: string; url: string}[];
}
export const experience: Project = {
  slug:'scopion', category:'WEB DEVELOPMENT', filters:['web'],
  title:'SCOPION', subtitle:'AI 문서 인식과 규칙·통계 기반 검증을 활용한 Scope 1·2 활동자료 관리 서비스',
  period:'2026.07 — 2026.11', team:'5인 팀 · AI상상그라운드 상상챌린지',
  status:'최종 MVP · 팀 평가 정리', ongoing:false,
  summary:'AI 필드 추출·규칙 검증·관리자 승인·배출량 산정을 잇고, 별도 통계 점검을 제공하는 유류 영수증 중심 Scope 1·2 활동자료 관리 웹 MVP입니다.',
  cardTags:['TypeScript','Vite','Tailwind CSS','Claude Sonnet API'],
  role:'웹 화면 구현 · 외부 API 연동', tags:['TypeScript','Vite','Tailwind CSS','Claude Sonnet API'],
  outcome:`실제 영수증 필드 추출 F1 ${scopionResults.receipt.f1}% · 규칙+MAD 점검 F1 ${scopionResults.simulation.methods[0].f1}% (시뮬레이션, 팀 평가)`,
  context:"자동차부품 중소기업은 원청에 제출할 Scope 1·2 탄소배출량을 산정하기 위해 유류 영수증과 에너지 고지서의 사용량을 수집·정리해야 합니다. 특히 유류 영수증은 주유할 때마다 발생해 자료 누락과 수기 입력 오류의 위험이 높습니다.\n\n팀은 자동차부품 기업 50개사를 대상으로 콜드콜을 진행하고, 실무자 및 ESG 전문가 자문을 통해 자료 수집·정리 과정의 병목을 확인했습니다.\n\n이를 바탕으로 구현·검증 범위를 유류 영수증 중심으로 좁히고, AI 필드 인식과 규칙·통계 기반 점검을 결합한 Scope 1·2 활동자료 관리 웹 MVP를 개발했습니다.",
  responsibilities:[
    "웹 프로토타입 구현\nTypeScript·Vite·Tailwind CSS 기반으로 활동자료 업로드, 추출값 검토, 관리자 승인 및 배출량 산정 화면을 구현했습니다.",
    "문서 인식 API 및 데이터 연동\n고지서 필드 추출 API를 연동하고, 추출 결과를 팀 공통 데이터 스키마에 맞춰 검토 화면에 표시했습니다.",
    "LLM 기반 설명 기능 개발 및 구조 변경\nClaude Sonnet API를 활용한 설명 에이전트를 개발했습니다. 이후 프로젝트 범위가 조정되면서 최종 MVP에서는 설명·해석 기능을 제외하고, AI 인식과 규칙 기반 검증을 분리하는 방향으로 변경했습니다.",
    "검토·승인 업무 흐름 연결\n사용자가 추출값을 확인·수정하고, 관리자가 승인한 데이터를 바탕으로 배출량 산정과 제출용 출력까지 진행할 수 있도록 화면 흐름을 연결했습니다.",
  ],
  flow:[
    "자료 업로드 — 유류 영수증 또는 전기·도시가스 고지서를 업로드합니다.",
    "AI 필드 인식 — Claude Sonnet 비전 모델로 문서의 필수값을 추출하고, 인식 실패 시 직접 입력을 지원합니다.",
    "규칙 기반 검증 — 필수값 누락, 단가·금액 불일치, 중복 등 14개 규칙으로 추출 데이터를 점검합니다.",
    "데이터 저장·검토 — 원본과 추출값을 비교하고, 수정한 데이터를 브라우저 로컬에 저장합니다.",
    "관리자 승인 — 담당자가 검토·승인한 값을 배출량 산정에 반영합니다.",
    "배출량 산정 — 승인된 사용량에 배출계수를 적용하여 Scope 1·2 배출량을 계산합니다.",
  ],
  results:[
    "실제 영수증 17장·68개 필드에서 정밀도 97% · 재현율 91% · F1 94%를 기록했습니다. 정확 추출 62건, 오추출 2건, 누락 4건이며 금액·날짜 오인식과 유종·리터 누락 사례를 확인했습니다.",
    "차량 60대의 12개월 주유 기록 약 2,847건으로 5회 반복 평가한 공식 시뮬레이션에서 규칙+MAD는 F1 92%를 기록했습니다. 별도 재현 실행은 F1 86%, 소규모 독립 확인은 F1 73%였습니다.",
    "아래 결과는 팀 전체 평가입니다. 소규모 독립 확인은 평가 코드를 작성하지 않은 팀원이 수행했으며 외부 기관 평가와 구분합니다.",
  ],
  limits:[
    "실제 데이터 검증 규모: 영수증 필드 추출은 실제 17장으로 평가했으며, 이상 점검 성능은 주로 합성 데이터에 기반합니다. 실제 사업장 데이터를 확보해 성능을 재검증해야 합니다.",
    "검증 기능의 통합: 차량별 MAD와 법인카드 대조는 관리자용 참고 기능으로 구현되었으며, 승인 과정과 자동 연동되지 않습니다. 향후 점검 결과를 통합 관리할 필요가 있습니다.",
    "서비스 운영 환경: 현재 브라우저 로컬 저장과 시연용 역할 선택 방식을 사용합니다. 실제 서비스 운영을 위해서는 서버 DB, 사용자 인증·권한 통제, 데이터 변경 이력 관리가 필요합니다.",
    "배출계수와 산정 신뢰성: 서울시 2023년 인벤토리 값을 산정 예시로 사용하고 있어, 실제 제출용으로 활용하려면 적용 연도와 출처에 따른 배출계수 검증이 필요합니다.",
    "업무 효율성 검증: 자료 수집·정리의 부담은 고객 조사로 확인했지만, 실제 서비스 사용 전후의 업무시간 절감률은 측정하지 못했습니다.",
    "문서 인식은 외부 AI 처리를 포함합니다. 로컬 저장이 문서의 외부 전송 없음을 의미하지 않습니다. 법인카드 대조 정확도는 미평가이며, 유류 영수증의 MAD·필드 추출 결과를 전기·도시가스 고지서 성능으로 확장하지 않습니다.",
  ],
  learning:"초기에는 OCR과 LLM 설명 기능을 중심으로 개발했지만, 프로젝트를 진행하면서 AI가 모든 단계를 처리하는 것보다 각 기능의 역할과 검증 책임을 명확히 구분하는 것이 중요하다는 점을 확인했습니다.\n\n특히 문서에서 값을 추출하는 것만으로는 데이터의 정확성을 보장할 수 없었습니다. 추출 결과를 검토·수정하고, 규칙에 따라 오류를 점검한 뒤 담당자가 최종 승인할 수 있는 업무 흐름이 필요했습니다.\n\n이 과정을 통해 외부 API 연동뿐 아니라 실제 사용자가 데이터를 확인하고 활용하기까지의 전체 흐름을 고려하는 경험을 쌓았습니다.",
  links:[
    {label:'Live Demo',url:'https://scopion.vercel.app/'},
    {label:'Final Presentation',url:'/documents/scopion-final-presentation.pdf'},
    {label:'Final Report',url:'/documents/scopion-final-report.pdf'},
  ],
};
export const projects: Project[] = [
  {
    slug: 'shopping-qa', category: 'RESEARCH · RAG', filters: ['ai','data'], title: '신뢰성 인지 쇼핑 QA RAG', subtitle: '이커머스 상품정보 기반 신뢰성 인지 RAG',
    period: '2026.09 — 2026.11', team: '2인 연구형 캡스톤', status: '투고·포스터 발표 완료', ongoing: false,
    summary: '상품 설명과 리뷰가 상충하거나 근거가 부족할 때, 답변 방식을 조절하는 RAG를 연구했습니다.',
    cardTags: ['Python','PyTorch','Hugging Face','scikit-learn','OpenAI API'],
    links: [{label:'Research Poster',url:'/documents/ack-2026-poster.pdf'},{label:'Research Paper',url:'/documents/ack-2026-paper.pdf'}],
    role: '데이터 라벨링 · 근거 상태 분류 · 비교 실험', tags: ['Python', 'PyTorch', 'Hugging Face Transformers', 'scikit-learn', 'OpenAI API'],
    outcome: '분류 오류가 답변 품질의 병목임을 비교 실험으로 확인',
    context: '상품 설명과 사용자 리뷰가 서로 다르거나 질문에 답할 근거가 부족한 상황을 다뤘습니다. 근거 상태를 분류하고 그에 맞춰 답변하도록 하는 접근을 비교했습니다.',
    responsibilities: ['247개 상품의 평가 데이터 600건을 팀원과 공동 라벨링·검증', '상품 단위로 데이터를 분리하고 DeBERTa 기반 근거 상태 분류기 학습 코드 구현·실행', 'OpenAI API 답변 생성 및 RAG 비교 실험 코드 구현·실행', 'AI Judge 예비 평가 결과 정리 및 정답 근거 상태를 입력하는 Oracle 분석'],
    flow: ['상품·리뷰 데이터', '근거 상태 분류', '답변 방식 조절', '비교 평가'],
    results: ['AI Judge 예비 평가에서 LLM 단독·기본 RAG보다 근거 없는 단정이 적었습니다.', '출처 구분 RAG를 전반적으로 넘지는 못했습니다.', '정답 근거 상태를 입력한 결과와 비교하여 분류 오류가 답변 품질의 병목임을 확인했습니다.', 'ACK 2026 논문경진대회 투고 및 11월 6일 포스터 발표 완료'],
    limits: ['AI Judge를 이용한 예비 평가 결과이며 사람 평가는 후속 검증으로 남아 있습니다.', '제안 모델이 모든 비교 모델보다 우수하다고 해석하지 않습니다.'],
    learning: '전체 점수만 보는 대신 근거 상태 분류와 답변 생성 단계를 나누어 비교하면서, 다음 개선이 필요한 지점을 확인했습니다.',
  },
  {
    visuals: [{"kind": "diagram", "src": "../../media/brits-training-design.png", "alt": "같은 사전학습 BRITS에서 두 방법이 분기하며 Proposed에만 고정 Teacher TCN-A 기반의 이상 신호 감쇠 손실을 추가하는 구조.", "caption": "같은 BRITS 체크포인트에서 Pair-control과 Proposed를 학습하고, Proposed에만 고정 Teacher TCN-A 기반의 이상 신호 감쇠 손실을 추가했습니다. 최종 평가는 별도로 학습한 TCN-B에서 수행했습니다.", "width": 1672, "height": 941}],
    slug: "anomaly-detection",
    category: "RESEARCH · DEEP LEARNING",
    filters: ["ai", "data"],
    title: "제조 시계열 결측 복원과 이상 탐지",
    subtitle: "BRITS 기반 이상 신호 보존과 TEP 벤치마크 검증",
    period: "2026.09 — 2026.11",
    team: "4인 팀 · 딥러닝 수업",
    status: "팀 TensorFlow 5개 seed 최종 평가 완료",
    ongoing: false,
    summary: "제조 시계열의 결측을 복원하는 과정에서 이상 단서가 약해지는 문제를 다뤘습니다. 정상–합성 이상 쌍을 이용해 BRITS의 보존 손실을 설계하고, 팀 TensorFlow 실험에서 별도로 학습한 TCN-B로 복원 후 탐지 성능을 검증했습니다. 결측률 20%·이상–결측 중첩률 50%에서 대조군 대비 AUPRC가 11.24% 높아졌고, 정상 복원 MAE는 10.55% 줄었습니다.",
    cardTags: ["Python", "TensorFlow", "Keras", "BRITS", "TCN"],
    role: "4인 팀장 · 실험 설계 · 평가 코드 및 결과 검증",
    tags: ["Python", "TensorFlow", "Keras", "BRITS", "TCN"],
    outcome: "팀 TensorFlow 5회 반복 · 중첩률 50% AUPRC 11.24% 향상 · 정상 복원 MAE 10.55% 감소",
    context: "결측 복원 모델이 이상 구간의 빈값을 정상 패턴에 가깝게 채우면 후속 탐지기가 이상을 구분할 단서가 약해질 수 있습니다. 정상 데이터의 복원 오차와 복원 후 이상 탐지 성능을 함께 평가하고, 정상–합성 이상 쌍으로 이상 정보의 손실을 통제해 비교했습니다.",
    responsibilities: ["4인 팀장으로 연구 가설, TEP 데이터 분할, 대조군 및 평가 기준을 설계했습니다.", "PyTorch로 전처리부터 학습·평가까지 예비실험을 구현해 팀에 실험 흐름을 공유했습니다. 개인 예비실험은 계획한 5개 seed 중 3개를 평가했으며, 아래 팀 TensorFlow 최종 성능과는 별개의 작업입니다.", "팀 TensorFlow의 BRITS·TCN 학습 코드 및 데이터 파이프라인을 검토하고 소규모 학습으로 동작을 점검했습니다.", "팀 실험의 평가 코드, 5개 seed 실행 결과 검증, 최종 결과 정리와 보고서 작성을 담당했습니다."],
    flow: ["TEP 정상 데이터의 run 단위 분할과 Train 기준 표준화", "Spike·Step·Drift 주입 및 정상–합성 이상 쌍에 동일 결측 마스크 적용", "BRITS 사전학습과 Teacher TCN-A 학습·동결", "같은 체크포인트에서 Pair-control과 Proposed 추가 학습", "검증 MAE 증가 5% 이내에서 Teacher TCN-A AUPRC가 가장 높은 λ=1.0 선택", "별도 TCN-B 학습, 방법별 임계값 보정 및 최종 Test 평가"],
    results: ["측정값(xmeas) 결측률 20%·이상–결측 중첩률 50%에서 AUPRC는 Pair-control 0.4168 → Proposed 0.4637로 11.24% 높아졌습니다. 정상 결측 복원 MAE는 0.3861 → 0.3453으로 10.55% 줄었습니다.", "별도로 학습한 TCN-B로 평가했으며, MAE·중첩률 50% AUPRC·평균 fault Recall은 다섯 seed에서 같은 방향으로 개선됐습니다.", "TEP 고장 20종의 평균 Recall은 0.4972 → 0.5126으로 높아졌습니다. 유형별로는 17종에서 증가하고 3종에서 감소했으며, 정상 Test FAR은 0.91% → 0.94%로 소폭 증가했습니다."],
    limits: ["TEP 시뮬레이션과 xmeas 결측률 20%에서 검증했습니다. 다른 데이터와 결측 패턴에서의 성능은 추가 평가가 필요합니다.", "중첩률 100%에서는 주입한 이상 값이 모두 가려집니다. 이 조건의 AUPRC 차이만으로 이상 원값의 복원 여부를 판단하기 어렵습니다.", "Fault별 효과가 달랐고, 다섯 seed 결과에 별도의 유의성 검정을 적용하지 않았습니다."],
    learning: "복원 오차만 낮다고 후속 탐지 성능까지 좋아지는 것은 아니라는 점을 실험 설계에 반영했습니다. 정상 복원 품질을 검증 MAE로 확인하고, 별도로 학습한 TCN-B의 합성 이상 AUPRC와 fault Recall·FAR를 함께 비교해 개선이 나타난 조건과 한계를 확인했습니다.",
  },
  {
    visuals: [
      {kind:'chart',src:'../../media/housing-city-comparison.png',alt:'팀 발표 자료의 도시별 XGBoost 성능 비교: RMSE, MAE, R2, MAPE의 Train·Validation·Test 막대그래프',caption:'기계학습 6조(수정본) 20쪽의 실제 비교 그래프 영역을 발췌했습니다. 팀 실험 자료이며 축·범례·수치를 다시 그리거나 변경하지 않았습니다.',width:1424,height:908},
      {kind:'chart',src:'../../media/housing-seoul-shap.png',alt:'팀 발표 자료의 서울 SHAP 분석: LSTM-PCA·기존 매물·신규 피처의 기여도와 비율',caption:'같은 보고서 23쪽의 서울 SHAP 분석 영역입니다. 팀 자료의 결과 해석 예시이며 개인의 단독 분석 성과로 표현하지 않습니다.',width:1344,height:564},
    ],
    slug: 'housing-price', category: 'DATA · MACHINE LEARNING', filters: ['ai','data'], title: '다세대주택 가격예측', subtitle: 'LSTM·XGBoost 앙상블과 SHAP 분석',
    period: '2026.03 — 2026.06', team: '5인 팀 · 기계학습 수업', status: '완료', ongoing: false,
    summary: '서울과 6개 광역시의 다세대주택 가격을 예측하고, 도시별 설정값을 비교하며 모델 결과를 분석했습니다.',
    role: '초기 모델 코드 · 비교 실험 · 보고서·발표 준비', tags: ['Python', 'LSTM', 'XGBoost', 'SHAP'],
    outcome: '실험·보고서·발표를 기한 내 완료 · 조별 평가 2위',
    context: '팀은 서울과 6개 광역시의 다세대주택 가격을 예측하기 위해 LSTM과 XGBoost를 결합하고 SHAP으로 결과를 해석했습니다.',
    responsibilities: ['초기 모델 코드 구현', '도시별 성능 차이 확인 및 설정값 비교 실험', '보고서 초안 작성과 발표 준비', '조장 이탈 이후 데이터 처리·모델 흐름을 팀원에게 설명하고 발표 자료 공동 구성', '역할과 제출 권한의 공백을 팀원들과 조율'],
    flow: ['도시별 데이터', 'LSTM·XGBoost 앙상블', '설정값 비교', 'SHAP 분석'],
    results: ['계획한 실험·보고서·발표를 기한 내 완료', '수업 내 조별 평가 2위'],
    limits: ['수업 프로젝트의 결과이며 실제 시장에서의 예측 성능이나 운영 효과를 검증한 것은 아닙니다.'],
    learning: '모델 구현뿐 아니라 팀원이 전체 데이터 흐름을 이해하도록 설명하고, 역할과 제출 권한을 조율해 함께 결과물을 완성했습니다.',
  },
];
// Evidence checked against public repositories. Dates below identify recorded work,
// not an inferred release date. Keep source-specific claims and limits together.
export const teamsync: Project = {
  slug:'teamsync-ai', category:'AI AUTOMATION · DEVTOOLS', filters:['ai','web','automation'],
  title:'TeamSync AI', subtitle:'PR 분석 자동화와 읽기 전용 리뷰 대시보드',
  period:'2026.11 — Present', team:'개인 프로젝트',
  status:'주요 자동화·평가 구현 완료 · 추가 개선 진행', ongoing:true,
  summary:'GitHub PR의 코드 검사와 LLM 리뷰·테스트 생성을 자동화하고, 결과를 React 대시보드로 조회하는 개발팀 지원 도구입니다.',
  role:'전체 설계 · Python 자동화 파이프라인 · React 대시보드 구현',
  tags:['Python','GitHub Actions','React','TypeScript','OpenAI API','pytest','Ruff','Vite'],
  cardTags:['Python','GitHub Actions','React','TypeScript','OpenAI API','pytest'],
  outcome:'통제된 합성 사례 PR 12건 분석 · 사전 정의 버그 6/6 지적',
  context:'PR 코드 검토, Ruff·pytest 검사 결과 확인, 테스트 초안 작성이 반복되는 문제를 다뤘습니다. 검사와 AI 분석을 분리하고, 결과와 평가 근거를 한곳에서 확인할 수 있도록 개인 프로젝트로 설계·구현했습니다.',
  responsibilities:[
    'Python으로 PR diff 수집, Ruff·pytest 결과 파싱, OpenAI API 리뷰·테스트 초안 생성 파이프라인 구현',
    'GitHub Actions로 검사·분석·생성 테스트 실행·게시 단계를 분리하고 결과 상태 처리',
    '파일·추가 줄의 유효성을 확인한 뒤 PR 댓글을 등록·갱신하고 Discord Webhook으로 알림',
    '평가 결과 JSON Export와 React·TypeScript·Vite 기반 읽기 전용 대시보드 구현',
    'JSON Import, PR 상세, Evaluation, 검색·필터 및 데이터 검증 구현',
  ],
  flow:['GitHub PR 이벤트','변경 코드(diff) 수집','Ruff·pytest 실행 및 결과 파싱','LLM 리뷰·테스트 초안 생성','게시 위치 검증 → PR 댓글·Discord 알림','평가 결과 JSON Export → React 대시보드'],
  results:[
    '2026.11.12 평가: 준비한 소형 합성 사례의 실제 GitHub PR 12건에서 AI 분석 12/12 성공',
    '사전 정의 버그 6/6 지적, 게시 위치 15/15 유효. 위치 유효성은 리뷰 내용의 정확성을 뜻하지 않습니다.',
    '동일 생성 테스트 초안을 버그·수정 버전에 실행하여 3/6쌍에서 버그 실패·수정 통과 확인',
    '수정 버전에서 오탐 2건 확인. 생성 테스트 30개 중 수정 버전 통과는 22개였습니다.',
    '저장소 검증 기록: Python 테스트 27개, Vitest 6개, 타입 검사·빌드 및 Chromium 동작 검증 통과',
  ],
  limits:[
    '통제된 합성 사례를 gpt-4o-mini로 한 번 평가한 결과이며 일반적인 실제 코드 리뷰 정확도로 해석하지 않습니다.',
    '생성 테스트의 기대값 오류와 오탐을 개선해야 합니다. 평가 후 프롬프트 보완 효과는 아직 재측정하지 않았습니다.',
    '대시보드는 JSON Import 기반의 읽기 전용 화면이며 실시간 API·DB 자동 연동은 구현되지 않았습니다.',
    '최신 저장소에는 정적 배포 설정만 준비돼 있으며 외부에 배포된 대시보드 URL은 없습니다.',
    '자동 병합·생성 테스트 자동 커밋은 제공하지 않습니다. 신뢰할 수 있는 동일 저장소 PR을 전제로 합니다.',
  ],
  learning:'리뷰 지적, 게시 위치 유효성, 생성 테스트의 버그 검출을 별개로 평가했습니다. 같은 테스트 초안을 두 버전에 실행해 비교 대상을 고정하고, 잘못된 기대값과 오탐을 개선 과제로 분리했습니다.',
  visuals:[{kind:'screenshot',src:'../../media/teamsync-dashboard.png',alt:'실제 TeamSync React 대시보드의 익명화된 평가 데이터: 12개 PR 목록, 상태·검색·평가 메뉴',caption:'TeamSync 저장소의 실제 Chromium 캡처입니다. 익명화된 합성 사례 평가를 탐색하는 로컬 대시보드이며 외부 배포 화면이 아닙니다. FAILED는 검사 상태를 함께 반영하며 분석 성공 여부와 구분합니다.',width:1440,height:1681}],
  demo:{src:'../../media/teamsync-react-demo.mp4?v=7225fc4f',caption:'TeamSync 저장소 제공 시연 영상 · 1분 45초 · 음성 없음',description:'실제 GitHub PR의 분석 댓글·생성 테스트 실행 상태와 평가 결과, React 대시보드를 함께 살펴보는 저장소 제공 영상입니다. 실시간 API·DB 자동 연동이나 외부 대시보드 배포를 뜻하지 않습니다.'},
  links:[
    {label:'View GitHub',url:'https://github.com/solw29/teamsync-ai'},
    {label:'Evaluation Report',url:'https://github.com/solw29/teamsync-ai/blob/079fbc66f0118630d40b6d36d17af27ffc001808/1107_D6/live-report.md'},
    {label:'Demo Video',url:'/media/teamsync-react-demo.mp4?v=7225fc4f'},
    {label:'Validation Report',url:'https://github.com/solw29/teamsync-ai/blob/079fbc66f0118630d40b6d36d17af27ffc001808/docs/react-test-report.md'},
  ],
};
export const planner: Project = {
  slug:'adhd-planner', category:'WEB APPLICATION · BACKEND', filters:['web','ai'],
  title:"ADHD Planner · Let's Go", subtitle:'자연어 일정 추출과 사용자별 계획 관리',
  period:'2026.09.19 기준 소스 기록', team:'개인 프로젝트',
  status:'주요 기능 구현 · 배포 링크 공개', ongoing:true,
  summary:'자연어 입력을 AI로 일정으로 변환하고 사용자별 계획을 저장·관리하는 웹서비스입니다.',
  role:'웹 UI · Node.js API · DB 및 로그인·세션 기능 구현',
  tags:['JavaScript','Node.js','PostgreSQL','SQLite','OpenAI API','HTML','CSS','Vercel Serverless Functions'],
  cardTags:['JavaScript','Node.js','PostgreSQL','SQLite','OpenAI API'],
  outcome:'자연어 일정 추출 · 사용자 프로필 저장 · 동시 수정 충돌 처리',
  context:'비정형 일정 입력을 정리하고, 사용자가 AI 추출 결과를 직접 확인·수정한 뒤 계획으로 확정할 수 있도록 만들었습니다. 사용자별 데이터를 저장하면서 여러 탭에서 수정한 내용이 조용히 덮어써지지 않도록 처리했습니다.',
  responsibilities:[
    'HTML·CSS·Vanilla JavaScript로 자연어 입력, 추출값 검수·수정, 체크리스트와 일정 관리 UI 구현',
    'Node.js API와 OpenAI API를 연결해 자연어 업무를 구조화된 일정으로 추출',
    '닉네임 기반 회원가입·로그인·로그아웃, 쿠키 세션 및 사용자 프로필 조회·저장 구현',
    '로컬 Node 서버와 Vercel Serverless Functions에서 같은 비즈니스 로직을 재사용하도록 분리',
    '로컬 SQLite와 배포용 PostgreSQL의 DB 어댑터 분리',
  ],
  flow:['HTML·CSS·Vanilla JavaScript 화면','Node.js API / Vercel Serverless Functions','OpenAI API 업무 추출','사용자 검수·수정 → 일정 확정','공통 프로필·세션 로직','DB 어댑터 → SQLite(로컬) / PostgreSQL(배포용)'],
  engineering:[
    '클라이언트의 expectedRevision과 저장된 revision이 일치할 때만 UPDATE하도록 두 DB 어댑터에 조건부 갱신 구현',
    '동시 수정 충돌은 HTTP 409 Conflict와 currentRevision으로 반환하여 기존 데이터를 무조건 덮어쓰지 않도록 처리',
    '로그인 여부·세션 만료·저장 실패를 구분하고, 충돌 시 최신 데이터 확인 후 재시도하도록 UI 안내',
  ],
  results:[
    '저장소 코드에서 자연어 일정 추출, 닉네임 로그인·세션, 사용자별 프로필 저장 구현 확인',
    'SQLite·PostgreSQL 어댑터에서 revision 조건부 갱신과 API의 409 충돌 응답 확인',
    'README에 Vercel 배포 주소가 공개돼 있습니다. 이번 작업 환경에서는 해당 주소 접속이 차단돼 현재 운영 상태는 검증하지 못했습니다.',
  ],
  limits:[
    '인증·API·DB 관련 자동 테스트와 CI 보강이 필요합니다. 소스 확인을 운영 환경의 기능 검증으로 표현하지 않습니다.',
    '일반 사용자 로그인은 닉네임 기반이며 강한 본인 인증을 제공하지 않습니다.',
    '배포 환경은 PostgreSQL 연결 설정이 필요하며, 미설정 시 로그인·저장 API는 503을 반환합니다.',
    '최초 커밋은 2026.09.19에 확인되지만 정확한 개발 시작일과 운영 배포일은 확인되지 않았습니다.',
  ],
  learning:'로컬 서버와 서버리스 함수의 요청 어댑터를 나누고 공통 로직을 재사용했습니다. 저장 시 revision을 검사해 다중 탭의 변경 충돌을 드러내고 사용자가 다음 동작을 선택할 수 있도록 구성했습니다.',
  links:[{label:'View GitHub',url:'https://github.com/solw29/adhd-planner'},{label:'Live Demo',url:'https://adhd-planner-five.vercel.app/'}],
};
// One ordered collection drives card numbering, HTML routes and previous/next links.
export const allProjects = [teamsync, planner, experience, projects[0], projects[1], projects[2]]
  .map((project,index)=>({...project,number:String(index+1).padStart(2,'0')}));
export interface Skill { name: string; }
// Exact Notion inventory supplied by the user; no project proficiency is implied.
export const skillGroups: {title:string; subtitle:string; skills:Skill[]}[] = [
  {title:'Languages',subtitle:'',skills:[{name:'Python'},{name:'C'},{name:'Java'},{name:'TypeScript'}]},
  {title:'Web',subtitle:'',skills:[{name:'JSP'},{name:'Vite'},{name:'Tailwind CSS'}]},
  {title:'DB',subtitle:'',skills:[{name:'Oracle'},{name:'MySQL'}]},
  {title:'AI & Data',subtitle:'',skills:[{name:'PyTorch'},{name:'TensorFlow'},{name:'Hugging Face Transformers'}]},
  {title:'Development Tools',subtitle:'',skills:[{name:'Linux'},{name:'Git'},{name:'GitHub'}]},
];
