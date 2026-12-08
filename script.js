/* 2027 EU Trip Portal — script.js
 * Data loaded from data/trips.json (GitHub Pages) with embedded fallback (file://).
 * Cloud Shared Memo Pad powered by MantleDB (https://mantledb.sh)
 */
const FALLBACK_DATA = {
  "meta": {
    "title": "2027 유럽 여행 — 항공 & 지상 동선",
    "subtitle": "부다페스트(BUD) in/out · 상하이 경유 · 렌트카 · 시계방향 원형루프",
    "version": "v1",
    "createdDate": "2026.08",
    "tripDates": "2027.07.17 - 08.07",
    "totalDays": 21,
    "totalNights": 19,
    "countries": 4,
    "countryCodes": [
      "HU",
      "AT",
      "CZ",
      "IT"
    ],
    "totalDistanceKm": 2090,
    "distanceNote": "참고값 (지도 기반 실측 권장)"
  },
  "flights": {
    "airline": "중국동방항공 (China Eastern, MU) · 일부 구간 상하이항공(FM) 운항",
    "cabin": "일반석",
    "outbound": [
      {
        "leg": 1,
        "date": "7/17 (토)",
        "route": "ICN → PVG",
        "flight": "MU5052",
        "aircraft": "에어버스 A330",
        "depart": "08:55",
        "arrive": "10:00",
        "duration": "2h05m",
        "departureTerminal": "ICN T1"
      },
      {
        "leg": "transit",
        "location": "상하이 푸동",
        "duration": "15h50m",
        "note": "수하물 수취/재수속 불필요 · 무비자 환승"
      },
      {
        "leg": 2,
        "date": "7/18 (일)",
        "route": "PVG → BUD",
        "flight": "MU601",
        "aircraft": "보잉 787-9",
        "depart": "01:50",
        "arrive": "08:05",
        "duration": "12h15m",
        "arrivalTerminal": "BUD T2B",
        "operatedBy": "상하이항공 FM869"
      }
    ],
    "outboundTotal": "30h10m",
    "return": [
      {
        "leg": 1,
        "date": "8/6 (금)",
        "route": "BUD → PVG",
        "flight": "MU602",
        "aircraft": "보잉 787-9",
        "depart": "12:30",
        "arrive": "05:35 (+1)",
        "duration": "11h05m",
        "departureTerminal": "BUD T2A",
        "operatedBy": "상하이항공 FM870"
      },
      {
        "leg": "transit",
        "location": "상하이 푸동",
        "duration": "3h35m",
        "note": "수하물 수취/재수속 불필요"
      },
      {
        "leg": 2,
        "date": "8/7 (토)",
        "route": "PVG → ICN",
        "flight": "MU5041",
        "aircraft": "에어버스 A330",
        "depart": "09:10",
        "arrive": "11:55",
        "duration": "1h45m",
        "arrivalTerminal": "ICN T1"
      }
    ],
    "returnTotal": "16h25m",
    "transitWarning": "상하이 환승 15h50m — 수하물 체크쓰루·재수속 불필요, 무비자 환승. 시내 나들이 또는 공항 근처 환승 호텔 휴식 권장."
  },
  "phases": [
    {
      "num": 1,
      "title": "비엔나",
      "dates": "7/18-7/20",
      "nights": 3,
      "route": "BUD → 비엔나",
      "country": "AT",
      "distance": "~240km",
      "highlights": [
        "Schönbrunn 궁전",
        "Belvedere",
        "링슈트라세"
      ]
    },
    {
      "num": 2,
      "title": "프라하",
      "dates": "7/21-7/22",
      "nights": 2,
      "route": "비엔나 → 프라하",
      "country": "CZ",
      "distance": "~330km",
      "highlights": [
        "카를교",
        "프라하성"
      ]
    },
    {
      "num": 3,
      "title": "체스키크룸로프",
      "dates": "7/23",
      "nights": 1,
      "route": "프라하 → 크룸로프",
      "country": "CZ",
      "distance": "~180km",
      "highlights": [
        "UNESCO 중세마을",
        "크룸로프 성"
      ]
    },
    {
      "num": 4,
      "title": "잘츠부르크 + 할슈타트",
      "dates": "7/24-7/26",
      "nights": 3,
      "route": "크룸로프 → 잘츠부르크(기점) → 할슈타트 당일",
      "country": "AT",
      "distance": "~220km",
      "highlights": [
        "호엔잘츠부르크 성",
        "5fingers 전망대",
        "할슈타트 호숫가"
      ]
    },
    {
      "num": 5,
      "title": "돌로미티 서부 (오르티세이)",
      "dates": "7/27-7/29",
      "nights": 3,
      "route": "잘츠부르크 → 오르티세이",
      "country": "IT",
      "distance": "~330km",
      "highlights": [
        "Alpe di Siusi",
        "Sella 계곡",
        "가륍데나 패스"
      ]
    },
    {
      "num": 6,
      "title": "돌로미티 동부 (코르티나)",
      "dates": "7/30-8/1",
      "nights": 3,
      "route": "오르티세이 → 코르티나",
      "country": "IT",
      "distance": "~65km",
      "highlights": [
        "미수리나 호수",
        "트레 치메",
        "알프스 산악구간"
      ]
    },
    {
      "num": 7,
      "title": "그라츠 경유",
      "dates": "8/2",
      "nights": 1,
      "route": "코르티나 → 그라츠",
      "country": "AT",
      "distance": "~400km",
      "highlights": [
        "장거리 이동",
        "오스트리아 복귀"
      ]
    },
    {
      "num": 8,
      "title": "부다페스트 & 귀국",
      "dates": "8/3-8/6",
      "nights": 3,
      "route": "그라츠 → 부다페스트 → BUD",
      "country": "HU",
      "distance": "~295km",
      "highlights": [
        "어부의 요새",
        "다뉴스브 야경",
        "게르트 온천",
        "공항 반납"
      ]
    }
  ],
  "days": [
    {
      "day": 1,
      "date": "7/18",
      "weekday": "일",
      "from": "BUD 공항",
      "to": "비엔나",
      "km": "240",
      "nights": "비엔나 1박",
      "note": "✈ 08:05 BUD 도착(MU601) → 렌트 픽업 → 비엔나 (~2.5h) · 상하이 15h50m 환승 + 새벽 비행 후 무리 없는 이동",
      "country": "AT"
    },
    {
      "day": 2,
      "date": "7/19",
      "weekday": "월",
      "from": "비엔나",
      "to": "비엔나",
      "km": "0",
      "nights": "비엔나 +1 (2박)",
      "note": "쇤브룬 궁전 · 링슈트라세",
      "country": "AT"
    },
    {
      "day": 3,
      "date": "7/20",
      "weekday": "화",
      "from": "비엔나",
      "to": "비엔나",
      "km": "0",
      "nights": "비엔나 +1 (3박)",
      "note": "구시가지 · 호프부르크 · 벨베데레 · 여유로운 도보",
      "country": "AT"
    },
    {
      "day": 4,
      "date": "7/21",
      "weekday": "수",
      "from": "비엔나",
      "to": "프라하",
      "km": "330",
      "nights": "프라하 1박",
      "note": "~3.5h 이동",
      "country": "CZ"
    },
    {
      "day": 5,
      "date": "7/22",
      "weekday": "목",
      "from": "프라하",
      "to": "프라하",
      "km": "0",
      "nights": "프라하 +1 (2박)",
      "note": "카를교 · 프라하성",
      "country": "CZ"
    },
    {
      "day": 6,
      "date": "7/23",
      "weekday": "금",
      "from": "프라하",
      "to": "체스키크룸로프",
      "km": "180",
      "nights": "크룸로프 1박",
      "note": "~2h · 남부 보헤미아",
      "country": "CZ"
    },
    {
      "day": 7,
      "date": "7/24",
      "weekday": "토",
      "from": "체스키크룸로프",
      "to": "잘츠부르크",
      "km": "220",
      "nights": "잘츠부르크 1박",
      "note": "~3-3.5h · 오스트리아 진입 · 잘츠부르크 3박 기점",
      "country": "AT"
    },
    {
      "day": 8,
      "date": "7/25",
      "weekday": "일",
      "from": "잘츠부르크",
      "to": "할슈타트",
      "km": "140",
      "nights": "잘츠부르크 +1 (2박)",
      "note": "할슈타트 당일치기 · 5fingers 전망대 · 호숫가 산책 (왕복 ~2.5h)",
      "country": "AT"
    },
    {
      "day": 9,
      "date": "7/26",
      "weekday": "월",
      "from": "잘츠부르크",
      "to": "잘츠부르크",
      "km": "0",
      "nights": "잘츠부르크 +1 (3박)",
      "note": "호엔잘츠부르크 성 · 구시가지 · 미라벨정원",
      "country": "AT"
    },
    {
      "day": 10,
      "date": "7/27",
      "weekday": "화",
      "from": "잘츠부르크",
      "to": "오르티세이",
      "km": "330",
      "nights": "오르티세이 1박",
      "note": "~3.5-4h · 알프스 산악구간",
      "country": "IT"
    },
    {
      "day": 11,
      "date": "7/28",
      "weekday": "수",
      "from": "오르티세이",
      "to": "오르티세이",
      "km": "0",
      "nights": "오르티세이 +1 (3박)",
      "note": "Alpe di Siusi · 세체다",
      "country": "IT"
    },
    {
      "day": 12,
      "date": "7/29",
      "weekday": "목",
      "from": "오르티세이",
      "to": "오르티세이",
      "km": "0",
      "nights": "오르티세이 +1 (3박)",
      "note": "Sella 계곡 · 가륍데나 패스",
      "country": "IT"
    },
    {
      "day": 13,
      "date": "7/30",
      "weekday": "금",
      "from": "오르티세이",
      "to": "코르티나",
      "km": "65",
      "nights": "코르티나 1박",
      "note": "~1.5h · 동부 돌로미티 이동",
      "country": "IT"
    },
    {
      "day": 14,
      "date": "7/31",
      "weekday": "토",
      "from": "코르티나",
      "to": "코르티나",
      "km": "0",
      "nights": "코르티나 +1 (3박)",
      "note": "미수리나 호수 · 동부 돌로미티",
      "country": "IT"
    },
    {
      "day": 15,
      "date": "8/1",
      "weekday": "일",
      "from": "코르티나",
      "to": "코르티나",
      "km": "0",
      "nights": "코르티나 +1 (3박)",
      "note": "트레 치메 하이킹",
      "country": "IT"
    },
    {
      "day": 16,
      "date": "8/2",
      "weekday": "월",
      "from": "코르티나",
      "to": "그라츠",
      "km": "400",
      "nights": "그라츠 1박",
      "note": "~4h · 오스트리아 복귀 · 장거리",
      "country": "AT"
    },
    {
      "day": 17,
      "date": "8/3",
      "weekday": "화",
      "from": "그라츠",
      "to": "부다페스트",
      "km": "275",
      "nights": "부다페스트 1박",
      "note": "~4h",
      "country": "HU"
    },
    {
      "day": 18,
      "date": "8/4",
      "weekday": "수",
      "from": "부다페스트",
      "to": "부다페스트",
      "km": "0",
      "nights": "부다페스트 +1 (3박)",
      "note": "어부의 요새 · 다뉴브 야경",
      "country": "HU"
    },
    {
      "day": 19,
      "date": "8/5",
      "weekday": "목",
      "from": "부다페스트",
      "to": "부다페스트",
      "km": "0",
      "nights": "부다페스트 +1 (3박)",
      "note": "게르트 온천 · 시내 관광",
      "country": "HU"
    },
    {
      "day": 20,
      "date": "8/6",
      "weekday": "금",
      "from": "부다페스트",
      "to": "BUD 공항",
      "km": "20",
      "nights": "—",
      "note": "볼트/택시 공항 이동 → ✈ 12:30 출발 (MU602)",
      "country": "HU"
    }
  ],
  "coords": {
    "BUD": [
      47.4298,
      19.2611
    ],
    "Vienna": [
      48.2082,
      16.3738
    ],
    "Prague": [
      50.0755,
      14.4378
    ],
    "Český Krumlov": [
      48.8107,
      14.3176
    ],
    "Hallstatt": [
      47.5622,
      13.6493
    ],
    "Salzburg": [
      47.8095,
      13.055
    ],
    "Cortina": [
      46.5405,
      12.1357
    ],
    "Ortisei": [
      46.5737,
      11.6723
    ],
    "Graz": [
      47.0707,
      15.4395
    ],
    "Budapest": [
      47.4979,
      19.0402
    ]
  },
  "route": [
    "BUD",
    "Vienna",
    "Prague",
    "Český Krumlov",
    "Hallstatt",
    "Salzburg",
    "Ortisei",
    "Cortina",
    "Graz",
    "Budapest",
    "BUD"
  ],
  "rental": {
    "carType": "Hertz (P1) Ford Tourneo Custom 또는 동급 (9인승 · 자동 · 무제한 km)",
    "pickup": "부다페스트 공항 터미널 2 (BUDT53 · +36 1 296 0996)",
    "dropoff": "동일 지점 (BUDT53)",
    "period": "7/18 (일) 09:00 → 8/3 (화) 18:00 · 16일 (예약번호 L795EECC071)",
    "freeCancel": "픽업 시간 전 언제든 무료 취소",
    "confirmation": "예약 확정 (L795EECC071 · Five Star)",
    "payment": "인수 시 현지 결제",
    "totalPrice": "€2,139.65 (약 ₩3,053,606)",
    "priceBreakdown": [],
    "insuranceWarning": "기본 CDW/TP 포함(자기부담금 약 €2,400) → 카운터 SuperCover 추가 권장. 9인승 밴 전고(~1.9m)로 지하주차장 주의.",
    "capacityWarning": "4개국(HU·AT·CZ·IT) 국경 통과 카운터 신고(€44.45 · 미신고 시 위약금 €508). 실물 신용카드 2장 · 국제운전면허증(B등급)+한국면허+여권 지참."
  },
  "accommodations": [
    {
      "city": "비엔나",
      "nights": 3,
      "period": "7/18-20",
      "area": "구시가지 외곽 · Maxglan/Liefering (주차 가능)",
      "points": "공항접근+도심 트램/버스 15분. 구시가지는 주차난, 외곽 가족형 아파트 추천",
      "country": "AT"
    },
    {
      "city": "프라하",
      "nights": 2,
      "period": "7/21-22",
      "area": "구시가지 경계 · 비노라디/카를린",
      "points": "도보 관광 + 주차장 확변된 건축",
      "country": "CZ"
    },
    {
      "city": "체스키크룸로프",
      "nights": 1,
      "period": "7/23",
      "area": "구시가지 외곽 주차가능 숙소",
      "points": "성곽 도보권, 오래된 시내는 차 진입 제한",
      "country": "CZ"
    },
    {
      "city": "잘츠부르크",
      "nights": 3,
      "period": "7/24-26",
      "area": "시내 외곽 · Maxglan/Liefering/Aigen (주차 포함)",
      "points": "할슈타트 당일치기 기점. 성곽 도보/트램, 주차 포함 아파트. 구시가지 주차 제한 피하기",
      "country": "AT"
    },
    {
      "city": "오르티세이(서)",
      "nights": 3,
      "period": "7/27-29",
      "area": "오르티세이/셀바 마을",
      "points": "가륍데나 계곡 거점, 파킹+발코니 전망",
      "country": "IT"
    },
    {
      "city": "코르티나(동)",
      "nights": 3,
      "period": "7/30-8/1",
      "area": "코르티나 담페초 시내 외곽",
      "points": "곤돌라·호수 근접, 산악권 주차 필수",
      "country": "IT"
    },
    {
      "city": "그라츠",
      "nights": 1,
      "period": "8/2",
      "area": "시내 외곽",
      "points": "경유지 — 세탁/휴식 위주",
      "country": "AT"
    },
    {
      "city": "부다페스트",
      "nights": 3,
      "period": "8/3-5",
      "area": "페슈(1구) 외곽 · 다뉴스브 페스트측",
      "points": "도보+주차+마지막 공항접근(30분)",
      "country": "HU"
    }
  ],
  "tips": [
    {
      "title": "렌터카",
      "icon": "🚐",
      "content": "BUD 공항에서 수령. 자동변속기 대형 승합차 추천. 유럽용 내비 필수. 주차 대부분 유료. 4개국(HU·AT·CZ·IT) 국경 통행 허용 계약인지 확인 — 체코·이탈리아 통과료 별도인 경우 많음."
    },
    {
      "title": "비네트 & 톨",
      "icon": "🛣️",
      "content": "오스트리아: 디지털 10일권(€9.90) 필수. 체코: edalnice.cz에서 구매. 헝가리: ematrica.nemzetiutdijfizetes.hu. 이탈리아: 자동차로(Autostrada) 톨비 높음 — 톨게이트 카드 권장."
    },
    {
      "title": "유심 & 통신",
      "icon": "📱",
      "content": "EU roaming. 한국에서 유심 구매 또는 현지 구매. 4개국 커버리지 확인."
    },
    {
      "title": "화폐 & 결제",
      "icon": "💰",
      "content": "오스트리아·이탈리아·헝가리: 유로화(€). 체코: 코루나(CZK). 신용카드 대부분 가능, 현금도 준비. 헝가리는 포린트(HUF) 기본."
    },
    {
      "title": "날씨 & 복장",
      "icon": "🌤️",
      "content": "7-8월 평균 25-30도. 돌로미티 산악지대는 쌀쌀 — 겉옷 필수. 자외선 차단 필수."
    },
    {
      "title": "식사",
      "icon": "🍽️",
      "content": "오스트리아: 비너 슈니첼, 자허토르테. 헝가리: 굴라시. 체코: 트들니크. 이탈리아: 파스타, 피자."
    },
    {
      "title": "언어",
      "icon": "🗣️",
      "content": "독일어(오스트리아), 이탈리아어, 헝가리어, 체코어. 영어 관광지에서 통용. 기본 인사 필수."
    },
    {
      "title": "보험 & 안전",
      "icon": "🛡️",
      "content": "해외여행보험 필수. 유럽 의료비 비쌈. 도난 주의. 산악구간 사고 시 접수 리스크 — 풀커버리지 권장."
    },
    {
      "title": "성수기 예약",
      "icon": "⏰",
      "content": "7-8월 유럽 피크시즌. 할슈타트·돌로미티는 2~3달 전 풀매진. 지금부터 예약 가능한 곳부터 순차 확보 권장."
    },
    {
      "title": "상하이 환승",
      "icon": "✈️",
      "content": "환승 15h50m(7/17 10:00→7/18 01:50) — 수하물은 체크쓰루로 BUD까지 직행, 재수속·환승 비자 불필요. 무비자 환승으로 시내 출입 가능(여권 지참). 서율이·어르신은 공항 근처 호텔 휴식 권장."
    },
    {
      "title": "산악 주행",
      "icon": "⛰️",
      "content": "잘츠부르크→오르티세이(~4h), 코르티나→그라츠(~4h) — 알프스 산길. 비나 늦은 출발 시 5h+ 가능. 조기 출발 권장."
    }
  ],
  "budget": {
    "currency": "KRW",
    "categories": [
      {
        "id": "flights",
        "name": "항공권 (5인 왕복)",
        "icon": "✈️",
        "amount": 5817000,
        "confirmed": true,
        "note": "중국동방항공 MU5052/601/602/5041 · 트립닷컴 PNR QY4HLH · 발권 완료"
      },
      {
        "id": "rental",
        "name": "렌트카 (16일)",
        "icon": "🚐",
        "amount": 3053606,
        "confirmed": true,
        "note": "Hertz 9인승 오토 (L795EECC071) · €2,139.65 · BUD 7/18~8/3"
      },
      {
        "id": "accommodation",
        "name": "숙박 (19박)",
        "icon": "🏠",
        "amount": 3800000,
        "confirmed": false,
        "note": "에어비앤비 가족형 · ~₩200,000/박 추정"
      },
      {
        "id": "fuel",
        "name": "유류",
        "icon": "⛽",
        "amount": 420000,
        "confirmed": false,
        "note": "~2,090km · 유럽 유가 ₩200/km 추정"
      },
      {
        "id": "tolls",
        "name": "톨 & 비네트",
        "icon": "🛣️",
        "amount": 200000,
        "confirmed": false,
        "note": "AT 비네트 + CZ/HU 톨 + IT 자동차로"
      },
      {
        "id": "food",
        "name": "식비 (21일)",
        "icon": "🍽️",
        "amount": 3150000,
        "confirmed": false,
        "note": "5인 × 21일 × ~₩30,000/일 추정"
      },
      {
        "id": "activities",
        "name": "관광 & 액티비티",
        "icon": "🎟️",
        "amount": 1000000,
        "confirmed": false,
        "note": "케이블카·박물관·유람선·입장료"
      },
      {
        "id": "misc",
        "name": "기타 (유심·보험 등)",
        "icon": "📋",
        "amount": 500000,
        "confirmed": false,
        "note": "유심·해외여행보험·간식·기념품"
      }
    ]
  },
  "warnings": [
    {
      "type": "warn",
      "text": "1일차 피로 — 상하이 15h50m 환승 + 새벽 비행 직후 08:05 착륙 → 바로 3h 운전. 비엔나 3박으로 첫날은 가벼운 일정 권장."
    },
    {
      "type": "warn",
      "text": "최장 산악주행 2구간 — ① 잘츠부르크→오르티세이(~4h) ② 코르티나→그라츠(~4h). 돌로미티 6박 배정으로 주행 부담 완화."
    },
    {
      "type": "note",
      "text": "숙박 합계 19박 — 비엔나 3 · 프라하 2 · 크룸로프 1 · 잘츠부르크 3(할슈타트 당일) · 돌로미티 6(오르티세이 3 + 코르티나 3) · 그라츠 1 · 부다페스트 3. 마지막 밤(8/5)은 출발 공항과 가까운 부다페스트."
    }
  ]
};

