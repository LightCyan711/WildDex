/**
 * WildDex - 멸종위기 동물 도감
 * 정확한 데이터베이스 (IUCN Red List 기준)
 */

const animalsDB = [
    {
        id: 1,
        name: "아무르 호랑이",
        scientificName: "Panthera tigris altaica",
        grade: "EN",
        gradeText: "위기 (Endangered)",
        continent: "asia",
        habitat: "러시아 극동 연해주, 중국 동북부",
        habitatCoords: { top: "28%", left: "78%" },
        classification: "포유류 > 식육목 > 고양잇과",
        population: "약 500~600마리",
        lifespan: "10~15년 (야생)",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/P.t.altaica_Lisbon_zoo.jpg/800px-P.t.altaica_Lisbon_zoo.jpg",
        summary: [
            "시베리아 호랑이라고도 불리며, 현존하는 호랑이 중 가장 큰 아종입니다.",
            "영하 40도의 혹한에서도 생존할 수 있는 두꺼운 털을 가지고 있습니다.",
            "한 마리당 400~600km²의 넓은 영역이 필요해 서식지 보전이 중요합니다."
        ],
        threats: [
            { icon: "fa-tree", text: "서식지 파괴 및 산림 벌채" },
            { icon: "fa-crosshairs", text: "밀렵 및 불법 거래" },
            { icon: "fa-fish", text: "먹이 감소 (사슴, 멧돼지)" }
        ],
        actions: [
            "불법 야생동물 제품 구매하지 않기",
            "야생동물 보호 단체 후원하기",
            "환경 보호 관련 캠페인 참여하기",
            "친환경 제품 사용으로 산림 보호하기"
        ]
    },
    {
        id: 2,
        name: "자이언트 판다",
        scientificName: "Ailuropoda melanoleuca",
        grade: "VU",
        gradeText: "취약 (Vulnerable)",
        continent: "asia",
        habitat: "중국 쓰촨성, 산시성, 간쑤성 산악지대",
        habitatCoords: { top: "38%", left: "72%" },
        classification: "포유류 > 식육목 > 곰과",
        population: "약 1,864마리 (야생)",
        lifespan: "20년 (야생), 30년 (사육)",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Grosser_Panda.JPG/800px-Grosser_Panda.JPG",
        summary: [
            "대나무가 주식이며, 하루에 12~38kg의 대나무를 먹습니다.",
            "중국의 국보이자 세계 자연 보전의 상징적인 동물입니다.",
            "2016년 IUCN에서 위기(EN)에서 취약(VU)으로 등급이 하향 조정되었습니다."
        ],
        threats: [
            { icon: "fa-mountain", text: "서식지 분절화" },
            { icon: "fa-leaf", text: "대나무 숲 감소" },
            { icon: "fa-thermometer-half", text: "기후 변화" }
        ],
        actions: [
            "대나무 제품 사용 시 지속가능한 인증 확인하기",
            "중국 판다 보호 기금 후원하기",
            "탄소 발자국 줄이기"
        ]
    },
    {
        id: 3,
        name: "아프리카코끼리",
        scientificName: "Loxodonta africana",
        grade: "EN",
        gradeText: "위기 (Endangered)",
        continent: "africa",
        habitat: "사하라 이남 아프리카 37개국",
        habitatCoords: { top: "55%", left: "52%" },
        classification: "포유류 > 장비목 > 코끼리과",
        population: "약 415,000마리",
        lifespan: "60~70년",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/African_Bush_Elephant.jpg/800px-African_Bush_Elephant.jpg",
        summary: [
            "지구상 육지 동물 중 가장 크며, 수컷은 6톤까지 성장합니다.",
            "상아 밀렵으로 매년 약 20,000마리가 희생되고 있습니다.",
            "생태계 엔지니어로서 숲과 초원의 균형을 유지하는 핵심 종입니다."
        ],
        threats: [
            { icon: "fa-skull-crossbones", text: "상아 밀렵" },
            { icon: "fa-home", text: "인간-야생동물 갈등" },
            { icon: "fa-tint-slash", text: "가뭄 및 물 부족" }
        ],
        actions: [
            "상아 제품 절대 구매하지 않기",
            "코끼리 보호 캠페인 서명하기",
            "아프리카 야생동물 보호 단체 후원하기"
        ]
    },
    {
        id: 4,
        name: "보르네오 오랑우탄",
        scientificName: "Pongo pygmaeus",
        grade: "CR",
        gradeText: "위급 (Critically Endangered)",
        continent: "asia",
        habitat: "보르네오섬 (인도네시아, 말레이시아)",
        habitatCoords: { top: "52%", left: "74%" },
        classification: "포유류 > 영장목 > 사람과",
        population: "약 104,700마리",
        lifespan: "35~40년 (야생)",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Orang_Utan%2C_Worsley.jpg/800px-Orang_Utan%2C_Worsley.jpg",
        summary: [
            "인간과 DNA가 97% 일치하는 우리의 가까운 친척입니다.",
            "도구를 사용하고 문화를 전수하는 높은 지능을 가졌습니다.",
            "팜유 농장 확대로 지난 60년간 서식지의 55%가 파괴되었습니다."
        ],
        threats: [
            { icon: "fa-fire", text: "열대우림 화재" },
            { icon: "fa-oil-can", text: "팜유 농장 확대" },
            { icon: "fa-hand-holding-usd", text: "불법 애완동물 거래" }
        ],
        actions: [
            "RSPO 인증 팜유 제품 선택하기",
            "오랑우탄 재활 센터 후원하기",
            "열대우림 보호 캠페인 참여하기"
        ]
    },
    {
        id: 5,
        name: "북극곰",
        scientificName: "Ursus maritimus",
        grade: "VU",
        gradeText: "취약 (Vulnerable)",
        continent: "arctic",
        habitat: "북극해 연안 (캐나다, 러시아, 노르웨이, 그린란드, 미국)",
        habitatCoords: { top: "8%", left: "50%" },
        classification: "포유류 > 식육목 > 곰과",
        population: "약 22,000~31,000마리",
        lifespan: "25~30년 (야생)",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Polar_Bear_-_Alaska_%28cropped%29.jpg/800px-Polar_Bear_-_Alaska_%28cropped%29.jpg",
        summary: [
            "세계에서 가장 큰 육상 육식동물로, 주로 물범을 사냥합니다.",
            "기후 변화로 해빙이 녹으면서 사냥 기간이 줄어들고 있습니다.",
            "2100년까지 야생 북극곰의 30% 이상이 감소할 것으로 예측됩니다."
        ],
        threats: [
            { icon: "fa-temperature-high", text: "지구 온난화로 인한 해빙 감소" },
            { icon: "fa-industry", text: "북극 자원 개발" },
            { icon: "fa-biohazard", text: "환경 오염물질 축적" }
        ],
        actions: [
            "탄소 배출 줄이기 실천하기",
            "재생 에너지 사용하기",
            "환경 정책 지지하고 투표하기"
        ]
    },
    {
        id: 6,
        name: "검은코뿔소",
        scientificName: "Diceros bicornis",
        grade: "CR",
        gradeText: "위급 (Critically Endangered)",
        continent: "africa",
        habitat: "케냐, 탄자니아, 나미비아, 남아프리카공화국",
        habitatCoords: { top: "62%", left: "54%" },
        classification: "포유류 > 말목 > 코뿔소과",
        population: "약 5,630마리",
        lifespan: "35~50년",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Diceros_bicornis_-_Etosha_2014.jpg/800px-Diceros_bicornis_-_Etosha_2014.jpg",
        summary: [
            "1970년 약 65,000마리에서 밀렵으로 95% 이상 감소했습니다.",
            "코뿔소 뿔은 케라틴으로, 인간의 손톱과 같은 성분입니다.",
            "최근 보호 노력으로 개체수가 조금씩 회복되고 있습니다."
        ],
        threats: [
            { icon: "fa-crosshairs", text: "뿔 밀렵 (kg당 6만 달러)" },
            { icon: "fa-tree", text: "서식지 손실" },
            { icon: "fa-fist-raised", text: "정치적 불안정" }
        ],
        actions: [
            "코뿔소 보호 단체 후원하기",
            "불법 야생동물 거래 신고하기",
            "인식 제고 캠페인 공유하기"
        ]
    },
    {
        id: 7,
        name: "푸른바다거북",
        scientificName: "Chelonia mydas",
        grade: "EN",
        gradeText: "위기 (Endangered)",
        continent: "oceania",
        habitat: "열대 및 아열대 해역 전역 (140개국 이상)",
        habitatCoords: { top: "50%", left: "82%" },
        classification: "파충류 > 거북목 > 바다거북과",
        population: "약 85,000~90,000마리 (암컷 성체)",
        lifespan: "60~80년",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Hawaii_turtle_2.JPG/800px-Hawaii_turtle_2.JPG",
        summary: [
            "1억 년 이상 지구에 살아온 고대 생물입니다.",
            "해양 생태계에서 해초 관리와 영양분 순환에 중요한 역할을 합니다.",
            "플라스틱을 해파리로 착각해 섭취하는 것이 큰 위협입니다."
        ],
        threats: [
            { icon: "fa-trash", text: "해양 플라스틱 오염" },
            { icon: "fa-egg", text: "산란지 개발 및 파괴" },
            { icon: "fa-ship", text: "어선 혼획" }
        ],
        actions: [
            "일회용 플라스틱 사용 줄이기",
            "해변 쓰레기 줍기 참여하기",
            "지속가능한 수산물 선택하기"
        ]
    },
    {
        id: 8,
        name: "눈표범",
        scientificName: "Panthera uncia",
        grade: "VU",
        gradeText: "취약 (Vulnerable)",
        continent: "asia",
        habitat: "중앙아시아 12개국 (히말라야, 티벳, 몽골 등)",
        habitatCoords: { top: "35%", left: "65%" },
        classification: "포유류 > 식육목 > 고양잇과",
        population: "약 4,000~6,500마리",
        lifespan: "10~12년 (야생)",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Irbis4.JPG/800px-Irbis4.JPG",
        summary: [
            "'산의 유령'이라 불리며, 해발 3,000~5,500m에 서식합니다.",
            "몸길이와 같은 긴 꼬리로 험한 지형에서 균형을 잡습니다.",
            "히말라야 생태계의 최상위 포식자로 생태계 건강의 지표입니다."
        ],
        threats: [
            { icon: "fa-paw", text: "모피 및 뼈 밀렵" },
            { icon: "fa-cow", text: "가축 보복 살해" },
            { icon: "fa-mountain", text: "기후 변화로 인한 서식지 축소" }
        ],
        actions: [
            "야생동물 모피 제품 거부하기",
            "눈표범 보전 기금 후원하기",
            "지역 주민 공존 프로그램 지지하기"
        ]
    },
    {
        id: 9,
        name: "마운틴고릴라",
        scientificName: "Gorilla beringei beringei",
        grade: "EN",
        gradeText: "위기 (Endangered)",
        continent: "africa",
        habitat: "르완다, 우간다, 콩고민주공화국 (비룽가 산맥)",
        habitatCoords: { top: "52%", left: "53%" },
        classification: "포유류 > 영장목 > 사람과",
        population: "약 1,063마리",
        lifespan: "35~40년",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Male_Gorilla_in_SF_Zoo.jpg/800px-Male_Gorilla_in_SF_Zoo.jpg",
        summary: [
            "인간과 DNA가 98.3% 일치하는 가장 가까운 친척 중 하나입니다.",
            "가족 중심의 사회 구조를 가지며 수컷 리더(실버백)가 이끕니다.",
            "보호 노력으로 개체수가 증가하는 희귀한 성공 사례입니다."
        ],
        threats: [
            { icon: "fa-virus", text: "인간 질병 전파 (코로나19 등)" },
            { icon: "fa-bomb", text: "무력 충돌 지역" },
            { icon: "fa-link", text: "밀렵용 덫" }
        ],
        actions: [
            "책임감 있는 에코투어리즘 지지하기",
            "고릴라 보호 단체 후원하기",
            "분쟁 광물 없는 전자제품 선택하기"
        ]
    },
    {
        id: 10,
        name: "레서판다",
        scientificName: "Ailurus fulgens",
        grade: "EN",
        gradeText: "위기 (Endangered)",
        continent: "asia",
        habitat: "네팔, 인도 북동부, 부탄, 중국 남서부, 미얀마 북부",
        habitatCoords: { top: "40%", left: "68%" },
        classification: "포유류 > 식육목 > 레서판다과",
        population: "약 10,000마리 미만",
        lifespan: "8~10년 (야생), 14년 (사육)",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/RedPandaFullBody.JPG/800px-RedPandaFullBody.JPG",
        summary: [
            "자이언트 판다보다 48년 먼저 '판다'라는 이름을 얻었습니다.",
            "대나무 잎이 주식이지만 과일, 도토리, 새알도 먹습니다.",
            "히말라야 고산 숲에 살며 나무 위에서 대부분의 시간을 보냅니다."
        ],
        threats: [
            { icon: "fa-tree", text: "삼림 벌채 및 서식지 파괴" },
            { icon: "fa-handcuffs", text: "불법 애완동물 거래" },
            { icon: "fa-dog", text: "가축 및 들개와의 질병 전파" }
        ],
        actions: [
            "레서판다 보호 네트워크 후원하기",
            "불법 야생동물 거래 반대하기",
            "히말라야 숲 보전 지지하기"
        ]
    },
    {
        id: 11,
        name: "안데스콘도르",
        scientificName: "Vultur gryphus",
        grade: "VU",
        gradeText: "취약 (Vulnerable)",
        continent: "america",
        habitat: "남미 안데스 산맥 (베네수엘라~아르헨티나)",
        habitatCoords: { top: "65%", left: "28%" },
        classification: "조류 > 매목 > 콘도르과",
        population: "약 6,700마리",
        lifespan: "50년 이상 (야생)",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Andean_condor_-_Yacoq.jpg/800px-Andean_condor_-_Yacoq.jpg",
        summary: [
            "날개 폭이 3m가 넘는 세계에서 가장 큰 비행 조류 중 하나입니다.",
            "안데스 문화에서 신성한 새로 여겨지며 여러 나라의 국조입니다.",
            "청소부 역할로 생태계의 건강을 유지하는 데 중요합니다."
        ],
        threats: [
            { icon: "fa-skull-crossbones", text: "독극물 중독 (가축 사체)" },
            { icon: "fa-bolt", text: "전선 충돌" },
            { icon: "fa-crosshairs", text: "불법 사냥" }
        ],
        actions: [
            "독극물 사용 반대 캠페인 참여하기",
            "안데스 생태계 보전 지지하기",
            "조류 보호 단체 후원하기"
        ]
    },
    {
        id: 12,
        name: "반달가슴곰",
        scientificName: "Ursus thibetanus ussuricus",
        grade: "VU",
        gradeText: "취약 (Vulnerable, 한국 개체군은 위기)",
        continent: "asia",
        habitat: "한국 지리산, 러시아 연해주, 중국 동북부, 일본",
        habitatCoords: { top: "32%", left: "76%" },
        classification: "포유류 > 식육목 > 곰과",
        population: "약 80마리 (한국 야생), 아시아 전체 5만 마리",
        lifespan: "25~30년",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Ursus_thibetanus_3_%28Wroclaw_zoo%29.JPG/800px-Ursus_thibetanus_3_%28Wroclaw_zoo%29.JPG",
        summary: [
            "가슴의 하얀 V자 무늬가 특징이며, 한국 천연기념물 제329호입니다.",
            "지리산 복원 사업으로 2004년 6마리에서 현재 약 80마리로 증가했습니다.",
            "잡식성으로 도토리, 열매, 꿀, 곤충, 작은 동물을 먹습니다."
        ],
        threats: [
            { icon: "fa-car", text: "로드킬" },
            { icon: "fa-flask", text: "웅담 채취 목적 밀렵" },
            { icon: "fa-road", text: "서식지 단절 (도로, 개발)" }
        ],
        actions: [
            "야생동물 로드킬 예방 캠페인 참여하기",
            "웅담, 곰 제품 절대 구매하지 않기",
            "지리산 생태 탐방 시 규칙 준수하기"
        ]
    }
];

