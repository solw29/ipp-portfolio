import scopionResults from './scopion-results.json';
export const profile = {
  name: '정유진', englishName: 'Chung Yujin',
  university: '동덕여자대학교', major: '데이터사이언스 전공(전공심화 이수) · 컴퓨터학 복수전공 승인 (2027학년도 1학기부터 이수 예정)',
  role: 'SW Development / Data & AI', email: 'minteugene59@gmail.com',
  github: 'https://github.com/solw29',
  introduction: '만든 뒤에는 수치로 확인하고, 부족한 부분까지 함께 기록합니다.',
};
// Company-neutral public defaults; optional application copy must be explicitly configured.
export const contentSettings = {
  application: { enabled: false, company: null as string | null, role: null as string | null, program: null as string | null },
};
export const projectFilters = [
  {key:'all',label:'All'}, {key:'ai',label:'AI / ML'}, {key:'data',label:'Data'},
  {key:'web',label:'Web'}, {key:'automation',label:'Automation / DevTools'},
] as const;
export type ThemedFigure = {src: string; srcLight: string; alt: string; caption: string; width: number; height: number};
export type ProjectCategory = Exclude<typeof projectFilters[number]['key'], 'all'>;
export interface Project {
  slug: string; number?: string; category: string; filters: ProjectCategory[]; title: string; subtitle: string;
  cardTags?: string[];
  engineering?: string[];
  demo?: {src: string; poster?: string; caption: string; description: string};
  architecture?: ThemedFigure; pipeline?: ThemedFigure; resultFigure?: ThemedFigure;
  period: string; team: string; status: string; ongoing: boolean;
  summary: string; role: string; tags: string[]; outcome: string;
  context: string; responsibilities: string[]; flow: string[];
  results: string[]; limits: string[]; learning: string;
  visuals?: {kind: 'screenshot' | 'chart' | 'diagram'; src: string; alt: string; caption: string; width: number; height: number}[];
  image?: {src: string; alt: string; caption: string};
  links?: {label: string; url: string}[];
}
export const experience: Project = {
  slug:'scopion', category:'WEB APPLICATION · AI', filters:['web'],
  title:'SCOPION', subtitle:'유류 영수증을 AI로 인식하고 규칙·통계로 검증하는 탄소배출(Scope 1·2) 자료 관리 서비스',
  period:'2026.07 — 2026.11', team:'5인 팀 · AI상상그라운드 상상챌린지',
  status:'최종 MVP · 팀 평가 정리', ongoing:false,
  summary:'유류 영수증에서 AI로 값을 추출하고, 규칙 검증과 관리자 승인을 거쳐 탄소배출량(Scope 1·2)을 산정하는 웹 MVP입니다. 이상 점검은 별도 통계 기능으로 제공합니다.',
  cardTags:['TypeScript','Vite','Tailwind CSS'],
  role:'추출값 검토·승인 화면 구현 · 문서 인식 API 연동', tags:['TypeScript','Vite','Tailwind CSS'],
  outcome:`팀 평가: 영수증 필드 추출 F1 ${scopionResults.receipt.f1}%(실제 영수증 ${scopionResults.receipt.documents}장) · 이상 점검 F1 ${scopionResults.simulation.methods[0].f1}%(합성 시뮬레이션)`,
  context:"자동차부품 중소기업은 원청에 제출할 탄소배출량(Scope 1·2: 연료 직접 연소와 구매 전력 사용에 따른 배출)을 산정하기 위해 유류 영수증과 에너지 고지서의 사용량을 수집·정리해야 합니다. 특히 유류 영수증은 주유할 때마다 발생해 자료 누락과 수기 입력 오류의 위험이 높습니다.\n\n팀은 자동차부품 기업 50개사를 대상으로 콜드콜을 진행하고, 실무자 및 ESG 전문가 자문을 통해 자료 수집·정리 과정의 병목을 확인했습니다.\n\n이를 바탕으로 구현·검증 범위를 유류 영수증 중심으로 좁히고, AI 필드 인식과 규칙·통계 기반 점검을 결합한 Scope 1·2 자료 관리 웹 MVP를 개발했습니다.",
  responsibilities:[
    "웹 프로토타입 구현\nTypeScript·Vite·Tailwind CSS 기반으로 자료 업로드, 추출값 검토, 관리자 승인 및 배출량 산정 화면을 구현했습니다.",
    "문서 인식 API 연동\n영수증·고지서 필드 추출 API를 연동하고, 추출 결과를 팀 공통 데이터 스키마에 맞춰 검토 화면에 표시했습니다.",
    "LLM 설명 기능 개발 후 범위 조정\nClaude Sonnet API로 설명 에이전트를 개발했으나, 범위 조정에 따라 최종 MVP에서는 제외하고 AI 인식과 규칙 검증을 분리하는 방향으로 정리했습니다.",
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
    "차량 60대·12개월 주유 기록 약 2,847건(합성 오류 포함)에서 규칙+MAD 점검의 5회 평균 F1은 92%였습니다. 별도 재현 실행에서는 86%, 평가 코드를 쓰지 않은 팀원의 소규모 독립 확인에서는 73%였습니다. 모두 팀 평가입니다.",
  ],
  limits:[
    "실제 데이터 검증은 영수증 17장 규모이고, 이상 점검 성능은 주로 합성 데이터 기준입니다. 실제 사업장 데이터로 재검증이 필요합니다.",
    "차량별 MAD와 법인카드 대조는 관리자용 참고 기능으로 승인 과정과 자동 연동되지 않으며, 법인카드 대조 정확도는 평가하지 못했습니다.",
    "현재는 브라우저 로컬 저장과 시연용 역할 선택 방식입니다. 실서비스에는 서버 DB, 인증·권한 통제, 변경 이력 관리가 필요하고, 문서 인식은 외부 AI 처리를 포함합니다.",
    "배출계수는 서울시 2023년 인벤토리 값을 예시로 사용했습니다. 제출용으로는 적용 연도·출처별 검증이 필요하며, 업무시간 절감 효과는 측정하지 못했습니다.",
  ],
  learning:"처음에는 OCR과 LLM 설명 기능이 중심이었지만, AI가 값을 읽어 내는 것만으로는 데이터가 정확하다고 할 수 없었습니다.\n\n추출값을 사용자가 확인·수정하고, 규칙으로 오류를 점검한 뒤 담당자가 승인하는 흐름이 필요하다는 것을 확인했고, 화면에서 이 흐름을 이어 붙이는 일을 맡았습니다.",
  links:[
    {label:'Live Demo',url:'https://scopion.vercel.app/'},
    {label:'Final Presentation',url:'/documents/scopion-final-presentation.pdf'},
    {label:'Final Report',url:'/documents/scopion-final-report.pdf'},
  ],
};
export const projects: Project[] = [
  {
    slug: 'shopping-qa', category: 'RESEARCH · RAG', filters: ['ai','data'], title: '신뢰성 인지 쇼핑 QA RAG', subtitle: '이커머스 상품정보 기반 신뢰성 인지 RAG',
    period: '2026.09 — 2026.11', team: '2인 연구형 캡스톤', status: '투고·포스터 발표 완료 · 후속 실험 진행 중', ongoing: true,
    summary: '상품 설명과 리뷰가 상충하거나 근거가 부족할 때, 답변 방식을 조절하는 RAG를 연구했습니다. AI Judge 예비 평가에서 근거 없는 단정 비율을 LLM 단독 23.2%에서 13.1%로 낮췄지만, 출처 구분 RAG(6.1%)에는 못 미쳤습니다.',
    cardTags: ['Python','Hugging Face','scikit-learn','OpenAI API'],
    links: [{label:'Research Poster',url:'/documents/ack-2026-poster.pdf'},{label:'Research Paper',url:'/documents/ack-2026-paper.pdf'}],
    role: '데이터 라벨링 · 근거 상태 분류 · 비교 실험', tags: ['Python', 'Hugging Face Transformers', 'scikit-learn', 'OpenAI API'],
    outcome: '분류 오류가 답변 품질의 병목임을 비교 실험으로 확인',
    context: '상품 설명과 사용자 리뷰가 서로 다르거나 질문에 답할 근거가 부족한 상황을 다뤘습니다. 근거 상태를 분류하고 그에 맞춰 답변하도록 하는 접근을 비교했습니다.',
    responsibilities: ['247개 상품의 평가 데이터 600건을 팀원과 공동 라벨링·검증', '상품 단위로 데이터를 분리하고 DeBERTa 기반 근거 상태 분류기 학습 코드 구현·실행', 'OpenAI API 답변 생성 및 RAG 비교 실험 코드 구현·실행', 'AI Judge 예비 평가 결과 정리, 정답 근거 상태를 직접 입력했을 때와 비교하는 분석'],
    flow: ['상품·리뷰 데이터', '근거 상태 분류', '답변 방식 조절', '비교 평가'],
    results: ['600건 평가셋(247개 상품)에서 DeBERTa 근거 상태 분류기의 Test Macro-F1은 0.470이었고, 상충·불충분 판별이 상대적으로 어려웠습니다.', 'AI Judge 예비 평가에서 근거 없는 단정(Overclaim) 비율은 제안 모델 13.1%로 LLM 단독 23.2%·기본 RAG 16.2%보다 낮았지만, 출처 구분 RAG 6.1%보다는 높았습니다. 3지표 평균도 출처 구분 RAG 4.05, 제안 모델 3.95였습니다.', '정답 근거 상태를 입력하면 3지표 평균이 4.32로 가장 높았고, 분류기가 맞힌 사례(4.40)와 틀린 사례(3.55)의 차이가 커서 분류 정확도가 병목임을 확인했습니다.', 'ACK 2026 논문경진대회에 투고하고 11월 6일 포스터로 발표했습니다.', '발표 이후 평가 데이터를 약 2,000건으로 늘리고 라벨링을 재검증한 뒤, 분류기 파인튜닝으로 성능을 높이는 후속 실험을 진행 중입니다.'],
    limits: ['AI Judge 기반 예비 평가이며 사람 평가는 후속 과제입니다.'],
    learning: '답변 생성보다 앞 단계인 근거 상태 분류의 정확도가 전체 품질을 좌우한다는 점을 확인했고, 다음 개선 대상을 분류기로 좁혔습니다.',
  },
  {
    visuals: [{"kind": "diagram", "src": "../../media/brits-architecture-overview.png", "alt": "전체 구조도: ① 정상 데이터로 BRITS 사전학습, ② 정상–이상 쌍과 같은 결측 마스크로 추가학습하며 동결 TCN-A의 점수 비교(g_imp < 0.8·g_full)에 따라 손실 L_att를 BRITS에만 역전파, ③ 별도로 학습한 TCN-B로 MAE·AUPRC·Recall·FAR 독립 평가", "caption": "팀 발표 자료(5쪽)의 전체 구조도입니다. 사전학습 체크포인트에서 두 방법이 출발하고, 이상 보존 추가학습에서는 동결 TCN-A의 기울기만 BRITS로 전달하며, 최종 평가는 별도 학습한 TCN-B가 맡습니다.", "width": 3400, "height": 1300}],
    pipeline: {src: "../../media/dl-pipeline-dark.png", srcLight: "../../media/dl-pipeline-light.png", alt: "전체 실험 구조: TEP 정상 학습 500개 run을 Train 300·Validation 100·Evaluator Pool 100으로 분할하고, 모델 학습과 λ 선택, 독립 평가기 TCN-B 설정, 5개 비교 방법의 최종 Test 평가로 이어지는 4단계 흐름도.", caption: "그림 1. 전체 실험 구조. 정상 학습 500개 run을 run 단위로 나누고, Evaluator Pool 100개 중 80개로 독립 평가기 TCN-B를 학습, 20개로 방법별 임계값을 보정한 뒤 5개 비교 방법을 같은 Test 데이터로 평가합니다.", width: 1600, height: 2400},
    architecture: {src: "../../media/dl-loss-design-dark.png", srcLight: "../../media/dl-loss-design-light.png", alt: "손실 설계: 정상–합성 이상 쌍을 같은 결측 마스크로 복원하고, 고정된 Teacher TCN-A의 복원 전·후 점수(g_full, g_imp)로 L_att를 구해 L_proposed = L_pair + λL_att로 BRITS를 학습하는 구조.", caption: "그림 2. 손실 설계. 같은 마스크로 복원한 정상–합성 이상 쌍에 대해 동결된 Teacher TCN-A가 복원 전·후 점수를 비교하고, 그 차이로 만든 L_att를 쌍 복원 손실 L_pair에 λ만큼 더해 Proposed BRITS를 학습합니다.", width: 1500, height: 1140},
    resultFigure: {src: "../../media/dl-seed-results-dark.png", srcLight: "../../media/dl-seed-results-light.png", alt: "Pair-control 대비 Proposed의 5개 seed 결과: 정상 데이터 MAE 0.386에서 0.345, 중첩률 50% AUPRC 0.417에서 0.464, TEP fault Recall 0.497에서 0.513으로 세 지표 모두 5개 seed에서 개선.", caption: "그림 3. seed(11, 22, 33, 44, 55)별 Pair-control 대비 Proposed 결과(팀 TensorFlow 구현). 얇은 선은 seed별, 굵은 선은 5개 seed 평균이며 세 지표 모두 다섯 seed에서 같은 방향으로 개선됐습니다.", width: 3554, height: 1324},
    slug: "anomaly-detection",
    category: "RESEARCH · DEEP LEARNING",
    filters: ["ai", "data"],
    title: "제조 시계열 결측 복원과 이상 탐지",
    subtitle: "BRITS 기반 이상 신호 보존과 TEP 벤치마크 검증",
    period: "2026.09 — 2026.11",
    team: "4인 팀 · 딥러닝 수업",
    status: "5개 seed 최종 평가 완료",
    ongoing: false,
    summary: "제조 시계열의 결측을 채우는 과정에서 이상 신호가 약해지는 문제를 다뤘습니다. 복원 후에도 이상 단서가 남도록 BRITS에 보존 손실을 추가하고, TEP 벤치마크에서 별도로 학습한 TCN-B로 복원 후 탐지 성능을 검증했습니다.",
    cardTags: ["Python", "TensorFlow", "Keras", "BRITS", "TCN"],
    role: "4인 팀장 · 실험 설계 · 평가 코드 및 결과 검증",
    tags: ["Python", "TensorFlow", "Keras", "BRITS", "TCN"],
    outcome: "5회 반복(TensorFlow 구현) · 중첩률 50% AUPRC 상대 +11.24% · 정상 복원 MAE −10.55%",
    context: "결측 복원 모델이 이상 구간의 빈값을 정상 패턴에 가깝게 채우면 후속 탐지기가 이상을 구분할 단서가 약해질 수 있습니다. 정상 데이터의 복원 오차와 복원 후 이상 탐지 성능을 함께 평가하고, 정상–합성 이상 쌍으로 이상 정보의 손실을 통제해 비교했습니다.",
    responsibilities: ["4인 팀장으로 연구 가설, TEP 데이터 분할, 대조군 및 평가 기준을 설계했습니다.", "독립 평가기 TCN-B와 평가 코드를 구현하고, 5개 seed 실행 결과 검증, 최종 결과 정리와 보고서 작성을 담당했습니다.", "전처리부터 학습·평가까지 예비실험을 직접 구현해 팀에 공유했고, 팀원들이 이를 기반으로 TensorFlow 코드를 작성했습니다. 예비실험은 5개 seed 중 3개로 진행했으며, 아래 최종 성능은 팀의 TensorFlow 구현 결과입니다.", "팀이 TensorFlow로 구현한 BRITS·TCN 학습 코드와 데이터 파이프라인을 검토했습니다."],
    links: [{label: "Presentation Slides", url: "/documents/dl-anomaly-presentation.pdf"}],
    flow: ["TEP 정상 데이터의 run 단위 분할과 Train 기준 표준화", "Spike·Step·Drift 주입 및 정상–합성 이상 쌍에 동일 결측 마스크 적용", "BRITS 사전학습과 Teacher TCN-A 학습·동결", "같은 체크포인트에서 Pair-control과 Proposed 추가 학습", "검증 MAE 증가 5% 이내에서 Teacher TCN-A AUPRC가 가장 높은 λ=1.0 선택", "별도 TCN-B 학습, 방법별 임계값 보정 및 최종 Test 평가"],
    results: ["측정값(xmeas) 결측률 20%·이상–결측 중첩률 50%에서 AUPRC는 Pair-control 0.4168 → Proposed 0.4637로 11.24% 높아졌습니다. 정상 결측 복원 MAE는 0.3861 → 0.3453으로 10.55% 줄었습니다.", "별도로 학습한 TCN-B로 평가했으며, MAE·중첩률 50% AUPRC·평균 fault Recall은 다섯 seed에서 같은 방향으로 개선됐습니다.", "TEP 고장 20종의 평균 Recall은 0.4972 → 0.5126으로 높아졌습니다. 유형별로는 17종에서 증가하고 3종에서 감소했으며, 정상 Test FAR은 0.91% → 0.94%로 소폭 증가했습니다."],
    limits: ["TEP 시뮬레이션과 xmeas 결측률 20%에서 검증했습니다. 다른 데이터와 결측 패턴에서의 성능은 추가 평가가 필요합니다.", "중첩률 100%에서는 주입한 이상 값이 모두 가려집니다. 이 조건의 AUPRC 차이만으로 이상 원값의 복원 여부를 판단하기 어렵습니다.", "Fault별 효과가 달랐고, 다섯 seed 결과에 별도의 유의성 검정을 적용하지 않았습니다."],
    learning: "복원 오차가 낮다고 탐지 성능까지 좋아지지는 않는다는 점이 실험 설계의 출발점이었습니다. 정상 복원은 검증 MAE로, 탐지는 별도로 학습한 TCN-B의 AUPRC·fault Recall·FAR로 따로 평가해 개선된 조건과 한계를 확인했습니다.",
  },
  {
    visuals: [
      {kind:'chart',src:'../../media/housing-city-comparison.png',alt:'팀 발표 자료의 도시별 XGBoost 성능 비교: RMSE, MAE, R2, MAPE의 Train·Validation·Test 막대그래프',caption:'팀 발표 자료(20쪽)의 도시별 XGBoost 성능 비교 그래프입니다.',width:1424,height:908},
      {kind:'chart',src:'../../media/housing-seoul-shap.png',alt:'팀 발표 자료의 서울 SHAP 분석: LSTM-PCA·기존 매물·신규 피처의 기여도와 비율',caption:'팀 발표 자료(23쪽)의 서울 SHAP 분석입니다. 팀 분석 결과입니다.',width:1344,height:564},
    ],
    slug: 'housing-price', category: 'DATA · MACHINE LEARNING', filters: ['ai','data'], title: '다세대주택 가격예측', subtitle: '거시경제 LSTM 특징을 결합한 XGBoost 가격 예측과 SHAP 분석',
    period: '2026.03 — 2026.06', team: '5인 팀 · 기계학습 수업', status: '완료', ongoing: false,
    summary: '서울과 6개 광역시 다세대주택 실거래가 약 67만 건(2017–2025)에서, 거시경제 지표를 LSTM으로 압축해 매물 변수와 함께 XGBoost에 입력하는 하이브리드 모델을 만들고 RNN·GRU·단일 모델과 비교했습니다.',
    role: '제안 모델 초기 코드 · 비교 모델 실험 · 시각화 자료 · 논문 초안', tags: ['Python', 'LSTM', 'XGBoost', 'Optuna', 'SHAP'],
    outcome: '7개 도시 Test R² 평균 0.679 (단독 LSTM 0.509 · 단독 XGBoost 0.662) · 조별 평가 2위',
    context: 'LSTM이 거시경제 시계열(환율·기준금리·주택가격지수, 12개월)에서 추출한 32차원 은닉 상태를 PCA로 3차원으로 줄이고, 개별 매물 변수 16개와 합쳐(총 19개) XGBoost로 실거래가를 예측하는 구조입니다. LSTM의 잠재 표현을 XGBoost의 입력 변수로 직접 넣었고 SHAP으로 변수별 기여도를 해석했습니다.',
    responsibilities: ['제안 모델(LSTM→PCA→XGBoost)의 초기 코드 구현', 'RNN·GRU 하이브리드 비교 모델 구현: 시계열 인코더만 바꿔 같은 파이프라인으로 학습·평가', '단일 XGBoost(12개월 Lag 피처)·단일 LSTM(거시+매물 통합 시퀀스)과 하이브리드를 같은 데이터·시간순 6:2:2 분할로 비교하는 벤치마크 구현', '모델 구조도·전체 프로세스·Optuna 수렴·SHAP 결과 시각화 자료 제작', '논문 초안 작성과 발표 준비', '팀 구성이 바뀐 뒤 데이터 처리·모델 흐름을 팀원에게 설명하고 발표 자료를 함께 구성'],
    flow: ['거시경제 3변수 · 12개월 윈도우', 'LSTM 32차원 → PCA 3차원', '매물 변수 16개와 결합 (19개)', '도시별 XGBoost (Optuna 튜닝)', 'SHAP 분석'],
    results: ['7개 도시 Test R²에서 하이브리드는 단독 LSTM보다 모든 도시에서 높았고(도시 평균 0.679 vs 0.509), 단독 XGBoost보다는 7개 중 5개 도시에서 높았습니다(평균 0.679 vs 0.662).', '시계열 인코더를 LSTM·GRU로 바꿔 비교한 결과 우열이 도시별로 엇갈렸고, R² 차이는 대부분 0.01 내외였습니다.', 'SHAP 그룹별 분석에서 7개 도시 모두 기존 매물 변수의 기여가 가장 컸고, 거시경제(LSTM-PCA) 변수의 기여는 2.5~7.0%였습니다.', '수업 내 조별 평가 2위'],
    limits: ['서울은 모든 모델에서 R²가 0.52 이하였고 예측 평균이 실제보다 낮은 과소 예측 경향이 있었습니다. 재건축·학군 등 서울 특유의 지역 변수는 반영하지 못했습니다.', '단독 XGBoost 대비 개선 폭은 작고 도시별로 다릅니다. 7개 도시에 같은 입력 변수와 구조를 적용해 도시별 지역 변수 보강은 충분하지 않았습니다.', '비교 실험의 단일 LSTM은 계산 비용 때문에 학습 샘플 수를 제한했습니다.', '수업 프로젝트 결과이며 실제 시장 운용 성능은 검증하지 않았습니다.'],
    learning: '구조를 하나씩 바꿔 같은 조건에서 비교하려면 데이터·분할 기준을 맞춰야 한다는 점을 배웠습니다. 비교해 보니 하이브리드의 이점은 도시마다 달랐고, 서울처럼 지역 특성이 큰 도시는 모델 구조보다 변수 보강이 필요하다는 점을 확인했습니다.',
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
  outcome:'직접 만든 테스트 PR 12건 평가 · 심어 둔 버그 6/6 지적',
  context:'PR 코드 검토, Ruff·pytest 검사 결과 확인, 테스트 초안 작성이 반복되는 문제를 다뤘습니다. 검사와 AI 분석을 분리하고, 결과와 평가 근거를 한곳에서 확인할 수 있도록 개인 프로젝트로 설계·구현했습니다.',
  responsibilities:[
    'Python으로 PR diff 수집, Ruff·pytest 결과 파싱, OpenAI API 리뷰·테스트 초안 생성 파이프라인 구현',
    'GitHub Actions로 검사·분석·생성 테스트 실행·게시 단계를 분리하고 결과 상태 처리',
    '파일·추가 줄의 유효성을 확인한 뒤 PR 댓글을 등록·갱신하고 Discord Webhook으로 알림',
    '평가 결과 JSON Export와 React·TypeScript·Vite 기반 읽기 전용 대시보드 구현',
    'JSON Import, PR 상세, Evaluation, 검색·필터 및 데이터 검증 구현',
  ],
  flow:['GitHub PR 이벤트','변경 코드(diff) 수집','Ruff·pytest 실행 및 결과 파싱','LLM 리뷰·테스트 초안 생성','코멘트 위치 검증 → PR 댓글·Discord 알림','평가 결과 JSON Export → React 대시보드'],
  results:[
    '11월 12일 평가: 직접 만든 테스트 PR 12건(GitHub에 실제 생성)에서 AI 분석 12/12 성공',
    '심어 둔 버그 6/6 지적. 리뷰 코멘트 게시 위치 15/15가 유효했습니다(코멘트 내용의 정확성은 별도 평가).',
    '생성한 테스트를 버그 버전과 수정 버전에 각각 실행해, 6쌍 중 3쌍에서 "버그 버전 실패 · 수정 버전 통과"를 확인했습니다.',
    '수정 버전에서 오탐 2건이 나왔고, 생성 테스트 30개 중 22개만 수정 버전을 통과했습니다.',
    '자체 테스트: Python 27개 · Vitest 6개, 타입 검사·빌드·Chromium 동작 검증 통과',
  ],
  limits:[
    '테스트 PR 12건을 gpt-4o-mini로 1회 평가한 결과입니다. 실제 저장소 PR에서의 검증은 후속 과제입니다.',
    '생성 테스트의 기대값 오류와 오탐이 남아 있어 프롬프트 개선 후 재평가가 필요합니다.',
    '대시보드는 JSON Import 방식의 로컬 화면입니다. 실시간 연동·외부 배포·자동 병합은 범위에 두지 않았고, 신뢰할 수 있는 동일 저장소 PR을 전제로 합니다.',
  ],
  learning:'리뷰 지적, 코멘트 게시 위치, 생성 테스트의 버그 검출을 따로 평가했습니다. 같은 테스트를 버그·수정 두 버전에 실행해 비교 기준을 고정하고, 기대값 오류와 오탐은 다음 개선 과제로 분리했습니다.',
  visuals:[{kind:'screenshot',src:'../../media/teamsync-dashboard.png',alt:'TeamSync React 대시보드의 익명화된 평가 데이터: 12개 PR 목록, 상태·검색·평가 메뉴',caption:'TeamSync 대시보드 (로컬 실행 화면, 익명화한 평가 데이터). FAILED는 검사 상태까지 반영하며 분석 성공 여부와는 별개입니다.',width:1440,height:1681}],
  demo:{src:'../../media/teamsync-react-demo.mp4?v=7225fc4f',caption:'TeamSync 시연 영상 · 1분 45초 · 음성 없음',description:'GitHub PR의 분석 댓글, 생성 테스트 실행 상태, 평가 결과와 React 대시보드를 보여 주는 영상입니다.'},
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
  period:'2026.08.22 — 2026.09.26 · 이후 개선', team:'개인 프로젝트 · PoCaT 2기 부트캠프',
  status:'주요 기능 구현 · Vercel 배포', ongoing:true,
  summary:'자연어 입력을 AI로 일정으로 변환하고 사용자별 계획을 저장·관리하는 웹서비스입니다.',
  role:'웹 UI · Node.js API · DB 및 로그인·세션 기능 구현',
  tags:['JavaScript','Node.js','PostgreSQL','SQLite','OpenAI API','HTML','CSS','Vercel Serverless Functions'],
  cardTags:['JavaScript','Node.js','PostgreSQL','SQLite','OpenAI API'],
  outcome:'동시 수정 충돌 처리(revision·409) · 자연어 일정 추출 · 사용자별 저장',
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
    '여러 탭에서 같은 데이터를 수정하면 revision 불일치를 HTTP 409로 감지하고, 최신 데이터를 확인한 뒤 다시 저장하도록 안내합니다.',
    '2026.09.19 Vercel 배포',
  ],
  limits:[
    '로그인은 닉네임 방식이며, 강한 본인 인증은 다음 개선 과제입니다.',
    '인증·API·DB 자동 테스트와 CI는 아직 보강하지 못했습니다.',
  ],
  learning:'로컬 서버와 서버리스 함수는 요청 처리 방식이 달라, 공통 로직과 어댑터를 나눠야 한다는 점을 배웠습니다. 다중 탭 충돌은 숨기기보다 드러내서 사용자가 선택하게 하는 편이 데이터 손실을 막는다는 점도 확인했습니다.',
  links:[{label:'View GitHub',url:'https://github.com/solw29/adhd-planner'},{label:'Live Demo',url:'https://adhd-planner-five.vercel.app/'}],
};
// One ordered collection drives card numbering, HTML routes and previous/next links.
export const allProjects = [teamsync, planner, experience, projects[0], projects[1], projects[2]]
  .map((project,index)=>({...project,number:String(index+1).padStart(2,'0')}));
export interface Skill { name: string; }
// Exact Notion inventory supplied by the user; no project proficiency is implied.
export const skillGroups: {title:string; subtitle:string; skills:Skill[]}[] = [
  {title:'Languages',subtitle:'',skills:[{name:'Python'},{name:'TypeScript'},{name:'JavaScript'}]},
  {title:'Web',subtitle:'',skills:[{name:'React'},{name:'Node.js'},{name:'Vite'},{name:'Tailwind CSS'}]},
  {title:'DB',subtitle:'',skills:[{name:'PostgreSQL'},{name:'SQLite'}]},
  {title:'AI & Data',subtitle:'',skills:[{name:'OpenAI API'},{name:'Hugging Face Transformers'},{name:'TensorFlow'},{name:'scikit-learn'},{name:'XGBoost'}]},
  {title:'Development Tools',subtitle:'',skills:[{name:'Git'},{name:'GitHub'},{name:'GitHub Actions'},{name:'pytest'},{name:'Vercel'}]},
];
