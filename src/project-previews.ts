import {allProjects,type Project} from './data';
import {escapeHtml as e,tags,badge} from './ui';
import scopion from './scopion-results.json';

function scopionOverview() {
 const decisions=[
  ['7월','ESG 로드맵에서 출발'],['8월 말','자문 후 Scope 1·2 활동자료 관리로 구체화'],
  ['9월 중순','자동차부품 기업으로 대상 확장 · SCOPION'],['9월 28일 이후','기존 OCR에서 멀티모달 문서 인식으로 전환'],
  ['10월 27일 이후','데이터 파트 재설계 · 전기 자료 연계 우선 검토'],['11월 19일','자문 후 유류 영수증 중심으로 재정렬'],
  ['11월 23일','Scope 1·2 범위 유지 · 주요 구현·평가는 유류 영수증 중심'],
 ];
 const stats=[
  [`${scopion.simulation.methods[0].f1}%`,'규칙+MAD 점검 F1 · 합성 시뮬레이션'],['13 / 15','담당 부서가 확인된 기업 중 일반 관리 부서 담당'],
  ['50개사','자동차부품 기업 대상 콜드콜 · 응답 기업 수와 구분'],['14개','추출 데이터를 점검하는 검증 규칙'],
 ];
 return `<div class="scopion-preview-overview"><div class="preview-stats">${stats.map(([value,label])=>`<div class="preview-stat"><strong>${e(value)}</strong><p>${e(label)}</p></div>`).join('')}</div><div class="preview-finding"><span class="eyebrow">FINDING</span><p>탄소배출 업무에서 자료 수집·정리의 부담을 확인했습니다. 자문을 바탕으로 범위를 좁히고, AI는 문서 인식에, 코드는 검증·산정에 사용하는 방향으로 역할을 분리했습니다.</p></div></div>
 <div class="scopion-preview-evidence"><section class="preview-panel"><h3>SCOPE DECISION LOG</h3><ol class="preview-decisions">${decisions.map(([date,text])=>`<li><span>${e(date)}</span><p>${e(text)}</p></li>`).join('')}</ol></section>
 <section class="preview-panel"><h3>점검 방법별 F1 · 공식 시뮬레이션</h3><dl class="preview-comparison">${[...scopion.simulation.methods].reverse().map(row=>`<div><dt>${e(row.method)}</dt><dd><span class="preview-bar" aria-hidden="true"><i style="width:${row.f1}%"></i></span><strong>${row.f1}%</strong></dd></div>`).join('')}</dl><p class="preview-source">차량 ${scopion.simulation.vehicles}대 × ${scopion.simulation.months}개월, 약 ${scopion.simulation.recordsApprox.toLocaleString('ko-KR')}건 · ${scopion.simulation.runs}회 평균. 합성 오류를 넣은 데이터이며 실제 현장 성능을 뜻하지 않습니다.</p></section></div>
 <div class="preview-facts"><section class="preview-panel"><h3>CUSTOMER</h3><p>수집·정리가 업무시간의 40~60%라는 응답</p><small>일부 기업 인터뷰·폼 응답 · 전체 기업의 평균이 아닙니다.</small></section><section class="preview-panel"><h3>PAYMENT</h3><p>월 10만~20만 원 지불 가능 금액 응답</p><small>폼 응답 · 실제 구매 전환과 결제는 측정하지 않았습니다.</small></section><section class="preview-panel"><h3>FEEDBACK</h3><p>자문 피드백 8항목 중 6항목 반영</p><small>1항목 일부 반영 · 1항목 후속 과제</small></section><section class="preview-panel"><h3>LIMIT</h3><p>합성 데이터 중심 검증</p><small>실제 영수증 ${scopion.receipt.documents}장 · 카드 대조 정확도 미평가</small></section></div><p class="preview-source">출처: 최종 발표자료 2·4·7·13·14쪽, 최종 보고서 17·18·25·26·28쪽. 수치와 구조는 팀 자료이며 개인 단독 성과와 구분합니다. 차량별 MAD·법인카드 대조는 승인에 자동 반영되지 않는 별도 참고 도구입니다.</p>`;
}
function previewContent(p:Project,base:string,visual:(p:Project)=>string) {
 const isScopion=p.slug==='scopion';
 return `<div class="project-preview-content"><div class="preview-lead ${isScopion?'preview-lead-scopion':''}"><div class="preview-intro"><div class="preview-heading"><span class="eyebrow">PROJECT ${p.number} / ${e(p.category)}</span>${badge(p)}</div><h2 id="project-preview-title">${e(isScopion?'SCOPION · 유류 영수증 중심 Scope 1·2 활동자료 관리':p.title)}</h2><p class="preview-summary">${e(p.summary)}</p><dl class="preview-meta"><div><dt>기술</dt><dd>${tags(p.cardTags || p.tags)}</dd></div><div><dt>내 역할</dt><dd>${e(p.role)}</dd></div><div><dt>결과</dt><dd>${e(p.outcome)}</dd></div></dl></div>${isScopion?scopionOverview():`<figure class="preview-visual">${visual(p)}</figure>`}</div>${isScopion?'':`<div class="preview-details"><section class="preview-panel"><h3>MY CONTRIBUTION</h3><ul>${p.responsibilities.slice(0,3).map(text=>`<li>${e(text.replaceAll('\n',' — '))}</li>`).join('')}</ul></section><section class="preview-panel"><h3>RESULTS & LIMITS</h3><ul>${p.results.slice(0,2).map(text=>`<li>${e(text)}</li>`).join('')}</ul><p class="preview-source">${e(p.limits[0])}</p></section></div>`}<div class="preview-actions"><p>${e(p.period)} · ${e(p.team)}</p><a class="button primary" href="${base}projects/${p.slug}/" data-preview-detail>상세 내용 확인 ↗</a></div></div>`;
}
export function projectPreviews(base:string,visual:(p:Project)=>string) {
 return `<dialog id="project-preview" class="project-preview" aria-labelledby="project-preview-title"><div class="project-preview-shell"><button class="project-preview-close" type="button" aria-label="프로젝트 미리보기 닫기" autofocus>닫기 <span aria-hidden="true">×</span></button><div data-preview-content></div></div></dialog>${allProjects.map(p=>`<template data-project-preview-content="${p.slug}">${previewContent(p,base,visual)}</template>`).join('')}`;
}
