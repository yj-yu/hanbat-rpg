/* school.js: 이 저장소의 학교 설정. 엔진 파일은 지거국, 국립대 *-rpg 저장소가 같고 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   campus.json 은 덕명캠퍼스 OSM 지도(tools/site.json). start 는 서쪽 정문 안쪽, 동쪽(캠퍼스 안)을 본다. */
window.SCHOOL = {
 "id": "hanbat",
 "short": [
  "한밭대",
  "Hanbat"
 ],
 "full": [
  "국립한밭대학교",
  "Hanbat National University"
 ],
 "campus": [
  "덕명캠퍼스",
  "Deokmyeong campus"
 ],
 "start": [
  -300,
  -70
 ],
 "yaw": 1.571,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "덕명동 산책러",
   "Deokmyeong-dong Stroller"
  ],
  [
   5,
   "N동 S동 지도 장인",
   "N and S Block Cartographer"
  ],
  [
   8,
   "분수광장 벤치 단골",
   "Fountain Plaza Regular"
  ],
  [
   12,
   "도서관 단골",
   "Library Regular"
  ],
  [
   16,
   "실습관 야행성",
   "Practice Hall Night Owl"
  ],
  [
   20,
   "캡스톤 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "산학협력 해결사",
   "Industry Partnership Fixer"
  ],
  [
   30,
   "한밭대 전설",
   "Hanbat Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "도서관과 디지털도서관 들르기",
    "Visit the Library and the Digital Library"
   ],
   "kind": "library",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "hq",
   "t": [
    "대학본부와 아트홀 찾기",
    "Find the Main Administration Building and the Art Hall"
   ],
   "rx": "대학본부|아트홀",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "nline",
   "t": [
    "N동 공학관 다섯 곳 둘러보기",
    "Tour five engineering halls in the N block"
   ],
   "rx": "산업정보관|전기전자관|자동화관|화학환경관|기계관|소재관|공동실습관\\(2\\)",
   "goal": 5,
   "xp": 120
  },
  {
   "id": "sline",
   "t": [
    "S동 인문, 경상, 건설, 디자인 네 곳",
    "Four S block halls: humanities, business, civil, design"
   ],
   "rx": "인문사회관|경상학관|산학연협동관|건설공학관|디자인관",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "startup",
   "t": [
    "창업과 산학협력 건물 세 곳",
    "Three startup and industry partnership buildings"
   ],
   "rx": "창의혁신관|한밭인큐베이터타운|산학연협동관|그린에너지관|파워플랜트",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "club",
   "t": [
    "학생회관, 체육관, 동아리관 들르기",
    "Drop by the Student Center, Gym and Club Hall"
   ],
   "kind": "club",
   "goal": 3,
   "xp": 70
  },
  {
   "id": "food",
   "t": [
    "학생생활관 식당에서 밥 먹기",
    "Eat at the dormitory cafeteria"
   ],
   "kind": "food",
   "goal": 1,
   "xp": 40
  },
  {
   "id": "dorm",
   "t": [
    "학생생활관 네 동 둘러보기",
    "Tour four dormitory halls"
   ],
   "kind": "dorm",
   "goal": 4,
   "xp": 90
  },
  {
   "id": "labs",
   "t": [
    "연구동 4곳 들여다보기",
    "Peek into 4 research buildings"
   ],
   "kind": "lab",
   "goal": 4,
   "xp": 120
  },
  {
   "id": "office",
   "t": [
    "본부와 행정 건물 2곳",
    "2 admin buildings"
   ],
   "kind": "admin",
   "goal": 2,
   "xp": 60
  }
 ],
 "testBuilding": "대학본부"
};
document.documentElement.style.setProperty("--c1", "#004ea2");
document.documentElement.style.setProperty("--c2", "#00a650");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#0b4f9c",
  "accent": "#ffb703"
 },
 "mascot": {
  "kind": "blob",
  "count": 8,
  "name": [
   "한밭프렌즈",
   "Hanbat Friends"
  ],
  "about": [
   "한밭대 한밭프렌즈 하니, 바티, 나니, 유티는 학교의 네모난 상징에서 태어난 블록 친구들이에요.",
   "Hanbat Friends HANI, BATI, NANI and UTI are block buddies born from Hanbat's square emblem."
  ],
  "source": "https://www.hanbat.ac.kr/kor/sub01_010304.do",
  "cast": [
   {
    "kind": "blob",
    "shape": "box",
    "hat": "none",
    "body": "#2f6fd0",
    "name": [
     "하니",
     "HANI"
    ]
   },
   {
    "kind": "blob",
    "shape": "box",
    "hat": "none",
    "body": "#f2a541",
    "name": [
     "바티",
     "BATI"
    ]
   },
   {
    "kind": "blob",
    "shape": "box",
    "hat": "spark",
    "body": "#9aa7b8",
    "accent": "#5bc0eb",
    "name": [
     "나니",
     "NANI"
    ]
   },
   {
    "kind": "blob",
    "shape": "box",
    "hat": "sprout",
    "body": "#5cbf73",
    "name": [
     "유티",
     "UTI"
    ]
   }
  ],
  "emoji": "🟦"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [-311.9, -74], "name": ["한밭대학교 정문", "Hanbat Main Gate"], "plate": ["국립한밭대학교", "HANBAT NATIONAL UNIVERSITY"], "about": ["밝은 회색 화강석 사각 탑 여럿이 높이를 달리해 서 있는 정문이에요. 오른쪽 탑에서 두꺼운 보가 ㄱ자로 차로 위로 뻗어 나와요.", "Square towers of light grey granite rise to different heights. From the right tower a thick beam reaches out over the lane like an upside-down L."], "w": 18, "parts": [{"t": "box", "s": [2.5, 11, 2.5], "p": [-11, 5.5, 0], "c": "#c9c9c4"}, {"t": "box", "s": [2.5, 15, 2.5], "p": [-1.4, 7.5, 0], "c": "#c9c9c4"}, {"t": "box", "s": [2.5, 13, 2.5], "p": [1.4, 6.5, 0], "c": "#bdbdb8"}, {"t": "box", "s": [2.5, 12, 2.5], "p": [11, 6, 0], "c": "#c9c9c4"}, {"t": "box", "s": [8.5, 1.5, 2.5], "p": [6.0, 11.25, 0], "c": "#c9c9c4"}, {"t": "plate", "s": [5, 0.8], "p": [6.0, 11.25, 1.27], "bg": "#c9c9c4", "fg": "#203a63"}, {"t": "plate", "s": [7, 0.9], "p": [-11, 6, 1.27], "vert": true, "bg": "#c9c9c4", "fg": "#203a63"}, {"t": "box", "s": [0.08, 0.8, 0.08], "p": [14, 0.4, 3], "c": "#f2f2f2", "rep": [8, 1.2, 0, 0]}, {"t": "box", "s": [9, 0.08, 0.08], "p": [18.2, 0.75, 3], "c": "#f2f2f2"}, {"t": "cyl", "s": [0.18, 0.25, 2.25, 7], "p": [-15, 1.1, -2], "c": "#6b4a33"}, {"t": "ball", "s": [1.1, 1], "p": [-15, 3.0, -2], "c": "#2f5a39", "k": [1.3, 0.8, 1.3]}, {"t": "cyl", "s": [0.18, 0.25, 2.25, 7], "p": [16, 1.1, -3], "c": "#6b4a33"}, {"t": "ball", "s": [1.1, 1], "p": [16, 3.0, -3], "c": "#2f5a39", "k": [1.3, 0.8, 1.3]}]},
 {"id": "gaon", "kind": "fountain", "at": [-63.1, -207.6], "name": ["가온분수광장", "Gaon Fountain Plaza"], "about": ["캠퍼스 가운데 가온분수광장. 축제 때 무대가 서요.", "Gaon Fountain Plaza in the middle of campus, where the festival stage goes up."], "r": 6},
 {"id": "cairn1", "kind": "cairn", "at": [705.1, 759], "name": ["당산마을 할머니탑", "Dangsan Village Grandmother Tower"], "about": ["옛 당산마을이 마을을 지켜 달라며 쌓은 돌탑이에요.", "A stone tower the old Dangsan village built to watch over the village."]},
 {"id": "cairn2", "kind": "cairn", "at": [655.2, 744.9], "name": ["당산마을 할아버지탑", "Dangsan Village Grandfather Tower"], "about": ["할머니탑과 짝을 이루는 할아버지 돌탑.", "The grandfather tower, partner to the grandmother tower."], "h": 3.4},
 {"id": "mascot", "kind": "animal", "at": [-260, -40]}
];

