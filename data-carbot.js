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
    }
  ];
}
