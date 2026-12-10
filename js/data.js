/* ==========================================================================
   Hotel La Catena — Structured Content & Bilingual Data (KR / EN)
   All image paths use relative ./images/ paths for GitHub Pages compatibility.
   ========================================================================== */

const HOTEL_DATA = {
  images: {
    lobby: './images/Lobby.webp',
    logo: './images/Logo.webp',
    diningMain: './images/R.webp',
    steak: './images/R-steak.webp',
    lobster: './images/R-lobster.webp',
    breakfast: './images/R-breakfast.webp'
  },

  i18n: {
    ko: {
      a11y: { skip: '본문으로 바로가기' },
      nav: {
        home: 'Home',
        rooms: 'Rooms & Suites',
        dining: 'Dining',
        people: 'Our People',
        mystay: 'My Stay',
        reserve: '객실 예약'
      },
      footer: {
        location: '미국 뉴욕 맨해튼 미드타운 · 5성급 럭셔리 호텔',
        specs: '1920년대 건립 · American Art Deco / Neo-Deco · 지상 18층 · 총 200실',
        sitemap: '둘러보기',
        noticeTitle: '가상 세계관 및 개인정보 안내',
        fictionalNotice: 'Hotel La Catena는 캐릭터 롤플레잉 세계관의 부속 콘텐츠로 제작된 가상의 호텔입니다. 실제 숙박 예약, 결제 및 회원 가입 기능은 제공하지 않습니다.',
        privacyNotice: '입력하신 투숙객 페르소나 및 예약 정보는 오직 현재 사용 중인 브라우저(localStorage)에만 저장되며 제작자나 외부 서버로 전송되지 않습니다. 브라우저 데이터 삭제 또는 기기 변경 시 기록이 초기화될 수 있습니다. (호스팅 서비스 자체의 접속 로그는 본 사이트의 예약 정보 처리와 무관합니다.)',
        localOnly: '백엔드 미사용 · 브라우저 로컬 저장 전용'
      },
      hero: {
        season: '2026 Christmas Season · Invitation',
        title: 'A Timeless Winter at Hotel La Catena',
        desc: '1920년대 맨해튼의 아르데코 유산과 현대적 호스피탈리티가 만나는 곳. 2026년 크리스마스 시즌, 초청된 투숙객만을 위한 프라이빗한 휴식과 미식을 경험하세요.',
        ctaRooms: '객실 둘러보기',
        ctaReserve: '초청 투숙 예약',
        quickCheckin: '체크인',
        quickCheckout: '체크아웃',
        quickRoom: '객실 유형',
        quickGo: '예약 진행',
        quickDates: '체크인 · 체크아웃'
      },
      welcome: {
        eyebrow: 'Welcome to La Catena',
        title: '한 세기의 건축, 현대의 품격으로',
        p1: '1920년대 저명한 건축가 E. 콘티(E. Conti)가 설계한 Hotel La Catena는 맨해튼 미드타운에서 아메리칸 아르데코의 유산을 지켜왔습니다.',
        p2: '억제제 제약 사업과 최상위 호스피탈리티를 함께 이끄는 라 카테나 그룹의 철학 아래, 투숙객의 형질과 프라이버시를 세심하게 배려하는 네오 데코(Neo-Deco) 리모델링을 완성했습니다.',
        fact1Num: '1920s',
        fact1Label: 'E. Conti 건축',
        fact2Num: '18F',
        fact2Label: '미드타운 맨해튼',
        fact3Num: '200',
        fact3Label: '네오 데코 객실'
      },
      homeRooms: {
        eyebrow: 'Rooms & Suites',
        title: '고요한 질서 속의 프라이빗 객실',
        desc: '깊은 페트롤 블루와 월넛, 황동 디테일이 어우러진 객실과 최상층 스위트를 만나보세요.',
        cta: '전체 객실 보기'
      },
      diningHome: {
        eyebrow: 'Dining & Gastronomy',
        title: 'Restaurant Petit Table & Christmas Course',
        desc: '제철 식재료와 프렌치·뉴욕 컨템포러리 감각이 어우러진 다이닝. 2026년 크리스마스 시즌 스페셜 코스를 즐겨보세요.',
        cta: '다이닝 & 예약',
        capMain: 'Restaurant Petit Table',
        capSteak: '크리스마스 메인 · 프라임 스테이크',
        capLobster: '버터 포치드 랍스터',
        capBreakfast: '모닝 브렉퍼스트'
      },
      expHome: {
        eyebrow: 'Hotel Experiences',
        title: '머무는 모든 시간을 채우는 공간',
        desc: '지하의 은밀한 바와 재즈 클럽부터 12층 공중정원의 야경까지. 각 카드를 클릭하면 상세 운영 정보를 확인할 수 있습니다.',
        modalHours: '운영 시간',
        modalClose: '닫기'
      },
      peopleHome: {
        eyebrow: 'Our People',
        title: '호텔 라 카테나를 이끄는 사람들',
        desc: '그룹의 경영진과 호텔의 질서를 지키는 핵심 인물들입니다.',
        cta: '전체 인물 보기',
        moreOpen: '상세 프로필 보기',
        moreClose: '접기',
        labels: {
          trait: '성별 / 형질',
          age: '나이',
          appearance: '외형',
          personality: '성격'
        }
      },
      roomsPage: {
        eyebrow: 'Rooms & Suites',
        title: '객실 및 스위트',
        desc: '다섯 가지 네오 데코 객실 유형을 비교하고, 2026 크리스마스 초청 투숙을 예약하세요.',
        filterAll: '전체 객실',
        filterRooms: '객실',
        filterSuites: '스위트',
        area: '면적',
        guests: '최대 인원',
        bed: '침대',
        view: '전망',
        viewDetail: '상세 보기',
        reserveNow: '예약하기',
        backToList: '← 전체 객실 목록',
        floorplanTitle: '객실 평면도',
        floorplanDesc: '가구 배치와 공간 구성을 한눈에 확인하세요. 클릭하면 고해상도로 확대됩니다.',
        floorplanZoom: '평면도 크게 보기',
        amenitiesTitle: '구비 어메니티',
        furnitureTitle: '침대 및 공간 구성',
        servicesTitle: '제공 서비스',
        viewAllPhotos: '사진 확대',
        stickyTitle: '초청 투숙 예약',
        stickyRate: 'Complimentary',
        stickySub: '2026 크리스마스 초청 투숙',
        stickyBtn: '이 객실로 예약 진행'
      },
      diningPage: {
        eyebrow: 'Dining & Bars',
        title: '미식과 밤의 여운',
        desc: '레스토랑 쁘띠 따블, 지하 1층 바 일 디치아노베, 그리고 24시간 인룸 다이닝을 만나보세요.',
        promoBadge: '2026 Christmas Season Special',
        courseTitle: '크리스마스 시즌 디너 코스',
        courseSub: '쁘띠 따블 셰프가 12월 한정으로 선보이는 4코스 페어링 디너입니다.',
        tabMenu: '크리스마스 코스 메뉴',
        tabHours: '시설별 운영 시간',
        tabReserve: '가상 테이블 예약',
        reserveNotice: '본 예약은 롤플레잉용 가상 예약이며, 입력하신 정보는 현재 브라우저에만 저장됩니다.',
        venue: '이용 시설',
        date: '예약 날짜',
        time: '예약 시간',
        party: '인원',
        guestName: '예약자명 (캐릭터명)',
        request: '좌석 요청 및 특이사항 (선택)',
        submit: '다이닝 예약 확정',
        confirmed: '다이닝 예약이 저장되었습니다. My Stay에서 확인할 수 있습니다.'
      },
      peoplePage: {
        eyebrow: 'Our People',
        title: '경영진 및 주요 인물',
        desc: '라 카테나 그룹과 호텔 라 카테나를 이끄는 인물들을 소개합니다. 각 카드를 펼쳐 외형과 성격을 확인해 보세요.'
      },
      booking: {
        eyebrow: 'Complimentary Christmas Stay',
        title: '객실 초청 예약',
        steps: ['투숙 일정', '투숙객 등록', '예약 확인', '예약 완료'],
        step1Title: '투숙 일정 및 객실 선택',
        checkin: '체크인',
        checkout: '체크아웃',
        roomType: '객실 유형',
        guests: '투숙 인원',
        nights: '총 숙박 일수',
        rateLabel: '객실 요금',
        rateValue: 'Complimentary (초청 투숙)',
        step2Title: '투숙객 페르소나 등록',
        fictionalWarning: '안내: 이곳에 작성하는 정보는 롤플레잉용 가상 캐릭터 정보입니다. 실제 성명, 연락처, 주소 등 개인정보를 입력하지 마세요.',
        name: '이름 (캐릭터명)',
        age: '나이',
        gender: '성별',
        trait: '형질',
        pheromone: '페로몬',
        occupation: '직업',
        appearance: '외형',
        purpose: '방문 목적',
        purposeCustom: '직접 입력 (선택)',
        notes: '기타 배경 및 특이사항',
        next: '다음 단계',
        prev: '이전',
        step3Title: '예약 정보 최종 확인',
        editBtn: '정보 수정',
        confirmBtn: '예약 확정하기',
        step4Title: '예약이 완료되었습니다',
        step4Desc: 'Hotel La Catena의 크리스마스 초청 투숙객으로 등록되었습니다. 디지털 키 카드와 RP용 투숙객 프로필을 바로 활용해 보세요.',
        resNo: '예약 번호',
        roomNo: '배정 객실',
        keycardTitle: '디지털 객실 키 카드',
        downloadCard: '키 카드 PNG 저장',
        rpTitle: 'RP용 투숙객 프로필 (Markdown)',
        copyRp: '프로필 복사',
        goMystay: 'My Stay 이동',
        goPeople: 'Our People 보기',
        errDate: '체크아웃 날짜는 체크인 날짜보다 이후여야 합니다.',
        errName: '투숙객 이름(캐릭터명)을 입력해 주세요.',
        errGuests: '선택하신 객실의 최대 수용 인원을 초과했습니다.',
        copied: 'RP용 투숙객 프로필이 클립보드에 복사되었습니다.',
        calSelectCheckout: '체크아웃 날짜를 선택하세요',
        calHint: '달력에서 체크인 날짜와 체크아웃 날짜를 순서대로 클릭하세요.',
        calApply: '일정 적용'
      },
      mystay: {
        eyebrow: 'Digital Concierge · My Stay',
        title: '나의 투숙 관리',
        desc: '브라우저에 저장된 가상 객실 예약, 디지털 키 카드, 다이닝 일정과 RP 프로필을 한곳에서 관리하세요.',
        emptyTitle: '예약된 객실이 없습니다',
        emptyDesc: '객실을 둘러보고 크리스마스 초청 투숙을 예약하면 디지털 키 카드와 RP 프로필이 즉시 발급됩니다.',
        browseRooms: '객실 둘러보기',
        startReserve: '예약 시작하기',
        welcomeGuest: '님의 투숙 패스',
        roomInfo: '객실 예약 정보',
        diningInfo: '다이닝 예약',
        noDining: '예약된 다이닝 일정이 없습니다.',
        goDining: '다이닝 예약하기',
        editStay: '예약 수정',
        cancelRoom: '객실 취소',
        cancelDining: '다이닝 취소',
        resetAll: '전체 초기화',
        confirmCancelRoom: '객실 예약을 취소하시겠습니까?',
        confirmReset: '브라우저에 저장된 모든 투숙 및 다이닝 정보를 초기화하시겠습니까?'
      },
      purposes: ['크리스마스 초청 휴양', '비즈니스 및 사교', '연말 만찬 참석', '비밀 회동', '장기 체류'],
      traits: ['Alpha', 'Beta', 'Omega', '기타']
    },

    en: {
      a11y: { skip: 'Skip to main content' },
      nav: {
        home: 'Home',
        rooms: 'Rooms & Suites',
        dining: 'Dining',
        people: 'Our People',
        mystay: 'My Stay',
        reserve: 'Reserve'
      },
      footer: {
        location: 'Midtown Manhattan, New York, USA · 5-Star Luxury Hotel',
        specs: 'Est. 1920s · American Art Deco / Neo-Deco · 18 Floors · 200 Rooms',
        sitemap: 'Explore',
        noticeTitle: 'Fictional & Privacy Notice',
        fictionalNotice: 'Hotel La Catena is a fictional hotel created as companion content for a character role-playing world. No real bookings, payments, or account registrations are processed.',
        privacyNotice: 'All guest persona and reservation data is stored exclusively in your browser (localStorage) and is never transmitted to the creator or external servers. Clearing browser storage or switching devices will remove your saved stay. (Hosting access logs are separate from this site’s local data.)',
        localOnly: 'No Backend · Browser Local Storage Only'
      },
      hero: {
        season: '2026 Christmas Season · Invitation',
        title: 'A Timeless Winter at Hotel La Catena',
        desc: 'Where 1920s Manhattan Art Deco heritage meets contemporary hospitality. This Christmas season, enjoy a complimentary private stay crafted exclusively for our invited guests.',
        ctaRooms: 'Explore Rooms',
        ctaReserve: 'Reserve Stay',
        quickCheckin: 'Check-In',
        quickCheckout: 'Check-Out',
        quickRoom: 'Room Category',
        quickGo: 'Continue',
        quickDates: 'Check-In · Check-Out'
      },
      welcome: {
        eyebrow: 'Welcome to La Catena',
        title: 'A Century of Architecture, Reimagined',
        p1: 'Designed in the 1920s by acclaimed architect E. Conti, Hotel La Catena has long defined American Art Deco elegance in Midtown Manhattan.',
        p2: 'United under the La Catena Group—spanning precision suppressant pharmaceuticals and haute hospitality—the hotel’s Neo-Deco restoration prioritizes modern discretion and comfort.',
        fact1Num: '1920s',
        fact1Label: 'Built by E. Conti',
        fact2Num: '18F',
        fact2Label: 'Midtown Manhattan',
        fact3Num: '200',
        fact3Label: 'Neo-Deco Rooms'
      },
      homeRooms: {
        eyebrow: 'Rooms & Suites',
        title: 'Private Sanctuaries in Geometric Calm',
        desc: 'Discover five Neo-Deco room categories uniting deep petrol blue, warm walnut, and brushed brass.',
        cta: 'View All Rooms'
      },
      diningHome: {
        eyebrow: 'Dining & Gastronomy',
        title: 'Restaurant Petit Table & Christmas Course',
        desc: 'Seasonal ingredients meet French technique and contemporary New York dining. Experience our limited 2026 Christmas dinner course.',
        cta: 'Dining & Reserve',
        capMain: 'Restaurant Petit Table',
        capSteak: 'Christmas Main · Prime Steak',
        capLobster: 'Butter-Poached Lobster',
        capBreakfast: 'Morning Breakfast'
      },
      expHome: {
        eyebrow: 'Hotel Experiences',
        title: 'Spaces Crafted for Every Hour',
        desc: 'From subterranean cocktails and late-night jazz to our 12th-floor winter conservatory. Click any card for details and hours.',
        modalHours: 'Hours',
        modalClose: 'Close'
      },
      peopleHome: {
        eyebrow: 'Our People',
        title: 'The Stewards of La Catena',
        desc: 'Meet the leadership and key personnel who uphold the traditions of Hotel La Catena.',
        cta: 'View All People',
        moreOpen: 'View Full Profile',
        moreClose: 'Hide Profile',
        labels: {
          trait: 'Gender / Trait',
          age: 'Age',
          appearance: 'Appearance',
          personality: 'Personality'
        }
      },
      roomsPage: {
        eyebrow: 'Rooms & Suites',
        title: 'Accommodations',
        desc: 'Compare five distinct Neo-Deco room categories and reserve your complimentary 2026 Christmas stay.',
        filterAll: 'All Rooms',
        filterRooms: 'Rooms',
        filterSuites: 'Suites',
        area: 'Area',
        guests: 'Guests',
        bed: 'Bed',
        view: 'View',
        viewDetail: 'Details',
        reserveNow: 'Reserve',
        backToList: '← All Rooms',
        floorplanTitle: 'Architectural Floor Plan',
        floorplanDesc: 'Review the spatial layout and furniture placement. Click to enlarge.',
        floorplanZoom: 'Enlarge Plan',
        amenitiesTitle: 'Room Amenities',
        furnitureTitle: 'Bed & Spatial Layout',
        servicesTitle: 'Guest Services',
        viewAllPhotos: 'Enlarge Photo',
        stickyTitle: 'Invitation Stay',
        stickyRate: 'Complimentary',
        stickySub: '2026 Christmas Season Guest Pass',
        stickyBtn: 'Reserve This Room'
      },
      diningPage: {
        eyebrow: 'Dining & Bars',
        title: 'Gastronomy & Midnight Spirits',
        desc: 'Explore Restaurant Petit Table, subterranean bar Il Diciannove, and 24-hour In-Room Dining.',
        promoBadge: '2026 Christmas Season Special',
        courseTitle: 'Christmas Season Dinner Course',
        courseSub: 'A limited four-course holiday dinner curated by the Petit Table culinary team.',
        tabMenu: 'Christmas Menu',
        tabHours: 'Hours & Locations',
        tabReserve: 'Table Reservation',
        reserveNotice: 'This is a fictional reservation for role-playing use. Your entries are stored only in your browser.',
        venue: 'Venue',
        date: 'Date',
        time: 'Time',
        party: 'Guests',
        guestName: 'Guest Name (Persona)',
        request: 'Seating Preference / Notes (Optional)',
        submit: 'Confirm Table Reservation',
        confirmed: 'Dining reservation saved. Review it anytime in My Stay.'
      },
      peoplePage: {
        eyebrow: 'Our People',
        title: 'Leadership & Key Personnel',
        desc: 'The executives and trusted stewards of La Catena Group and Hotel La Catena. Expand any portrait for full character details.'
      },
      booking: {
        eyebrow: 'Complimentary Christmas Stay',
        title: 'Reserve Your Stay',
        steps: ['Select Stay', 'Guest Info', 'Review', 'Confirmed'],
        step1Title: 'Select Your Stay & Room',
        checkin: 'Check-In',
        checkout: 'Check-Out',
        roomType: 'Room Category',
        guests: 'Guests',
        nights: 'Total Nights',
        rateLabel: 'Room Rate',
        rateValue: 'Complimentary (Invitation Stay)',
        step2Title: 'Guest Persona Registration',
        fictionalWarning: 'Notice: Please enter fictional character details for role-playing only. Do not enter real personal information.',
        name: 'Name (Character)',
        age: 'Age',
        gender: 'Gender',
        trait: 'Trait',
        pheromone: 'Pheromone',
        occupation: 'Occupation',
        appearance: 'Appearance',
        purpose: 'Purpose of Visit',
        purposeCustom: 'Custom Purpose (Optional)',
        notes: 'Background & Notes',
        next: 'Continue',
        prev: 'Back',
        step3Title: 'Review Your Reservation',
        editBtn: 'Edit Details',
        confirmBtn: 'Confirm Reservation',
        step4Title: 'Reservation Confirmed',
        step4Desc: 'Your complimentary Christmas stay at Hotel La Catena is confirmed. Download your digital key card and copy your RP profile below.',
        resNo: 'Confirmation No.',
        roomNo: 'Room No.',
        keycardTitle: 'Digital Room Key Card',
        downloadCard: 'Download PNG',
        rpTitle: 'RP Guest Profile (Markdown)',
        copyRp: 'Copy Profile',
        goMystay: 'Go to My Stay',
        goPeople: 'Meet Our People',
        errDate: 'Check-out date must be after check-in date.',
        errName: 'Please enter a guest (character) name.',
        errGuests: 'Guest count exceeds the maximum capacity for this room.',
        copied: 'RP Guest Profile copied to clipboard.',
        calSelectCheckout: 'Select check-out date',
        calHint: 'Click check-in and check-out dates on the calendar.',
        calApply: 'Apply Dates'
      },
      mystay: {
        eyebrow: 'Digital Concierge · My Stay',
        title: 'Manage Your Stay',
        desc: 'Access your browser-saved room pass, digital key card, dining booking, and RP persona profile.',
        emptyTitle: 'No Active Reservation',
        emptyDesc: 'Explore our Neo-Deco rooms and suites to reserve your complimentary Christmas stay and receive a digital key card.',
        browseRooms: 'Explore Rooms',
        startReserve: 'Start Reservation',
        welcomeGuest: '’s Resident Pass',
        roomInfo: 'Room Reservation',
        diningInfo: 'Dining Reservation',
        noDining: 'No dining reservations on file.',
        goDining: 'Reserve a Table',
        editStay: 'Edit Stay',
        cancelRoom: 'Cancel Room',
        cancelDining: 'Cancel Dining',
        resetAll: 'Reset All',
        confirmCancelRoom: 'Cancel your room reservation?',
        confirmReset: 'Clear all saved stay and dining data from this browser?'
      },
      purposes: ['Christmas Retreat', 'Business & Soirée', 'Holiday Gala Dinner', 'Private Meeting', 'Extended Stay'],
      traits: ['Alpha', 'Beta', 'Omega', 'Other']
    }
  },

  rooms: [
    {
      id: 'S',
      category: 'rooms',
      floorRange: [4, 7],
      area: '18 m²',
      maxGuests: 1,
      name: { ko: '싱글룸 (Single Room)', en: 'Single Room' },
      bed: { ko: '싱글 베드 1', en: '1 Single Bed' },
      view: { ko: '미드타운 시티 뷰', en: 'Midtown City View' },
      summary: {
        ko: '혼자만의 사적인 휴식에 최적화된 콤팩트 네오 데코 객실. 짙은 페트롤 블루 패널링과 따뜻한 간접 조명, 워크 데스크와 유리 샤워부스 욕실을 갖추었습니다.',
        en: 'An intimate Neo-Deco sanctuary for solo stays, framed in petrol blue paneling with a custom single bed, writing desk, and glass walk-in shower.'
      },
      furniture: {
        ko: ['커스텀 가죽 헤드보드 싱글 베드', '사이드 테이블 & 아르데코 램프', '컴팩트 워크 데스크 & 체어', '빌트인 워드로브', '워크인 유리 샤워부스 욕실'],
        en: ['Custom leather-headboard single bed', 'Bedside tables & Art Deco lamps', 'Compact writing desk & chair', 'Built-in wardrobe', 'Walk-in glass shower bathroom']
      },
      services: {
        ko: ['24시간 컨시어지 및 인룸 다이닝', '데일리 턴다운 서비스', '요청 시 라 카테나 억제제 케어 키트 제공'],
        en: ['24-hour Concierge & In-Room Dining', 'Daily turndown service', 'Complimentary La Catena suppressant care kit upon request']
      },
      photos: [
        { src: './images/S-front.webp', label: { ko: '침실 정면', en: 'Bedroom Front' } },
        { src: './images/S-side.webp', label: { ko: '침실 측면', en: 'Bedroom Angle' } },
        { src: './images/S-bath.webp', label: { ko: '욕실', en: 'Bathroom' } }
      ],
      floorplan: './images/S-fp.webp'
    },
    {
      id: 'SD',
      category: 'rooms',
      floorRange: [6, 10],
      area: '22 m²',
      maxGuests: 2,
      name: { ko: '스탠다드 더블 (Standard Double)', en: 'Standard Double' },
      bed: { ko: '퀸 / 더블 베드 1', en: '1 Queen / Double Bed' },
      view: { ko: '미드타운 애비뉴 뷰', en: 'Midtown Avenue View' },
      summary: {
        ko: '아르데코 선버스트 벽면 몰딩과 창가 벨벳 라운지 체어가 어우러진 더블룸. 여유로운 침실과 다크 그린 타일 욕실이 균형을 이룹니다.',
        en: 'Balanced proportions with Art Deco sunburst reliefs, a velvet lounge chair by the window, and a deep emerald tiled bath.'
      },
      furniture: {
        ko: ['아치형 헤드보드 더블 베드', '창가 벨벳 라운지 체어 & 사이드 테이블', '양측 나이트스탠드 & 글로브 램프', '워크 데스크 & 빌트인 옷장', '독립 샤워부스 욕실'],
        en: ['Arched-headboard double bed', 'Window velvet lounge chair & side table', 'Dual nightstands & globe lamps', 'Writing desk & built-in wardrobe', 'Walk-in shower bathroom']
      },
      services: {
        ko: ['24시간 컨시어지 및 인룸 다이닝', '데일리 턴다운 & 슈샤인 서비스', '실내 수영장 및 12층 공중정원 무료 이용'],
        en: ['24-hour Concierge & In-Room Dining', 'Daily turndown & shoeshine service', 'Complimentary Indoor Pool & 12F Sky Garden access']
      },
      photos: [
        { src: './images/SD-front.webp', label: { ko: '침실 정면', en: 'Bedroom Front' } },
        { src: './images/SD-side.webp', label: { ko: '침실 측면', en: 'Bedroom Angle' } },
        { src: './images/SD-bath.webp', label: { ko: '욕실', en: 'Bathroom' } }
      ],
      floorplan: './images/SD-fp.webp'
    },
    {
      id: 'DD',
      category: 'rooms',
      floorRange: [9, 13],
      area: '28 m²',
      maxGuests: 2,
      name: { ko: '디럭스 더블 (Deluxe Double)', en: 'Deluxe Double' },
      bed: { ko: '킹 베드 1', en: '1 King Bed' },
      view: { ko: '프라이빗 발코니 & 시티 뷰', en: 'Private Balcony & City View' },
      summary: {
        ko: '황동 샹들리에와 프라이빗 발코니, 자연광이 드는 독립형 욕조를 갖춘 디럭스 객실입니다.',
        en: 'Elevated with a tiered amber chandelier, private city-view balcony, and a freestanding soaking tub beside daylight windows.'
      },
      furniture: {
        ko: ['킹 사이즈 베드 & 벨벳 베드 벤치', '라운지 체어 & 티 테이블', '프라이빗 발코니 좌석', '독립형 욕조 및 워크인 샤워부스', '드레싱 워드로브 & 워크 데스크'],
        en: ['King bed & upholstered bed bench', 'Lounge chair & tea table', 'Private balcony seating', 'Freestanding soaking tub & walk-in shower', 'Dressing wardrobe & writing desk']
      },
      services: {
        ko: ['24시간 컨시어지 및 인룸 다이닝', '프리미엄 배스 솔트 & 아로마 어메니티', '레스토랑 쁘띠 따블 우선 예약 지원'],
        en: ['24-hour Concierge & In-Room Dining', 'Artisanal bath salts & botanical amenities', 'Priority reservations at Restaurant Petit Table']
      },
      photos: [
        { src: './images/DD-front.webp', label: { ko: '침실 정면', en: 'Bedroom Front' } },
        { src: './images/DD-side.webp', label: { ko: '침실 및 발코니', en: 'Bedroom & Balcony' } },
        { src: './images/DD-bath.webp', label: { ko: '욕실 및 욕조', en: 'Bathroom & Tub' } }
      ],
      floorplan: './images/DD-fp.webp'
    },
    {
      id: 'JS',
      category: 'suites',
      floorRange: [14, 16],
      area: '58 m²',
      maxGuests: 3,
      name: { ko: '주니어 스위트 (Junior Suite)', en: 'Junior Suite' },
      bed: { ko: '킹 베드 1 (엑스트라 베드 가능)', en: '1 King Bed (Extra bed available)' },
      view: { ko: '고층 맨해튼 파노라마 & 발코니', en: 'High-Floor Manhattan View & Balcony' },
      summary: {
        ko: '독립된 응접 라운지와 침실, 프라이빗 발코니, 조각 같은 프리스탠딩 욕조를 갖춘 스위트입니다.',
        en: 'A dedicated parlor lounge, separate king bedroom opening to a private balcony, and a sculptural soaking tub with angled walk-in shower.'
      },
      furniture: {
        ko: ['독립 라운지 (곡선 소파, 암체어 2, 대리석 테이블, 콘솔 데스크)', '킹 베드 & 베드 벤치, 드레스룸', '프라이빗 발코니 라운지', '조각형 욕조 & 사선 진입 샤워부스', '분리형 파우더 화장실'],
        en: ['Separate lounge (curved sofa, two armchairs, marble coffee table, console desk)', 'King bed, bed bench & dressing wardrobe', 'Private balcony lounge', 'Sculptural soaking tub & angled walk-in shower', 'Enclosed water closet']
      },
      services: {
        ko: ['전담 버틀러 & 24시간 인룸 다이닝', '웰컴 샴페인 & 시즌 초콜릿', '블루 노트 재즈 클럽 우선 좌석 배정'],
        en: ['Dedicated butler & 24-hour In-Room Dining', 'Welcome Champagne & seasonal confections', 'Priority seating at Blue Note Jazz Club']
      },
      photos: [
        { src: './images/jsuite-front.webp', label: { ko: '침실 정면', en: 'Bedroom Front' } },
        { src: './images/jsuite-side.webp', label: { ko: '침실 및 발코니', en: 'Bedroom & Balcony' } },
        { src: './images/jsuite-lounge.webp', label: { ko: '프라이빗 라운지', en: 'Private Lounge' } },
        { src: './images/jsuite-bath.webp', label: { ko: '스위트 욕실', en: 'Suite Bathroom' } }
      ],
      floorplan: './images/jsuite-fp.webp'
    },
    {
      id: 'Suite',
      category: 'suites',
      floorRange: [17, 18],
      area: '72 m²',
      maxGuests: 3,
      name: { ko: '시그니처 스위트 (Signature Suite)', en: 'Signature Suite' },
      bed: { ko: '킹 베드 1 (엑스트라 베드 가능)', en: '1 King Bed (Extra bed available)' },
      view: { ko: '최상층 맨해튼 스카이라인 & 테라스', en: 'Top-Floor Manhattan Skyline & Terrace' },
      summary: {
        ko: '최상층에 자리한 Hotel La Catena의 대표 스위트. 황동 선버스트 아치 침실, 넓은 사교 라운지, 대리석 스파 욕실과 테라스를 갖추었습니다.',
        en: 'Our flagship top-floor residence showcasing a brass sunburst bedroom arch, grand parlor salon, marble spa bath, and skyline terrace.'
      },
      furniture: {
        ko: ['마스터 라운지 (커브드 소파, 암체어 2, 서재 데스크, 바 캐비닛)', '아르데코 선버스트 아치 킹 베드 & 벤치', 'L자 소파가 배치된 대형 프라이빗 발코니', '대리석 단차 빌트인 욕조 & 레인 샤워부스', '파우더 룸 및 대형 드레싱 공간'],
        en: ['Grand parlor lounge (curved sofa, two armchairs, writing desk, bar cabinet)', 'Art Deco sunburst arch king bed & bench', 'Expansive private balcony with L-shaped lounge', 'Raised marble soaking tub & rain shower', 'Vanity sanctuary & generous dressing space']
      },
      services: {
        ko: ['24시간 전담 버틀러 & 프라이빗 체크인', '크리스마스 스페셜 코스 인룸 세팅 가능', '스파 트리트먼트 우선 예약 & 리무진 컨시어지'],
        en: ['24-hour personal butler & private check-in', 'In-suite Christmas Special Course service available', 'Priority Spa reservations & private chauffeur concierge']
      },
      photos: [
        { src: './images/Suite-front.webp', label: { ko: '마스터 침실 정면', en: 'Master Bedroom Front' } },
        { src: './images/Suite-side.webp', label: { ko: '침실 및 발코니', en: 'Bedroom & Balcony' } },
        { src: './images/Suite-lounge.webp', label: { ko: '그랜드 라운지', en: 'Grand Lounge' } },
        { src: './images/Suite-bath.webp', label: { ko: '마스터 욕실', en: 'Master Bathroom' } }
      ],
      floorplan: './images/Suite-fp.webp'
    }
  ],

  amenities: [
    { icon: 'wifi', ko: '초고속 프라이빗 Wi-Fi', en: 'High-Speed Private Wi-Fi' },
    { icon: 'water', ko: '프리미엄 생수 & 미니바', en: 'Artisanal Water & Minibar' },
    { icon: 'towel', ko: '이집트산 코튼 타월 & 배스로브', en: 'Egyptian Cotton Towels & Robes' },
    { icon: 'bath', ko: '시그니처 배스 & 향 케어 어메니티', en: 'Signature Bath & Scent-Neutral Care' },
    { icon: 'coffee', ko: '에스프레소 머신 & 티 셀렉션', en: 'Espresso Machine & Tea Selection' },
    { icon: 'climate', ko: '개별 냉난방 & 공기청정 시스템', en: 'Individual Climate & Air Filtration' },
    { icon: 'safe', ko: '디지털 금고 & 프라이버시 도어락', en: 'In-Room Safe & Privacy Lock' },
    { icon: 'dining', ko: '24시간 인룸 다이닝', en: '24-Hour In-Room Dining' }
  ],

  experiences: [
    {
      id: 'bar',
      name: { ko: '일 디치아노베 (Il Diciannove)', en: 'Il Diciannove' },
      category: { ko: 'B1 · 시그니처 바', en: 'B1 · Signature Bar' },
      hours: '18:00 — 02:00',
      image: './images/Bar.webp',
      summary: {
        ko: '지하 1층의 깊은 어둠 속에 자리한 클래식 칵테일 바. 1920년대 스피크이지 감성을 현대적으로 재해석했습니다.',
        en: 'A subterranean cocktail sanctuary on B1, reinterpreting 1920s speakeasies with rare spirits and bespoke pours.'
      },
      detail: {
        ko: '빈티지 버번과 싱글 몰트 컬렉션, 바텐더의 시그니처 크리스마스 칵테일을 제공합니다. 투숙객은 별도 대기 없이 우선 입장할 수 있으며, 프라이빗 부스 예약이 가능합니다.',
        en: 'Featuring curated vintage bourbons, single malts, and seasonal Christmas signature cocktails. Hotel guests enjoy priority entry and discreet private booths.'
      }
    },
    {
      id: 'bluenote',
      name: { ko: '블루 노트 (Blue Note)', en: 'Blue Note' },
      category: { ko: 'B1 · 재즈 클럽', en: 'B1 · Jazz Club' },
      hours: '20:00 — 01:00',
      image: './images/BlueNote.webp',
      summary: {
        ko: '매일 밤 뉴욕의 실력파 연주자들이 라이브 무대를 채우는 호텔 전용 재즈 클럽입니다.',
        en: 'An intimate live jazz club inside the hotel where New York’s finest ensembles perform nightly.'
      },
      detail: {
        ko: '크리스마스 시즌 동안 클래식 윈터 재즈 트리오와 보컬리스트의 특별 공연이 매일 저녁 2회(20:30, 22:30) 진행됩니다. 스마트 캐주얼 이상의 드레스 코드를 권장합니다.',
        en: 'Throughout the Christmas season, two nightly sets (20:30 & 22:30) showcase classic winter jazz trios and guest vocalists. Smart casual attire recommended.'
      }
    },
    {
      id: 'pool',
      name: { ko: '실내 수영장 (Indoor Pool)', en: 'Indoor Pool' },
      category: { ko: 'B1 · 웰니스', en: 'B1 · Wellness' },
      hours: '06:30 — 22:00',
      image: './images/Pool.webp',
      summary: {
        ko: '대리석 기둥과 잔잔한 수면 조명이 어우러진 온수 실내 수영장입니다.',
        en: 'A heated marble-columned indoor lap pool completely insulated from the city above.'
      },
      detail: {
        ko: '투숙객 전용으로 운영되며, 29°C의 쾌적한 수온을 연중 유지합니다. 풀사이드 데이베드와 허브 티, 프라이빗 샤워 및 사우나 시설을 무료로 이용하실 수 있습니다.',
        en: 'Exclusively for resident guests, maintained at 29°C year-round, complete with poolside daybeds, herbal infusions, and private sauna suites.'
      }
    },
    {
      id: 'spa',
      name: { ko: '스파 & 마사지 (Spa & Massage)', en: 'Spa & Massage' },
      category: { ko: '웰니스 플로어 · 프라이빗 스파', en: 'Wellness Floor · Private Spa' },
      hours: '10:00 — 22:00',
      image: './images/Spa.webp',
      summary: {
        ko: '라 카테나의 정밀한 케어 노하우를 접목한 맞춤형 아로마 테라피와 딥 티슈 마사지 공간입니다.',
        en: 'Tailored aromatherapy, deep-tissue restoration, and scent-calibrated wellness rituals.'
      },
      detail: {
        ko: '모든 트리트먼트 룸은 완벽한 방음과 독립 환기 시스템을 갖춘 1인·2인 전용 스위트로 구성되어 있으며, 투숙객의 형질과 컨디션에 맞춘 무향 또는 저자극 오일을 선택할 수 있습니다.',
        en: 'Every treatment suite features independent air filtration and sound insulation, offering unscented or tailored botanical oils suited to each guest’s sensitivities.'
      }
    },
    {
      id: 'garden',
      name: { ko: '스카이 가든 (Sky Garden)', en: 'Sky Garden' },
      category: { ko: '12F · 공중정원', en: '12F · Conservatory Garden' },
      hours: '07:00 — 23:00',
      image: './images/Garden.webp',
      summary: {
        ko: '12층 높이에서 맨해튼 미드타운의 스카이라인을 마주하는 사계절 유리 온실과 야외 테라스입니다.',
        en: 'A 12th-floor elevated conservatory and terrace overlooking the Midtown Manhattan skyline.'
      },
      detail: {
        ko: '겨울밤에도 온실 내부는 쾌적하게 유지되며, 산책로와 프라이빗 벤치에서 고요한 뉴욕의 야경을 감상할 수 있습니다. 크리스마스 시즌에는 은은한 캔들 라이트가 점등됩니다.',
        en: 'Climate-controlled glass pavilions and quiet terrace walks offer serene winter skyline views, softly lit with candlelight throughout the season.'
      }
    }
  ],

  diningVenues: [
    {
      id: 'petit-table',
      name: { ko: 'Restaurant Petit Table', en: 'Restaurant Petit Table' },
      location: { ko: '2F · 메인 다이닝', en: '2F · Main Dining' },
      hours: { ko: '조식 07:00–10:30 · 런치 12:00–14:30 · 디너 18:00–22:30', en: 'Breakfast 07:00–10:30 · Lunch 12:00–14:30 · Dinner 18:00–22:30' },
      image: './images/R.webp',
      desc: {
        ko: '아르데코 샹들리에 아래 정제된 프렌치·컨템포러리 요리를 선보이는 호텔의 대표 레스토랑입니다. 2026년 크리스마스 시즌에는 셰프의 스페셜 디너 코스가 제공됩니다.',
        en: 'Our flagship dining room beneath Art Deco chandeliers, serving refined French-contemporary cuisine and a dedicated 2026 Christmas Special Course.'
      }
    },
    {
      id: 'il-diciannove',
      name: { ko: 'Il Diciannove (일 디치아노베)', en: 'Il Diciannove' },
      location: { ko: 'B1 · 클래식 바', en: 'B1 · Classic Bar' },
      hours: { ko: '매일 18:00–02:00', en: 'Daily 18:00–02:00' },
      image: './images/Bar.webp',
      desc: {
        ko: '깊은 호두나무 바와 부드러운 재즈가 흐르는 지하 1층 바. 희귀 위스키와 시그니처 칵테일, 나이트 스몰 플레이트를 즐길 수 있습니다.',
        en: 'A walnut-paneled subterranean bar pairing rare spirits, bespoke cocktails, and late-evening small plates.'
      }
    },
    {
      id: 'in-room',
      name: { ko: 'In-Room Dining (룸서비스)', en: 'In-Room Dining' },
      location: { ko: '전 객실 · 24시간', en: 'All Rooms · 24 Hours' },
      hours: { ko: '연중무휴 24시간', en: 'Available 24 Hours' },
      image: './images/R-breakfast.webp',
      desc: {
        ko: '객실의 고요함 속에서 즐기는 조식 트레이부터 심야 스테이크, 샴페인 페어링까지 쁘띠 따블의 주방에서 그대로 준비해 드립니다.',
        en: 'From unhurried morning breakfast trays to midnight steak and Champagne service, prepared fresh from the Petit Table kitchen.'
      }
    }
  ],

  christmasCourse: [
    {
      step: '01 · Amuse-Bouche',
      name: { ko: '트러플 브리오슈 & 오세트라 캐비어', en: 'Truffle Brioche & Oscietra Caviar' },
      desc: { ko: '훈연 크렘 프레슈와 골드 리프를 곁들인 웰컴 한 입', en: 'Smoked crème fraîche, warm brioche, and delicate gold leaf' }
    },
    {
      step: '02 · Seafood',
      name: { ko: '버터 포치드 메인 랍스터', en: 'Butter-Poached Maine Lobster' },
      desc: { ko: '사프란 샴페인 뵈르 블랑과 겨울 펜넬 퓨레', en: 'Saffron Champagne beurre blanc and winter fennel purée' }
    },
    {
      step: '03 · Main Course',
      name: { ko: '드라이에이징 프라임 필레 미뇽 스테이크', en: 'Dry-Aged Prime Filet Mignon' },
      desc: { ko: '페리고르 블랙 트러플 주, 구운 샬롯과 포테이토 밀푀유', en: 'Périgord black truffle jus, roasted shallots, and potato mille-feuille' }
    },
    {
      step: '04 · Dessert',
      name: { ko: '다크 발로나 부쉬 드 노엘 & 샴페인 셔벗', en: 'Dark Valrhona Bûche de Noël & Champagne Sorbet' },
      desc: { ko: '에스프레소 가나슈와 헤이즐넛 프랄린으로 완성한 크리스마스 디저트', en: 'Espresso ganache, roasted hazelnut praline, and vintage Champagne sorbet' }
    }
  ],

  people: [
    {
      id: 'marco',
      image: './images/Marco.webp',
      nameKo: '마르코 안드레아 콘티',
      nameEn: 'Marco Andrea Conti',
      role: { ko: '라 카테나 그룹 CEO', en: 'CEO, La Catena Group' },
      trait: { ko: '남성 / 알파', en: 'Male / Alpha' },
      age: { ko: '37세', en: '37' },
      appearance: {
        ko: '183cm, 흑발, 회청색 눈. 늘씬한 근육이 붙은 타입.',
        en: '183cm, black hair, blue-grey eyes. Lean, athletic build.'
      },
      teaser: {
        ko: '언제나 쾌활하고 온화한 미소로 그룹을 이끄는 CEO.',
        en: 'Leading the La Catena Group with effortless warmth and a disarming smile.'
      },
      personality: {
        ko: '쾌활하고 온화함. 언제나 웃지만, 경영과 그룹의 이익을 위해서라면 얼마든지 냉정하게 판단할 수 있다.',
        en: 'Cheerful and amiable. Though he always wears a warm smile, he is capable of razor-sharp, unsentimental decisions whenever the group’s interests demand it.'
      }
    },
    {
      id: 'ettore',
      image: './images/Ettore.webp',
      nameKo: '에토레 도나토 콘티',
      nameEn: 'Ettore Donato Conti',
      role: { ko: '호텔 라 카테나 오너', en: 'Owner, Hotel La Catena' },
      trait: { ko: '남성 / 알파', en: 'Male / Alpha' },
      age: { ko: '35세', en: '35' },
      appearance: {
        ko: '188cm, 흑발, 짙은 회색 눈. 정장이 잘 어울리는 유연한 몸.',
        en: '188cm, black hair, deep grey eyes. Lithe, tailored frame suited to fine suiting.'
      },
      teaser: {
        ko: '과묵한 정중함과 먼저 건네는 배려로 호텔을 지키는 오너.',
        en: 'The composed owner of Hotel La Catena, defined by quiet courtesy and measured grace.'
      },
      personality: {
        ko: '과묵하고, 정중하다. 먼저 권하고, 먼저 배려한다. 그 아래 있는 것은 꽤 오랫동안 드러나지 않는다.',
        en: 'Taciturn and impeccably polite. He is always the first to offer and accommodate—while whatever lies beneath remains unseen for a very long time.'
      }
    },
    {
      id: 'leo',
      image: './images/Leo.webp',
      nameKo: '레오 바스티안',
      nameEn: 'Leo Bastian',
      role: { ko: '호텔 라 카테나 보안팀장', en: 'Head of Security, Hotel La Catena' },
      trait: { ko: '남성 / 알파', en: 'Male / Alpha' },
      age: { ko: '29세', en: '29' },
      appearance: {
        ko: '185cm, 적갈색 머리, 밝은 갈색 눈. 단단하고 다부진 체형.',
        en: '185cm, auburn-brown hair, light brown eyes. Solid, sturdy physique.'
      },
      teaser: {
        ko: '부드러운 여유와 빠른 눈치로 호텔의 안전을 책임지는 보안팀장.',
        en: 'Safeguarding the hotel with smooth charm, sharp instincts, and effortless composure.'
      },
      personality: {
        ko: '능글맞고 부드럽다. 분위기를 푸는 능력이 높고, 눈치도 빠르다.',
        en: 'Smooth, witty, and disarmingly easygoing. Skilled at easing tense rooms and remarkably quick to read people.'
      }
    }
  ]
};
