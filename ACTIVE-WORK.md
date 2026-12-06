# ACTIVE-WORK: 한밭대 RPG

- ID: HANBAT-REAL-001 / verify. 2026-12-07.
- 기준 main: abd48fab8539a45ec689d048c563b369e8cb6ebb. 변경 SHA는 이 파일을 포함한 Git commit 참조(자기 참조 SHA는 기록할 수 없음).
- 최신 기존 Pages 47683705766 성공, QA 47683705755 실제 avatar/wardrobe, keyboard/touch boarding, server regression 단계 성공. 별도 vehicle regression 47683705822 skipped. 열린 PR 0.
- 범위: D3 목련화동의 6층 23.2m를 10층 39.2m(기존 generator 공식 추정 높이)로 보정. OSM way 469893538, 윤곽/중심/인덱스 유지. site override 동시 반영. D2 6층 유지. 전체 143동/교내 38동 중 1동 층수 보정, 실측 높이와 입면/도로/계단/지도 전체 감사 미확인.
- 신규 역할 fair_prototype 5단계 및 주변 NPC 창작 대사 3개, 한영, 총 380 XP(기존 단계 기본 40, 완료 180). 공용 roles.js와 campus-lore.js 재사용.
- 검증: 실제 데이터 JS 단언 33개 성공(기존 지도/건물/지형/도로/역할 보존, ID, 지도 참조, 한영, 정규식, JSON, 보상 및 override 일치). 로컬 브라우저/부팅, FPS, Mapillary/외관, 새 Pages 미확인. 공용 엔진/저장 키/워크플로 수정 없음.
- 출처(2026-12-07 확인): [생활관 시설현황](https://dorm.hanbat.ac.kr/sub0104) D2 6층/D3 10층. [2026 산학협력 Fair 안내](https://hanbat.ac.kr/prog/bbsArticle/BBSMSTR_000000001008/view.do?nttId=B000000171603Ua9kN6m) S7 체육관 11/24~25 예정; [2025 대학 공식 행사 결과](https://www.hanbat.ac.kr/prog/bbsArticle/BBSMSTR_000000000054/view.do?mno=sub07_0403&nttId=B000000161129Sc6hI5f), [대전타임뉴스](https://www.timenews.co.kr/article/1596833) 지역사회 문제 해결형 AI/로봇 전시. [위키백과](https://ko.wikipedia.org/wiki/국립한밭대학교) 배경 확인. 나무위키 원문 접근 실패. 실제 특정 학생이나 팀, 작품을 재현하지 않음. 사진/텍스처/포스터 미복제. 2026 개최 결과는 미확인.
- 다음: 신규 Pages 확인 후 PC/모바일에서 새 역할 선택과 5단계 완료, D3 접근 및 외관 비교. 사진 허가/실측 확인 뒤 입면 작업. 다른 자동 작업의 엔진 영역 보호.