/* 교내 셔틀(공용 school-routes.js): loop는 campus-traffic.js 의 고리 이름, stops는 [id, 한국어, English, 건물 이름, 건물이 없을 때 [x, z], 길에서 물러설 거리] */
window.SCHOOL.shuttle = Object.assign({ name: ["교내 순환 셔틀", "Campus loop shuttle"], loop: "east", stops: [
    ["gate", "정문", "Main Gate", null, [-300, -70], 3.5],
    ["hq", "대학본부", "Main Administration Building", "대학본부", null, 3.5],
    ["eng", "산업정보관", "Industrial Information Hall", "산업정보관", null, 3.5],
    ["mech", "기계관", "Mechanical Engineering Hall", "기계관", null, 3.5],
    ["lib", "도서관", "Library", "도서관", null, 3.5],
    ["union", "학생회관", "Student Center", "학생회관", null, 3.5],
    ["hum", "인문사회관", "Humanities and Social Sciences Hall", "인문사회관", null, 3.5]
  ] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["칼국수", "Knife-cut noodle soup", "🍜", 1.15, 150], ["두부두루치기", "Spicy stir-fried tofu", "🌶️", 1.16, 130]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 외벽 재료를 적은 공개 자료는 찾지 못함. 덕명캠퍼스는 1990년대 말 새로 지은 캠퍼스라 벽돌과 콘크리트 위주로 두고 생활관 동 이름만 기숙사로 맞춤 로드뷰(2026-12-04): 덕명캠퍼스 공학관들은 붉은 벽돌 5층이 언덕 따라 줄지어 있고, 현관만 유리.
window.SCHOOL.facades = { mix: {brick:.65, glass:.15, ribbon:.12, stone:.08}, names: [["^(독수리|소나무|목련화|창조|성실|인화|인재|미래)동$", "dorm"]] };