/* ---- Data Loading ---- */
const STORAGE_KEY = 'euTrip2027_v1';
const MEMO_STORAGE_KEY = 'euTrip2027_memos';
let TRIP_DATA = null; // global ref for edit mode
let MEMOS = [];
let MEMO_EDIT_ID = null;
const ACTIVE_FILTERS = { savedLinks: null, researchNotes: null, memo: null };

/* ---- Cloud Shared Memo state (MantleDB) ---- */
const CLOUD_MEMO_API = 'https://mantledb.sh/v2/hongsy41-eu-trip/memos';
let CLOUD_SYNC_TIMER = null;

async function fetchMemosFromCloud(silent = false) {
  const statusText = document.getElementById('memoSyncText');
  const statusDot = document.getElementById('memoSyncDot');
  if (statusText && !silent) statusText.textContent = '클라우드 동기화 중...';
  try {
    const res = await fetch(CLOUD_MEMO_API);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    if (data && Array.isArray(data.memos)) {
      MEMOS = data.memos.map(function (m) {
        return {
          id: m.id || ('memo-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4)),
          author: m.author || '익명 동행자',
          title: m.title || '',
          content: m.content || '',
          tags: normalizeTags(m.tags),
          createdAt: m.createdAt || new Date().toISOString(),
          updatedAt: m.updatedAt || null
        };
      });
      cacheMemosLocally();
      renderMemoList();
      buildMemoFilter();
      if (statusText) statusText.textContent = '실시간 클라우드 공유 연결됨 (' + new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }) + ' 동기화)';
      if (statusDot) statusDot.textContent = '🟢';
    }
  } catch (err) {
    console.warn('[memo] cloud fetch error:', err);
    if (statusText) statusText.textContent = '로컬 캐시 모드 (오프라인 / 연결 대기)';
    if (statusDot) statusDot.textContent = '🟡';
  }
}

