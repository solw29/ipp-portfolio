import {scopionMaterials} from './scopion-evidence';
import {allProjects, type Project} from './data';
import {escapeHtml as e} from './ui';
import results from './team-experiment-results.json';

export function experimentEvidence(base: string) {
 const overlap=(method:string,value:string)=>results.overlap.find(row=>row.method===method && row.target_overlap===value)!;
 const overall=(method:string,metric:string)=>results.overall.find(row=>row.method===method && row.metric===metric)!;
 const range=(mean:string,sd:string)=>`${Number(mean).toFixed(4)} ± ${Number(sd).toFixed(4)}`;
 const metric=(method:string,key:string)=>{const row=overall(method,key);return range(row.mean,row.sample_sd)};
 const pair=overlap('Pair-control BRITS','0.5'), proposed=overlap('Proposed BRITS','0.5');
 const auprcGain=((Number(proposed.auprc_mean)/Number(pair.auprc_mean)-1)*100).toFixed(2);
 const maeGain=((1-Number(overall('Proposed BRITS','mae').mean)/Number(overall('Pair-control BRITS','mae').mean))*100).toFixed(2);
 const increased=results.faults.filter(row=>Number(row.proposed_minus_pair_control)>0).length;
 const decreased=results.faults.filter(row=>Number(row.proposed_minus_pair_control)<0).length;
 const figure=(file:string,alt:string,caption:string,height:number)=>`<figure class="result-figure"><a href="${base}results/anomaly/${file}" download><img src="${base}results/anomaly/${file}" alt="${e(alt)}" loading="lazy" width="1440" height="${height}"></a><figcaption>${e(caption)}</figcaption></figure>`;
 return `<div class="experiment-evidence" id="experiment-results">
 <div class="evidence-heading"><span class="eyebrow">FINAL EXPERIMENT · 5 SEEDS</span><h3>최종 실험 · 5개 seed</h3><p>TEP · xmeas 결측률 20% · seed ${results.seeds.join(', ')}. 표는 seed 간 평균 ± 표본 표준편차입니다. 개선율과 차이는 반올림 전 수치로 계산했습니다.<br>비교 대상: 이상 보존 손실을 추가하지 않은 Pair-control. 최종 탐지 평가는 별도로 학습한 TCN-B를 사용했습니다. 합성 이상 AUPRC는 각 seed 안에서 Spike·Step·Drift를 동일 가중 평균했습니다.</p></div>
 ${figure('auprc-overlap-5seeds.png','팀 TensorFlow 5개 seed의 중첩률 0·50·100%별 Pair-control과 Proposed AUPRC 비교. 중첩률 50%에서 0.4168에서 0.4637로 증가했습니다.','팀 TensorFlow 최종 평가 5회 결과. 오차 막대는 seed 간 표본 표준편차입니다. 전체 xmeas 결측률은 20%로 유지했습니다.',876)}
 <div class="table-scroll" tabindex="0" role="region" aria-label="팀 TensorFlow 최종 성능 비교표"><table><caption>팀 최종 평가 · 5개 seed의 평균 ± 표본 표준편차</caption><thead><tr><th scope="col">지표</th><th scope="col">Pair-control</th><th scope="col">Proposed</th></tr></thead><tbody>
 <tr><th scope="row">합성 이상 AUPRC · 중첩률 50% ↑</th><td>${range(pair.auprc_mean,pair.auprc_sample_sd)}</td><td><strong>${range(proposed.auprc_mean,proposed.auprc_sample_sd)}</strong></td></tr>
 <tr><th scope="row">정상 결측 복원 MAE ↓</th><td>${metric('Pair-control BRITS','mae')}</td><td>${metric('Proposed BRITS','mae')}</td></tr>
 <tr><th scope="row">TEP 20개 fault 평균 Recall@calibration FPR 1% ↑</th><td>${metric('Pair-control BRITS','recall_at_calibrated_fpr_1pct')}</td><td>${metric('Proposed BRITS','recall_at_calibrated_fpr_1pct')}</td></tr>
 <tr><th scope="row">정상 Test FAR ↓</th><td>${metric('Pair-control BRITS','far')}</td><td>${metric('Proposed BRITS','far')}</td></tr>
 </tbody></table></div>
 <p class="evidence-note">중첩률 50%에서 AUPRC가 ${auprcGain}% 높아지고 정상 복원 MAE가 ${maeGain}% 줄었습니다. MAE, 중첩률 50% AUPRC, 평균 fault Recall 모두 다섯 seed에서 같은 방향으로 개선됐습니다. 정상 Test FAR은 평균 0.91%에서 0.94%로 증가했습니다. AUPRC·MAE 개선율은 Pair-control 대비 상대 변화입니다.</p>
 <h3>TEP 고장별 Recall 변화</h3><p>고장 유형을 나눠 비교하면 20개 중 ${increased}개에서 평균 Recall이 증가하고 ${decreased}개에서 감소했습니다. Recall의 방법별 임계값은 정상 Calibration 데이터에서 FPR 1%를 기준으로 보정했고, Test FAR은 별도의 정상 Test 데이터에서 측정했습니다. 테스트 오경보율이 정확히 1%라는 의미는 아닙니다.</p>
 ${figure('fault-recall-delta-5seeds.png','20개 TEP fault에서 Proposed와 Pair-control의 5-seed 평균 Recall 차이. 17개에서 증가하고 3개에서 감소했습니다.','각 막대는 5개 seed의 평균 Recall 차이입니다. Proposed가 Pair-control보다 17개 fault에서 높았고, Fault 1·11·14에서는 낮았습니다.',780)}
 <details class="overlap-data"><summary>중첩률별 AUPRC · 5개 seed의 평균 ± 표본 표준편차</summary><div class="table-scroll"><table><caption>이상–결측 중첩률별 AUPRC · 5개 seed</caption><thead><tr><th scope="col">중첩률</th><th scope="col">Pair-control</th><th scope="col">Proposed</th></tr></thead><tbody>${['0.0','0.5','1.0'].map(value=>{const p=overlap('Pair-control BRITS',value),q=overlap('Proposed BRITS',value);return `<tr><th scope="row">${Number(value)*100}%</th><td>${range(p.auprc_mean,p.auprc_sample_sd)}</td><td>${range(q.auprc_mean,q.auprc_sample_sd)}</td></tr>`}).join('')}</tbody></table></div></details>
 <div class="evidence-downloads"><a class="button" href="${base}results/anomaly/team-tensorflow-5seeds-summary.zip" download>팀 실험 요약 CSV ↓</a><a class="text-link" href="${base}results/anomaly/team-5seeds-auprc_overlap_summary.csv" download>AUPRC 요약 CSV ↓</a><a class="text-link" href="${base}results/anomaly/team-5seeds-overall_summary.csv" download>전체 지표 요약 CSV ↓</a><a class="text-link" href="${base}results/anomaly/team-5seeds-fault_recall_summary.csv" download>고장별 Recall 요약 CSV ↓</a></div><p class="repository-note">팀 저장소 비공개 · 공개 다운로드에는 집계 지표만 포함합니다.</p></div>`;
}