// 퀴즈 데이터
const quizData = [
    {
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/P.t.altaica_Lisbon_zoo.jpg/800px-P.t.altaica_Lisbon_zoo.jpg",
        question: "이 동물의 이름은 무엇일까요?",
        options: ["아무르 호랑이", "벵골 호랑이", "수마트라 호랑이", "말레이 호랑이"],
        answer: 0,
        explanation: "아무르 호랑이는 시베리아 호랑이라고도 불리며, 현존하는 호랑이 중 가장 큰 아종입니다."
    },
    {
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/African_Bush_Elephant.jpg/800px-African_Bush_Elephant.jpg",
        question: "아프리카코끼리의 가장 큰 위협은?",
        options: ["기후 변화", "상아 밀렵", "질병", "먹이 부족"],
        answer: 1,
        explanation: "아프리카코끼리는 상아를 노린 밀렵으로 매년 약 20,000마리가 희생됩니다."
    },
    {
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Polar_Bear_-_Alaska_%28cropped%29.jpg/800px-Polar_Bear_-_Alaska_%28cropped%29.jpg",
        question: "북극곰의 IUCN 멸종위기 등급은?",
        options: ["CR (위급)", "EN (위기)", "VU (취약)", "NT (준위협)"],
        answer: 2,
        explanation: "북극곰은 취약(VU) 등급으로, 기후 변화로 인한 해빙 감소가 주요 위협입니다."
    },
    {
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Orang_Utan%2C_Worsley.jpg/800px-Orang_Utan%2C_Worsley.jpg",
        question: "오랑우탄 서식지 파괴의 주원인은?",
        options: ["광산 개발", "팜유 농장 확대", "도시 개발", "댐 건설"],
        answer: 1,
        explanation: "팜유 농장 확대로 오랑우탄 서식지의 55% 이상이 파괴되었습니다."
    },
    {
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Hawaii_turtle_2.JPG/800px-Hawaii_turtle_2.JPG",
        question: "바다거북이 플라스틱을 먹는 이유는?",
        options: ["영양분으로 착각", "해파리로 착각", "물고기로 착각", "해초로 착각"],
        answer: 1,
        explanation: "투명한 비닐봉지를 해파리로 착각해 섭취하는 것이 바다거북의 큰 위협입니다."
    },
    {
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Grosser_Panda.JPG/800px-Grosser_Panda.JPG",
        question: "판다의 하루 대나무 섭취량은?",
        options: ["1~2kg", "5~10kg", "12~38kg", "50kg 이상"],
        answer: 2,
        explanation: "판다는 하루에 12~38kg의 대나무를 먹으며, 깨어있는 시간의 대부분을 먹는 데 사용합니다."
    },
    {
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Diceros_bicornis_-_Etosha_2014.jpg/800px-Diceros_bicornis_-_Etosha_2014.jpg",
        question: "코뿔소 뿔의 주성분은?",
        options: ["상아", "뼈", "케라틴 (손톱 성분)", "칼슘"],
        answer: 2,
        explanation: "코뿔소 뿔은 케라틴으로 되어 있어 인간의 손톱이나 머리카락과 같은 성분입니다."
    },
    {
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Ursus_thibetanus_3_%28Wroclaw_zoo%29.JPG/800px-Ursus_thibetanus_3_%28Wroclaw_zoo%29.JPG",
        question: "한국 지리산 반달가슴곰 복원 사업 시작 연도는?",
        options: ["1990년", "2004년", "2010년", "2015년"],
        answer: 1,
        explanation: "2004년 6마리로 시작한 복원 사업으로 현재 약 80마리까지 개체수가 증가했습니다."
    }
];

// 내보내기
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { animalsDB, quizData };
}