async function syncMemosToCloud() {
  const statusText = document.getElementById('memoSyncText');
  const statusDot = document.getElementById('memoSyncDot');
  if (statusText) statusText.textContent = '클라우드 저장 중...';
  if (statusDot) statusDot.textContent = '🔄';
  try {
    const res = await fetch(CLOUD_MEMO_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ memos: MEMOS })
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    if (statusText) statusText.textContent = '실시간 클라우드 공유 완료 (' + new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }) + ' 저장됨)';
    if (statusDot) statusDot.textContent = '🟢';
    return true;
  } catch (err) {
    console.error('[memo] cloud sync error:', err);
    if (statusText) statusText.textContent = '클라우드 동기화 실패 (로컬에만 보관됨)';
    if (statusDot) statusDot.textContent = '⚠️';
    return false;
  }
}

function normalizeTags(tags) {
  if (Array.isArray(tags)) return tags.filter(Boolean);
  if (tags && typeof tags === 'object') return Object.values(tags).filter(Boolean);
  if (typeof tags === 'string') return tags.split(',').map(function (t) { return t.trim(); }).filter(Boolean);
  return [];
}

function loadMemosFromCache() {
  try {
    const saved = localStorage.getItem(MEMO_STORAGE_KEY);
    if (saved) {
      MEMOS = JSON.parse(saved) || [];
    } else {
      MEMOS = [];
    }
  } catch (e) {
    MEMOS = [];
  }
}