export function projectMedia(slug: string, base: string) {
 const project=allProjects.find(p=>p.slug===slug);
 if(project?.demo){
  const d=project.demo;
  return `<section class="project-media" id="media" aria-label="${e(project.title)} 시연 영상"><div><span class="eyebrow">DEMO VIDEO</span><h2>TeamSync 시연</h2><p>${e(d.description)}</p></div><figure><video controls playsinline preload="metadata" ${d.poster?`poster="${e(d.poster)}"`:''} aria-label="${e(project.title)} 저장소 제공 무음 시연 영상"><source src="${e(d.src)}" type="video/mp4">아래 링크에서 영상 파일을 내려받을 수 있습니다.</video><figcaption>${e(d.caption)}</figcaption></figure><a class="text-link" href="${e(d.src)}" download>Demo Video 내려받기 ↓</a></section>`;
 }
 if (slug==='scopion') return scopionMaterials(base);
 if (slug==='shopping-qa') {
  const documents=[
   {title:'발표 포스터',label:'RESEARCH POSTER',pdf:'ack-2026-poster.pdf',preview:'capstone-poster.png',width:849,height:1200,alt:'ACK 2026 발표 포스터: 신뢰성 인지 RAG의 데이터셋, 파이프라인, AI Judge 예비 평가와 Oracle 분석',caption:'연구의 구현 과정과 예비 평가를 정리한 실제 발표 포스터입니다.'},
   {title:'학술대회 논문',label:'RESEARCH PAPER · 3 PAGES',pdf:'ack-2026-paper.pdf',preview:'capstone-paper-preview.png',width:849,height:1200,alt:'ACK 2026 논문 첫 페이지: 상충 및 불충분한 상품정보 환경에서 근거 기반 쇼핑 질의응답을 위한 신뢰성 인지 RAG',caption:'제공된 3쪽 논문의 첫 페이지입니다. PDF를 열면 전체 내용을 볼 수 있습니다.'},
  ];
  return `<section class="project-media research-media" id="media" aria-label="ACK 2026 발표 포스터와 논문"><div><span class="eyebrow">ACK 2026 · RESEARCH MATERIALS</span><h2>포스터와 논문으로 보는 연구</h2><p>상충·불충분한 상품정보를 다룬 신뢰성 인지 RAG 연구의 실제 발표 자료입니다. 각 자료를 선택하면 원본 PDF가 새 창에서 열립니다.</p></div><div class="research-documents">${documents.map(d=>`<article class="research-document-card"><div class="research-document-header"><span class="eyebrow">${d.label}</span><h3>${d.title}</h3></div><figure><a class="research-document-preview" href="${base}documents/${d.pdf}" target="_blank" rel="noopener noreferrer" aria-label="${d.title} 원본 PDF 새 창에서 보기"><img src="${base}media/${d.preview}" alt="${e(d.alt)}" width="${d.width}" height="${d.height}" loading="lazy"></a><figcaption>${d.caption}</figcaption></figure><div class="research-document-actions"><a class="text-link" href="${base}documents/${d.pdf}" target="_blank" rel="noopener noreferrer">${d.title} PDF 보기 ↗</a><a class="text-link" href="${base}documents/${d.pdf}" download>${d.title} 다운로드 ↓</a></div></article>`).join('')}</div></section>`;
 }
 if (slug==='anomaly-detection') {
  const pdf=`${base}documents/dl-anomaly-presentation.pdf`;
  const slides=[
   {page:1,title:'표지',alt:'발표자료 표지: 이상 신호를 보존하는 결측 복원'},
   {page:3,title:'01 문제 정의 · 결측 복원 과정에서 약해지는 이상 신호',alt:'발표자료 3쪽: 결측 복원 후 정상처럼 평평해지는 이상 신호와 본 연구의 질문'},
   {page:5,title:'03 연구 설계 · 이상 신호 감쇠를 측정하는 실험 설계',alt:'발표자료 5쪽: 정상 window에 합성 이상을 주입하고 이상–결측 중첩률 0·50·100%로 비교하는 실험 설계'},
   {page:6,title:'04 아키텍처 ① · BRITS 복원기와 고정된 TCN-A 탐지기',alt:'발표자료 6쪽: 사전학습, 이상 보존 추가학습, 독립 평가의 3단계 전체 구조'},
   {page:7,title:'04 아키텍처 ② · 이상 신호 감쇠 손실 L_att',alt:'발표자료 7쪽: 복원 전후 분리도와 목표값을 비교하는 이상 신호 감쇠 손실 L_att'},
   {page:9,title:'06 실험 결과 ① · 복원 정확도 유지와 가려진 이상의 탐지 성능',alt:'발표자료 9쪽: 복원 오차 MAE와 중첩률별 AUPRC 비교 막대그래프'},
  ];
  return `<section class="project-media research-media" id="media" aria-label="딥러닝 발표자료"><div><span class="eyebrow">DEEP LEARNING · PRESENTATION</span><h2>발표자료</h2><p>7분 발표용 21쪽 자료(본문 12쪽 + 별첨 9쪽)입니다. 팀원 이름은 가리고 6조 표기만 남긴 공개용 사본입니다. 각 장을 선택하면 해당 쪽이 PDF로 열립니다.</p></div><div class="slide-previews">${slides.map(s=>`<figure><a class="research-document-preview" href="${pdf}#page=${s.page}" target="_blank" rel="noopener noreferrer" aria-label="발표자료 ${s.page}쪽 새 창에서 보기"><img src="${base}media/dl-presentation-p${String(s.page).padStart(2,'0')}.png" alt="${e(s.alt)}" width="1152" height="648" loading="lazy"></a><figcaption>${s.page}쪽 · ${e(s.title)}</figcaption></figure>`).join('')}</div><div class="research-document-actions"><a class="text-link" href="${pdf}" target="_blank" rel="noopener noreferrer">발표자료 PDF 새 창에서 보기 ↗</a><a class="text-link" href="${pdf}" download>발표자료 다운로드 ↓</a></div></section>`;
 }

 return '';
}

// Only render supplied assets. Empty collections deliberately produce no placeholder.
export function visualGallery(project:Project) {
 const assets=project.visuals || [];
 const legacy=project.image?`<figure class="project-image"><img src="${e(project.image.src)}" alt="${e(project.image.alt)}" loading="lazy"><figcaption>${e(project.image.caption)}</figcaption></figure>`:'';
 return legacy+(assets.length?`<section class="visual-gallery" aria-label="프로젝트 실제 시각 자료">${assets.map(a=>`<figure data-visual-kind="${a.kind}"><a href="${e(a.src)}" target="_blank" rel="noopener noreferrer"><img src="${e(a.src)}" alt="${e(a.alt)}" width="${a.width}" height="${a.height}" loading="lazy"></a><figcaption>${e(a.caption)}</figcaption></figure>`).join('')}</section>`:'');
}
