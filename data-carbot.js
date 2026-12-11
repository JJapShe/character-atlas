{
  const season = {
    label: "초이락 헬로카봇 시즌 1 아카이브",
    url: "https://hellocarbot.choirock.com/archive/season.php?season=1"
  };
  const catalog = {
    label: "초이락 카봇 정규 라인 아카이브",
    url: "https://hellocarbot.choirock.com/archive/carbot_line.php?line=main"
  };
  const video = (label, id) => ({ label, url: "https://www.youtube.com/watch?v=" + id });
  const cover = (id, title, credit = "헬로카봇 공식 채널") => ({
    url: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg",
    alt: title + " 영상 표지",
    caption: title + " 영상 표지",
    credit,
    sourceUrl: video(title, id).url
  });
  const episodeOne = video("브라보키즈 시즌 1 · 1화 내 친구! 헬로 카봇", "MaBBbr3Ss78");
  const episodeFifteen = video("브라보키즈 시즌 1 · 15화 도시의 영웅", "gkuDYScGPmU");
  const episodeTwentyThree = video("헬로카봇 공식 시즌 1 · 23화 펜타스톰의 탄생", "VKFMFU77axA");

  globalThis.atlasCarbot = [
    {
      id: "carbot-chatan",
      name: "차탄",
      aliases: ["Chatan"],
      role: "카봇을 부르는 친구",
      intro: "큐브를 돌려 카봇을 불러요.",
      description: "차탄은 초등학교 1학년이에요. 선물로 받은 큐브를 돌리다가 에이스를 만나요. 도움이 필요할 때 카봇 친구들을 불러요.",
      observe: "차탄은 큐브를 돌리기 전에 어떤 표정을 짓나요?",
      related: ["carbot-ace", "carbot-hawk", "carbot-meister", "carbot-bon"],
      sources: [season, episodeOne],
      media: [cover("MaBBbr3Ss78", "시즌 1 · 1화 내 친구! 헬로 카봇", "브라보키즈")]
    },
    {
      id: "carbot-ace",
      name: "에이스",
      aliases: ["카봇 에이스", "에이스 레스큐", "Ace"],
      role: "차탄의 첫 카봇 친구",
      intro: "차탄이 처음 만난 카봇이에요.",
      description: "에이스는 자동차에서 로봇으로 변신해요. 15화에서는 에이스 레스큐로 등장해 프론, 댄디와 함께 불이 난 곳으로 달려가요.",
      observe: "로봇이 되어도 자동차 바퀴가 어디에 남아 있나요?",
      related: ["carbot-chatan", "carbot-fron", "carbot-pentastorm"],
      sources: [season, episodeOne, episodeFifteen, video("헬로카봇 공식 시즌 1 · 에이스 짧은 영상", "CKEVLOGplI8")],
      media: [cover("CKEVLOGplI8", "시즌 1 · 에이스 짧은 영상")]
    },
    {
      id: "carbot-hawk",
      name: "호크",
      aliases: ["카봇 호크", "Hawk"],
      role: "캠핑장에서 만난 카봇",
      intro: "차탄이 캠핑을 갔을 때 처음 만난 카봇이에요.",
      description: "차탄네 가족이 캠핑장에 도착했는데, 텐트를 가져오는 차가 공사장에 빠졌어요. 호크는 이 이야기에 처음 나와요. 자동차극장에서는 에이스와 함께 등장해요.",
      observe: "호크가 자동차에서 로봇으로 바뀔 때, 가장 먼저 움직이는 곳은 어디인가요?",
      related: ["carbot-chatan", "carbot-ace", "carbot-fron"],
      sources: [season, video("헬로카봇 공식 시즌 1 · 4화 캠핑장에서 생긴 일", "jnbri_pT184"), video("헬로카봇 공식 시즌 1 · 호크 짧은 영상", "vZTB3gCK73E")],
      media: [cover("vZTB3gCK73E", "시즌 1 · 호크 짧은 영상")]
    },
    {
      id: "carbot-fron",
      name: "프론",
      aliases: ["카봇 프론", "프론 폴리스", "프론 경찰차", "Fron"],
      role: "경찰차로 변신하는 카봇",
      intro: "프론 폴리스는 경찰차 모습이에요.",
      description: "프론은 7화에서 호크와 함께 처음 나와요. 다음 이야기에서는 경찰차로 변신해 차탄과 함께 사고를 내고 도망친 차를 쫓아요.",
      observe: "어디를 보면 프론이 경찰차라는 걸 알 수 있나요?",
      related: ["carbot-chatan", "carbot-hawk", "carbot-pentastorm"],
      sources: [season, video("브라보키즈 시즌 1 · 8화 뺑소니를 잡아라", "9qomRMkGCZw"), video("헬로카봇 공식 시즌 1 · 프론 짧은 영상", "uWBX7OfGqe8")],
      media: [cover("uWBX7OfGqe8", "시즌 1 · 프론 짧은 영상")]
    },
    {
      id: "carbot-dandy",
      name: "댄디",
      aliases: ["카봇 댄디", "댄디 구급차", "댄디 뉴구급차", "댄디 앰뷸런스", "Dandy"],
      role: "구급차로 변신하는 카봇",
      intro: "댄디는 힘이 세고 구급차로도 변신해요.",
      description: "댄디가 처음 나타난 날, 차탄은 사라진 조각상을 찾고 있었어요. 댄디는 차탄과 함께 조각상을 가져간 도둑을 뒤쫓아요.",
      observe: "댄디가 구급차로 변신하면 지붕 위에 무엇이 보이나요?",
      related: ["carbot-chatan", "carbot-ace", "carbot-pentastorm"],
      sources: [season, video("브라보키즈 시즌 1 · 10화 조각상을 지켜라", "fUsLlAhCY8E"), episodeFifteen, catalog],
      media: [cover("fUsLlAhCY8E", "시즌 1 · 10화 조각상을 지켜라", "브라보키즈")]
    },
    {
      id: "carbot-sky",
      name: "스카이",
      aliases: ["카봇 스카이", "스카이 스와트", "스카이 S.W.A.T", "Sky"],
      role: "특수 경찰차 카봇",
      intro: "스카이는 차탄과 함께 은행에 가요.",
      description: "스카이는 특수 경찰차로 변신해요. 첫 등장에서는 태권도를 배우고 싶어 하는 차탄을 만나요. 둘은 은행에 갔다가 강도들과 마주쳐요.",
      observe: "스카이와 프론의 자동차 모습을 보면 어떤 점이 다른가요?",
      related: ["carbot-chatan", "carbot-fron", "carbot-pentastorm"],
      sources: [season, video("브라보키즈 시즌 1 · 16화 은행에서 생긴 일", "nJyv_KVC9Tc"), catalog],
      media: [cover("nJyv_KVC9Tc", "시즌 1 · 16화 은행에서 생긴 일", "브라보키즈")]
    },
    {
      id: "carbot-storm",
      name: "스톰",
      aliases: ["카봇 스톰", "Storm"],
      role: "펜타스톰의 몸통이 되는 카봇",
      intro: "커다란 트럭으로 변신하는 카봇이에요.",
      description: "다른 카봇들이 힘든 순간에 차탄의 큐브가 빛나고 스톰이 처음 나타나요. 스톰이 가운데에 서고 네 친구가 붙으면 펜타스톰이 돼요.",
      observe: "합체하고 나면 스톰은 몸의 어느 자리에 있나요?",
      related: ["carbot-chatan", "carbot-pentastorm"],
      sources: [season, episodeTwentyThree, video("브라보키즈 시즌 1 · 23화 펜타스톰의 탄생", "3boh5c_fKnQ")],
      media: [cover("VKFMFU77axA", "시즌 1 · 23화 펜타스톰의 탄생")]
    },
    {
      id: "carbot-pentastorm",
      name: "펜타스톰",
      aliases: ["펜타 스톰", "PentaStorm", "Penta Storm"],
      role: "다섯 카봇이 모인 합체 로봇",
      intro: "카봇 친구 다섯이 힘을 모아 하나가 돼요.",
      description: "스톰에 에이스, 프론, 댄디, 스카이가 붙으면 펜타스톰이 돼요. 23화에서 처음 합체하고, 마지막 화에서는 하늘에서 떨어지는 운석을 막아요.",
      observe: "펜타스톰의 양팔과 양발에 각각 어떤 카봇이 붙는지 찾아볼까요?",
      related: ["carbot-storm", "carbot-ace", "carbot-fron", "carbot-dandy", "carbot-sky"],
      sources: [season, episodeTwentyThree, video("헬로카봇 공식 시즌 1 · 펜타스톰 짧은 영상", "m2vuy5569PI")],
      media: [cover("m2vuy5569PI", "시즌 1 · 펜타스톰 짧은 영상")]
    },
    {
      id: "carbot-meister",
      name: "마이스터",
      aliases: ["카봇 마이스터", "포니 마이스터", "Meister"],
      role: "카봇들의 스승",
      intro: "차탄과 카봇들에게 힘이 되어 주는 스승이에요.",
      observe: "마이스터가 변신하면 빨간 자동차 문이 어디에 있나요?",
      related: ["carbot-chatan", "carbot-ace"]
    },
    {
      id: "carbot-bon",
      name: "본",
      aliases: ["카봇 본", "제네시스 쿠페 본", "Bon"],
      role: "비밀 임무를 맡는 카봇",
      intro: "스파이처럼 단서를 찾는 카봇이에요.",
      observe: "로봇이 된 본의 어깨에도 자동차 바퀴가 보이나요?",
      related: ["carbot-chatan", "carbot-hawk"]
    },
    {
      id: "carbot-arti",
      name: "아티",
      aliases: ["쏘나타 아티", "Arti"],
      role: "장군 같은 카봇",
      intro: "장군처럼 말하는 쏘나타 카봇이에요.",
      observe: "아티가 든 방패는 어떤 모양인가요?",
      related: ["carbot-meister", "carbot-road-saver", "carbot-saver"]
    },
    {
      id: "carbot-trio",
      name: "카봇 삼총사",
      aliases: ["삼총사"],
      role: "팀워크가 좋은 카봇 셋",
      intro: "나이트, 루크, 폰이 언제나 함께 움직여요.",
      observe: "그림 속 삼총사를 색깔로 구분해 볼까요?",
      related: ["carbot-knight", "carbot-rook", "carbot-pawn"]
    },
    {
      id: "carbot-knight",
      name: "나이트",
      aliases: ["카봇 나이트", "Knight"],
      role: "삼총사의 리더",
      intro: "삼총사가 무엇을 할지 결정하는 카봇이에요.",
      observe: "나이트의 자동차 바퀴는 로봇이 된 뒤 어디에 남나요?",
      related: ["carbot-trio", "carbot-rook", "carbot-pawn"]
    },
    {
      id: "carbot-rook",
      name: "루크",
      aliases: ["카봇 루크", "Rook"],
      role: "삼총사의 행동대장",
      intro: "일이 정해지면 가장 먼저 움직여요.",
      observe: "루크의 몸 어디에서 경찰차의 흔적을 볼 수 있나요?",
      related: ["carbot-trio", "carbot-knight", "carbot-pawn"]
    },
    {
      id: "carbot-pawn",
      name: "폰",
      aliases: ["카봇 폰", "Pawn"],
      role: "삼총사의 아이디어 담당",
      intro: "삼총사에게 새로운 방법을 알려 줘요.",
      observe: "폰의 그림에서 자동차 부품처럼 보이는 곳을 찾아볼까요?",
      related: ["carbot-trio", "carbot-knight", "carbot-rook"]
    },
    {
      id: "carbot-true",
      name: "트루",
      aliases: ["고스트체이서 트루", "True"],
      role: "미래에서 온 늑대 카봇",
      intro: "보름달빛을 받으면 몸이 커져요.",
      observe: "트루의 늑대 귀와 이빨은 어디에 있나요?",
      related: ["carbot-ugaba", "carbot-k-cops"]
    },
    {
      id: "carbot-saver",
      name: "세이버",
      aliases: ["에어로시티 세이버", "Saver"],
      role: "버스 카봇",
      intro: "몸집이 큰 친절한 버스 로봇이에요.",
      observe: "세이버가 로봇이 되면 버스 창문은 어디에 있나요?",
      related: ["carbot-road-saver", "carbot-arti", "carbot-meister"]
    },
    {
      id: "carbot-road-saver",
      name: "로드세이버",
      aliases: ["Road Saver"],
      role: "버스와 택시 합체 로봇",
      intro: "버스 한 대와 택시 두 대가 합체해요.",
      observe: "커다란 버스와 작은 택시가 각각 어느 부분에 있는지 찾아볼까요?",
      related: ["carbot-saver", "carbot-arti", "carbot-meister"]
    },
    {
      id: "carbot-ugaba",
      name: "우가바",
      aliases: ["Ugaba"],
      role: "고릴라 카봇",
      intro: "장난기 많은 미래의 고릴라 카봇이에요.",
      observe: "우가바의 긴 팔과 큼직한 손을 찾아볼까요?",
      related: ["carbot-true", "carbot-king-guys"]
    },
    {
      id: "carbot-goldrex",
      name: "골드렉스",
      aliases: ["Goldrex"],
      role: "드래곤 카봇",
      intro: "드래곤처럼 하늘을 오래 날 수 있어요.",
      observe: "골드렉스의 드래곤 날개가 접히는 곳은 어디인가요?",
      related: ["carbot-king-guys", "carbot-mighty-guard"]
    },
    {
      id: "carbot-king-guys",
      name: "킹가이즈",
      aliases: ["King Guys"],
      role: "네 모습으로 변신하는 카봇",
      intro: "사람형 로봇, 독수리, 상어, 사자로 바뀌어요.",
      observe: "킹가이즈의 여러 모습에서 같은 색을 찾아볼까요?",
      related: ["carbot-goldrex", "carbot-ugaba"]
    },
    {
      id: "carbot-mighty-guard",
      name: "마이티가드",
      aliases: ["마이티 가드", "Mighty Guard"],
      role: "소방 구조대 합체 카봇",
      intro: "소방차와 소방 헬기 등 네 대가 합체해요.",
      observe: "헬기의 날개가 로봇의 어디에 보이나요?",
      related: ["carbot-ready", "carbot-cure", "carbot-guard", "carbot-help"]
    },
    {
      id: "carbot-ready",
      name: "레디",
      aliases: ["카봇 레디"],
      role: "소방지휘차",
      intro: "마이티가드 구조대를 이끄는 소방지휘차예요.",
      observe: "레디의 지붕에 있는 등은 무슨 색인가요?",
      related: ["carbot-mighty-guard", "carbot-guard", "carbot-cure", "carbot-help"]
    },
    {
      id: "carbot-super-patrol",
      name: "슈퍼패트론",
      aliases: ["슈퍼 패트론"],
      role: "어린이를 지키는 합체 로봇",
      intro: "패트론, 스키드, 다이어, 리프가 힘을 합쳐요.",
      observe: "합체 로봇의 팔과 다리는 서로 어떤 색으로 구분되나요?",
      related: ["carbot-patron-s", "carbot-dire-ex", "carbot-patron"]
    },
    {
      id: "carbot-baduk",
      name: "바둑이",
      aliases: ["차바둑"],
      role: "차탄의 반려견",
      intro: "차탄과 함께 뛰어노는 강아지예요.",
      observe: "바둑이의 얼굴에 어떤 색 무늬가 있나요?",
      related: ["carbot-chatan", "carbot-ace"]
    },
    {
      id: "carbot-chasan",
      name: "차산",
      aliases: ["차 형사"],
      role: "차탄의 아빠",
      intro: "가족을 아끼는 경찰 형사예요.",
      observe: "차산이 입은 재킷과 바지는 각각 무슨 색인가요?",
      related: ["carbot-chatan", "carbot-dahae", "carbot-k-cops"]
    },
    {
      id: "carbot-dahae",
      name: "전다해",
      aliases: ["차탄 엄마"],
      role: "차탄의 엄마",
      intro: "어려운 일이 생기면 먼저 나서는 엄마예요.",
      observe: "전다해의 머리 모양은 차탄과 어떻게 다른가요?",
      related: ["carbot-chatan", "carbot-chasan"]
    },
    {
      id: "carbot-k-cops",
      name: "K-캅스",
      aliases: ["케이캅스", "K캅스"],
      role: "경찰 수사대 합체 카봇",
      intro: "경찰차, 경찰 헬기, 경찰 버스가 한데 모여요.",
      observe: "경찰 헬기에서 온 부분을 찾아볼까요?",
      related: ["carbot-thunder", "carbot-speed", "carbot-turbo", "carbot-cops"]
    },
    {
      id: "carbot-thunder",
      name: "썬더",
      aliases: ["카봇 썬더", "Thunder"],
      role: "K-캅스 경찰 헬리콥터",
      intro: "하늘에서 수사대를 돕는 헬리콥터예요.",
      observe: "썬더의 지붕 위에서 무엇이 돌까요?",
      related: ["carbot-k-cops", "carbot-speed", "carbot-cops"]
    },
    {
      id: "carbot-speed",
      name: "스피드",
      aliases: ["카봇 스피드", "Speed"],
      role: "K-캅스 경찰 지휘차",
      intro: "수사대 친구들을 이끄는 지휘차예요.",
      observe: "경찰 지휘차의 앞모습에서 무엇이 눈에 띄나요?",
      related: ["carbot-k-cops", "carbot-thunder", "carbot-turbo"]
    },
    {
      id: "carbot-turbo",
      name: "터보",
      aliases: ["카봇 터보", "Turbo"],
      role: "K-캅스 경찰 장갑차",
      intro: "튼튼한 경찰 장갑차예요.",
      observe: "터보의 튼튼한 차체를 어느 쪽에서 잘 볼 수 있나요?",
      related: ["carbot-k-cops", "carbot-speed", "carbot-cops"]
    },
    {
      id: "carbot-cops",
      name: "캅스",
      aliases: ["카봇 캅스", "Cops"],
      role: "K-캅스 경찰 버스",
      intro: "큰 경찰 버스이면서 깜찍한 면도 있어요.",
      observe: "캅스의 긴 창문을 세어 볼까요?",
      related: ["carbot-k-cops", "carbot-thunder", "carbot-turbo"]
    },
    {
      id: "carbot-patron",
      name: "패트론",
      aliases: ["카봇 패트론", "Patron"],
      role: "어린이를 지키는 스쿨버스",
      intro: "스쿨버스로 변해 어린이를 보호해요.",
      observe: "패트론의 몸에서 버스 창문처럼 보이는 곳을 찾아볼까요?",
      related: ["carbot-skid", "carbot-patron-s", "carbot-super-patrol"]
    },
    {
      id: "carbot-skid",
      name: "스키드",
      aliases: ["카봇 스키드", "Skid"],
      role: "빠르게 달리는 경찰차",
      intro: "자신감 넘치고 아주 빠른 경찰차예요.",
      observe: "로봇이 된 스키드의 얼굴을 잘 살펴볼까요?",
      related: ["carbot-patron", "carbot-patron-s", "carbot-super-patrol"]
    },
    {
      id: "carbot-patron-s",
      name: "패트론S",
      aliases: ["패트론 에스", "Patron S"],
      role: "스쿨버스와 경찰차 합체 카봇",
      intro: "패트론의 보호 능력과 스키드의 빠르기를 함께 써요.",
      observe: "스키드가 붙는 가슴 부분을 찾아볼까요?",
      related: ["carbot-patron", "carbot-skid", "carbot-super-patrol"]
    },
    {
      id: "carbot-dire",
      name: "다이어",
      aliases: ["카봇 다이어", "Dyre"],
      role: "사다리를 쓰는 소방 카봇",
      intro: "빨간 소방차로 바뀌는 구조 로봇이에요.",
      observe: "다이어의 구조 사다리를 찾아볼까요?",
      related: ["carbot-leaf", "carbot-dire-ex", "carbot-super-patrol"]
    },
    {
      id: "carbot-leaf",
      name: "리프",
      aliases: ["카봇 리프", "Leaf"],
      role: "구급차 카봇",
      intro: "구급차로 변해 친구를 병원으로 데려다줘요.",
      observe: "로봇이 된 리프의 몸에서 구급차의 색과 표시를 찾아볼까요?",
      related: ["carbot-dire", "carbot-dire-ex", "carbot-dandy"]
    },
    {
      id: "carbot-dire-ex",
      name: "다이어EX",
      aliases: ["다이어 엑스", "Dyre EX"],
      role: "소방차와 구급차 합체 카봇",
      intro: "소방차 다이어와 구급차 리프가 한 로봇이 돼요.",
      observe: "리프의 경광등은 합체한 뒤 어디에 있나요?",
      related: ["carbot-dire", "carbot-leaf", "carbot-super-patrol"]
    },
    {
      id: "carbot-proud-jet",
      name: "프라우드제트",
      aliases: ["프라우드 제트"],
      role: "카봇 건설대 1호",
      intro: "프라우드와 제스티가 두 대로 합체해요.",
      observe: "합체 뒤 트럭에서 온 커다란 바퀴를 찾아볼까요?",
      related: ["carbot-buildian", "carbot-star-blaster", "carbot-hyper-buildian"]
    },
    {
      id: "carbot-star-blaster",
      name: "스타블래스터",
      aliases: ["스타 블래스터"],
      role: "카봇 건설대 2호",
      intro: "블래스터와 스타비가 합체하는 건설 로봇이에요.",
      observe: "두 팔에서 드릴처럼 뾰족한 곳을 찾아볼까요?",
      related: ["carbot-proud-jet", "carbot-buildian", "carbot-hyper-buildian"]
    },
    {
      id: "carbot-buildian",
      name: "빌디언",
      aliases: ["Buildian"],
      role: "중장비 합체 카봇",
      intro: "프라우드제트와 스타블래스터가 다시 합체해요.",
      observe: "빌디언의 그림에서 서로 다른 중장비 부품을 찾아볼까요?",
      related: ["carbot-proud-jet", "carbot-star-blaster", "carbot-hyper-buildian"]
    },
    {
      id: "carbot-hyper-buildian",
      name: "하이퍼빌디언",
      aliases: ["하이퍼 빌디언"],
      role: "여섯 대가 모인 건설 로봇",
      intro: "빌디언에 듀크와 크랜이 힘을 더해요.",
      observe: "빌디언 그림과 나란히 보면 어떤 부분이 새로 보이나요?",
      related: ["carbot-buildian", "carbot-proud-jet", "carbot-star-blaster"]
    },
    {
      id: "carbot-armor-dizer",
      name: "아머다이저",
      aliases: ["아머 다이저"],
      role: "우정의 합체 카봇",
      intro: "킹다이저와 아머포스가 힘을 합쳐요.",
      observe: "아머다이저의 등이나 팔에 어떤 장비가 붙어 있나요?",
      related: ["carbot-hyper-buildian", "carbot-king-guys"]
    },
    {
      id: "carbot-mega-bold",
      name: "메가볼드",
      aliases: ["메가 볼드"],
      role: "용기 넘치는 트럭 카봇",
      intro: "뭐든 한 번 해 보려는 트럭 카봇이에요.",
      observe: "메가볼드 어깨의 긴 배기관을 찾아볼까요?",
      related: ["carbot-meister", "carbot-storm"]
    },
    {
      id: "carbot-hyper-cops",
      name: "하이퍼캅스",
      aliases: ["하이퍼 캅스"],
      role: "드론 경찰 합체 카봇",
      intro: "경찰 카봇 네 대가 합체해요.",
      observe: "드론에서 온 회전날개가 보이나요?",
      related: ["carbot-drocop", "carbot-egry-boom", "carbot-prudi-boom", "carbot-supporty-boom"]
    },
    {
      id: "carbot-drocop",
      name: "드로캅",
      aliases: ["카봇 드로캅", "Drocop"],
      role: "드론과 경찰차 카봇",
      intro: "자동차와 드론으로 모두 변신해요.",
      observe: "드로캅이 날 때 돌아가는 부분은 어디에 있나요?",
      related: ["carbot-hyper-cops", "carbot-egry-boom", "carbot-supporty-boom"]
    },
    {
      id: "carbot-egry-boom",
      name: "이그리붐",
      aliases: ["카봇 이그리붐", "Egry Boom"],
      role: "빠르게 달리는 경찰 카봇",
      intro: "빠르게 달리는 하이퍼캅스 팀의 경찰차예요.",
      observe: "이그리붐의 몸에서 자동차 앞부분을 찾아볼까요?",
      related: ["carbot-hyper-cops", "carbot-drocop", "carbot-prudi-boom"]
    },
    {
      id: "carbot-prudi-boom",
      name: "푸르디붐",
      aliases: ["카봇 푸르디붐", "Prudi Boom"],
      role: "경찰 SUV 카봇",
      intro: "하이퍼캅스 팀에서 왼팔을 맡아요.",
      observe: "푸르디붐이 자동차일 때 있던 바퀴는 로봇의 어디에 있나요?",
      related: ["carbot-hyper-cops", "carbot-drocop", "carbot-egry-boom"]
    },
    {
      id: "carbot-supporty-boom",
      name: "서포티붐",
      aliases: ["카봇 서포티붐", "Supporty Boom"],
      role: "경찰 장갑차 카봇",
      intro: "튼튼한 몸으로 하이퍼캅스의 양발을 만들어요.",
      observe: "서포티붐의 튼튼한 장갑은 몸의 어느 곳을 덮고 있나요?",
      related: ["carbot-hyper-cops", "carbot-drocop", "carbot-turbo"]
    },
    {
      id: "carbot-star-guardian",
      name: "스타가디언",
      aliases: ["스타 가디언"],
      role: "재난 구조 합체 카봇",
      intro: "이름에 스타가 붙은 네 친구가 합체해요.",
      observe: "어느 쪽 팔에서 헬리콥터의 흔적을 볼 수 있나요?",
      related: ["carbot-polistar", "carbot-skystar", "carbot-firestar", "carbot-ironstar"]
    },
    {
      id: "carbot-polistar",
      name: "폴리스타",
      aliases: ["카봇 폴리스타", "Polistar"],
      role: "특수기동대 경찰차",
      intro: "시민을 지키는 스타가디언 팀의 경찰차예요.",
      observe: "폴리스타의 몸에서 경찰차일 때의 부품을 찾아볼까요?",
      related: ["carbot-star-guardian", "carbot-skystar", "carbot-firestar"]
    },
    {
      id: "carbot-skystar",
      name: "스카이스타",
      aliases: ["카봇 스카이스타", "Skystar"],
      role: "과학수사를 하는 경찰 헬기",
      intro: "단서를 과학으로 살피는 경찰 헬리콥터예요.",
      observe: "프로펠러가 달린 부분을 찾아볼까요?",
      related: ["carbot-star-guardian", "carbot-polistar", "carbot-ironstar"]
    },
    {
      id: "carbot-firestar",
      name: "파이어스타",
      aliases: ["카봇 파이어스타", "Firestar"],
      role: "소방차로 변신하는 카봇",
      intro: "불이 나면 앞장서 달려가는 소방차예요.",
      observe: "파이어스타의 소방 장비는 어디에 있나요?",
      related: ["carbot-star-guardian", "carbot-polistar", "carbot-ironstar"]
    },
    {
      id: "carbot-ironstar",
      name: "아이언스타",
      aliases: ["카봇 아이언스타", "Ironstar"],
      role: "드릴을 쓰는 재난 구조 카봇",
      intro: "큰 드릴 장비로 막힌 곳을 살펴요.",
      observe: "드릴이 돌 때 뾰족한 끝은 어느 쪽으로 향할까요?",
      related: ["carbot-star-guardian", "carbot-firestar", "carbot-skystar"]
    },
    {
      id: "carbot-panda-king",
      name: "판다킹",
      aliases: ["Panda King"],
      role: "말하는 판다 친구",
      intro: "몸을 부풀려 하늘에 뜨는 판다예요.",
      observe: "판다킹의 얼굴에서 검은 부분과 흰 부분을 찾아볼까요?",
      related: ["carbot-chatan", "carbot-pengto", "carbot-ugaba"]
    },
    {
      id: "carbot-suzie",
      name: "수지",
      aliases: ["배수지"],
      role: "차탄의 소꿉친구",
      intro: "유치원 때부터 차탄과 친했어요.",
      observe: "수지의 머리 모양은 차탄과 어떻게 다른가요?",
      related: ["carbot-chatan", "carbot-janggun", "carbot-pengto"]
    },
    {
      id: "carbot-janggun",
      name: "황장군",
      aliases: ["장군"],
      role: "우주를 좋아하는 차탄의 친구",
      intro: "망원경으로 하늘 보는 걸 좋아해요.",
      observe: "장군이의 표정은 어떻게 보이나요?",
      related: ["carbot-chatan", "carbot-suzie"]
    },
    {
      id: "carbot-pengto",
      name: "펭토킹",
      aliases: ["Pengto King"],
      role: "말하는 펭귄 친구",
      intro: "남극에서 차탄에게 온 펭귄이에요.",
      observe: "펭토킹의 몸에서 펭귄을 닮은 부리와 날개를 찾아볼까요?",
      related: ["carbot-chatan", "carbot-hawk", "carbot-panda-king"]
    },
    {
      id: "carbot-cure",
      name: "큐어",
      aliases: ["카봇 큐어", "Cure"],
      role: "마이티가드 소방구급차",
      intro: "다친 사람을 돌보는 소방구급차예요.",
      observe: "큐어의 차체에서 구급차라는 단서를 찾아볼까요?",
      related: ["carbot-mighty-guard", "carbot-ready", "carbot-leaf"]
    },
    {
      id: "carbot-guard",
      name: "가드",
      aliases: ["카봇 가드", "Guard"],
      role: "마이티가드 소방차",
      intro: "불 끄는 일을 좋아하는 소방차예요.",
      observe: "가드가 불을 끌 때 쓰는 장비를 찾아볼까요?",
      related: ["carbot-mighty-guard", "carbot-ready", "carbot-help"]
    },
    {
      id: "carbot-help",
      name: "헬프",
      aliases: ["카봇 헬프", "Help"],
      role: "마이티가드 소방 헬기",
      intro: "하늘에서 구조를 돕는 소방 헬리콥터예요.",
      observe: "헬프의 프로펠러는 어디에 달려 있나요?",
      related: ["carbot-mighty-guard", "carbot-ready", "carbot-guard"]
    },
    {
      id: "carbot-proud",
      name: "프라우드",
      role: "광산용 덤프트럭",
      intro: "큰 짐을 나르는 빨간 덤프트럭이에요.",
      observe: "짐을 싣는 커다란 적재함을 찾아볼까요?",
      related: ["carbot-proud-jet", "carbot-buildian", "carbot-storm"]
    },
    {
      id: "carbot-blaster",
      name: "블래스터",
      role: "드릴로 땅을 파는 카봇",
      intro: "파란 몸 앞에 큼직한 드릴이 있어요.",
      observe: "블래스터 앞에 튀어나온 드릴은 몇 개가 보이나요?",
      related: ["carbot-starby", "carbot-star-blaster", "carbot-buildian"]
    },
    {
      id: "carbot-starby",
      name: "스타비",
      role: "연두색 불도저 카봇",
      intro: "커다란 삽으로 흙을 밀어내는 불도저예요.",
      observe: "스타비의 넓적한 삽이 어느 쪽에 있나요?",
      related: ["carbot-blaster", "carbot-star-blaster", "carbot-hyper-buildian"]
    }
  ];
}
