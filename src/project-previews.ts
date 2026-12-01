import {allProjects,type Project} from './data';
import {escapeHtml as e,tags,badge} from './ui';
import scopion from './scopion-results.json';
import team from './team-experiment-results.json';

function scopionOverview() {
 const decisions=[
  ['7월','ESG 로드맵에서 출발'],['8월 말','자문 후 Scope 1·2 활동자료 관리로 구체화'],
  ['9월 중순','자동차부품 기업으로 대상 확장 · SCOPION'],['9월 28일 이후','기존 OCR에서 멀티모달 문서 인식으로 전환'],
  ['10월 27일 이후','데이터 파트 재설계 · 전기 자료 연계 우선 검토'],['11월 19일','자문 후 유류 영수증 중심으로 재정렬'],
  ['11월 23일','Scope 1·2 범위 유지 · 주요 구현·평가는 유류 영수증 중심'],
 ];
 const stats=[
  [`${scopion.simulation.methods[0].f1}%`,'규칙+MAD 점검 F1 · 합성 시뮬레이션'],['13 / 15','담당 부서가 확인된 15개사 중 13개사가 일반 관리 부서'],
  ['50개사','자동차부품 기업 대상 콜드콜'],['14개','추출 데이터를 점검하는 검증 규칙'],
 ];
 return `<div class="scopion-preview-overview"><div class="preview-stats">${stats.map(([value,label])=>`<div class="preview-stat"><strong>${e(value)}</strong><p>${e(label)}</p></div>`).join('')}</div><div class="preview-finding"><span class="eyebrow">FINDING</span><p>탄소배출 업무에서 자료 수집·정리의 부담을 확인했습니다. 자문을 바탕으로 범위를 좁히고, AI는 문서 인식에, 코드는 검증·산정에 사용하는 방향으로 역할을 분리했습니다.</p></div></div>
 <div class="scopion-preview-evidence"><section class="preview-panel"><h3>범위 결정 기록</h3><ol class="preview-decisions">${decisions.map(([date,text])=>`<li><span>${e(date)}</span><p>${e(text)}</p></li>`).join('')}</ol></section>
 <section class="preview-panel"><h3>점검 방법별 F1 · 시뮬레이션</h3><dl class="preview-comparison">${[...scopion.simulation.methods].reverse().map(row=>`<div><dt>${e(row.method)}</dt><dd><span class="preview-bar" aria-hidden="true"><i style="width:${row.f1}%"></i></span><strong>${row.f1}%</strong></dd></div>`).join('')}</dl><p class="preview-source">차량 ${scopion.simulation.vehicles}대 × ${scopion.simulation.months}개월, 약 ${scopion.simulation.recordsApprox.toLocaleString('ko-KR')}건 · ${scopion.simulation.runs}회 평균. 합성 오류를 넣은 데이터 기준이며, 실제 사업장 데이터 검증은 후속 과제입니다.</p></section></div>
 <div class="preview-facts"><section class="preview-panel"><h3>고객 응답</h3><p>수집·정리가 업무시간의 40~60%라는 응답</p><small>일부 기업 인터뷰·폼 응답 기준</small></section><section class="preview-panel"><h3>지불 의향</h3><p>월 10만~20만 원 지불 가능 금액 응답</p><small>폼 응답 기준 · 구매 전환은 후속 확인 필요</small></section><section class="preview-panel"><h3>자문 반영</h3><p>자문 피드백 8항목 중 6항목 반영</p><small>1항목 일부 반영 · 1항목 후속 과제</small></section><section class="preview-panel"><h3>한계</h3><p>합성 데이터 중심 검증</p><small>실제 영수증 ${scopion.receipt.documents}장 · 카드 대조 정확도 미평가</small></section></div><p class="preview-source">출처: 최종 발표자료 2·4·7·13·14쪽, 최종 보고서 17·18·25·26·28쪽. 수치와 구조는 팀 자료이며 개인 단독 성과와 구분합니다. 차량별 MAD·법인카드 대조는 승인에 자동 반영되지 않는 별도 참고 도구입니다.</p>`;
}
function anomalyOverview() {
 const at=(method:string)=>Number(team.overlap.find(r=>r.method===method&&Number(r.target_overlap)===0.5)?.auprc_mean||0);
 const rows:[string,number][]=[['선형 보간',at('Linear Interpolation')],['BRITS 사전학습',at('Pretrained BRITS')],['Pair-control',at('Pair-control BRITS')],['Proposed',at('Proposed BRITS')]];
 const stats=[['+11.24%','AUPRC 상대 개선 · Pair-control 대비'],['−10.55%','정상 결측 복원 MAE'],['5 / 5','seed 모두 같은 방향으로 개선'],['17 / 20','TEP 고장 유형에서 평균 Recall 증가']];
 return `<div class="anomaly-preview"><div class="preview-stats">${stats.map(([v,l])=>`<div class="preview-stat"><strong>${e(v)}</strong><p>${e(l)}</p></div>`).join('')}</div><section class="preview-panel"><h3>중첩률 50% · 방법별 AUPRC</h3><dl class="preview-comparison">${rows.map(([name,v])=>`<div class="${name==='Proposed'?'is-proposed':''}"><dt>${e(name)}</dt><dd><span class="preview-bar" aria-hidden="true"><i style="width:${(v*100).toFixed(1)}%"></i></span><strong>${v.toFixed(3)}</strong></dd></div>`).join('')}</dl><p class="preview-source">TEP · 결측률 20% · 팀 TensorFlow 5개 seed 평균. 별도로 학습한 TCN-B로 평가했습니다.</p></section></div>`;
}
const overviews:Record<string,{stats:string[][];finding:string}>={
 'teamsync-ai':{stats:[['12 / 12','테스트 PR 12건에서 AI 분석 성공'],['6 / 6','심어 둔 버그 지적'],['15 / 15','리뷰 코멘트 게시 위치 유효'],['3 / 6','생성 테스트가 "버그 버전 실패 · 수정 버전 통과"를 확인한 쌍']],finding:'직접 만든 테스트 PR 12건으로 리뷰·테스트 생성 파이프라인을 평가했습니다. 생성 테스트의 오탐 개선과 실제 저장소 PR 검증은 다음 단계입니다.'},
 'adhd-planner':{stats:[['409','revision 불일치 시 동시 수정 충돌 감지'],['3단계','입력 → 검수 → 저장 흐름'],['쿠키 세션','닉네임 로그인 · 사용자별 계획 저장'],['9/19','Vercel 배포']],finding:'자연어 입력을 일정으로 바꾸고 사용자가 검수한 뒤 저장하는 흐름을 만들었습니다. 강한 본인 인증과 자동 테스트·CI는 다음 개선 과제입니다.'},
 'shopping-qa':{stats:[['13.1%','근거 없는 단정 비율 · LLM 단독 23.2%'],['0.470','DeBERTa 근거 상태 분류 Test Macro-F1'],['600건','평가셋 · 247개 상품'],['4.40 / 3.55','3지표 평균 · 분류가 맞은 / 틀린 사례']],finding:'분류 오류가 답변 품질의 병목임을 비교 실험으로 확인했습니다. 발표 이후 평가 데이터를 약 2,000건으로 늘려 분류기 고도화를 진행 중입니다.'},
 'housing-price':{stats:[['0.679','7개 도시 평균 Test R² · 하이브리드'],['7 / 7','단독 LSTM(0.509)보다 높은 도시'],['5 / 7','단독 XGBoost(0.662)보다 높은 도시'],['2위','수업 조별 평가']],finding:'하이브리드는 단독 LSTM보다 모든 도시에서 높았고, 단독 XGBoost와의 차이는 도시별로 달랐습니다. 서울은 모든 모델에서 R²가 0.52 이하였습니다.'},
};
function genericOverview(p:Project) {
 const o=overviews[p.slug];
 if(!o)return '';
 return `<div class="scopion-preview-overview"><div class="preview-stats">${o.stats.map(([v,l])=>`<div class="preview-stat"><strong>${e(v)}</strong><p>${e(l)}</p></div>`).join('')}</div><div class="preview-finding"><span class="eyebrow">FINDING</span><p>${e(o.finding)}</p></div></div>`;
}
function previewContent(p:Project,base:string,visual:(p:Project)=>string) {
 const isScopion=p.slug==='scopion';
 return `<div class="project-preview-content"><div class="preview-lead ${isScopion?'preview-lead-scopion':''}"><div class="preview-intro"><div class="preview-heading"><span class="eyebrow">PROJECT ${p.number} / ${e(p.category)}</span>${badge(p)}</div><h2 id="project-preview-title">${e(isScopion?'SCOPION · 유류 영수증 중심 Scope 1·2 활동자료 관리':p.title)}</h2><p class="preview-summary">${e(p.summary)}</p><dl class="preview-meta"><div><dt>기술</dt><dd>${tags(p.cardTags || p.tags)}</dd></div><div><dt>내 역할</dt><dd>${e(p.role)}</dd></div></dl></div>${isScopion?scopionOverview():(p.slug==='anomaly-detection'?anomalyOverview():genericOverview(p))}</div>${isScopion?'':`<div class="preview-details"><section class="preview-panel"><h3>담당 업무</h3><ul>${p.responsibilities.slice(0,3).map(text=>`<li>${e(text.replaceAll('\n',' — '))}</li>`).join('')}</ul></section><section class="preview-panel"><h3>결과와 한계</h3><ul>${p.results.slice(0,2).map(text=>`<li>${e(text)}</li>`).join('')}<li class="is-limit"><b>한계</b> ${e(p.limits[0])}</li></ul></section></div>`}<div class="preview-actions"><p>${e(p.period)} · ${e(p.team)}</p><a class="button primary" href="${base}projects/${p.slug}/" data-preview-detail>상세 페이지 보기 →</a></div></div>`;
}
export function projectPreviews(base:string,visual:(p:Project)=>string) {
 return `<dialog id="project-preview" class="project-preview" aria-labelledby="project-preview-title"><div class="project-preview-shell"><button class="project-preview-close" type="button" aria-label="프로젝트 미리보기 닫기" autofocus>닫기 <span aria-hidden="true">×</span></button><div data-preview-content></div></div></dialog>${allProjects.map(p=>`<template data-project-preview-content="${p.slug}">${previewContent(p,base,visual)}</template>`).join('')}`;
}