function cacheMemosLocally() {
  try {
    localStorage.setItem(MEMO_STORAGE_KEY, JSON.stringify(MEMOS));
  } catch (e) {
    console.error('[memo] local cache failed:', e);
  }
}

async function loadData() {
  // 1. Check localStorage for saved edits
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.days && parsed.budget) return parsed;
    } catch (e) { /* ignore corrupt */ }
  }
  // 2. Fetch from server (GitHub Pages) or fallback
  try {
    const res = await fetch('data/trips.json');
    if (!res.ok) throw new Error('fetch failed: ' + res.status);
    return await res.json();
  } catch (e) {
    console.warn('[trips] fetch 실패, 내장 데이터 사용. HTTP 서버 권장 (예: python -m http.server)');
    return FALLBACK_DATA;
  }
}

function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (e) {
    console.error('[trips] 저장 실패:', e);
    return false;
  }
}

function resetData() {
  localStorage.removeItem(STORAGE_KEY);
}

/* ---- Toast notification ---- */

function showToast(msg, type) {
  const toast = document.createElement('div');
  toast.className = 'toast toast-' + (type || 'info');
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(function () { toast.classList.add('show'); }, 10);
  setTimeout(function () {
    toast.classList.remove('show');
    setTimeout(function () { toast.remove(); }, 300);
  }, 2500);
}

/* ---- Helpers ---- */
const COUNTRY_FLAG = { HU: '🇭🇺', AT: '🇦🇹', CZ: '🇨🇿', IT: '🇮🇹' };
const COUNTRY_NAME = { HU: '헝가리', AT: '오스트리아', CZ: '체코', IT: '이탈리아' };

function badge(country) {
  return '<span class="country-badge badge-' + country.toLowerCase() + '" title="' + COUNTRY_NAME[country] + '">' + country + '</span>';
}

/* ---- Hero ---- */
function buildHero(d) {
  const titleEl = document.getElementById('heroTitle');
  const subEl = document.getElementById('heroSubtitle');
  if (!titleEl || !subEl) return;
  const m = d.meta;
  titleEl.textContent = m.title;
  subEl.textContent = m.subtitle;

  const stats = [
    { num: m.totalDays, label: '총 일수' },
    { num: m.totalNights, label: '숙박(박)' },
    { num: m.countries, label: '개국' },
    { num: m.totalDistanceKm.toLocaleString(), label: 'km (참고값)' },
    { num: '4', label: 'HU·AT·CZ·IT' },
    { num: m.tripDates.split(' - ')[0].slice(5), label: '출발' }
  ];
  document.getElementById('heroStats').innerHTML = stats.map(s =>
    '<div class="stat"><span class="num">' + s.num + '</span><span class="label">' + s.label + '</span></div>'
  ).join('');

  const route = d.route.map((c, i) => {
    if (i === 0 || i === d.route.length - 1) return 'BUD';
    return c;
  });
  const unique = [...new Set(route)];
  document.getElementById('routeSummary').innerHTML =
    '✈ ' + unique.join(' → ') + ' ✈  ·  시계방향 원형루프 · 뮌헨 제외';
}

/* ---- Flights ---- */
function buildFlights(d) {
  const container = document.getElementById('flightContent');
  if (!container) return;
  const f = d.flights;
  let html = '';

  html += '<table><thead><tr><th>방향</th><th>날짜</th><th>구간</th><th>항공편</th><th>기종</th><th>출발 → 도착</th><th>비행시간</th><th>좌석</th></tr></thead><tbody>';

  // Outbound
  html += '<tr><td rowspan="4"><b>가는편</b><br>' + f.outbound[0].date.split(' ')[0] + '</td>';
  f.outbound.forEach((leg, idx) => {
    if (leg.leg === 'transit') {
      html += '<tr><td class="dim" colspan="4">환승 ' + leg.location + ' <b>' + leg.duration + '</b> · ' + leg.note + '</td></tr>';
    } else {
      if (idx > 0) html += '<tr>';
      html += '<td>' + leg.date + '</td><td>' + leg.route + '</td><td>' + leg.flight + '</td><td>' + leg.aircraft + '</td><td>' + leg.depart + ' → ' + leg.arrive + '</td><td>' + leg.duration + '</td>';
      if (idx === 0) html += '<td rowspan="4">' + f.cabin + '</td>';
      html += '</tr>';
    }
  });
  html += '<tr><td class="dim" colspan="4">총 소요 <b>' + f.outboundTotal + '</b> · 도착 ' + f.outbound[2].arrivalTerminal + '</td></tr>';

  // Return
  html += '<tr><td rowspan="4"><b>오는편</b><br>' + f.return[0].date.split(' ')[0] + '</td>';
  f.return.forEach((leg, idx) => {
    if (leg.leg === 'transit') {
      html += '<tr><td class="dim" colspan="4">환승 ' + leg.location + ' <b>' + leg.duration + '</b> · ' + leg.note + '</td></tr>';
    } else {
      if (idx > 0) html += '<tr>';
      html += '<td>' + leg.date + '</td><td>' + leg.route + '</td><td>' + leg.flight + '</td><td>' + leg.aircraft + '</td><td>' + leg.depart + ' → ' + leg.arrive + '</td><td>' + leg.duration + '</td>';
      if (idx === 0) html += '<td rowspan="4">' + f.cabin + '</td>';
      html += '</tr>';
    }
  });
  html += '<tr><td class="dim" colspan="4">총 소요 <b>' + f.returnTotal + '</b> · 도착 ' + f.return[2].arrivalTerminal + '</td></tr>';

  html += '</tbody></table>';
  html += '<div class="callout callout-warn"><b>🕐 ' + f.transitWarning + '</b></div>';

  container.innerHTML = html;
}

/* ---- Phases ---- */
function buildPhases(d) {
  const container = document.getElementById('phaseGrid');
  if (!container) return;
  const html = d.phases.map(p => {
    const cls = 'country-' + p.country.toLowerCase();
    const tags = p.highlights.map(h => '<span class="tag">' + h + '</span>').join('');
    return '<div class="phase-card ' + cls + '">' +
      '<span class="phase-num">' + p.num + '</span>' +
      '<h3>' + badge(p.country) + p.title + '</h3>' +
      '<div class="meta">' + p.dates + ' · ' + p.nights + '박 · ' + p.distance + '</div>' +
      '<div class="meta">' + p.route + '</div>' +
      '<div class="highlights">' + tags + '</div>' +
      '</div>';
  }).join('');
  container.innerHTML = html;
}

/* ---- Timeline ---- */
function buildTimeline(d) {
  const container = document.getElementById('timelineList');
  if (!container) return;
  const html = d.days.map(day => {
    const cls = 'country-' + day.country.toLowerCase();
    return '<div class="timeline-item ' + cls + '">' +
      '<div class="timeline-header">' +
      '<span class="timeline-day">' + day.date + ' (' + day.weekday + ')</span>' +
      '<span class="timeline-route">' + badge(day.country) + day.from + ' → ' + day.to + '</span>' +
      '</div>' +
      '<div class="timeline-note">' + day.note + '</div>' +
      '<div class="timeline-nights">' + day.nights + (day.km !== '0' ? ' · ~' + day.km + 'km' : '') + '</div>' +
      '</div>';
  }).join('');
  container.innerHTML = html;
}

/* ---- Schedule Table ---- */
let EDIT_MODE = false;

