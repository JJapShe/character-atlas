globalThis.atlasWings = (() => {
  const licensing = {
    label: '퍼니플럭스 캐릭터 소개',
    url: 'https://inabooth.io/en/ip/INB-0OKV-TLJD',
  };
  const broadcaster = {
    label: 'BS11 방송 캐릭터 소개',
    url: 'https://www.bs11.jp/anime/superwings/',
  };
  const guide = {
    label: 'Tiny Pop 캐릭터 안내',
    url: 'https://dxzzl9f8kqexi.cloudfront.net/wp-content/uploads/2021/10/20183415/super_wings_booklet_a4_aw_tinypop.pdf#page=3',
  };
  const seasonFour = {
    label: '슈퍼윙스 공식 시즌 4 예고편',
    url: 'https://www.youtube.com/watch?v=a8qmyq1Ya2Y',
  };

  function broadcastImage(filename, name, alt) {
    return {
      url: 'https://www.bs11.jp/anime/img/' + filename + '.jpg',
      alt,
      caption: name + '의 방송 소개 그림',
      credit: 'BS11 · © FunnyFlux / Alpha',
      sourceUrl: broadcaster.url,
    };
  }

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
      sources: [licensing, guide, broadcaster],
      media: [broadcastImage('chara-JET', '호기', '빨간색과 흰색 몸에 양옆으로 날개가 달린 호기')],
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
      sources: [licensing, guide, broadcaster],
      media: [broadcastImage('chara-DIZZY', '아리', '머리 위에 회전 날개가 있는 분홍 헬리콥터 아리')],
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
      sources: [licensing, guide, broadcaster],
      media: [broadcastImage('chara-DONNY', '도니', '노란 몸과 파란 무늬가 보이는 도니')],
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
        broadcaster,
      ],
      media: [broadcastImage('chara-JEROM', '재롬', '파란 몸에 노란 무늬가 있는 재롬')],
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
        broadcaster,
      ],
      media: [broadcastImage('chara-MILA', '미나', '초록색과 흰색 몸을 가진 미나')],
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
      sources: [licensing, guide, broadcaster],
      media: [broadcastImage('chara-POLE', '봉반장', '파란색과 흰색 몸을 가진 경찰 비행기 봉반장')],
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
        broadcaster,
      ],
      media: [broadcastImage('chara-BELO', '주주', '얼룩말처럼 줄무늬가 있는 프로펠러 비행기 주주')],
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
    }
  ];
})();
