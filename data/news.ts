export interface NewsArticle {
  id: string;
  date: string;
  year: number;
  title: string;
  description: string;
  source: string;
  thumbnail: string;
}

// 뉴스 기사 데이터
export const newsArticles: NewsArticle[] = [
  {
    id: "26120901",
    date: "2026년 12월 9일",
    year: 2026,
    title:
      "[아이티비즈] 데이터메티카, 로봇 공급·소프트웨어 개발 연계…피지컬 AI 사업 영역 확대",
    description:
      "AI·데이터 전문기업 데이터메티카가 상용 로봇을 국내 기업과 기관에 공급하고, 활용 목적에 맞는 소프트웨어를 함께 개발·적용하는 방식으로 피지컬 AI 사업 영역을 넓힌다. 그동안 쌓아 온 AI 학습데이터 구축, AI 소프트웨어 개발, 디지털트윈 기술을 실제 장비와 산업 현장에 접목하는 것이 핵심이다. 앞으로 로봇 관련 연구개발과 실증 과제에 참여해 산업별 적용 경험을 쌓고, 현장 특화형 로봇 솔루션 사업으로 키워 나갈 계획이다.",
    source: "https://www.it-b.co.kr/news/articleView.html?idxno=91044",
    thumbnail: "/news/2026/26120901.avif",
  },
  {
    id: "26120801",
    date: "2026년 12월 8일",
    year: 2026,
    title:
      "[공감신문] 데이터메티카, 스마트 글라스·맞춤형 AI 결합한 산업용 솔루션 사업 추진",
    description:
      "데이터메티카가 스마트 글라스 하드웨어 공급과 자체 AI 소프트웨어 개발을 결합한 산업용 솔루션 사업을 시작하며 피지컬 AI 영역으로 사업을 넓힌다. 현장 조건에 맞는 글라스 기종을 선별해 공급하고, 카메라 영상으로 객체와 작업 상황을 분석하는 비전 AI와 음성 명령·기술 문서 검색·질의응답에 활용하는 언어 AI를 고객사 요구에 맞춰 개발한다. 해양수산부 지원사업에서 쌓은 해양 AI 구축 경험을 접목하고, R&D·현장 실증 참여를 확대하며 중장기적으로 스마트 글라스 국산화도 검토할 계획이다.",
    source: "https://www.gokorea.kr/news/articleView.html?idxno=888540",
    thumbnail: "/news/2026/26120801.avif",
  },
  {
    id: "26120401",
    date: "2026년 12월 4일",
    year: 2026,
    title:
      "[아이티비즈] 데이터메티카, '국방 AX 100+ 협의체' 로봇·무인체계 분과 앵커기업으로 참여",
    description:
      "데이터메티카가 '국방 AX 100+ 협의체'의 로봇·무인체계 분과 앵커기업으로 참여해 국방 피지컬 AI 기술 협력과 공동 프로젝트를 추진한다. 협의체는 지난 11월 11일 판교 스타트업캠퍼스에서 출범했으며, 군·산업계·학계 협력을 바탕으로 민간 AI 기술의 국방 분야 적용을 추진한다. 곡세홍 대표가 분과장을 맡아 참여기업과 공동 연구개발을 추진하고, 군 현장 수요에 맞춘 실증과 사업화로 이어 갈 계획이다.",
    source: "https://www.it-b.co.kr/news/articleView.html?idxno=90989",
    thumbnail: "/news/2026/26120401.avif",
  },
  {
    id: "26120301",
    date: "2026년 12월 3일",
    year: 2026,
    title:
      "[공감신문] 데이터메티카, K-테스트베드 GKL 실증 대상 선정...'MMUST AI' 현장 검증 착수",
    description:
      "데이터메티카가 K-테스트베드 사업의 그랜드코리아레저(GKL) 실증 대상으로 선정되어, 데이터 라벨링 자동화·재현데이터 생성 솔루션 'MMUST AI'의 공공기관 현장 실증에 나선다. MMUST AI는 수기 라벨링, 오토라벨링, 재현데이터 생성 기능을 하나로 통합해 학습데이터 제작의 반복 작업을 줄이고, 사용자가 정한 객체·배경 조건을 조합해 다양한 환경의 학습용 이미지를 만든다. 회사는 이번 실증으로 주요 기능과 처리 성능, 실무 활용도를 검증하고 공공기관 도입 레퍼런스를 확보해 제품 고도화에 반영할 계획이다.",
    source: "https://www.gokorea.kr/news/articleView.html?idxno=887916",
    thumbnail: "/news/2026/26120301.avif",
  },
  {
    id: "26111201",
    date: "2026년 11월 12일",
    year: 2026,
    title:
      "[전자신문] 아주대, AI·로봇 기업 58개사 참여 '국방 AX 100+ 협의체' 출범",
    description:
      "아주대학교 군·산·학 AX 협력센터가 국내 AI·로봇·데이터 기업 58개사와 함께 '국방 AX 100+ 협의체'를 출범하고 국방 피지컬 AI 프로젝트 협력을 위한 업무협약을 체결했다. 협의체는 AX·DX·DT/3D·RX·TX 5개 분과로 구성되며, 데이터메티카는 로봇·무인체계(RX) 분과장을 맡아 8개 참여기업과 함께 국방 현장의 기술 실증과 사업화를 추진한다. 분과별 앵커기업이 컨소시엄을 구성해 국방사업에 참여하고, 기술개발부터 군 현장 실증까지 연계하는 방식으로 운영된다.",
    source: "https://www.etnews.com/20261112000035",
    thumbnail: "/news/2026/26111201.avif",
  },
  {
    id: "26091102",
    date: "2026년 9월 11일",
    year: 2026,
    title:
      "[공감신문] 데이터메티카, '자율주행 실증도시 운영방안' 사업 수주…전남광주통합특별시 실증 연계",
    description:
      "AI·데이터 전문기업 데이터메티카가 한국교통안전공단 자동차안전연구원이 발주한 '자율주행 실증도시 운영방안' 연구 사업을 수주했다. 실제 도심 환경에서 자율주행 기술과 서비스의 상용화 가능성을 검증할 수 있는 실증도시의 체계적인 운영 프레임워크를 마련하는 사업으로, 전남광주통합특별시가 추진하는 자율주행 실증도시 구축 계획과 연계된다. 그동안 AI 학습용 데이터셋 구축과 자율주행 센서·주행 데이터 사업을 수행해 온 데이터메티카는 이번 수주를 계기로 도시 단위 인프라의 정책·운영 전략 수립 영역으로 사업을 확장할 계획이다.",
    source: "https://www.gokorea.kr/news/articleView.html?idxno=878024",
    thumbnail: "/news/2026/26091102.avif",
  },
  {
    id: "26091101",
    date: "2026년 9월 11일",
    year: 2026,
    title:
      "[이넷뉴스] 데이터메티카, 전북 사업장·자회사 설립 추진 이어 지역 사업 확대",
    description:
      "AI 전문기업 데이터메티카가 올해 초 전북특별자치도에 전북 사업장과 자회사 ㈜제이비엑스(JBX)를 설립하며 지역 사업 수행 기반을 마련했다. 그동안 수행해 온 AI 학습용 데이터 구축·라벨링, AI·소프트웨어 개발, 디지털트윈 사업 경험을 바탕으로 실제 산업 현장과 연계된 AI 분야로 사업 범위를 확대하고, 전북의 주력산업과 연결한 신규 사업을 단계적으로 구체화해 나갈 계획이다.",
    source: "https://www.enetnews.co.kr/news/articleView.html?idxno=54302",
    thumbnail: "/news/2026/26091101.avif",
  },
  {
    id: "26082001",
    date: "2026년 8월 19일",
    year: 2026,
    title:
      "[더밸류뉴스] 버넥트·데이터메티카, 해양 특화 AI 스마트 글라스 개발…선박 안전·항만 운영 확대",
    description:
      "피지컬 AI 기업 버넥트와 AI 전문기업 데이터메티카가 해양수산부의 '해양수산 AI 응용제품 신속 상용화 지원사업'을 통해 선박 밀폐공간 작업자의 안전사고 예방과 현장 대응을 지원하는 AI·AR 스마트 글라스를 개발한다고 밝혔다. 버넥트는 자체 AI-AR 글라스 '비전엑스(VisionX)'를 해양 환경에 맞게 개발하고, 데이터메티카는 정비 매뉴얼·안전 규정 등을 음성으로 질의응답하는 RAG 기반 AI 서비스를 개발하며, 향후 선박·야드·배차 계획 등 스마트항만 운영 분야로도 적용을 확대할 계획이다.",
    source: "https://www.thevaluenews.co.kr/news/view.php?idx=200865",
    thumbnail: "/news/2026/26082001.avif",
  },
  {
    id: "26081102",
    date: "2026년 8월 11일",
    year: 2026,
    title:
      "[공감신문] 데이터메티카, 스마트항만 AI 솔루션 개발…항만·물류 사업영역 확대",
    description:
      "AI 전문기업 데이터메티카가 컨테이너터미널의 운영 효율을 높이기 위한 스마트항만·물류 AI 솔루션 개발에 나서며 항만·물류 분야로 사업영역을 확장한다고 밝혔다. 선박 작업계획(Ship Planning), 야드 운영계획(Yard Planning), 장비 배차계획(Dispatch Planning) 등 항만 운영 전반에 AI 기술을 적용해 기존 Rule 기반 운영체계를 머신러닝 기반 지능형 체계로 고도화하고, 실제 터미널 환경 실증을 거쳐 향후 국내 항만 운영사로 적용 범위를 확대할 계획이다.",
    source: "https://www.gokorea.kr/news/articleView.html?idxno=874717",
    thumbnail: "/news/2026/26081102.avif",
  },
  {
    id: "26081101",
    date: "2026년 8월 11일",
    year: 2026,
    title:
      "[이넷뉴스] 데이터메티카, 선박·항만 전문문서 기반 RAG LLM 구축···현장 질의응답 적용",
    description:
      "AI 전문기업 데이터메티카가 해양수산과학기술진흥원의 'AI 국책과제'에 참여해 SOLAS·MARPOL 등 선박·항만 전문문서를 구조화한 RAG(Retrieval-Augmented Generation) 기반 LLM 질의응답 서비스를 구축했다. 작업자가 질문하면 관련 전문문서를 검색해 실시간으로 안전 규정과 작업절차를 확인할 수 있으며, 향후 LNG 운반선 등 실제 현장 검증을 통해 적용 범위를 넓혀갈 계획이다.",
    source: "https://www.enetnews.co.kr/news/articleView.html?idxno=53321",
    thumbnail: "/news/2026/26081101.avif",
  },
  {
    id: "26050701",
    date: "2026년 5월 7일",
    year: 2026,
    title:
      "[데일리경제] 데이터메티카, 국내 첫 재현데이터 공공 구축…국방 AI 상용화 추진",
    description:
      "데이터메티카가 한국지능정보사회진흥원(NIA)에 국내 최초로 AI 학습용 재현데이터를 구축·납품한 데 이어, 공군과의 기술 협력을 바탕으로 국방 AI 분야 사업 확대에 나선다. 오토라벨링과 재현데이터 생성 기능을 결합한 통합 솔루션 'MMustAI'는 CES 2026 라스베이거스 컨벤션센터에 전시되며 글로벌 시장에 기술력을 알렸고, 정보통신기획평가원(IITP)의 'AI 응용제품 신속 상용화' 과제 지원을 통해 공공·국방 현장 상용화를 추진할 계획이다.",
    source: "https://www.kdpress.co.kr/news/articleView.html?idxno=205035",
    thumbnail: "/news/2026/26050701.avif",
  },
  {
    id: "26021001",
    date: "2026년 2월 10일",
    year: 2026,
    title: "[데일리시큐] 데이터메티카, CES 2026 LVCC홀 참가",
    description:
      "국내 AI·데이터 기업 데이터메티카가 IT·가전 전시회 CES 2026에 메인 전시관인 LVCC홀에 단독 부스로 참가해 오토라벨링(Auto Annotation)과 재현데이터(Synthetic Data) 생성 기능을 갖춘 데이터 구축 플랫폼을 공개했다. 자율주행, 스마트시티, 디지털 트윈 등 고도화된 AI 서비스 개발에 필요한 학습 데이터를 보다 효율적으로 구축할 수 있는 통합 솔루션 'MMustAI'를 선보였으며, 이번 참가를 계기로 글로벌 파트너십을 확대해 산업 및 공공 분야로 데이터 구축 플랫폼의 적용 범위를 넓혀갈 계획이다.",
    source: "https://www.dailysecu.com/news/articleView.html?idxno=205056",
    thumbnail: "/news/2026/26021001.avif",
  },
  {
    id: "25011301",
    date: "2025년 1월 13일",
    year: 2025,
    title:
      "[기업경영인신문] 스마트빌리지의 선두주자, 데이터메티카의 자율주행 자동화 기술 - 데이터메티카 곡세홍 대표",
    description:
      "디지털 혁신, 사업 변화를 이끌며 자율주행 기술 발전 데이터 기반의 스마트 빌리지 혁신 모델 구현 1993년, 세계 최초로 고려대학교 산업공학과의 한민홍 교수 연구팀이 자율주행 자동차를 선보였다. 운전자의 조작 없이 100km 빗길과 야간주행을...",
    source: "https://bizhuman.co.kr/View.aspx?No=3502480",
    thumbnail: "/news/2025/25011301.avif",
  },
  {
    id: "24083001",
    date: "2024년 8월 30일",
    year: 2024,
    title: "[엠뉴스] 당진시, 스마트 경로당 구축 시연회 개최",
    description:
      "스마트화상회의 시스템·IoT안전관리시스템 구축해 어르신들 복지서비스 강화 당진시(시장 오성환)가 총 187개소의 경로당에 스마트화상회의시스템과 IoT안전관리시스템 구축을 완료하고, 28일 노인회관 2층 대회의실에서 스마트경로당 구축 시연회를...",
    source: "http://www.cmni.news/news/articleView.html?idxno=86190",
    thumbnail: "/news/2024/24083001.avif",
  },
  {
    id: "24080601",
    date: "2024년 8월 06일",
    year: 2024,
    title: "[디지털투데이] 데이터메티카, AI 겨냥 재현 데이터 사업 본격 추진",
    description:
      "데이터메티카는 2022년 15억원 이상 규모 한국지능정보사회진흥원(NIA) 재현 데이터 사업을 성공적으로 수행한 경험과 다양한 연구 노하우를 기반으로 재현 데이터(Synthetic Data) 사업을 본격화한다고 6일 밝혔다. 데이터메티카는...",
    source: "https://www.digitaltoday.co.kr/news/articleView.html?idxno=528298",
    thumbnail: "/news/2024/24080601.avif",
  },
  {
    id: "24062101",
    date: "2024년 6월 21일",
    year: 2024,
    title:
      "[정보통신신문] 데이터메티카, 스마트 사업단과 스마트 시티 사업 본격화",
    description:
      "인공지능(AI) 학습 데이터 전문 기업 데이터메티카가 본격적으로 스마트 도시 구축에 박차를 가하기 위해 스마트 사업단을 구성했다고 21일 밝혔다. 이번 사업단은 데이터메티카를 주축으로 인포뱅크, 인피닉, 더막스, 투비유니콘 등 다양한 기업이...",
    source: "https://www.koit.co.kr/news/articleView.html?idxno=123314",
    thumbnail: "/news/2024/24062101.avif",
  },
  {
    id: "24060401",
    date: "2024년 6월 04일",
    year: 2024,
    title:
      "[비욘드포스트] ㈜데이터메티카·㈜투비유니콘, 홀로그램 기술 공동 개발 사업 진행",
    description:
      "| 홀로그램 기술, 초거대 AI와 융합 통한 혁신적인 서비스 제공 예정 인공지능(AI) 학습용 DB구축 및 데이터처리 특화 기업 데이터메티카는 투비유니콘과 함께 한국전자통신연구원(ETRI)의 관련 분야 주요 기술과 노하우를 정식으로 이전받아...",
    source:
      "https://www.beyondpost.co.kr/view.php?ud=20240604104551623846a9e4dd7f_30",
    thumbnail: "/news/2024/24060401.avif",
  },
  {
    id: "24052201",
    date: "2024년 5월 22일",
    year: 2024,
    title: "[헬로티] 데이터메티카, 자율주행 농기계 개발로 ‘RIS 사업’ 선정",
    description:
      "데이터메티카는 JB지산학협력단(RIS 총괄운영본부)이 주최한 ‘전북 지자체-대학 협력기반 지역혁신(RIS)’ 사업에 공모해 최종 선정됐다고 22일 밝혔다. 선정된 사업 과제의 주요 내용은 원격 자율작업이 가능한 농기계 연구 및 상용화를 위한 기술...",
    source: "https://www.hellot.net/news/article.html?no=90015",
    thumbnail: "/news/2024/24052201.avif",
  },
  {
    id: "24040201",
    date: "2024년 4월 02일",
    year: 2024,
    title: "[IT DAILY] 데이터메티카, 전북특별자치도 모빌리티 사업 추진",
    description:
      "| 군산시 선유도 거점으로 자율주행 셔틀·트럭 운영 인공지능(AI) 학습 데이터 전문기업 데이터메티카는 군산시 선유도를 거점으로 전북특별자치도 내 모빌리티 사업에 앞장설 계획이라고 2일 밝혔다. 데이터메티카는 AI 데이터베이스 구축 서비스를...",
    source: "http://www.itdaily.kr/news/articleView.html?idxno=221827",
    thumbnail: "/news/2024/24040201.avif",
  },
  {
    id: "24032801",
    date: "2024년 3월 28일",
    year: 2024,
    title:
      "[서울경제TV] 데이터메티카, ‘2024 당진 스마트 경로당 구축 사업’ 착수",
    description:
      "글로벌 DB구축 서비스 제공 전문기업 ㈜데이터메티카가 ‘2024 당진 스마트 경로당 구축 사업’을 수주해 본격적인 착수단계에 돌입했다고 밝혔다. 이번 컨소시엄은 충청남도 당진시의 초고령화 사회 진입에 따른 복지정책 강화를 위해 기획된 것으로...",
    source: "https://www.sentv.co.kr/article/view/sentv202403280056",
    thumbnail: "",
  },
  {
    id: "24022801",
    date: "2024년 2월 28일",
    year: 2024,
    title:
      "[테크월드] 데이터메티카·맥케이 생성형 AI 콘텐츠 제작 솔루션 MoAI 개발",
    description:
      "고품질 DB구축 서비스 제공 전문기업 ㈜데이터메티카는 ㈜맥케이와 함께 국내 최초로 생성형 AI 솔루션 MoAI를 개발하고, 데이터메티카 중국 상해 지사를 시작으로 글로벌 시장에 진출한다고 27일 밝혔다. 이 솔루션은 ㈜데이터메티카에서 총판으로...",
    source: "https://www.epnc.co.kr/news/articleView.html?idxno=240984",
    thumbnail: "/news/2024/24022801.avif",
  },
  {
    id: "24022201",
    date: "2024년 2월 22일",
    year: 2024,
    title:
      "[벤처스퀘어] 데이터메티카, AI 바우처·데이터 바우처 공급기업 동시 선정",
    description:
      "인공지능(AI) 학습 데이터 전문 기업 데이터메티카가 과학기술정보통신부가 주관하는 2024년 AI 바우처 지원사업 및 데이터 바우처 지원사업의 공급 기업으로 동시에 선정되었다.",
    source: "https://www.venturesquare.net/914597",
    thumbnail: "/news/2024/24022201.avif",
  },
  {
    id: "24012601",
    date: "2024년 1월 26일",
    year: 2024,
    title:
      "[비욘드포스트] 데이터메티카·인포뱅크·전북대학교 RIS 미래수송기기 사업단 MoU 체결",
    description:
      "AAM 3차원 공간 관리 시스템 개발 협력을 위해 데이터메티카와 인포뱅크, 전북대학교 RIS 미래수송기기 사업단이 업무협약(MoU)을 체결했다.",
    source:
      "https://www.beyondpost.co.kr/view.php?ud=20240126104944330446a9e4dd7f_30",
    thumbnail: "/news/2024/24012601.avif",
  },
  {
    id: "24011801",
    date: "2024년 1월 18일",
    year: 2024,
    title:
      "[디지털투데이] 데이터메티카, ISO 27001 정보보호경영시스템 인증 획득",
    description:
      "자율주행 데이터 어노테이션 기업 데이터메티카가 인공지능 학습 데이터 구축 서비스 및 소프트웨어 개발 분야에 대해 ISO 27001 정보보호경영시스템 인증을 획득했다.",
    source: "https://www.digitaltoday.co.kr/news/articleView.html?idxno=502583",
    thumbnail: "/news/2024/24011801.avif",
  },
  {
    id: "23121101",
    date: "2023년 12월 11일",
    year: 2023,
    title: "ISO 27001 정보보호경영시스템(ISMS) 인증 획득",
    description:
      "㈜데이터메티카는 지난 12월 8일 인공지능 학습용 데이터 구축 서비스와 소프트웨어 개발 분야, 자율주행 차량 운영 관제 서비스에 대해 ISO 27001 정보보호경영시스템 인증을 획득했다.",
    source:
      "https://raphaelchu.wixsite.com/website/post/iso-27001-정보보호경영시스템-isms-인증-획득",
    thumbnail: "/news/2023/23121101.avif",
  },
  {
    id: "23090501",
    date: "2023년 9월 5일",
    year: 2023,
    title: "전문연구사업자(융합 연구개발업) 신고 완료",
    description:
      "주식회사 데이터메티카는 지난 7월 28일 융합 연구개발업으로 전문연구사업자 신고를 완료했다. 이에 따라 데이터메티카는 높은 수준의 전문성과 신뢰성을 인정받았음을 알렸다.",
    source:
      "https://raphaelchu.wixsite.com/website/post/전문연구사업자-융합-연구개발업-신고",
    thumbnail: "/news/2023/23090501.avif",
  },
  {
    id: "23070401",
    date: "2023년 7월 4일",
    year: 2023,
    title: "2023 인공지능 학습용 데이터 가공 및 검 크라우드 워커 모집",
    description:
      "주식회사 데이터메티카는 2023년도 자율주행 사업의 가공 및 검 크라우드 워커를 채용한다고 밝혔다. 어노테이션 유형은 2D Polygon, 2D Bounding Box 등이 포함된다.",
    source:
      "https://raphaelchu.wixsite.com/website/post/2023-%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5-%ED%95%99%EC%8A%B5%EC%9A%A9-%EB%8D%B0%EC%9D%B4%ED%84%B0-%EA%B0%80%EA%B3%B5-%EB%B0%8F-%EA%B2%80-%ED%81%AC%EB%9D%BC%EC%9A%B0%EB%93%9C-%EC%9B%8C%EC%BB%A4-%EB%AA%A8%EC%A7%91",
    thumbnail: "/news/2023/23070401.avif",
  },
  {
    id: "23051701",
    date: "2023년 5월 17일",
    year: 2023,
    title: "[G밸리뉴스] 데이터메티카, 2023 국제인공지능대전 성료",
    description:
      "데이터메티카는 ‘2023 국제인공지능대전(AI EXPO KOREA)’에 참가해 성공적으로 전시를 마쳤다고 밝혔다. 해당 행사는 국내외 AI 기업과 연구기관이 참여한 국내 최대 규모의 인공지능 행사이다.",
    source: "https://www.kfenews.co.kr/news/articleView.html?idxno=609812",
    thumbnail: "/news/2023/23051701.avif",
  },
  {
    id: "23051501",
    date: "2023년 5월 15일",
    year: 2023,
    title: "DataMatica Teams Up with BasicAI to Boost Annotation Teamwork",
    description:
      "After achieving remarkable success in R&D, BasicAI has garnered global acclaim, including recognition from several Korean companies. DataMatica announced a collaboration with BasicAI to enhance data annotation teamwork and strengthen AI data services.",
    source: "https://www.basic.ai/blog-post/customers-datamatica",
    thumbnail: "/news/2023/23051501.avif",
  },
  {
    id: "23041201",
    date: "2023년 4월 12일",
    year: 2023,
    title: "ISO 9001 품질경영체계 인증 획득",
    description:
      "㈜데이터메티카는 지난 4월 12일 인공지능 학습용 데이터 구축 서비스 및 소프트웨어 개발 분야에 대해 ISO 9001 품질경영체계 인증을 획득했다.",
    source:
      "https://raphaelchu.wixsite.com/website/post/iso-9001-%ED%92%88%EC%A7%88%EA%B2%BD%EC%98%81%EC%B2%B4%EA%B3%84-%EC%9D%B8%EC%A6%9D-%ED%9A%8D%EB%93%9D",
    thumbnail: "/news/2023/23041201.avif",
  },
  {
    id: "23032301",
    date: "2023년 3월 23일",
    year: 2023,
    title: "[경제in뉴스] 글로벌 데이터 어노테이션의 시작, 데이터메티카",
    description:
      "현대에 ‘데이터’는 여러 산업에 이용되는 중요한 요소 중 하나이다. 기업이 보유한 고객의 데이터를 수집해 고객 맞춤형 제품을 제공하거나 서비스에 대한 피드백을 받아 개선을 도모하는 등 다양한 산업에서 데이터 활용이 확대되고 있다.",
    source: "https://www.newseconomy.kr/news/articleView.html?idxno=4786",
    thumbnail: "/news/2023/23032301.avif",
  },
  {
    id: "23032001",
    date: "2023년 3월 20일",
    year: 2023,
    title: "가천대학교 대학-산업체 간 조기취업형 계약학과 운영 협약",
    description:
      "가천대학교 미래자동차학과와 데이터메티카 간 협약이 체결되었으며, 학생들이 보다 확실한 목적 의식과 열정을 가지고 실전에 강한 인재로 성장할 수 있도록 산학 협력을 강화할 예정이다.",
    source:
      "https://raphaelchu.wixsite.com/website/post/가천대학교-대학-산업체-간-조기취업형-계약학과-운영-협약",
    thumbnail: "/news/2023/23032001.avif",
  },
  {
    id: "23032002",
    date: "2023년 3월 20일",
    year: 2023,
    title: "(주) 데이터메티카 기업부설연구소 설립",
    description:
      "㈜데이터메티카는 연구 전담 조직 운영 및 연구 역량 강화를 위해 기업부설연구소를 설립했다. 기업부설연구소를 통해 연구개발 인력을 상시 확보하고 기술 경쟁력을 높여나갈 계획이다.",
    source:
      "https://raphaelchu.wixsite.com/website/post/주-데이터메티카-기업부설연구소-설립",
    thumbnail: "/news/2023/23032002.avif",
  },
  {
    id: "23032003",
    date: "2023년 3월 20일",
    year: 2023,
    title: "[강원일보] 인공지능으로 산불·홍수 예방시스템 추진",
    description:
      "강릉과학산업진흥원 공모 사업 참여를 통해 강원도 내 자연재해 대응을 위한 인공지능 기반 데이터 구축 및 예방 시스템 개발이 추진된다.",
    source: "https://www.kwnews.co.kr/page/view/2022032400000000146",
    thumbnail: "/news/2023/23032003.avif",
  },
  {
    id: "23032004",
    date: "2023년 3월 20일",
    year: 2023,
    title: "倍赛科技与韩国 DataMatica 成立合资公司，携手共拓亚太新机遇",
    description:
      "倍赛科技与韩国 AI 数据服务企业 DataMatica 宣布成立合资公司，双方将整合 AI 数据处理与数据服务能力，推动亚太地区人工智能数据产业发展。",
    source: "https://zhuanlan.zhihu.com/p/578998346",
    thumbnail: "/news/2023/23032004.avif",
  },
  {
    id: "23032005",
    date: "2023년 3월 20일",
    year: 2023,
    title: "BASIC AI and DATAMATICA embark on strategic cooperation",
    description:
      "BasicAI, a leading AI software infrastructure provider, announced a strategic partnership with DataMatica to strengthen collaboration in AI data infrastructure and global data services.",
    source:
      "https://raphaelchu.wixsite.com/website/post/basic-ai-and-datamatica-embark-on-strategic-cooperation-toward-the-realization-of-data-centric",
    thumbnail: "/news/2023/23032005.avif",
  },
  {
    id: "23032006",
    date: "2023년 3월 20일",
    year: 2023,
    title: "SIEMENS 공식 파트너사 체결",
    description:
      "지멘스는 독일 기반의 글로벌 기술 기업으로 산업, 인프라, 모빌리티, 헬스케어 등 다양한 분야에서 혁신적인 기술을 제공하고 있다. 데이터메티카는 SIEMENS와의 공식 파트너십 체결을 통해 산업 데이터 및 디지털 솔루션 분야에서 협력을 강화할 계획이다.",
    source:
      "https://raphaelchu.wixsite.com/website/post/siemens-%EA%B3%B5%EC%8B%9D-%ED%8C%8C%ED%8A%B8%EB%84%88%EC%82%AC-%EC%B2%B4%EA%B2%B0",
    thumbnail: "/news/2023/23032006.avif",
  },
  {
    id: "20201501",
    date: "2020년 10월 15일",
    year: 2020,
    title: "BASIC.AI 제휴 VAR Agreement 체결",
    description:
      "BASIC.AI는 AI 학습용 데이터 구축 업계의 선도 기업으로 효율적인 데이터 중심 MLOps 소프트웨어 인프라를 제공한다. 데이터메티카는 BASIC.AI와 VAR(Value Added Reseller) Agreement를 체결하고 AI 데이터 어노테이션 및 데이터 구축 플랫폼 분야에서 협력을 확대한다.",
    source:
      "https://raphaelchu.wixsite.com/website/post/the-secret-behind-establishing-new-data-centers",
    thumbnail: "/news/2020/20201501.avif",
  },
];
