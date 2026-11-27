# 프로젝트 갤러리 버전과 복원

## 버전

- **`portfolio-project-gallery-v1`**: 변경 전 운영 버전. 기준 커밋 `6250c06`. 비대칭 Bento 카드와 상세 페이지로 바로 이동하는 방식.
- **`portfolio-project-gallery-v2`**: 같은 크기의 카드와 프로젝트 미리보기. 운영 검증을 통과한 최종 커밋에 태그를 붙입니다.

Desktop·Tablet은 같은 폭의 2열이며 같은 줄의 카드 높이와 아래쪽 선을 맞춥니다. Mobile은 읽기 쉬운 1열을 유지합니다. 홈의 간단한 카드에서 프로젝트를 선택하면 미리보기가 열리고, **상세 내용 확인**으로 기존 상세 페이지로 이동합니다. CSV·포스터 등 기존 자료 링크는 바로 사용할 수 있습니다. JavaScript를 사용할 수 없으면 카드 링크가 기존 상세 페이지로 직접 연결됩니다.

SCOPION 미리보기에는 실제 팀 자료에 근거한 핵심 수치, 범위 변경 기록, 공식 시뮬레이션 F1 비교, 고객 조사·가격 응답·피드백·한계를 표시합니다. 50개사는 콜드콜 대상이며 응답 기업 수가 아닙니다. 가격 응답은 실제 결제 성과와 구분하고, 개인 역할은 기존 웹 화면·외부 API 연동 기록을 유지합니다.

## 변경 범위

- `src/home.ts`: 균일 카드와 미리보기 진입 링크. 주요 제목·요약·기술·역할·결과·상태를 유지하며 긴 설명은 미리보기에서 확인.
- `src/project-previews.ts`: 서버에서 생성하는 미리보기 템플릿, SCOPION 대시보드.
- `src/project-preview-ui.ts`: native dialog, 카드/키보드 진입, 닫기·Esc·배경 클릭, Tab 순환·포커스 복귀·스크롤 잠금.
- `src/main.ts`: 미리보기 초기화. 상세 페이지에는 해당 요소가 없으므로 초기화만 건너뜀.
- `src/style.css`: 카드 정렬·크기, 미리보기의 Graphite Cyan/밝은 테마/반응형 스타일.
- `scripts/test-live.mjs`: 새 미리보기 흐름과 애니메이션 종료 후 카드 폭·높이·하단 정렬 검사.

기존 프로젝트 데이터와 6개 상세 페이지 HTML, 15개 Skills는 기준 스냅샷과 비교해 동일합니다. PDF·그래프·CSV·영상·커서 구현 파일도 유지합니다. 브라우저 최상위 레이어에서도 커서가 보이도록 미리보기가 열린 동안 기존 커서 DOM만 dialog 안으로 옮기고 닫을 때 원위치로 복귀시킵니다.

## 검증

실제 Chromium에서 320·390·768·1440px를 확인합니다. 6개 미리보기 열기·닫기·상세 진입, 키보드 Tab/Shift+Tab/Esc, 포커스 복귀, 터치·Reduced Motion, 밝은 테마, 배경 스크롤 잠금, JavaScript 없는 상세 진입을 검사합니다. 스크롤 Reveal의 이동 애니메이션이 종료된 뒤 두 카드의 실제 아래쪽 좌표 차이가 1px 미만인지 검사합니다. 화면과 로컬 영상은 Git 제외 경로 `test-results/project-previews/`, 운영 영상은 GitHub Actions Artifacts에 보관합니다.

## 이전 UI로 복원하기

이 문서는 복원 절차이며, 현재 복원을 실행하지 않습니다. 이후 사용자가 요청하면 `v1..v2` 사이의 UI 변경을 **revert하는 새 커밋**으로 되돌립니다. 기존 이력을 보존하며 강제 Push를 사용하지 않습니다.

작업 중인 변경을 먼저 보존한 뒤:

```sh
git fetch origin main:refs/remotes/origin/main --tags
git switch -c restore-project-gallery origin/main
git revert --no-commit portfolio-project-gallery-v1..portfolio-project-gallery-v2
npm run build
npm run check:public
git commit -m "Restore project gallery v1"
git push origin HEAD:main
```

v2 이후 같은 UI 파일을 수정했다면 충돌 내용을 검토하고 브라우저 검증 후 반영합니다. 이후 추가된 프로젝트 콘텐츠는 별도로 보존합니다.