function buildScheduleTable(d) {
  const container = document.getElementById('scheduleTable');
  if (!container) return;
  let html = '<thead><tr><th>Day</th><th>날짜</th><th>요일</th><th>출발</th><th>도착</th><th>거리</th><th>숙박</th><th>국가</th><th>비고</th></tr></thead><tbody>';
  let lastPhase = 0;
  let totalKm = 0;

  d.days.forEach(function (day, idx) {
    // Phase separator
    const phase = d.phases[day.day <= 3 ? 0 : day.day <= 5 ? 1 : day.day === 6 ? 2 : day.day <= 9 ? 3 : day.day <= 12 ? 4 : day.day <= 15 ? 5 : day.day === 16 ? 6 : 7];
    if (phase && phase.num !== lastPhase) {
      html += '<tr class="phase-sep"><td colspan="9"><b>PHASE ' + phase.num + ' · ' + phase.title + '</b></td></tr>';
      lastPhase = phase.num;
    }
    const km = parseInt(day.km) || 0;
    totalKm += km;

    if (EDIT_MODE) {
      html += '<tr class="edit-row">';
      html += '<td>' + day.day + '</td>';
      html += '<td><input class="edit-input edit-date" data-idx="' + idx + '" value="' + day.date + '" style="width:60px;"></td>';
      html += '<td><input class="edit-input edit-weekday" data-idx="' + idx + '" value="' + day.weekday + '" style="width:40px;"></td>';
      html += '<td><input class="edit-input edit-from" data-idx="' + idx + '" value="' + day.from + '" style="width:90px;"></td>';
      html += '<td><input class="edit-input edit-to" data-idx="' + idx + '" value="' + day.to + '" style="width:90px;"></td>';
      html += '<td><input class="edit-input edit-km" data-idx="' + idx + '" type="number" value="' + day.km + '" style="width:60px;"></td>';
      html += '<td><input class="edit-input edit-nights" data-idx="' + idx + '" value="' + day.nights + '" style="width:100px;"></td>';
      html += '<td><select class="edit-input edit-country" data-idx="' + idx + '" style="width:60px;">';
      ['HU', 'AT', 'CZ', 'IT'].forEach(function (c) {
        html += '<option value="' + c + '"' + (day.country === c ? ' selected' : '') + '>' + c + '</option>';
      });
      html += '</select></td>';
      html += '<td><input class="edit-input edit-note" data-idx="' + idx + '" value="' + day.note.replace(/"/g, '&quot;') + '" style="width:180px;"></td>';
      html += '</tr>';
    } else {
      html += '<tr><td>' + day.day + '</td><td>' + day.date + '</td><td>' + day.weekday + '</td><td>' + day.from + '</td><td>' + day.to + '</td><td>' + (km > 0 ? km + 'km' : '—') + '</td><td>' + day.nights + '</td><td>' + badge(day.country) + '</td><td style="text-align:left;font-size:13px;">' + day.note + '</td></tr>';
    }
  });

  html += '<tr class="sum-row"><td colspan="5">합계</td><td>~' + totalKm + 'km</td><td>19박</td><td>4개국</td><td>참고값</td></tr>';
  html += '</tbody>';
  container.innerHTML = html;
}

/* ---- Rental ---- */
function buildRental(d) {
  const container = document.getElementById('rentalContent');
  if (!container) return;
  const r = d.rental;
  let html = '<table><tbody>';
  html += '<tr><th>차종</th><td>' + r.carType + '</td></tr>';
  html += '<tr><th>인수/반납</th><td>' + r.pickup + ' · ' + r.dropoff + '</td></tr>';
  html += '<tr><th>기간</th><td>' + r.period + '</td></tr>';
  html += '<tr><th>무료 취소</th><td>' + r.freeCancel + '</td></tr>';
  html += '<tr><th>결제</th><td>' + r.payment + ' · ' + r.confirmation + '</td></tr>';
  html += '<tr><th>총 금액</th><td><b>' + r.totalPrice + '</b></td></tr>';
  html += '</tbody></table>';

  html += '<h3 style="margin:18px 0 10px;color:var(--primary);">요금 명세</h3>';
  html += '<table><thead><tr><th>항목</th><th>금액</th><th>비고</th></tr></thead><tbody>';
  r.priceBreakdown.forEach(item => {
    html += '<tr><td>' + item.item + '</td><td><b>' + item.amount + '</b></td><td style="text-align:left;font-size:13px;">' + item.note + '</td></tr>';
  });
  html += '</tbody></table>';

  html += '<div class="callout callout-amber"><b>⚠️ 보험</b> — ' + r.insuranceWarning + '</div>';
  html += '<div class="callout callout-warn"><b>⚠️ 적재공간</b> — ' + r.capacityWarning + '</div>';

  container.innerHTML = html;
}

/* ---- Accommodations ---- */
function buildAccommodations(d) {
  const container = document.getElementById('accommodationTable');
  if (!container) return;
  let html = '<thead><tr><th>도시</th><th>박</th><th>기간</th><th>추천 지역</th><th>가족형 포인트</th><th>국가</th></tr></thead><tbody>';
  d.accommodations.forEach(a => {
    html += '<tr><td><b>' + a.city + '</b></td><td>' + a.nights + '</td><td>' + a.period + '</td><td style="text-align:left;">' + a.area + '</td><td style="text-align:left;">' + a.points + '</td><td>' + badge(a.country) + '</td></tr>';
  });
  html += '</tbody>';
  container.innerHTML = html;
}

/* ---- Warnings ---- */
function buildWarnings(d) {
  const container = document.getElementById('warnings');
  if (!container) return;
  const html = d.warnings.map(w => {
    const cls = w.type === 'warn' ? 'callout-warn' : 'callout-note';
    const icon = w.type === 'warn' ? '⚠️' : '💡';
    return '<div class="callout ' + cls + '">' + icon + ' ' + w.text + '</div>';
  }).join('');
  container.innerHTML = html;
}

/* ---- Tips ---- */
function buildTips(d) {
  const container = document.getElementById('tipsGrid');
  if (!container) return;
  const html = d.tips.map(t => {
    return '<div class="tip-card"><span class="icon">' + t.icon + '</span><h4>' + t.title + '</h4><p>' + t.content + '</p></div>';
  }).join('');
  container.innerHTML = html;
}

/* ---- Curated Links & Reviews ---- */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
 .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function collectTags(items) {
  const tags = new Set();
  items.forEach(function (item) {
    (item.tags || []).forEach(function (tag) { tags.add(tag); });
  });
  return Array.from(tags).sort();
}

function buildTagFilter(containerId, tags, activeTag, callback) {
  const container = document.getElementById(containerId);
  if (!container) return;
  let html = '<button class="tag-btn' + (activeTag ? '' : ' active') + '" data-tag="">전체</button>';
  tags.forEach(function (tag) {
    html += '<button class="tag-btn' + (activeTag === tag ? ' active' : '') + '" data-tag="' + escapeHtml(tag) + '">' + escapeHtml(tag) + '</button>';
  });
  container.innerHTML = html;
  container.querySelectorAll('.tag-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      callback(this.dataset.tag);
    });
  });
}

function buildLinkCard(item) {
  const tags = (item.tags || []).map(function (t) { return '<span class="tag">' + escapeHtml(t) + '</span>'; }).join('');
  return '<div class="memo-card">' +
    '<h4>' + escapeHtml(item.title) + '</h4>' +
    '<div class="meta"><span class="tag">' + escapeHtml(item.source) + '</span></div>' +
    '<p>' + escapeHtml(item.summary) + '</p>' +
    '<div class="tags">' + tags + '</div>' +
    '<a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener" class="link-btn">링크 열기 ↗</a>' +
    '</div>';
}

function buildSavedLinks(d) {
  const container = document.getElementById('savedLinksSection');
  if (!container) return;
  const activeTag = ACTIVE_FILTERS.savedLinks;
  const items = activeTag ? d.savedLinks.filter(function (item) { return item.tags.indexOf(activeTag) !== -1; }) : d.savedLinks;
  if (items.length === 0) {
    container.innerHTML = '<p class="memo-empty">필터에 맞는 저장 링크가 없습니다.</p>';
  } else {
    container.innerHTML = items.map(buildLinkCard).join('');
  }
}

function buildBlogReviews(d) {
  const container = document.getElementById('blogReviewsSection');
  if (!container) return;
  const activeTag = ACTIVE_FILTERS.savedLinks;
  const items = activeTag ? d.blogReviews.filter(function (item) { return item.tags.indexOf(activeTag) !== -1; }) : d.blogReviews;
  if (items.length === 0) {
    container.innerHTML = '<p class="memo-empty">필터에 맞는 후기가 없습니다.</p>';
  } else {
    container.innerHTML = items.map(buildLinkCard).join('');
  }
}

