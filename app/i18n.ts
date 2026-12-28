export const locales = ['ko','en','vi'] as const;
export type Locale = typeof locales[number];
export const chapters = ['home','products','technology','projects','about','contact'] as const;
export type Chapter = typeof chapters[number];
export const languageNames: Record<Locale,string> = {ko:'한국어',en:'English',vi:'Tiếng Việt'};
export const chapterNames: Record<Chapter,string> = {home:'홈',products:'제품',technology:'기술',projects:'글로벌 사업',about:'기업 소개',contact:'도입 문의'};
export const chapterSummaries: Record<Exclude<Chapter,'home'>,string> = {products:'림구동·전기·수소 추진 솔루션과 주요 사양을 확인하세요.',technology:'해양 환경에 맞춘 자체 설계와 현장 검증 과정을 소개합니다.',projects:'베트남 현지 파트너와 함께하는 수상교통 전환 사업.',about:'울산에서 시작된 해양 추진 기술 기업, 파로스마린.',contact:'선박 전동화와 사업 제휴에 관해 문의하세요.'};
export const isLocale = (s:string): s is Locale => (locales as readonly string[]).includes(s);
export const isChapter = (s:string): s is Chapter => (chapters as readonly string[]).includes(s);
export const chapterPath = (locale:Locale, chapter:Chapter) => '/' + locale + (chapter==='home' ? '' : '/' + chapter);
const translations: Record<string,[string,string]> = {
  "홈": [
    "Home",
    "Trang chủ"
  ],
  "제품": [
    "Products",
    "Sản phẩm"
  ],
  "기술": [
    "Technology",
    "Công nghệ"
  ],
  "글로벌 사업": [
    "Global projects",
    "Dự án quốc tế"
  ],
  "기업 소개": [
    "About us",
    "Giới thiệu"
  ],
  "도입 문의": [
    "Contact",
    "Liên hệ"
  ],
  "언어 선택": [
    "Select language",
    "Chọn ngôn ngữ"
  ],
  "주 메뉴": [
    "Main navigation",
    "Menu chính"
  ],
  "모바일 메뉴": [
    "Mobile navigation",
    "Menu di động"
  ],
  "메뉴 열기": [
    "Open menu",
    "Mở menu"
  ],
  "메뉴 닫기": [
    "Close menu",
    "Đóng menu"
  ],
  "파로스마린 홈": [
    "Pharos Marine home",
    "Trang chủ Pharos Marine"
  ],
  "파로스마린 공식 로고": [
    "Official Pharos Marine logo",
    "Logo chính thức của Pharos Marine"
  ],
  "더 나은 바다를": [
    "Propelling a",
    "Thúc đẩy một"
  ],
  "움직입니다.": [
    "better ocean.",
    "đại dương xanh hơn."
  ],
  "기존 선박에 새로운 동력을.": [
    "New power for existing vessels.",
    "Nguồn động lực mới cho tàu thuyền hiện có."
  ],
  "림구동·전기·수소 기술로 지속가능한 항해를 설계합니다.": [
    "We engineer sustainable voyages with rim-driven, electric and hydrogen propulsion.",
    "Chúng tôi thiết kế hành trình bền vững bằng công nghệ truyền động vành, điện và hydro."
  ],
  "제품 살펴보기": [
    "Explore products",
    "Khám phá sản phẩm"
  ],
  "사업 제휴 문의": [
    "Discuss a partnership",
    "Trao đổi hợp tác"
  ],
  "파로스마린 샤프트리스 림구동 전기 추진기": [
    "Pharos Marine shaftless rim-driven electric thruster",
    "Bộ đẩy điện truyền động vành không trục Pharos Marine"
  ],
  "림구동 에너지 효율 개선*": [
    "Rim-drive energy efficiency improvement*",
    "Cải thiện hiệu suất năng lượng của hệ truyền động vành*"
  ],
  "수중 방사소음 저감 · CFD 기준*": [
    "Underwater radiated noise reduction · CFD*",
    "Giảm tiếng ồn bức xạ dưới nước · theo CFD*"
  ],
  "시간": [
    "hrs",
    "giờ"
  ],
  "전기 선외기 설치 예상 시간*": [
    "Estimated electric outboard installation time*",
    "Thời gian lắp đặt dự kiến của động cơ điện ngoài tàu*"
  ],
  "* 공식 홈페이지 제시 기준이며, 실제 성능과 설치 조건은 선박별로 달라질 수 있습니다.": [
    "* Based on figures published on the official website. Actual performance and installation conditions vary by vessel.",
    "* Theo số liệu công bố trên website chính thức. Hiệu năng thực tế và điều kiện lắp đặt có thể khác nhau tùy tàu."
  ],
  "세 가지 기술.": [
    "Three technologies.",
    "Ba công nghệ."
  ],
  "하나의 전환 기준.": [
    "One path to transition.",
    "Một hướng chuyển đổi."
  ],
  "운항 환경에 맞는 추진 솔루션을 선택하세요.": [
    "Choose the propulsion solution for your operating environment.",
    "Chọn giải pháp động lực phù hợp với môi trường vận hành."
  ],
  "모든 제품에는 기존 선박을 활용하는 전환 철학이 담겨 있습니다.": [
    "Every product is designed with the transformation of existing vessels in mind.",
    "Mỗi sản phẩm đều hướng đến chuyển đổi tàu thuyền hiện có."
  ],
  "추진 솔루션 선택": [
    "Choose a propulsion solution",
    "Chọn giải pháp động lực"
  ],
  " 제품 렌더링": [
    " · Product rendering",
    " · Hình mô phỏng sản phẩm"
  ],
  " 상세 이미지": [
    " · Detail image",
    " · Hình ảnh chi tiết"
  ],
  "초기 프로토타입 디자인": [
    "Early prototype design",
    "Thiết kế nguyên mẫu ban đầu"
  ],
  " 도입 문의 ↗": [
    " · Enquire ↗",
    " · Tư vấn triển khai ↗"
  ],
  "림구동 추진 시스템": [
    "Rim-Driven Propulsion",
    "Hệ động lực truyền động vành"
  ],
  "한 개의 림, 더 정교한 움직임.": [
    "One rim, more precise propulsion.",
    "Một vành truyền động, chuyển động chính xác hơn."
  ],
  "모터와 프로펠러를 외곽 림에 통합한 샤프트리스 구조. 기계적 연결 부품을 줄여 고신뢰 운항 환경을 위한 전기 추진을 제공합니다.": [
    "A shaftless structure integrates the motor and propeller into the outer rim. Fewer mechanical connections deliver electric propulsion designed for reliable marine operation.",
    "Kết cấu không trục tích hợp động cơ và chân vịt vào vành ngoài. Việc giảm các kết nối cơ khí mang lại hệ động lực điện hướng đến vận hành tin cậy."
  ],
  "추진 구조": [
    "Propulsion structure",
    "Kết cấu động lực"
  ],
  "샤프트리스 림구동": [
    "Shaftless rim drive",
    "Truyền động vành không trục"
  ],
  "에너지 효율": [
    "Energy efficiency",
    "Hiệu suất năng lượng"
  ],
  "7% 이상 개선*": [
    "7% or greater improvement*",
    "Cải thiện từ 7% trở lên*"
  ],
  "적용 분야": [
    "Applications",
    "Ứng dụng"
  ],
  "특수선 · OEM · 레트로핏": [
    "Special-purpose vessels · OEM · retrofit",
    "Tàu chuyên dụng · OEM · cải hoán"
  ],
  "고효율 · 저소음": [
    "High efficiency · Low noise",
    "Hiệu suất cao · Ít tiếng ồn"
  ],
  "전기 선외기": [
    "Electric Outboard",
    "Động cơ điện ngoài tàu"
  ],
  "익숙한 선박, 새로운 동력.": [
    "Familiar vessels. New power.",
    "Tàu quen thuộc, động lực mới."
  ],
  "기존 내연기관 선외기의 클램프 마운트에 호환되는 드롭인 설계. 배터리와 제어 시스템을 결합해 소형 선박과 선단의 전동화를 지원합니다.": [
    "A drop-in design compatible with clamp mounts of conventional combustion outboards. Combined with batteries and controls, it supports electrification of small vessels and fleets.",
    "Thiết kế lắp thay thế tương thích với giá kẹp của động cơ ngoài tàu đốt trong truyền thống. Kết hợp pin và hệ thống điều khiển để hỗ trợ điện hóa tàu nhỏ và đội tàu."
  ],
  "설치 방식": [
    "Installation",
    "Phương thức lắp đặt"
  ],
  "기존 마운트 호환": [
    "Existing mount compatibility",
    "Tương thích giá đỡ hiện có"
  ],
  "설치 소요": [
    "Installation time",
    "Thời gian lắp đặt"
  ],
  "약 4–6시간*": [
    "Approx. 4–6 hours*",
    "Khoảng 4–6 giờ*"
  ],
  "소형 어선 · 관광선 · 통근선": [
    "Small fishing · tour · commuter vessels",
    "Tàu cá nhỏ · tàu du lịch · tàu đi lại"
  ],
  "드롭인 · 전동화": [
    "Drop-in · Electrification",
    "Lắp thay thế · Điện hóa"
  ],
  "수소 선외기": [
    "Hydrogen Outboard",
    "Động cơ hydro ngoài tàu"
  ],
  "더 먼 항해를 위한 새로운 에너지.": [
    "New energy for longer voyages.",
    "Năng lượng mới cho hành trình xa hơn."
  ],
  "연료전지가 지속 전력을 공급하고 배터리가 순간 출력을 보완하는 FC-PHEV 구조. 해수 열교환 기술로 장거리·특수 임무를 위한 추진 솔루션을 개발합니다.": [
    "An FC-PHEV architecture in which fuel cells provide continuous power and batteries support peak output. Seawater heat exchange technology supports propulsion development for long-range and special missions.",
    "Cấu trúc FC-PHEV với pin nhiên liệu cung cấp điện liên tục và pin tích điện bổ sung công suất tức thời. Công nghệ trao đổi nhiệt bằng nước biển hỗ trợ phát triển giải pháp động lực cho hành trình dài và nhiệm vụ đặc biệt."
  ],
  "에너지 구조": [
    "Energy architecture",
    "Cấu trúc năng lượng"
  ],
  "연료전지 + 배터리": [
    "Fuel cell + battery",
    "Pin nhiên liệu + pin tích điện"
  ],
  "실해역 시험": [
    "Sea trial",
    "Thử nghiệm trên biển"
  ],
  "개발 상태": [
    "Development status",
    "Tình trạng phát triển"
  ],
  "시제품 검증 · 양산 준비": [
    "Prototype validation · production preparation",
    "Kiểm chứng nguyên mẫu · chuẩn bị sản xuất hàng loạt"
  ],
  "FC-PHEV · 열관리": [
    "FC-PHEV · Thermal management",
    "FC-PHEV · Quản lý nhiệt"
  ],
  "해양 환경을 이해하는": [
    "Expert engineering for",
    "Kỹ thuật chuyên sâu"
  ],
  "자체 기술.": [
    "the marine environment.",
    "cho môi trường biển."
  ],
  "설계, 해석, 시제품, 현장 검증까지.": [
    "From design and analysis to prototypes and field validation.",
    "Từ thiết kế, phân tích, nguyên mẫu đến kiểm chứng thực địa."
  ],
  "기술이 실제 운항으로 이어지도록.": [
    "Turning engineering into real-world operation.",
    "Đưa kỹ thuật vào vận hành thực tế."
  ],
  "림구동 추진기와 기존 축구동 추진기의 CFD 와류 비교": [
    "CFD vortex comparison of rim-driven and conventional shaft-driven thrusters",
    "So sánh dòng xoáy CFD giữa bộ đẩy truyền động vành và bộ đẩy trục truyền thống"
  ],
  "흐름까지 설계하다.": [
    "Engineering the flow.",
    "Thiết kế cả dòng chảy."
  ],
  "유동·압력·와류를 해석하고 형상 설계를 반복해 추진 효율과 저소음 특성을 개선합니다.": [
    "We analyse flow, pressure and vortices and iterate geometry to improve propulsion efficiency and low-noise characteristics.",
    "Chúng tôi phân tích dòng chảy, áp suất và xoáy, tối ưu hình dạng để cải thiện hiệu suất động lực và giảm tiếng ồn."
  ],
  "실제 수상 운항 중인 파로스마린 추진 시스템 적용 선박": [
    "Vessel equipped with Pharos Marine propulsion during actual operation",
    "Tàu sử dụng hệ động lực Pharos Marine đang vận hành thực tế"
  ],
  "바다에서 검증하다.": [
    "Validated on the water.",
    "Kiểm chứng trên mặt nước."
  ],
  "기존 선체를 최대한 유지하는 레트로핏 방식을 적용하고 실제 운항 환경에서 시스템을 검증합니다.": [
    "Using a retrofit approach that preserves the existing hull as much as possible, we validate systems in real operating conditions.",
    "Áp dụng phương pháp cải hoán nhằm giữ nguyên thân tàu tối đa và kiểm chứng hệ thống trong điều kiện vận hành thực tế."
  ],
  "설계부터 운항까지, 하나의 과정.": [
    "One process, from design to operation.",
    "Một quy trình từ thiết kế đến vận hành."
  ],
  "운용 환경 검토": [
    "Operating requirements",
    "Khảo sát điều kiện vận hành"
  ],
  "대상 선박과 임무에 맞는 요구 사양을 분석합니다.": [
    "Analyse vessel and mission requirements.",
    "Phân tích yêu cầu kỹ thuật phù hợp với tàu và nhiệm vụ."
  ],
  "시스템 설계": [
    "System design",
    "Thiết kế hệ thống"
  ],
  "추진 출력·에너지 용량 및 인터페이스를 결정합니다.": [
    "Determine propulsion power, energy capacity and interfaces.",
    "Xác định công suất động lực, dung lượng năng lượng và giao diện kết nối."
  ],
  "현장 설치": [
    "On-site installation",
    "Lắp đặt tại hiện trường"
  ],
  "기존 선박에 추진 장치와 제어 시스템을 통합합니다.": [
    "Integrate propulsion units and controls into existing vessels.",
    "Tích hợp bộ đẩy và hệ thống điều khiển vào tàu hiện có."
  ],
  "검증 및 지원": [
    "Validation and support",
    "Kiểm chứng và hỗ trợ"
  ],
  "시운전과 운용 인계, 후속 관리를 지원합니다.": [
    "Support sea trials, operational handover and follow-up maintenance.",
    "Hỗ trợ chạy thử, bàn giao vận hành và bảo trì sau đó."
  ],
  "세계의 물길에서": [
    "Transition begins",
    "Chuyển đổi bắt đầu"
  ],
  "시작되는 전환.": [
    "on the world's waterways.",
    "trên những tuyến đường thủy."
  ],
  "현지 파트너와 함께 추진하는": [
    "Working with local partners",
    "Cùng các đối tác địa phương"
  ],
  "친환경 수상 모빌리티 사업.": [
    "to advance clean waterborne mobility.",
    "phát triển giao thông đường thủy xanh."
  ],
  "베트남 · 껀터": [
    "Vietnam · Can Tho",
    "Việt Nam · Cần Thơ"
  ],
  "메콩강 수상교통의 전동화": [
    "Electrifying Mekong Delta waterways",
    "Điện hóa giao thông đường thủy Đồng bằng sông Cửu Long"
  ],
  "CASTA와 전기 추진기 적용 및 충전 인프라 구축을 위한 현지 협력. 2 kW급 선외기 100대 보급 실적이 후속 언론 보도에서 소개되었습니다.": [
    "Local collaboration with CASTA to apply electric propulsion and develop charging infrastructure. Subsequent media reports described the supply of 100 2 kW-class outboards.",
    "Hợp tác với CASTA tại địa phương để ứng dụng động lực điện và xây dựng hạ tầng sạc. Các bài báo tiếp theo đề cập việc cung cấp 100 động cơ ngoài tàu công suất khoảng 2 kW."
  ],
  "실증 및 보급": [
    "Demonstration and supply",
    "Thí điểm và cung cấp"
  ],
  "베트남 · 하롱베이": [
    "Vietnam · Ha Long Bay",
    "Việt Nam · Vịnh Hạ Long"
  ],
  "친환경 관광선 모델 제안": [
    "Proposed green tour vessel model",
    "Đề xuất mô hình tàu du lịch xanh"
  ],
  "30 kW급 전기 추진 시스템과 태양광, 에너지 저장 및 충전 설비를 결합하는 관광선 전동화 모델을 제안했습니다.": [
    "A proposed tour vessel electrification model combines 30 kW-class electric propulsion with solar power, energy storage and charging facilities.",
    "Đề xuất mô hình điện hóa tàu du lịch kết hợp hệ động lực điện công suất khoảng 30 kW với điện mặt trời, lưu trữ năng lượng và thiết bị sạc."
  ],
  "제안 및 협의": [
    "Proposal and discussion",
    "Đề xuất và trao đổi"
  ],
  "베트남 · 잘라이성": [
    "Vietnam · Gia Lai Province",
    "Việt Nam · Gia Lai"
  ],
  "꾸이년 관광 수상교통 전환": [
    "Transitioning Quy Nhon tourist waterways",
    "Chuyển đổi giao thông đường thủy du lịch Quy Nhơn"
  ],
  "림구동 추진 기술과 육상 충전 인프라를 연계한 프로젝트를 제안하며 현지 정부와 협력 가능성을 모색하고 있습니다.": [
    "A project proposal links rim-driven propulsion with shore-based charging infrastructure and explores cooperation with local government.",
    "Đề xuất dự án kết hợp động lực truyền động vành với hạ tầng sạc trên bờ và tìm kiếm cơ hội hợp tác với chính quyền địa phương."
  ],
  "관련 자료 보기 ↗": [
    "View related sources ↗",
    "Xem tài liệu liên quan ↗"
  ],
  "새로운 선박이 아닌,": [
    "Not a new vessel,",
    "Không cần tàu mới,"
  ],
  "새로운 움직임.": [
    "a new way to move.",
    "mà là động lực mới."
  ],
  "파로스마린은 2021년 울산에서 설립된 해양 추진 기술 기업입니다. 운항 중인 선박의 전동화를 돕는 설계·시스템 통합·현장 설치 솔루션을 개발합니다.": [
    "Founded in Ulsan in 2021, Pharos Marine is a marine propulsion technology company. We develop engineering, system integration and on-site installation solutions to help electrify vessels already in operation.",
    "Được thành lập tại Ulsan năm 2021, Pharos Marine là doanh nghiệp công nghệ động lực hàng hải. Chúng tôi phát triển các giải pháp thiết kế, tích hợp hệ thống và lắp đặt tại hiện trường nhằm hỗ trợ điện hóa tàu thuyền đang vận hành."
  ],
  "당신의 선박에": [
    "New power for",
    "Nguồn động lực mới"
  ],
  "새로운 동력을.": [
    "your vessel.",
    "cho tàu của bạn."
  ],
  "선박 운영사, 조선소, 정부기관 및 기술 파트너와": [
    "We work with vessel operators, shipyards, public agencies and technology partners",
    "Chúng tôi cùng đơn vị vận hành tàu, nhà máy đóng tàu, cơ quan nhà nước và đối tác công nghệ"
  ],
  " 추진 시스템 전환을 함께 협의합니다.": [
    " to discuss propulsion system transitions.",
    " trao đổi về chuyển đổi hệ động lực."
  ],
  "이메일 문의하기 ↗": [
    "Send an enquiry ↗",
    "Gửi email tư vấn ↗"
  ],
  "공식 홈페이지 ↗": [
    "Official website ↗",
    "Website chính thức ↗"
  ],
  "공식 홈페이지": [
    "Official website",
    "Website chính thức"
  ],
  "주식회사 파로스마린": [
    "Pharos Marine Inc.",
    "Công ty Pharos Marine Inc."
  ],
  "울산광역시 남구 정광로 8, 102호": [
    "Room 102, 8 Jeonggwang-ro, Nam-gu, Ulsan, Republic of Korea",
    "Phòng 102, số 8 Jeonggwang-ro, Nam-gu, Ulsan, Hàn Quốc"
  ],
  "사업자등록번호 760-81-02318": [
    "Business registration no. 760-81-02318",
    "Mã đăng ký kinh doanh 760-81-02318"
  ],
  "제품 이미지 및 사양 출처: ": [
    "Product images and specifications: ",
    "Nguồn hình ảnh và thông số sản phẩm: "
  ],
  "© 2026 Pharos Marine. 제품 정보는 공식 자료 및 공개 보도를 바탕으로 정리했습니다.": [
    "© 2026 Pharos Marine. Product information is based on official materials and publicly reported sources.",
    "© 2026 Pharos Marine. Thông tin sản phẩm được tổng hợp từ tài liệu chính thức và các nguồn tin công khai."
  ],
  "파로스마린을 만나보세요.": [
    "Explore Pharos Marine.",
    "Khám phá Pharos Marine."
  ],
  "추진 기술부터 글로벌 사업과 협력까지.": [
    "From propulsion technology to global projects and partnerships.",
    "Từ công nghệ động lực đến dự án quốc tế và hợp tác."
  ],
  "림구동·전기·수소 추진 솔루션과 주요 사양을 확인하세요.": [
    "Explore rim-driven, electric and hydrogen propulsion solutions and specifications.",
    "Khám phá các giải pháp truyền động vành, điện, hydro và thông số chính."
  ],
  "해양 환경에 맞춘 자체 설계와 현장 검증 과정을 소개합니다.": [
    "Discover in-house engineering and field validation for the marine environment.",
    "Tìm hiểu thiết kế nội bộ và kiểm chứng thực địa trong môi trường hàng hải."
  ],
  "베트남 현지 파트너와 함께하는 수상교통 전환 사업.": [
    "Waterborne transport transitions with local partners in Vietnam.",
    "Dự án chuyển đổi giao thông đường thủy cùng đối tác tại Việt Nam."
  ],
  "울산에서 시작된 해양 추진 기술 기업, 파로스마린.": [
    "Marine propulsion engineering from Ulsan, South Korea.",
    "Doanh nghiệp công nghệ động lực hàng hải từ Ulsan, Hàn Quốc."
  ],
  "선박 전동화와 사업 제휴에 관해 문의하세요.": [
    "Discuss vessel electrification and business partnerships.",
    "Trao đổi về điện hóa tàu thuyền và hợp tác kinh doanh."
  ],
  "홈으로": [
    "Back to home",
    "Về trang chủ"
  ],
  "다음 페이지": [
    "Next chapter",
    "Trang tiếp theo"
  ],
  "현재 위치": [
    "Breadcrumb",
    "Đường dẫn"
  ],
  "전체 페이지": [
    "All pages",
    "Tất cả các trang"
  ],
  "설립": [
    "Founded",
    "Thành lập"
  ],
  "본사 소재지": [
    "Based in",
    "Trụ sở"
  ],
  "울산, 대한민국": [
    "Ulsan, South Korea",
    "Ulsan, Hàn Quốc"
  ],
  "추진 기술": [
    "Propulsion technology",
    "Công nghệ động lực"
  ],
  "림구동 · 전기 · 수소": [
    "Rim-drive · electric · hydrogen",
    "Truyền động vành · điện · hydro"
  ],
  "외부 소개 및 네트워크": [
    "Profiles and networks",
    "Hồ sơ và mạng lưới"
  ],
  "Pharos Marine 제품 도입 문의": [
    "Pharos Marine propulsion enquiry",
    "Yêu cầu tư vấn động lực Pharos Marine"
  ],
  "파로스마린 | 차세대 해양 추진 솔루션": [
    "Pharos Marine | Next-generation marine propulsion",
    "Pharos Marine | Động lực hàng hải thế hệ mới"
  ],
  "림구동, 전기 선외기, 수소연료전지 선외기. 기존 선박의 미래를 만드는 파로스마린.": [
    "Rim-drive, electric and hydrogen fuel-cell outboards. Pharos Marine builds the future of existing vessels.",
    "Truyền động vành, động cơ điện và động cơ pin nhiên liệu hydro ngoài tàu. Pharos Marine kiến tạo tương lai cho tàu thuyền hiện có."
  ],
  "MARINE PROPULSION": [
    "MARINE PROPULSION",
    "ĐỘNG LỰC HÀNG HẢI"
  ],
  "ULSAN · KOREA": [
    "ULSAN · KOREA",
    "ULSAN · HÀN QUỐC"
  ],
  "RIM-DRIVEN PROPULSION": [
    "RIM-DRIVEN PROPULSION",
    "ĐỘNG LỰC TRUYỀN ĐỘNG VÀNH"
  ],
  "SHAFTLESS · ELECTRIC": [
    "SHAFTLESS · ELECTRIC",
    "KHÔNG TRỤC · ĐIỆN"
  ],
  "OUR TECHNOLOGY": [
    "OUR TECHNOLOGY",
    "CÔNG NGHỆ CỦA CHÚNG TÔI"
  ],
  "ENGINEERED FOR THE SEA": [
    "ENGINEERED FOR THE SEA",
    "KỸ THUẬT CHO BIỂN CẢ"
  ],
  "IN-HOUSE CFD & BEMT": [
    "IN-HOUSE CFD & BEMT",
    "CFD & BEMT NỘI BỘ"
  ],
  "FIELD VALIDATION": [
    "FIELD VALIDATION",
    "KIỂM CHỨNG THỰC ĐỊA"
  ],
  "GLOBAL FIELD PROJECTS": [
    "GLOBAL FIELD PROJECTS",
    "DỰ ÁN THỰC ĐỊA QUỐC TẾ"
  ],
  "PHAROS MARINE · ULSAN, KOREA": [
    "PHAROS MARINE · ULSAN, KOREA",
    "PHAROS MARINE · ULSAN, HÀN QUỐC"
  ],
  "LET'S WORK TOGETHER": [
    "LET'S WORK TOGETHER",
    "CÙNG NHAU HỢP TÁC"
  ],
  "Rim-Driven Propulsion": [
    "SHAFTLESS ELECTRIC",
    "ĐỘNG LỰC KHÔNG TRỤC"
  ],
  "Electric Outboard": [
    "DROP-IN ELECTRIFICATION",
    "ĐIỆN HÓA LẮP THAY THẾ"
  ],
  "Hydrogen Outboard": [
    "FUEL CELL HYBRID",
    "PIN NHIÊN LIỆU LAI"
  ]
};
export const translator = (locale:Locale) => (key:string): string => locale==='ko' ? key : translations[key]?.[locale==='en'?0:1] ?? key;
export function pageMetadata(locale:Locale, chapter:Chapter) { const t = translator(locale); return {title: chapter==='home'?t('파로스마린 | 차세대 해양 추진 솔루션'):t(chapterNames[chapter])+' | Pharos Marine',description:t(chapter==='home'?'림구동, 전기 선외기, 수소연료전지 선외기. 기존 선박의 미래를 만드는 파로스마린.':chapterSummaries[chapter])}; }
