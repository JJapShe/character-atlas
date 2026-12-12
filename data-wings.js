globalThis.atlasWings = (() => {
  const licensing = {
    label: '퍼니플럭스 캐릭터 소개',
    url: 'https://inabooth.io/ko/ip/INB-0OKV-TLJD',
  };
  const guide = {
    label: 'Tiny Pop 캐릭터 안내',
    url: 'https://dxzzl9f8kqexi.cloudfront.net/wp-content/uploads/2021/10/20183415/super_wings_booklet_a4_aw_tinypop.pdf#page=3',
  };
  const seasonFour = {
    label: '슈퍼윙스 공식 시즌 4 예고편',
    url: 'https://www.youtube.com/watch?v=a8qmyq1Ya2Y',
  };

  return [
    {
      id: 'wings-jett',
      name: '호기',
      aliases: ['Jett', '제트'],
      role: '배달 비행기',
      intro: '빨간 날개로 선물 상자를 배달해요.',
      description: '호기는 세계 곳곳의 아이들에게 상자를 가져다줘요. 배달하다 어려운 일이 생기면 친구들에게 도움을 청해요.',
      observe: '호기의 빨간 날개는 어디에 있을까요?',
      related: ['wings-dizzy', 'wings-donnie', 'wings-jerome'],
      sources: [licensing, guide],
      media: [{
        url: "https://inabooth.io/_next/image?url=https%3A%2F%2Fstorage.googleapis.com%2Finabooth-prod.firebasestorage.app%2Fproduction%2Fcharacter-files%2F0ded8bcc-3cf5-4f92-bb12-9162868ff538.jpg&w=3840&q=75",
        alt: "호기 공식 한국어 소개 그림",
        caption: "호기 공식 한국어 소개 그림",
        credit: "퍼니플럭스 · 이나부스",
        sourceUrl: "https://inabooth.io/ko/ip/INB-0OKV-TLJD",
      }],
    },
    {
      id: 'wings-dizzy',
      name: '아리',
      aliases: ['Dizzy', '디지'],
      role: '구조 헬리콥터',
      intro: '분홍 헬리콥터 아리가 친구를 구하러 날아가요.',
      description: '아리는 머리 위의 날개를 빙빙 돌려 날아요. 위험한 곳에 있는 친구를 구할 때는 구조 줄을 써요.',
      observe: '아리의 빙빙 도는 날개를 손가락으로 가리켜 볼까요?',
      related: ['wings-jett', 'wings-paul', 'wings-mira'],
      sources: [licensing, guide],
      media: [{
        url: "https://inabooth.io/_next/image?url=https%3A%2F%2Fstorage.googleapis.com%2Finabooth-prod.firebasestorage.app%2Fproduction%2Fcharacter-files%2Fbd349991-429d-4d00-b3ae-c8c8019935cb.jpg&w=3840&q=75",
        alt: "아리 공식 한국어 소개 그림",
        caption: "아리 공식 한국어 소개 그림",
        credit: "퍼니플럭스 · 이나부스",
        sourceUrl: "https://inabooth.io/ko/ip/INB-0OKV-TLJD",
      }],
    },
    {
      id: 'wings-donnie',
      name: '도니',
      aliases: ['Donnie'],
      role: '만들기 비행기',
      intro: '고장 난 물건을 뚝딱 고치는 노란 친구예요.',
      description: '도니는 공구 상자에서 연장을 꺼내요. 물건을 고치고 친구에게 필요한 것도 만들어요.',
      observe: '도니의 몸에서 노란 곳을 찾아볼까요?',
      related: ['wings-jett', 'wings-astra'],
      sources: [licensing, guide],
      media: [{
        url: "https://inabooth.io/_next/image?url=https%3A%2F%2Fstorage.googleapis.com%2Finabooth-prod.firebasestorage.app%2Fproduction%2Fcharacter-files%2Fc7c73060-473d-431f-9c90-a1ddaf7eea60.jpg&w=3840&q=75",
        alt: "도니 공식 한국어 소개 그림",
        caption: "도니 공식 한국어 소개 그림",
        credit: "퍼니플럭스 · 이나부스",
        sourceUrl: "https://inabooth.io/ko/ip/INB-0OKV-TLJD",
      }],
    },
    {
      id: 'wings-jerome',
      name: '재롬',
      aliases: ['Jerome', '제롬'],
      role: '묘기 비행기',
      intro: '파란 재롬은 하늘에서 멋진 묘기를 보여 줘요.',
      description: '재롬은 비행 묘기도 잘하고 춤추기도 좋아해요. 호기나 아리가 어려울 때 달려와 도와줘요.',
      observe: '재롬의 파란 몸에서 노란 부분을 찾아볼까요?',
      related: ['wings-jett', 'wings-dizzy'],
      sources: [
        { label: '슈퍼윙스 공식 재롬 영상', url: 'https://www.youtube.com/watch?v=bsi2MsaGfew' },
        guide,
      ],
      media: [{
        url: "https://i.namu.wiki/i/23ALfkHwC1cwbEpX4RwCy4MFTBp5ZNYoVgjWNmJxzHFaXte7UuImTNGKiH_LznWQUX_czaIDv3kD26fDDpmGGRt4IXl0tRim0wrAkv6sc0h4JHXRkzjuyUDz1srVsbhL6QOiB9qjNcVI9bfjok8mFA.webp",
        alt: "재롬의 로봇 모습",
        caption: "재롬의 로봇 모습",
        credit: "나무위키 이미지",
        sourceUrl: "https://namu.wiki/w/%EC%9E%AC%EB%A1%AC#s-1",
      }],
    },
    {
      id: 'wings-mira',
      name: '미나',
      aliases: ['Mira'],
      role: '잠수 비행기',
      intro: '초록 비행기 미나는 물속에도 쏙 들어가요.',
      description: '미나는 하늘을 날고 바닷속으로 잠수해요. 물속에서 도움이 필요할 때 호기와 함께 나서요.',
      observe: '미나의 몸에서 초록색이 어디에 있나요?',
      related: ['wings-jett', 'wings-dizzy', 'wings-bello'],
      sources: [
        { label: '슈퍼윙스 공식 미나 영상', url: 'https://www.youtube.com/watch?v=q1Kazpq-mQo' },
        guide,
      ],
      media: [{
        url: "https://i.namu.wiki/i/MBK9-hlGU_PSaXhrRITF0IK7CuKbtp8b5WIfZizuKQUhnYxiL1meLVzsEbdO5jJkx3B3a3HpfDS0EjX5cUZ28ngwONxw6fkQjGjV1xHAaSFpxQfu2w1zubw9WyUJhq-JgInpghs6tWCgnn65HaKWqg.webp",
        alt: "미나의 로봇 모습",
        caption: "미나의 로봇 모습",
        credit: "나무위키 이미지",
        sourceUrl: "https://namu.wiki/w/%EB%AF%B8%EB%82%98(%EC%B6%9C%EB%8F%99!%20%EC%8A%88%ED%8D%BC%EC%9C%99%EC%8A%A4)#s-1",
      }],
    },
    {
      id: 'wings-paul',
      name: '봉반장',
      aliases: ['Paul', '폴'],
      role: '경찰 비행기',
      intro: '봉반장은 공항을 살피는 경찰 비행기예요.',
      description: '봉반장은 공항을 돌며 비행기와 짐이 안전한지 살펴요. 문제가 생기면 작은 단서도 잘 찾아요.',
      observe: '봉반장의 파란색과 흰색은 각각 어디에 있을까요?',
      related: ['wings-jett', 'wings-dizzy'],
      sources: [licensing, guide],
      media: [{
        url: "https://inabooth.io/_next/image?url=https%3A%2F%2Fstorage.googleapis.com%2Finabooth-prod.firebasestorage.app%2Fproduction%2Fcharacter-files%2F71391fb5-8972-4b28-9643-aa6f42161026.jpg&w=3840&q=75",
        alt: "봉반장 공식 한국어 소개 그림",
        caption: "봉반장 공식 한국어 소개 그림",
        credit: "퍼니플럭스 · 이나부스",
        sourceUrl: "https://inabooth.io/ko/ip/INB-0OKV-TLJD",
      }],
    },
    {
      id: 'wings-astra',
      name: '샛별',
      aliases: ['Astra', '아스트라'],
      role: '우주 비행기',
      intro: '샛별은 별이 반짝이는 우주로 날아가요.',
      description: '하얀 우주 비행기 샛별은 과학을 좋아해요. 우주에서 궁금한 일이나 어려운 일이 생기면 친구들을 도와줘요.',
      observe: '샛별의 눈은 무슨 색인가요?',
      related: ['wings-jett', 'wings-donnie'],
      sources: [
        licensing,
        seasonFour,
        { label: '스페인 슈퍼윙스 캐릭터 소개', url: 'https://www.superwings.es/personaje/astra_new' },
      ],
      media: [{
        url: 'https://inabooth.io/_next/image?q=75&url=https%3A%2F%2Fstorage.googleapis.com%2Finabooth-prod.firebasestorage.app%2Fproduction%2Fcharacter-files%2F0474ab99-ee5e-4b6c-a0ab-e9f980f56e97.jpg&w=3840',
        alt: '하얀 몸과 파란 눈을 가진 우주 비행기 샛별',
        caption: '샛별의 캐릭터 소개 그림',
        credit: '퍼니플럭스 · 이나부스',
        sourceUrl: licensing.url,
      }],
    },
    {
      id: 'wings-bello',
      name: '주주',
      aliases: ['Bello', '벨로'],
      role: '동물을 돕는 비행기',
      intro: '줄무늬 비행기 주주는 동물과 이야기해요.',
      description: '주주는 동물 말을 알아들어요. 동물이 무슨 말을 하는지 호기와 아이들에게 알려 줘요.',
      observe: '주주의 몸에서 얼룩말 같은 줄무늬를 찾아볼까요?',
      related: ['wings-jett', 'wings-mira', 'wings-grand-albert', 'wings-todd'],
      sources: [
        { label: '슈퍼윙스 공식 주주 영상', url: 'https://www.youtube.com/watch?v=_UvhkVrEhk8' },
        guide,
      ],
      media: [{
        url: "https://i.namu.wiki/i/5BFW4u54l0HSteNXQpIiN6dOAtjWH6WXGl7BH6H45VyisiBgICzPCI7AcEPpA-TVQdgCZarhHOus7z5gBTluWrTRd5_TVNIRUkXV_n5uIVKiACG-Du1ZijOw0zOUobrhkffUT3uo3lk5DiygQSl73w.webp",
        alt: "주주의 로봇 모습",
        caption: "주주의 로봇 모습",
        credit: "나무위키 이미지",
        sourceUrl: "https://namu.wiki/w/%EC%B6%9C%EB%8F%99!%20%EC%8A%88%ED%8D%BC%EC%9C%99%EC%8A%A4/%EB%93%B1%EC%9E%A5%EC%9D%B8%EB%AC%BC#s-2",
      }],
    },
    {
      id: 'wings-grand-albert',
      name: '다알지 할아버지',
      aliases: ['Grand Albert', '다알지'],
      role: '탐험가 출신 비행기',
      intro: '예전에 세상을 누비던 탐험가예요.',
      observe: '할아버지의 날개는 위아래로 몇 층인가요?',
      related: ['wings-bello', 'wings-todd', 'wings-jett']
    },
    {
      id: 'wings-todd',
      name: '두두',
      aliases: ['Todd'],
      role: '땅굴을 파는 비행기',
      intro: '코에 달린 커다란 드릴로 땅굴을 파요.',
      observe: '두두의 노란 안전모와 둥근 드릴을 찾아볼까요?',
      related: ['wings-grand-albert', 'wings-bello']
    },
    {
      id: 'wings-jimbo',
      name: '코보',
      role: '첫 관제사',
      intro: '관제탑에서 호기에게 배달 소식을 알려 줘요.',
      observe: '코보가 쓰고 있는 모자를 찾아볼까요?',
      related: ['wings-jett', 'wings-sky']
    },
    {
      id: 'wings-big-wing',
      name: '빅윙',
      role: '대형 여객기',
      intro: '커다란 날개를 가진 여객기예요.',
      observe: '빅윙의 날개에 엔진이 몇 개 보이나요?',
      related: ['wings-jett', 'wings-jimbo']
    },
    {
      id: 'wings-roy',
      name: '꽁지',
      aliases: ['Roy', '로이'],
      role: '공항 카트',
      intro: '작은 기차처럼 생긴 공항 카트예요.',
      observe: '꽁지의 바퀴는 몸의 어디에 있나요?',
      related: ['wings-donnie', 'wings-jimbo']
    },
    {
      id: 'wings-sechan',
      name: '세찬',
      role: '남극 비행기',
      intro: '남극 이야기에서 만나는 비행기예요.',
      observe: '세찬의 프로펠러가 달린 곳을 찾아볼까요?',
      related: ['wings-jett', 'wings-bora']
    },
    {
      id: 'wings-chase',
      name: '에이스',
      aliases: ['Chase'],
      role: '변신하는 스파이 비행기',
      intro: '임무에 맞춰 여러 탈것으로 변해요.',
      observe: '에이스의 날개와 몸은 각각 무슨 색인가요?',
      related: ['wings-jett', 'wings-paul']
    },
    {
      id: 'wings-flip',
      name: '피구',
      aliases: ['Flip', '플리프'],
      role: '운동을 좋아하는 비행기',
      intro: '하늘을 나는 스포츠 선수예요.',
      observe: '피구의 몸에서 운동복처럼 보이는 무늬를 찾아볼까요?',
      related: ['wings-jett', 'wings-jerome']
    },
    {
      id: 'wings-papa-truck',
      name: '파파트럭',
      role: '장비를 나르는 트럭',
      intro: '필요한 장비를 실어 나르는 트럭이에요.',
      observe: '로봇이 된 파파트럭에서 트럭 바퀴를 찾아볼까요?',
      related: ['wings-donnie', 'wings-scoop', 'wings-remi']
    },
    {
      id: 'wings-sky',
      name: '하늘이',
      aliases: ['하늘'],
      role: '슈퍼윙스 관제사',
      intro: '코보의 뒤를 이어 관제실에서 일해요.',
      observe: '하늘이가 탄 발판의 색을 찾아볼까요?',
      related: ['wings-jimbo', 'wings-jett']
    },
    {
      id: 'wings-neo',
      name: '네오',
      role: '드론 비행기',
      intro: '위험에 빠진 친구를 구하는 드론이에요.',
      observe: '네오에서 드론을 닮은 부분을 찾아볼까요?',
      related: ['wings-jett', 'wings-sky']
    },
    {
      id: 'wings-scoop',
      name: '포키',
      aliases: ['Scoop', '스쿱'],
      role: '만들기팀 굴착기',
      intro: '커다란 삽으로 흙을 뜨는 굴착기예요.',
      observe: '포키의 삽은 어디에 달려 있나요?',
      related: ['wings-donnie', 'wings-remi', 'wings-papa-truck']
    },
    {
      id: 'wings-remi',
      name: '레미',
      role: '만들기팀 레미콘',
      intro: '빙글빙글 도는 통을 실은 차예요.',
      observe: '레미의 시멘트 통은 어디에 있나요?',
      related: ['wings-donnie', 'wings-scoop', 'wings-papa-truck']
    },
    {
      id: 'wings-joy',
      name: '조이',
      role: '구조팀 구급차',
      intro: '아리와 함께하는 구급차예요.',
      observe: '조이의 앞과 위에서 구급차 표시를 찾아볼까요?',
      related: ['wings-dizzy', 'wings-sparky']
    },
    {
      id: 'wings-sparky',
      name: '로키',
      aliases: ['Sparky', '스파키'],
      role: '구조팀 소방차',
      intro: '물대포를 쓰는 소방차예요.',
      observe: '로키의 빨간 몸 위에 어떤 장비가 보이나요?',
      related: ['wings-dizzy', 'wings-joy']
    },
    {
      id: 'wings-officer-kim',
      name: '김순경',
      role: '경찰팀 순찰차',
      intro: '봉반장과 함께하는 경찰차예요.',
      observe: '지붕의 경광등에서 어떤 색을 볼 수 있나요?',
      related: ['wings-paul', 'wings-detective-bae']
    },
    {
      id: 'wings-detective-bae',
      name: '배형사',
      role: '경찰팀 비행기',
      intro: '하늘을 날 수 있는 경찰팀 형사예요.',
      observe: '배형사의 커다란 프로펠러는 날개의 어느 쪽에 있나요?',
      related: ['wings-paul', 'wings-officer-kim']
    },
    {
      id: 'wings-astro',
      name: '한별',
      aliases: ['Astro', '아스트로', '한별이'],
      role: '갤럭시팀 우주선',
      intro: '샛별과 한 팀인 우주선이에요.',
      observe: '한별의 날개 양쪽은 같은 모양인가요?',
      related: ['wings-astra', 'wings-rover']
    },
    {
      id: 'wings-rover',
      name: '로버',
      role: '갤럭시팀 우주 본부',
      intro: '갤럭시팀의 커다란 우주 본부예요.',
      observe: '로버에서 창문처럼 보이는 부분이 어디에 있나요?',
      related: ['wings-astra', 'wings-astro']
    },
    {
      id: 'wings-swampy',
      name: '누피',
      aliases: ['Swampy', '스웜피'],
      role: '아쿠아팀 호버크래프트',
      intro: '물 위를 미끄러지듯 움직이는 친구예요.',
      observe: '누피의 몸 아래쪽은 어떤 모양인가요?',
      related: ['wings-mira', 'wings-willy']
    },
    {
      id: 'wings-willy',
      name: '해리',
      aliases: ['Willy', '윌리'],
      role: '아쿠아팀 잠수함',
      intro: '물속을 살피는 잠수함이에요.',
      observe: '물속을 내다볼 수 있는 창이 어디에 있나요?',
      related: ['wings-mira', 'wings-swampy']
    },
    {
      id: 'wings-uju',
      name: '우주',
      role: '날아다니는 대원',
      intro: '등에 날아다니는 장치를 달고 있어요.',
      observe: '우주의 등에 달린 장치를 찾아볼까요?',
      related: ['wings-jett', 'wings-sky']
    },
    {
      id: 'wings-bucky',
      name: '버키',
      role: '곤충 비행기',
      intro: '자연을 좋아하는 곤충 비행기예요.',
      observe: '버키에서 곤충을 닮은 곳을 찾아볼까요?',
      related: ['wings-bello', 'wings-jett']
    },
    {
      id: 'wings-bora',
      name: '보라',
      role: '눈과 얼음의 달인',
      intro: '스키를 타고 얼음에서 멋진 동작을 보여 줘요.',
      observe: '보라색은 날개와 몸 중 어디에서 더 크게 보이나요?',
      related: ['wings-sechan', 'wings-flip']
    },
    {
      id: 'wings-sunny',
      name: '써니',
      role: '노래하는 비행기',
      intro: '써니펫과 함께 노래하는 친구예요.',
      observe: '써니의 얼굴과 날개에는 각각 어떤 색이 보이나요?',
      related: ['wings-jerome', 'wings-jett']
    },
    {
      id: 'wings-leo',
      name: '레오',
      role: '하늘을 나는 자동차',
      intro: '레아와 아빠가 만든 날아다니는 자동차예요.',
      observe: '자동차로 달릴 때 쓰는 바퀴가 로봇 몸 어디에 남아 있나요?',
      related: ['wings-jett', 'wings-donnie']
    },
    {
      id: 'wings-golden-boy',
      name: '골든보이',
      role: '황금빛 비행기',
      intro: '호기의 배달에 끼어들곤 해요.',
      observe: '골든보이의 몸에서 반짝이는 부분을 찾아볼까요?',
      related: ['wings-jett', 'wings-jerome']
    },
    {
      id: 'wings-narae',
      name: '나래',
      role: '항공박물관 친구',
      intro: '국립항공박물관을 대표하는 캐릭터예요.',
      observe: '나래의 그림에서 비행기를 떠올리게 하는 곳은 어디인가요?',
      related: ['wings-jett', 'wings-grand-albert']
    },
    {
      id: 'wings-jett-pet',
      name: '호기펫',
      role: '호기를 돕는 슈퍼펫',
      intro: '작은 몸으로 호기와 함께 다녀요.',
      observe: '호기펫의 빨간 몸과 둥근 날개 끝을 찾아볼까요?',
      related: ['wings-jett', 'wings-dizzy-pet', 'wings-donnie-pet']
    },
    {
      id: 'wings-dizzy-pet',
      name: '아리펫',
      role: '아리를 돕는 슈퍼펫',
      intro: '아리와 닮은 분홍색 슈퍼펫이에요.',
      observe: '아리펫의 분홍색 회전날개는 몇 개가 보이나요?',
      related: ['wings-dizzy', 'wings-jett-pet', 'wings-donnie-pet']
    },
    {
      id: 'wings-donnie-pet',
      name: '도니펫',
      role: '도니를 돕는 슈퍼펫',
      intro: '도니와 함께하는 노란 슈퍼펫이에요.',
      observe: '도니펫의 파란 부분을 모두 찾아볼까요?',
      related: ['wings-donnie', 'wings-jett-pet', 'wings-dizzy-pet']
    }
  ];
})();