function buildSavedLinksFilter(d) {
  const allTags = collectTags(d.savedLinks.concat(d.blogReviews));
  buildTagFilter('savedLinksFilter', allTags, ACTIVE_FILTERS.savedLinks, function (tag) {
    ACTIVE_FILTERS.savedLinks = tag || null;
    buildSavedLinks(TRIP_DATA);
    buildBlogReviews(TRIP_DATA);
  });
}

function buildResearchNotes(d) {
  const container = document.getElementById('researchNotesSection');
  if (!container) return;
  const activeTag = ACTIVE_FILTERS.researchNotes;
  const items = activeTag ? d.researchNotes.filter(function (item) { return item.tags.indexOf(activeTag) !== -1; }) : d.researchNotes;
  if (items.length === 0) {
    container.innerHTML = '<p class="memo-empty">필터에 맞는 조사 노트가 없습니다.</p>';
  } else {
    container.innerHTML = items.map(function (item) {
      const tags = (item.tags || []).map(function (t) { return '<span class="tag">' + escapeHtml(t) + '</span>'; }).join('');
      return '<div class="memo-card">' +
        '<h4>' + escapeHtml(item.title) + '</h4>' +
        '<div class="meta"><span class="tag">' + escapeHtml(item.city) + '</span></div>' +
        '<p>' + escapeHtml(item.content) + '</p>' +
        '<div class="tags">' + tags + '</div>' +
        '</div>';
    }).join('');
  }
  const allTags = collectTags(d.researchNotes);
  buildTagFilter('researchNotesFilter', allTags, ACTIVE_FILTERS.researchNotes, function (tag) {
    ACTIVE_FILTERS.researchNotes = tag || null;
    buildResearchNotes(TRIP_DATA);
  });
}

/* ---- Memo Pad ---- */
function initMemoPad(d) {
  const formWrap = document.getElementById('memoFormWrap');
  const listEl = document.getElementById('memoSection');
  if (!formWrap || !listEl) return;

  loadMemosFromCache();

  renderMemoForm();
  renderMemoList();
  buildMemoFilter();
  bindExportImport();

  const refreshBtn = document.getElementById('refreshMemosBtn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', function () {
      fetchMemosFromCloud(false).then(function () {
        showToast('최신 메모를 클라우드에서 불러왔습니다.', 'success');
      });
    });
  }

  // 초기 클라우드 동기화
  fetchMemosFromCloud(true);

  // 브라우저 탭 활성화 시 자동 새로고침
  window.addEventListener('focus', function () {
    fetchMemosFromCloud(true);
  });

  // 30초마다 백그라운드 자동 동기화
  if (!CLOUD_SYNC_TIMER) {
    CLOUD_SYNC_TIMER = setInterval(function () {
      fetchMemosFromCloud(true);
    }, 30000);
  }
}

function renderMemoForm() {
  const formWrap = document.getElementById('memoFormWrap');
  if (!formWrap) return;
  const isEdit = !!MEMO_EDIT_ID;
  const memo = isEdit ? MEMOS.find(function (m) { return m.id === MEMO_EDIT_ID; }) : null;
  const defaultAuthor = localStorage.getItem('euTrip2027_lastAuthor') || '홍성윤';

  let html = '<div class="memo-form">';
  html += '<div class="memo-form-row" style="display:flex; gap:12px; flex-wrap:wrap;">';
  html += '<div style="flex:1 1 180px;">';
  html += '<label class="memo-form-label" for="memoAuthor">작성자</label>';
  html += '<input type="text" id="memoAuthor" class="memo-input" placeholder="예: 성윤, 지원, 영우" value="' + (isEdit ? escapeHtml(memo.author || '') : escapeHtml(defaultAuthor)) + '">';
  html += '</div>';
  html += '<div style="flex:2 1 260px;">';
  html += '<label class="memo-form-label" for="memoTitle">제목 (선택)</label>';
  html += '<input type="text" id="memoTitle" class="memo-input" placeholder="예: 비엔나 맛집 후보 / 렌트카 팁" value="' + (isEdit ? escapeHtml(memo.title || '') : '') + '">';
  html += '</div>';
  html += '</div>';
  html += '<div class="memo-form-row">';
  html += '<label class="memo-form-label" for="memoContent">내용</label>';
  html += '<textarea id="memoContent" class="memo-textarea" placeholder="일정 아이디어, 가고 싶은 장소, 챙겨야 할 물품 등을 자유롭게 적어주세요..." rows="3">' + (isEdit ? escapeHtml(memo.content || '') : '') + '</textarea>';
  html += '</div>';
  html += '<div class="memo-form-row">';
  html += '<label class="memo-form-label" for="memoTags">태그 (선택)</label>';
  html += '<input type="text" id="memoTags" class="memo-input" placeholder="쉼표로 구분, 예: 맛집, 체크리스트, 쇼핑" value="' + (isEdit ? escapeHtml((memo.tags || []).join(', ')) : '') + '">';
  html += '</div>';
  html += '<div class="memo-form-actions">';
  html += '<button class="edit-btn edit-btn-primary" id="memoSubmitBtn" type="button">' + (isEdit ? '💾 메모 수정 완료' : '➕ 공유 메모 등록') + '</button>';
  if (isEdit) {
    html += '<button class="edit-btn edit-btn-reset" id="memoCancelBtn" type="button">취소</button>';
  }
  html += '</div></div>';
  formWrap.innerHTML = html;

  document.getElementById('memoSubmitBtn').addEventListener('click', handleMemoSubmit);
  if (isEdit) {
    document.getElementById('memoCancelBtn').addEventListener('click', cancelMemoEdit);
  }
}

async function handleMemoSubmit() {
  const authorInput = document.getElementById('memoAuthor');
  const author = (authorInput ? authorInput.value.trim() : '') || '익명 동행자';
  const title = document.getElementById('memoTitle').value.trim();
  const content = document.getElementById('memoContent').value.trim();
  const tagsRaw = document.getElementById('memoTags').value;
  const tags = tagsRaw.split(',').map(function (t) { return t.trim(); }).filter(Boolean);

  if (!title && !content) {
    showToast('메모 내용이나 제목을 입력해 주세요.', 'error');
    return;
  }

  localStorage.setItem('euTrip2027_lastAuthor', author);

  if (MEMO_EDIT_ID) {
    const idx = MEMOS.findIndex(function (m) { return m.id === MEMO_EDIT_ID; });
    if (idx !== -1) {
      const updates = {
        author: author,
        title: title,
        content: content,
        tags: tags,
        updatedAt: new Date().toISOString()
      };
      Object.assign(MEMOS[idx], updates);
    }
    MEMO_EDIT_ID = null;
    showToast('메모가 수정되어 클라우드에 공유되었습니다.', 'success');
  } else {
    const newMemo = {
      id: 'memo-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
      author: author,
      title: title,
      content: content,
      tags: tags,
      createdAt: new Date().toISOString()
    };
    MEMOS.unshift(newMemo);
    showToast('새 메모가 모든 접속자에게 공유되었습니다! 💬', 'success');
  }

  cacheMemosLocally();
  renderMemoForm();
  renderMemoList();
  buildMemoFilter();

  await syncMemosToCloud();
}

function cancelMemoEdit() {
  MEMO_EDIT_ID = null;
  renderMemoForm();
}

function editMemo(id) {
  MEMO_EDIT_ID = id;
  renderMemoForm();
  const input = document.getElementById('memoContent') || document.getElementById('memoTitle');
  if (input) input.focus();
}

async function deleteMemo(id) {
  if (!confirm('이 메모를 삭제할까요? (모든 접속자의 목록에서도 삭제됩니다)')) return;
  MEMOS = MEMOS.filter(function (m) { return m.id !== id; });
  if (MEMO_EDIT_ID === id) {
    MEMO_EDIT_ID = null;
    renderMemoForm();
  }
  cacheMemosLocally();
  renderMemoList();
  buildMemoFilter();
  showToast('메모가 삭제되었습니다.', 'info');
  await syncMemosToCloud();
}

function formatDate(iso) {
  try {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const h = String(d.getHours()).padStart(2, '0');
    const min = String(d.getMinutes()).padStart(2, '0');
    return y + '.' + m + '.' + day + ' ' + h + ':' + min;
  } catch (e) { return ''; }
}

