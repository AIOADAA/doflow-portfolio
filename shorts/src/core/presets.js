/**
 * Industry Presets (4 categories) & Local Sample Slide Specifications
 * Zero external image dependencies — sample slides render locally via Canvas.
 */

export const PRESETS = {
  cafe: {
    id: "cafe",
    label: "카페·디저트",
    videoAccent: "#0F5C48",
    badgeText: "CAFE & DESSERT",
    defaults: {
      storeName: "온기 로스터리 카페",
      mainMenu: "수제 크루아상 · 시그니처 바닐라 라떼",
      benefit: "첫 방문 아메리카노 1+1 증정",
      locationHours: "광주 동구 동명로 24 · 매일 09:00–21:00",
      cutSeconds: 2,
    },
    cutCaptions: [
      "매일 아침 직접 굽는 고소한 향기",
      "원두 본연의 풍미를 살린 한 잔",
      "잠시 쉬어가기 좋은 따뜻한 공간",
      "오늘 첫 방문 고객님께 드리는 혜택",
      "포장·매장 이용 모두 편하게 즐기세요",
      "가까운 동네에서 만나는 작은 여유",
    ],
    sampleSlides: [
      { title: "시그니처 바닐라 라떼", sub: "직접 내린 에스프레소와 수제 바닐라빈 시럽", bgA: "#2E231C", bgB: "#5C4030", ring: "#D6A87C" },
      { title: "매일 아침 갓 구운 크루아상", sub: "프랑스산 버터의 바삭한 결을 그대로", bgA: "#3D2B1F", bgB: "#7C5233", ring: "#E9C496" },
      { title: "햇살이 머무는 동네 로스터리", sub: "혼자 와도 편안한 우드톤 창가 좌석", bgA: "#1F2E28", bgB: "#365448", ring: "#A7D3C1" },
      { title: "첫 방문 아메리카노 1+1", sub: "카운터에서 이 영상을 보여주시면 즉시 적용", bgA: "#1A2226", bgB: "#2E4047", ring: "#E5C185" },
    ],
    tags: ["동네카페", "카페추천", "디저트맛집", "커피맛집", "신상카페", "수제디저트", "카페투어"],
  },
  restaurant: {
    id: "restaurant",
    label: "음식점·배달",
    videoAccent: "#9E3B1E",
    badgeText: "FOOD & KITCHEN",
    defaults: {
      storeName: "담백한 한상 국밥",
      mainMenu: "24시간 사골 순대국밥 · 직화 수육",
      benefit: "포장 주문 시 2,000원 즉시 할인",
      locationHours: "서울 마포구 연남로 18 · 10:30–22:00",
      cutSeconds: 2,
    },
    cutCaptions: [
      "정성껏 우려낸 깊고 깔끔한 한 그릇",
      "신선한 재료로 매일 아침 준비합니다",
      "혼밥부터 가족 외식까지 든든한 한 끼",
      "지금 포장·방문 고객님께 드리는 혜택",
      "배달·포장 모두 빠르게 준비해 드립니다",
      "오늘 점심·저녁 메뉴 고민 끝",
    ],
    sampleSlides: [
      { title: "24시간 진하게 우린 사골 육수", sub: "잡내 없이 깔끔하고 깊은 국물 맛", bgA: "#331D17", bgB: "#6B3423", ring: "#E8B184" },
      { title: "부드러운 직화 수육 한 접시", sub: "주문 즉시 썰어내는 촉촉한 식감", bgA: "#2E2118", bgB: "#5E3D27", ring: "#E3C29B" },
      { title: "정갈한 반찬과 따뜻한 상차림", sub: "매일 직접 담그는 겉절이와 깍두기", bgA: "#232B20", bgB: "#3E4F37", ring: "#BFD4A9" },
      { title: "포장 주문 2,000원 즉시 할인", sub: "전화 예약 후 방문하시면 기다림 없이 픽업", bgA: "#261A18", bgB: "#4A2A24", ring: "#F0B98C" },
    ],
    tags: ["동네맛집", "맛집추천", "점심추천", "저녁메뉴", "포장할인", "배달맛집", "한식맛집"],
  },
  beauty: {
    id: "beauty",
    label: "뷰티·네일·헤어",
    videoAccent: "#7A3B54",
    badgeText: "BEAUTY STUDIO",
    defaults: {
      storeName: "결 뷰티 살롱",
      mainMenu: "1:1 맞춤 젤네일 · 손상 최소화 클리닉펌",
      benefit: "첫 예약 시 케어 업그레이드 무료",
      locationHours: "부산 해운대구 센텀로 41 · 10:00–20:00 (예약제)",
      cutSeconds: 2,
    },
    cutCaptions: [
      "나에게 꼭 맞는 깔끔한 1:1 맞춤 시술",
      "세심한 케어와 오래가는 완성도",
      "조용하고 쾌적한 프라이빗 공간",
      "첫 예약 고객님께 드리는 특별 혜택",
      "네이버·전화 예약으로 편하게 문의하세요",
      "기분 전환이 필요한 오늘, 바로 예약",
    ],
    sampleSlides: [
      { title: "자연스럽고 깔끔한 시그니처 컬러", sub: "피부 톤에 맞춰 1:1로 조색하는 맞춤 케어", bgA: "#2D1E25", bgB: "#5C3A49", ring: "#E6C1CE" },
      { title: "꼼꼼한 큐티클·영양 케어", sub: "자극을 줄인 저자극 정품 제품만 사용", bgA: "#2A2429", bgB: "#4E424D", ring: "#D9CAD8" },
      { title: "1인 예약제 프라이빗 스튜디오", sub: "기다림 없이 편안하게 쉬어가는 시술 시간", bgA: "#262320", bgB: "#4A433C", ring: "#DECDBB" },
      { title: "첫 예약 케어 업그레이드 무료", sub: "이번 주 예약 고객님 선착순 적용", bgA: "#241B21", bgB: "#472E3E", ring: "#ECC8D5" },
    ],
    tags: ["네일샵추천", "헤어살롱", "뷰티샵", "1인샵", "예약제샵", "기분전환", "동네뷰티"],
  },
  local: {
    id: "local",
    label: "공방·헬스·동네매장",
    videoAccent: "#1D4E68",
    badgeText: "LOCAL STUDIO",
    defaults: {
      storeName: "바른 움직임 필라테스·공방",
      mainMenu: "소그룹 체형 교정 · 주말 원데이 클래스",
      benefit: "1회 체험 수업 50% 할인 이벤트",
      locationHours: "대전 서구 둔산로 55 · 평일 07:00–22:00",
      cutSeconds: 2,
    },
    cutCaptions: [
      "초보자도 부담 없이 시작하는 맞춤 안내",
      "작은 디테일까지 꼼꼼하게 챙기는 공간",
      "꾸준히 오고 싶어지는 쾌적한 동네 매장",
      "이번 달 신규 방문 고객님 체험 혜택",
      "주차·예약 문의 편하게 연락 주세요",
      "가까운 곳에서 시작하는 건강한 변화",
    ],
    sampleSlides: [
      { title: "초보자 맞춤 1:1 · 소그룹 안내", sub: "처음 오셔도 차근차근 함께 시작합니다", bgA: "#1A2830", bgB: "#2D4B5C", ring: "#A7CDE0" },
      { title: "쾌적하고 정돈된 전용 공간", sub: "매일 청결하게 관리하는 장비와 작업대", bgA: "#202A29", bgB: "#354A48", ring: "#B1D1CD" },
      { title: "평일 저녁 · 주말 원데이 클래스", sub: "퇴근 후나 주말에도 부담 없는 일정", bgA: "#24242C", bgB: "#3D3E4E", ring: "#C4C6DB" },
      { title: "1회 체험 50% 할인 진행 중", sub: "문자 또는 전화로 간편하게 일정 예약", bgA: "#18242B", bgB: "#29414F", ring: "#9DC6DC" },
    ],
    tags: ["원데이클래스", "동네공방", "동네헬스", "체형교정", "체험할인", "주말취미", "동네매장"],
  },
};

export const PRESET_LIST = Object.values(PRESETS);

export function getPreset(id) {
  return PRESETS[id] || PRESETS.cafe;
}