function renderMemoList() {
  const container = document.getElementById('memoSection');
  if (!container) return;
  const activeTag = ACTIVE_FILTERS.memo;
  const items = activeTag ? MEMOS.filter(function (m) { return m.tags && m.tags.indexOf(activeTag) !== -1; }) : MEMOS;
  if (items.length === 0) {
    container.innerHTML = '<p class="memo-empty">등록된 공유 메모가 없습니다. 첫 메모나 의견을 남겨보세요!</p>';
    return;
  }
  container.innerHTML = items.map(function (m) {
    const tags = (m.tags || []).map(function (t) { return '<span class="tag">' + escapeHtml(t) + '</span>'; }).join('');
    const authorBadge = '<span style="display:inline-flex; align-items:center; gap:4px; font-weight:700; color:var(--ink); font-size:13px; background:var(--paper-3); padding:2px 8px; border-radius:12px;">👤 ' + escapeHtml(m.author || '익명 동행자') + '</span>';
    const dateText = '<span style="font-size:11.5px; color:var(--muted);">' + formatDate(m.createdAt) + (m.updatedAt ? ' (수정됨)' : '') + '</span>';
    
    return '<div class="memo-card" data-id="' + m.id + '">' +
      '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; border-bottom:1px solid var(--line); padding-bottom:6px;">' +
      authorBadge + dateText +
      '</div>' +
      (m.title ? '<h4 style="margin:0 0 6px; font-size:15.5px; font-weight:600; color:var(--ink);">' + escapeHtml(m.title) + '</h4>' : '') +
      '<p style="margin:0 0 10px; font-size:14.5px; line-height:1.7; white-space:pre-wrap;">' + escapeHtml(m.content) + '</p>' +
      (tags ? '<div class="tags" style="margin-bottom:10px;">' + tags + '</div>' : '') +
      '<div class="memo-actions" style="margin-top:10px; padding-top:8px; border-top:1px dashed var(--line); display:flex; justify-content:flex-end;">' +
      '<button class="edit-btn memo-edit-btn" type="button" data-id="' + m.id + '">✏️ 수정</button>' +
      '<button class="edit-btn edit-btn-reset memo-delete-btn" type="button" data-id="' + m.id + '">🗑️ 삭제</button>' +
      '</div>' +
      '</div>';
  }).join('');

  container.querySelectorAll('.memo-edit-btn').forEach(function (btn) {
    btn.addEventListener('click', function () { editMemo(this.dataset.id); });
  });
  container.querySelectorAll('.memo-delete-btn').forEach(function (btn) {
    btn.addEventListener('click', function () { deleteMemo(this.dataset.id); });
  });
}

function buildMemoFilter() {
  const allTags = collectTags(MEMOS);
  buildTagFilter('memoFilter', allTags, ACTIVE_FILTERS.memo, function (tag) {
    ACTIVE_FILTERS.memo = tag || null;
    renderMemoList();
  });
}

function saveMemos(notify) {
  cacheMemosLocally();
  if (notify !== false) showToast('메모가 저장되었습니다.', 'success');
}

function exportMemos() {
  const dataStr = JSON.stringify(MEMOS, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'euTrip2027_memos_' + new Date().toISOString().slice(0, 10) + '.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('메모를 파일로 남겼습니다.', 'success');
}

function importMemos(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    try {
      const imported = JSON.parse(e.target.result);
      if (!Array.isArray(imported)) throw new Error('invalid format');

      imported.forEach(function (m) {
        MEMOS.unshift({
          id: 'memo-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
          author: m.author || '가져온 메모',
          title: m.title || '',
          content: m.content || '',
          tags: normalizeTags(m.tags),
          createdAt: m.createdAt || new Date().toISOString()
        });
      });
      cacheMemosLocally();
      renderMemoForm();
      renderMemoList();
      buildMemoFilter();
      syncMemosToCloud();
      showToast('메모를 가져와 클라우드에 공유했습니다.', 'success');
    } catch (err) {
      showToast('메모 파일 형식이 올바르지 않습니다.', 'error');
    }
  };
  reader.readAsText(file);
}

function bindExportImport() {
  const exportBtn = document.getElementById('exportMemosBtn');
  const importBtn = document.getElementById('importMemosBtn');
  const importFile = document.getElementById('importMemosFile');
  if (exportBtn) exportBtn.addEventListener('click', exportMemos);
  if (importBtn && importFile) {
    importBtn.addEventListener('click', function () { importFile.click(); });
    importFile.addEventListener('change', function () {
      importMemos(this.files[0]);
      this.value = '';
    });
  }
}

/* ---- Map ---- */
function initMap(d) {
  const mapEl = document.getElementById('map');
  const sidebarEl = document.getElementById('daySidebar');
  if (!mapEl || !sidebarEl) return;
  const c = d.coords;
  const routePoints = d.route.map(k => c[k]).filter(Boolean);

  const map = L.map('map', { scrollWheelZoom: false }).setView([47.5, 14.5], 6);
  window._mapInstance = map;
  L.control.zoom({ position: 'topright' }).addTo(map);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);

  // Polyline route
  L.polyline(routePoints, { color: '#1a5f7a', weight: 3, opacity: 0.7, dashArray: '8,6' }).addTo(map);

  // Colored segments per phase
  const phaseColors = { AT: '#3498db', CZ: '#9b59b6', IT: '#2ecc71', HU: '#e74c3c' };
  for (let i = 0; i < routePoints.length - 1; i++) {
    // Determine country for this segment from days
    const dayIdx = i < d.days.length ? i : d.days.length - 1;
    const country = d.days[dayIdx] ? d.days[dayIdx].country : 'AT';
    L.polyline([routePoints[i], routePoints[i + 1]], { color: phaseColors[country], weight: 3, opacity: 0.9 }).addTo(map);
  }

  // Markers
  const cityNames = d.route;
  for (let i = 0; i < routePoints.length; i++) {
    const name = cityNames[i];
    const isEndpoint = (i === 0 || i === routePoints.length - 1);
    const color = isEndpoint ? '#e74c3c' : '#1a5f7a';
    const icon = L.divIcon({
      className: '',
      html: '<div style="width:28px;height:28px;border-radius:50%;background:' + color + ';color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.3)">' + (i + 1) + '</div>',
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });
    L.marker(routePoints[i], { icon: icon }).addTo(map).bindPopup(
      '<b style="font-size:14px;color:#1a5f7a">' + name + '</b>'
    );
  }

  map.fitBounds(L.latLngBounds(routePoints).pad(0.1));

  // Day sidebar
  const sidebarHtml = d.days.map(day => {
    return '<div class="day-card" data-day="' + day.day + '">' +
      '<div class="day-num">Day ' + day.day + ' · ' + day.date + ' (' + day.weekday + ')</div>' +
      '<div class="day-route">' + day.from + ' → ' + day.to + '</div>' +
      '<div class="day-km">' + (day.km !== '0' ? '~' + day.km + 'km' : '관광') + '</div>' +
      '</div>';
  }).join('');
  document.getElementById('daySidebar').innerHTML = sidebarHtml;

  // Day card click → zoom
  const dayCards = document.querySelectorAll('.day-card');
  dayCards.forEach(card => {
    card.addEventListener('click', function () {
      const dayNum = parseInt(this.getAttribute('data-day'));
      const dayData = d.days[dayNum - 1];
      if (dayData) {
        const toKey = dayData.to;
        const coord = c[toKey];
        if (coord) {
          map.setView(coord, 10, { animate: true });
          dayCards.forEach(x => x.classList.remove('active'));
          this.classList.add('active');
        }
      }
    });
  });

  // Enable scroll zoom on click
  map.on('click', function () {
    map.scrollWheelZoom.enable();
  });
  map.on('mouseout', function () {
    map.scrollWheelZoom.disable();
  });
}

/* ---- Budget ---- */
function buildBudget(d) {
  const container = document.getElementById('budgetContent');
  if (!container) return;
  const b = d.budget;
  let total = 0;
  let confirmedTotal = 0;

  let html = '<p style="margin-bottom:16px;color:var(--text-secondary);font-size:14px;">';
  html += '항목별 금액을 직접 수정하면 총합이 실시간으로 갱신됩니다. ';
  html += '<b style="color:var(--primary);">확정</b>된 항목은 녹색, <b style="color:var(--amber);">추정</b> 항목은 주황색으로 표시.';
  html += '</p>';

  html += '<table class="budget-table"><thead><tr>';
  html += '<th>항목</th><th>금액 (원)</th><th>상태</th><th>비고</th>';
  html += '</tr></thead><tbody>';

  b.categories.forEach(function (cat) {
    total += cat.amount;
    if (cat.confirmed) confirmedTotal += cat.amount;

    const statusBadge = cat.confirmed
      ? '<span class="budget-status confirmed">확정</span>'
      : '<span class="budget-status estimated">추정</span>';

    html += '<tr class="budget-row' + (cat.confirmed ? ' is-confirmed' : '') + '">';
    html += '<td class="budget-name"><span class="budget-icon">' + cat.icon + '</span> ' + cat.name + '</td>';
    html += '<td class="budget-amount"><input type="number" class="budget-input" data-id="' + cat.id + '" value="' + cat.amount + '" min="0" step="10000" style="text-align:right;"></td>';
    html += '<td class="budget-status-cell">' + statusBadge + '</td>';
    html += '<td class="budget-note">' + cat.note + '</td>';
    html += '</tr>';
  });

  html += '</tbody><tfoot>';
  html += '<tr class="budget-subtotal"><td colspan="1">확정 합계</td><td id="budgetConfirmed" style="text-align:right;font-weight:700;color:var(--it);">' + confirmedTotal.toLocaleString() + '</td><td colspan="2"></td></tr>';
  html += '<tr class="budget-total"><td colspan="1">총 예산</td><td id="budgetTotal" style="text-align:right;font-weight:800;font-size:18px;color:var(--primary);">' + total.toLocaleString() + '</td><td colspan="2"></td></tr>';
  html += '</tfoot></table>';

  html += '<div class="budget-summary" id="budgetSummary"></div>';

  container.innerHTML = html;

  // Live total calculation
  function updateTotal() {
    let sum = 0;
    let conf = 0;
    b.categories.forEach(function (cat) {
      const input = document.querySelector('.budget-input[data-id="' + cat.id + '"]');
      if (input) {
        const val = parseInt(input.value) || 0;
        sum += val;
        if (cat.confirmed) conf += val;
      }
    });
    document.getElementById('budgetTotal').textContent = sum.toLocaleString();
    document.getElementById('budgetConfirmed').textContent = conf.toLocaleString();

    const perPerson = Math.round(sum / 5);
    const perDay = Math.round(sum / 21);
    document.getElementById('budgetSummary').innerHTML =
      '<div class="budget-summary-grid">' +
      '<div class="budget-summary-item"><span class="bs-num">₩' + sum.toLocaleString() + '</span><span class="bs-label">총 예산</span></div>' +
      '<div class="budget-summary-item"><span class="bs-num">₩' + perPerson.toLocaleString() + '</span><span class="bs-label">인당 (5인)</span></div>' +
      '<div class="budget-summary-item"><span class="bs-num">₩' + perDay.toLocaleString() + '</span><span class="bs-label">일평균 (21일)</span></div>' +
      '<div class="budget-summary-item"><span class="bs-num">₩' + conf.toLocaleString() + '</span><span class="bs-label">확정 합계</span></div>' +
      '</div>';
  }

  document.querySelectorAll('.budget-input').forEach(function (input) {
    input.addEventListener('input', updateTotal);
  });

  updateTotal();
}

/* ---- Edit Mode ---- */
function toggleEditMode() {
  EDIT_MODE = !EDIT_MODE;
  const btn = document.getElementById('editToggleBtn');

  if (EDIT_MODE) {
    // Enter edit mode: collect current inputs first (budget may have been changed)
    collectBudgetChanges();
    btn.textContent = '💾 변경사항 저장';
    btn.classList.add('editing');
    rebuildAll();
    showToast('편집 모드 ON — 일정을 직접 수정하세요', 'info');
  } else {
    // Exit edit mode: save
    collectDayChanges();
    collectBudgetChanges();
    if (saveData(TRIP_DATA)) {
      btn.textContent = '✏ 편집 모드';
      btn.classList.remove('editing');
      rebuildAll();
      showToast('저장 완료! 새로고침해도 유지됩니다', 'success');
    } else {
      showToast('저장 실패 — 브라우저 저장공간 확인 필요', 'error');
    }
  }
}

function collectDayChanges() {
  if (!TRIP_DATA || !TRIP_DATA.days) return;
  document.querySelectorAll('.edit-date').forEach(function (inp) {
    const idx = parseInt(inp.dataset.idx);
    if (TRIP_DATA.days[idx]) TRIP_DATA.days[idx].date = inp.value;
  });
  document.querySelectorAll('.edit-weekday').forEach(function (inp) {
    const idx = parseInt(inp.dataset.idx);
    if (TRIP_DATA.days[idx]) TRIP_DATA.days[idx].weekday = inp.value;
  });
  document.querySelectorAll('.edit-from').forEach(function (inp) {
    const idx = parseInt(inp.dataset.idx);
    if (TRIP_DATA.days[idx]) TRIP_DATA.days[idx].from = inp.value;
  });
  document.querySelectorAll('.edit-to').forEach(function (inp) {
    const idx = parseInt(inp.dataset.idx);
    if (TRIP_DATA.days[idx]) TRIP_DATA.days[idx].to = inp.value;
  });
  document.querySelectorAll('.edit-km').forEach(function (inp) {
    const idx = parseInt(inp.dataset.idx);
    if (TRIP_DATA.days[idx]) TRIP_DATA.days[idx].km = inp.value;
  });
  document.querySelectorAll('.edit-nights').forEach(function (inp) {
    const idx = parseInt(inp.dataset.idx);
    if (TRIP_DATA.days[idx]) TRIP_DATA.days[idx].nights = inp.value;
  });
  document.querySelectorAll('.edit-country').forEach(function (sel) {
    const idx = parseInt(sel.dataset.idx);
    if (TRIP_DATA.days[idx]) TRIP_DATA.days[idx].country = sel.value;
  });
  document.querySelectorAll('.edit-note').forEach(function (inp) {
    const idx = parseInt(inp.dataset.idx);
    if (TRIP_DATA.days[idx]) TRIP_DATA.days[idx].note = inp.value;
  });
}

function collectBudgetChanges() {
  if (!TRIP_DATA || !TRIP_DATA.budget) return;
  TRIP_DATA.budget.categories.forEach(function (cat) {
    const input = document.querySelector('.budget-input[data-id="' + cat.id + '"]');
    if (input) cat.amount = parseInt(input.value) || 0;
  });
}

function resetAll() {
  if (!confirm('모든 수정사항을 초기화하고 원본 데이터로 되돌릴까요?')) return;
  resetData();
  TRIP_DATA = null;
  EDIT_MODE = false;
  const btn = document.getElementById('editToggleBtn');
  if (btn) { btn.textContent = '✏ 편집 모드'; btn.classList.remove('editing'); }
  location.reload();
}

/* ---- Rebuild (after edit) ---- */
function rebuildAll() {
  if (!TRIP_DATA) return;
  buildTimeline(TRIP_DATA);
  buildScheduleTable(TRIP_DATA);
  buildBudget(TRIP_DATA);
  buildWarnings(TRIP_DATA);
  // Re-init map with updated data
  if (window._mapInstance) {
    window._mapInstance.remove();
    window._mapInstance = null;
  }
  initMap(TRIP_DATA);
}

/* ---- Init ---- */
document.addEventListener('DOMContentLoaded', async function () {
  TRIP_DATA = await loadData();
  buildHero(TRIP_DATA);
  buildFlights(TRIP_DATA);
  buildPhases(TRIP_DATA);
  buildTimeline(TRIP_DATA);
  buildScheduleTable(TRIP_DATA);
  buildRental(TRIP_DATA);
  buildAccommodations(TRIP_DATA);
  buildBudget(TRIP_DATA);
  buildWarnings(TRIP_DATA);
  buildTips(TRIP_DATA);
  buildSavedLinks(TRIP_DATA);
  buildBlogReviews(TRIP_DATA);
  buildSavedLinksFilter(TRIP_DATA);
  buildResearchNotes(TRIP_DATA);
  initMemoPad(TRIP_DATA);
  initMap(TRIP_DATA);

  // Edit button listeners
  const editBtn = document.getElementById('editToggleBtn');
  if (editBtn) editBtn.addEventListener('click', toggleEditMode);
  const resetBtn = document.getElementById('resetBtn');
  if (resetBtn) resetBtn.addEventListener('click', resetAll);
});
