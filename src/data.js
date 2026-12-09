// Datos de Pantastic!: ingredientes, panes, vecinos, mejoras y textos.

export const ING = {
  harina: { n: '밀가루', p: 2, c: '#f6ecd6', pack: 6, d: '늘 쓰는 하얀 밀가루. 이거 없이는 빵 공방도 없어.' },
  integral: { n: '통밀가루', p: 3, c: '#c9a36e', pack: 4, d: '밀기울까지 통째로. 들판 맛이 나.' },
  centeno: { n: '호밀가루', p: 3, c: '#9c7b5a', pack: 4, d: '월요일 아침의 테호처럼 묵직하고 과묵해.' },
  levadura: { n: '이스트', p: 1, c: '#e8d9a8', pack: 6, d: '아주 신선해. 봐, 거의 숨 쉬잖아.' },
  mantequilla: { n: '버터', p: 5, c: '#ffe07a', pack: 3, d: '행복한 젖소 젖으로 만들었어. 어찌 아냐고는 묻지 마.' },
  azucar: { n: '설탕', p: 3, c: '#ffffff', pack: 3, d: '비 오는 날과 생일에 쓰는 거야.' },
  semillas: { n: '씨앗', p: 4, c: '#7a6a45', pack: 3, d: '해바라기씨, 아마씨, 참깨. 브링코는 움켜쥐고 먹는다니까.' },
  aceitunas: { n: '올리브', p: 5, c: '#5f6b3a', pack: 3, d: '차르카의 병에서 꺼낸 거야. 씨는 없으니 걱정 마.' },
  nueces: { n: '호두', p: 6, c: '#a8774a', pack: 3, d: '옛길에서 주운 거야. 아삭아삭 기분 좋게 씹혀.' },
  chocolate: { n: '초콜릿', p: 7, c: '#5a3524', pack: 3, d: '좋은 다크야. 푸아 몰래 숨겨 둬.' },
};

// precio: por pieza. lote: 4 piezas (6 con bandeja grande).
export const BREADS = {
  barra: { n: '바게트 바', art: 'una', pl: '바게트 바', price: 4, ing: { harina: 2, levadura: 1 }, sweet: 0, d: '언제나 그 빵. 바삭한 껍질에 속은 너그러워.' },
  hogaza: { n: '호가사', art: 'una', pl: '호가사', price: 7, ing: { harina: 3, levadura: 1 }, sweet: 0, d: '둥글고 끈기 있어. 사흘하고 섭섭함 하나쯤은 버텨.' },
  mollete: { n: '모예테', art: 'un', pl: '모예테', price: 8, ing: { harina: 2, levadura: 1, mantequilla: 1 }, sweet: 0, d: '밀가루 묻은 폭신함. 스스로 열리는 구름 같아.' },
  centeno: { n: '호밀빵', art: 'un', pl: '호밀빵', price: 10, ing: { centeno: 3, levadura: 1 }, sweet: 0, d: '검고 묵직하고 정직해. 방앗간과 겨울 맛이 나.' },
  semillas: { n: '씨앗 통밀빵', art: 'un', pl: '통밀빵', price: 11, ing: { integral: 3, levadura: 1, semillas: 1 }, sweet: 0, d: '멀리까지 가게 해 주는 빵. 한입마다 씨앗이 오독오독.' },
  chapata: { n: '올리브 치아바타', art: 'una', pl: '치아바타', price: 12, ing: { harina: 3, levadura: 1, aceitunas: 1 }, sweet: 0, d: '납작하고 구멍이 숭숭, 연못가 올리브가 콕콕 박혔어.' },
  nueces: { n: '호두빵', art: 'un', pl: '호두빵', price: 15, ing: { integral: 2, harina: 1, levadura: 1, nueces: 2 }, sweet: 0, d: '먼 길 떠날 때 주머니에 넣어 가는 빵이야.' },
  brioche: { n: '브리오슈', art: 'un', pl: '브리오슈', price: 14, ing: { harina: 2, levadura: 1, mantequilla: 2, azucar: 1 }, sweet: 1, d: '꼭지가 예쁘게 올라앉았지. 새 책 표지처럼 반짝여.' },
  caracola: { n: '초코 소라빵', art: 'una', pl: '소라빵', price: 17, ing: { harina: 2, levadura: 1, mantequilla: 2, azucar: 1, chocolate: 2 }, sweet: 1, d: '살살 풀어 먹는 빵. 가운데가 제일 맛있어서 아껴 두지.' },
  coca: { n: '여름 코카', art: 'una', pl: '코카', price: 13, ing: { harina: 2, levadura: 1, azucar: 2, nueces: 1 }, sweet: 1, d: '얇고 구운 설탕과 잣이 올라갔어. 서서, 그늘에서 먹는 빵.' },
  calabaza: { n: '호박빵', art: 'un', pl: '호박빵', price: 14, ing: { integral: 2, harina: 1, levadura: 1, semillas: 1, azucar: 1 }, sweet: 0, d: '속은 주황, 겉은 쪽매진 모양. 첫 추위 맛이 나.' },
  rosca: { n: '오나다 로스카', art: 'una', pl: '로스카', price: 22, ing: { harina: 3, levadura: 1, mantequilla: 2, azucar: 2, nueces: 1 }, sweet: 1, d: '축제의 빵. 모두와 나누거나, 아예 나누지 않거나.' },
};
export const BREAD_ORDER = ['barra', 'hogaza', 'mollete', 'centeno', 'semillas', 'chapata', 'nueces', 'brioche', 'caracola', 'coca', 'calabaza', 'rosca'];

export const PRICE_LV = [
  { n: '착한 가격', k: 0.8, d: '더 싸게: 마을 사람들이 더 빨리 정들어.' },
  { n: '정가', k: 1, d: '늘 그 가격.' },
  { n: '사치 가격', k: 1.35, d: '더 비싸게: 별 세 개짜리 빵일 때만 통한다.' },
];

export const REP = [
  { at: 0, n: '막 불 댄 화덕' },
  { at: 30, n: '거리에 빵 냄새' },
  { at: 110, n: '동네 빵집' },
  { at: 260, n: '문 앞의 줄' },
  { at: 480, n: '미가스의 자랑' },
  { at: 780, n: '제빵 명인' },
  { at: 1150, n: '호가사 할머니처럼' },
];

// Vecinos. look: ver chars.js
export const NEIGH = {
  lana: {
    n: '라나 할머니', lvl: 0, gives: 'mollete', favs: ['mollete', 'hogaza', 'brioche'], pitch: 1.25,
    look: { lash: true, sp: 'oveja', fur: '#fbf3e4', skin: '#f0d5c0', shirt: '#c96f7c', pat: 'punto', acc: 'gafas' },
    hola: ['어머, 얘야, 화덕에서 또 연기가 나네!', '나는 라나야, 목도리 뜨는 사람. 몇 년을 주유소 빵을 사 먹었지. 아무한테도 말하지 마.'],
    gracias: ['이래야 빵이지, 얘야.', '이 따뜻함을 가방에 담아 간다.', '화덕용 털장갑을 떠 줄게, 두고 봐.', '손이 곱구나, 팬.'],
    charla: ['허수아비 목도리를 뜨고 있어. 그렇게 보지 마, 춥잖니.', '젊을 때 오나다 축제에서 비야세카 목동과 춤췄지. 춤은 엉망이었어. 그래서 결혼했지 뭐니.', '반죽하다 손 아프면 미지근한 물에 소금. 네 할머니 비법이야, 내 게 아니라.'],
    receta: ['뭐가 그리운지 아니? 네 할머니의 모예테야.', '하얗고 폭신하고 겉에 밀가루가 소복했지. 갓 빨은 내 양털 같다고 했었어.', '혹시 누가 다시 화덕에 불을 댈까 싶어 만드는 법을 적어 주셨어. 자. 그 누가가 너인 것 같구나.'],
  },
  tejo: {
    n: '테호', lvl: 0, gives: 'centeno', favs: ['centeno', 'hogaza', 'nueces'], pitch: 0.7,
    look: { brow: 'serio', sp: 'tejon', fur: '#8d8f96', skin: '#f4f1ea', shirt: '#5d7a55', pat: 'cuadros', acc: 'gorra' },
    hola: ['흠. 그래, 네가 그 손녀딸이구나.', '테호다. 방앗간을 맡고 있지. 뭐, 갈아 줄 사람이 있을 때 얘기지만.'],
    gracias: ['흠. 나쁘지 않네.', '껍질이 진중해. 좋아.', '방앗간에 다시 일이 생겼구나, 애야.', '네 할머니라면 1분 더 구웠겠지만. 뭐, 됐다.'],
    charla: ['방앗간이 삐걱대지. 좋은 징조야. 삐걱대지 않는 건 죽었거나 새거야.', '네 할머니가 도미노 한 판 빚졌는데, 네게 넘기마.', '흠. 네가 화덕에 불 댄 뒤로 마을 냄새가 달라졌어. 나아졌다고. 아무한테도 말하지 마라.'],
    receta: ['네 할머니랑 나는 해마다 가을이면 호밀 때문에 다퉜지.', '할머니는 호밀이 우울한 곡식이라 했고, 나는 우울한 건 무게감 없는 빵이라 했다.', '결국 할머니가 만든 까만 빵은 누구든 얌전하게 만들었지. 영수증 뒤에 적어 뒀다. 소중히 해라.'],
  },
  brinco: {
    n: '브링코', lvl: 0, gives: 'semillas', favs: ['semillas', 'barra', 'chapata'], pitch: 1.6,
    look: { sp: 'liebre', fur: '#d9b58c', skin: '#fff3df', shirt: '#4fb3a8', pat: 'raya', acc: 'cinta' },
    hola: ['안녕! 뛰면서 지나가는 중이야! 말 그대로!', '나 브링코! 매일 아침 마을을 세 바퀴 돌거든, 이제 결승점에서 빵 냄새가 나! 위험해!'],
    gracias: ['최고급 연료야!', '두 번째 바퀴에서 먹을 거야!', '오늘 기록 갈아엎는다, 네게 바칠게!', '바삭! 내 무릎처럼!'],
    charla: ['지금 두 바퀴째! 아니 세 바퀴! 헤아리다 말았어!', '연못 오리들이 100미터에서 나를 이긴다는 게 말이 돼? 굴욕이야.', '스트레칭해, 팬! 반죽도 스포츠야!'],
    receta: ['달리기 선수의 비밀 하나 알려 줄게.', '네 할머니가 씨앗이 잔뜩 들어간 통밀빵을 만들어 줬는데 씹으면 소리가 났어. 그 빵으로 오나다 달리기를 3년 연속 이겼다고.', '여기 배합이야. 다 외우고 있지만 늘 힙색에 넣고 다녀.'],
  },
  charca: {
    n: '차르카', lvl: 1, gives: 'chapata', favs: ['chapata', 'barra', 'centeno'], pitch: 0.9,
    look: { sp: 'rana', fur: '#8fca6b', skin: '#e9f5c9', shirt: '#f2efe6', pat: 'liso', acc: 'gorro' },
    hola: ['개굴. 앗, 미안. 좋은 아침이야.', '나는 차르카, 주막 요리사야. 찍어 먹을 빵 없는 찌개는 반쪽짜리 레시피지.'],
    gracias: ['이건 소스를 부르네.', '오늘 주막에서 접시까지 핥겠어.', '감동의 개굴이야.', '우리 손님들 접시가 반짝반짝해지겠어.'],
    charla: ['오늘 주막엔 포타헤(콩찌개)야. 바게트 두 개 남겨 줘, 안 그러면 폭동 나.', '개굴. 미안. 빵 냄새 맡으면 흥분해서 그래.', '언제가 알리올리 만드는 법 가르쳐 줄게. 빵은 네가, 절구는 내가.'],
    receta: ['주막에 네 할머니 물건이 하나 있어.', '어느 여름, 오븐 한 판과 내 올리브 한 병을 바꾸셨지. 이튿날 초록 올리브 콕콕 박힌 치아바타를 들고 나타나셨어.', '냅킨에 레시피를 적어 두셨어. 기름 얼룩이 좀 졌지. 그래야 제맛이지.'],
  },
  pua: {
    n: '푸아', lvl: 2, gives: 'caracola', favs: ['caracola', 'brioche', 'mollete'], pitch: 1.9,
    look: { lash: true, sp: 'erizo', fur: '#8a6a55', skin: '#f6dcc0', shirt: '#ffd166', pat: 'punto', acc: 'lazo' },
    hola: ['안녕. 나 여섯 살 반이고 동전 두 개 있어.', '나는 푸아야. 안 놀래키면 안 찔러.'],
    gracias: ['우와!', '가장자리부터 먹을 거야.', '오늘은 안 나눠 줄래. 음, 조금만.', '어른 중에 네가 제일 좋아.'],
    charla: ['너네 현관 타일 세어 봤어. 엄청 많아. 서른에서 길 잃었어.', '할아버지가 네 할머니는 야단도 다정하게 치셨대. 너도 할 줄 알아?', '그림 하나 그려 주면 소라빵 가운데 줄 거야?'],
    receta: ['할아버지가 옛날엔 초코 소라빵이 있었대.', '네 할머니가 토요일마다 만드셨대. 할아버지는 가운데를 맨 나중에 아껴 먹었대, 나처럼.', '이 쪽지 주라고 하셨어. 레시피래. 나는 옆에 소라빵을 그려 뒀어, 알아보기 쉽게.'],
  },
  zarza: {
    n: '사르사', lvl: 2, gives: 'nueces', favs: ['nueces', 'semillas', 'barra'], pitch: 1.1,
    look: { lash: true, iris: '#7a5a2a', sp: 'zorro', fur: '#e58b4a', skin: '#fff6ea', shirt: '#5873b8', pat: 'liso', acc: 'cartera' },
    hola: ['편지 왔… 아, 아니다, 오늘은 사러 왔어.', '사르사야. 미가스랑 이웃 네 마을의 우편집배원이지. 모든 길과 거의 모든 개를 알아.'],
    gracias: ['이건 마지막 우체통까지 나랑 간다.', '등기에 배달 증명까지.', '오늘은 기분 좋게 배달하겠어.', '세 마을에서 안부 전해. 그리고 주문도.'],
    charla: ['네 마을 편지를 갖고 다니는데 네 군데에서 다 네 빵을 물어.', '너네 문 앞 우체통에 참새 둥지가 있어. 조심해서 연다니까.', '오늘은 먼 길이야. 아침 먹을 곳을 아니 다행이지.'],
    receta: ['가방 밑바닥에 몇 년째 못 배달한 편지가 하나 있어.', '네 할머니가 "화덕에 불을 댄 사람"에게 보낸 거야. 안에 먼 길용으로 주시던 호두빵 레시피가 들었지.', '오늘 드디어 받을 사람이 생겼네. 여기 서명해. 농담이야. 그래도 받아.'],
  },
  ulular: {
    n: '울룰라르 선생', lvl: 3, gives: 'brioche', favs: ['brioche', 'centeno', 'caracola'], pitch: 0.8,
    look: { brow: 'sabio', iris: '#c98a2a', sp: 'buho', fur: '#a98467', skin: '#f3e3c8', shirt: '#7b5ea7', pat: 'rombos', acc: 'pajarita' },
    hola: ['좋은 오후일세. 아니면 아침이던가. 내 나이가 되면 아무 때나 부엉부엉 울게 되네.', '이 마을의 선생이었지. 네 할머니에겐 분수 시험에서 만점을 줬다네. 빵을 정확히 같은 크기로 나눴거든.'],
    gracias: ['수 우 미 양 가 중 수일세.', '글씨가 아주 좋은 빵이야.', '우상. 우는 껍질 점수일세.', '이건 특별 우수상 감이야.'],
    charla: ['밤이면 화덕 식는 소리가 들리네. 똑, 똑. 아주 예의 바른 소리야.', '껍질에 주의하게, 팬. 껍질은 글자고, 속은 하고 싶은 말이야.', '광장 간판을 고쳐 두었네. 맞춤법이 틀렸더군. 마흔 해 전에 내가 틀렸던 걸세.'],
    receta: ['학기 마지막 날이면 네 할머니가 반 전체에 브리오슈를 돌렸지.', '버터는 글자 가르치듯 하라고 하셨어. 참을성 있게, 넘기는 것 서두르지 말고.', '칠판에 옮겨 적었다가 이 공책에 다시 적었네. 성적표라고 생각하게, 팬.'],
  },
};
export const NEIGH_ORDER = ['lana', 'tejo', 'brinco', 'charca', 'pua', 'zarza', 'ulular'];
export const HEART_AT = [0, 3, 9, 18, 30, 45];   // puntos para cada corazón; la receta llega con el segundo

export const UPG = {
  bandeja: { n: '큰 철판', p: 120, cap: 0, d: '오븐 한 판에 4개 대신 6개가 나와.', at: [1.6, 1.4, -2.6] },
  jardin: { n: '문 앞 화분', p: 90, cap: 0, d: '입구에 꽃을. 더 많이 찾아오고, 더 편하게 기다리고, 팁도 더 줘.', at: [0, 0.6, 3.2] },
  fermenta: { n: '발효기', p: 180, cap: 0, d: '반죽이 두 배 빨리 부풀어.', at: [3, 1.6, -4.9] },
  huerto: { n: '할머니의 텃밭', p: 120, cap: 0, lvl: 1, d: '잡초를 뽑아 두둑 여덟 개를 얻어. 제철 작물을 심고 물 주고 거둬: 주머니로, 반죽으로, 선물로.', at: [-15, 0.8, 1.2] },
  horno2: { n: '두 번째 화구', p: 320, cap: 1, lvl: 1, d: '장작 창고를 열고 한꺼번에 두 판을 구워.', at: [5.1, 1, -4.2] },
  reforma: { n: '빵 공방 리모델링', p: 420, cap: 1, lvl: 2, d: '새 타일에 파란 타일벽, 깃발 장식. 손님이 늘고 팁도 올라.', at: [0, 1.5, -3] },
  molino: { n: '테호의 방앗간 고치기', p: 380, cap: 1, lvl: 2, d: '새 날개에 날 선 맷돌. 밀가루 세 종이 3분의 1 싸져.', at: [-9.8, 1.5, -3] },
  miga: { n: '견습생 미가', p: 450, cap: 1, lvl: 2, d: '피파의 조카. 네가 반죽하는 동안 진열대를 맡는 아주 진지한 생쥐야.', at: [-1, 1, -3.85] },
  terraza: { n: '광장 테라스', p: 260, cap: 2, lvl: 2, d: '탁자와 파라솔. 사람들이 앉아 간식 먹고 또 와.', at: [11, 1, 1] },
  puesto: { n: '광장 노점', p: 480, cap: 2, lvl: 3, d: '천막 가판대. 마감 때 남은 빵을 거기서 반값에 팔아.', at: [-4.2, 1, 7.4] },
  farolillos: { n: '축제 등불', p: 380, cap: 2, lvl: 3, d: '광장 이쪽 끝에서 저쪽 끝까지 불을 밝혀. 저녁이 북적여.', at: [0, 3, 4.5] },
  fuente: { n: '분수 고치기', p: 520, cap: 2, lvl: 4, d: '다시 물이 솟아. 빵 부스러기를 던지면 운이 온대.', at: [-10.2, 1.4, 7] },
};
export const UPG_ORDER = ['bandeja', 'jardin', 'fermenta', 'huerto', 'horno2', 'reforma', 'molino', 'miga', 'terraza', 'puesto', 'farolillos', 'fuente'];
export const CAPS = ['첫 수리', '커 가는 빵 공방', '살아나는 광장'];
export const PIPA_LOOK = { lash: true, sp: 'raton', fur: '#d9b08a', skin: '#fff3e2', shirt: '#6fbfae', pat: 'punto', acc: 'lazo' };
export const PIPA = {
  hola: ['호가사 할머니 손녀잖아! 나는 피파, 잡화점 하는 사람이야. 뭐든 말만 해.'],
  abre: ['오늘은 뭐 줄까, 팬?', '어서 와! 막 다 채워 놨어.', '주문해 봐.', '오늘 물건이 아주 좋아.'],
  mas: ['나왔습니다!', '적어 뒀어.', '또 필요한 거 없어, 공주?', '안목이 좋은데.', '싸 줄게.'],
  menos: ['뺐어, 문제없어.', '지웠어.', '잘했어, 두면 상하니까.'],
  caro: ['어머, 지갑 사정이 안 되겠는걸.', '가진 걸로는 모자라. 뭔가 빼 봐.'],
  paga: ['고마워, 팬! 금방 갖다 줄게.', '됐다! 이걸로 맛있는 거 구워.', '거래는 언제나 즐거워. 바게트 하나 남겨 줘.'],
  vacio: ['영수증이 백지네, 얘야.'],
};

export const DIAS = ['월요일', '화요일', '수요일', '목요일', '금요일', '토요일', '일요일'];
export const TIEMPO = {
  sol: { n: '맑음', ic: '☀️', k: 1 },
  nubes: { n: '흐림', ic: '⛅', k: 0.95 },
  lluvia: { n: '비', ic: '🌧️', k: 0.8 },
  viento: { n: '바람', ic: '🍃', k: 1 },
};

export const CARTA = [
  '사랑하는 팬에게:',
  '이걸 읽고 있다면 화덕이 너무 오래 식어 있었다는 거고, 나를 닮아 고집 센 네가 다시 불을 댔다는 거겠지.',
  '미가스에서 빵은 그저 빵이 아니었단다. 이웃마다 자기 빵이 있었고, 해마다 모두가 제 빵을 먹고 나면 광장에서 오나다 축제를 열었지.',
  '내 레시피는 어느 책에도 없어. 사람들 손에 하나씩 맡겨 두었단다. 정을 쌓으면 하나둘 돌려줄 거야.',
  '쉬운 것부터 시작하렴: 바게트 하나, 호가사 하나, 그리고 열어 둔 문.',
  '밀가루 묻은 손으로, 할머니 호가사가.',
];
export const CARTA_ROSCA = [
  '팬, 우리 애:',
  '이 편지가 화덕 뒤 은신처에서 나왔다면 내 레시피를 전부 돌려받았다는 뜻이겠구나. 미가스가 널 사랑한다는 거야.',
  '하나가 남았단다. 오나다 로스카는 아무 날에나 파는 게 아니야: 모두를 위해 굽고 광장에서 나누는 빵이지.',
  '해 질 녘까지 진열대에 로스카 여덟 개를 올려 두렴. 그럼 마을이 할 일을 알 거야.',
  '나는 어디에 있든 그 냄새를 맡고 있을게.',
];

export const VISIT_LINES = ['고마워요!', '여기 냄새 진짜 좋다.', '소문 듣고 왔어요.', '내일 또 올게요.', '따끈따끈하네.', '집까지 온전히 못 가겠어.', '잘 가, 팬!', '이러니 새벽부터 올 만하지.'];
export const NO_STOCK = ['이런, 오늘은 다 팔렸구나…', '다음에 오면 되지.', '내일 다시 올게, 서두르지 마.'];
export const CARO = ['음, 오늘은 좀 비싸네.', '흠, 다른 날 살게.'];

export const CORREO = [
  '얼굴 보고는 쑥스러워서 우체통에 넣어 두어. 어제 빵 고마웠어.',
  '우리 집 아침은 이제 이것뿐이야. 자, 다음 오븐 판에 써.',
  '장 보고 남아서 네 생각이 났어. 비밀이야, 다들 달라고 할 테니까.',
  '엄마가 빵 공방 냄새가 어릴 때랑 똑같대. 엄마가 보내는 거야.',
  '부족하지 말라고. 빵이 모자라지 말라고도. 우리 사이잖아.',
];
export const HALLAZGO = ['자갈 사이에서 동전 하나.', '누가 흘렸네. 이제 네 거야.', '이런 게 있었네.', '마을은 산책하는 사람에게 선물을 줘.'];

export const SUP = {
  tejo: { n: '테호의 방앗간', face: 'tejo', ings: ['harina', 'integral', 'centeno'], d: '밀가루류' },
  pipa: { n: '피파의 잡화점', face: 'pipa', ings: ['levadura', 'mantequilla', 'azucar', 'chocolate'], d: '식료품' },
  charca: { n: '차르카의 밭', face: 'charca', ings: ['semillas', 'aceitunas', 'nueces'], d: '들녘' },
};
export const SUP_ORDER = ['tejo', 'pipa', 'charca'];
export const MUEBLES = {
  alfombra: { n: '누더기 양탄자', p: 60, d: '둥글고 알록달록. 발이 고마워해.' },
  planta: { n: '몬스테라', p: 45, d: '아무것도 안 바라면서 다 주는 큰 식물.' },
  lampara: { n: '스탠드 조명', p: 90, d: '낡은 레시피 읽기 좋은 따뜻한 불빛.' },
  cuadro: { n: '할머니의 초상', p: 120, d: '호가사 할머니가 팔짱을 꼈네. 다정하게 지켜봐 주셔.' },
  sillon: { n: '날개 의자', p: 150, d: '마감 후 꾸벅꾸벅 졸기 좋아.' },
  gramola: { n: '주크박스', p: 260, d: '밤새 낮게 울려. 흥얼거리며 일어나게 될 걸.' },
};
MUEBLES.tetera = { n: '찻상', p: 70, d: '파란 찻주전자와 찻잔 하나. 할머니 편지 읽는 자리.' };
MUEBLES.baul = { n: '할머니의 궤짝', p: 110, d: '라벤더와 밀가루 냄새. 뭐가 먼저인지 모르겠어.' };
MUEBLES.libros = { n: '책장', p: 180, d: '소설, 지도, 그리고 아직은 네 것 아닌 요리책.' };
export const MUE_ORDER = ['planta', 'alfombra', 'tetera', 'lampara', 'baul', 'cuadro', 'sillon', 'libros', 'gramola'];

// Mejoras por niveles (coste = base · g^nivel) y equipo que automatiza (precio de alta + jornal diario).
export const TRACKS = {
  horno: { n: '화덕', base: 50, g: 1.6, max: 10, d: '레벨마다: 빵이 8% 일찍 노릇해져.' },
  bandejas: { n: '철판', base: 80, g: 1.8, max: 8, d: '두 레벨마다: 오븐 한 판에 한 개 더.' },
  ferment: { n: '발효기', base: 40, g: 1.6, max: 10, d: '레벨마다: 반죽이 7% 더 빨리 부풀어.' },
  mostrador: { n: '진열대', base: 60, g: 1.65, max: 10, d: '레벨마다: 손님이 8% 더 기다리고 팁도 더 줘. 레벨 4와 8에는 자리가 하나 더 생겨.' },
  fama: { n: '마을 곳곳 포스터', base: 45, g: 1.6, max: 12, d: '레벨마다: 하루 손님 한 명 더.' },
  lena: { n: '장작 창고', base: 35, g: 1.55, max: 8, d: '레벨마다: 불이 12% 더 오래 가.' },
};
export const TRACK_ORDER = ['horno', 'bandejas', 'ferment', 'mostrador', 'fama', 'lena'];
export const STAFF = {
  lenador: { n: '나무꾼 로블레', p: 140, wage: 12, lvl: 1, d: '매일 아침 통나무 다섯 개를 장작 창고에 놓아 줘.', look: { sp: 'tejon', fur: '#a98467', skin: '#f3e3c8', shirt: '#b8483a', pat: 'cuadros', acc: 'gorra', brow: 'serio' } },
  amasadora: { n: '반죽 기계', p: 300, wage: 0, lvl: 1, d: '익힌 빵(숙련 별 한 개)은 기계로 반죽할 수 있어: 미니게임 없이, 반죽은 합격선. 대회급은 아니야.' },
  brasa: { n: '화덕 담당 브라사', p: 380, wage: 28, lvl: 2, d: '노릇할 때 빵을 꺼내 운반차에 놓고 불이 꺼지면 장작을 넣어. 완벽한 타이밍은 여전히 네 몫.', look: { sp: 'zorro', fur: '#c96a3a', skin: '#fff6ea', shirt: '#4a4654', pat: 'liso', acc: 'gorro', lash: true, scale: 0.88 } },
  chispa: { n: '배달원 치스파', p: 520, wage: 36, lvl: 3, d: '정오와 늦은 오후에 진열대에서 가장 많은 빵을 최대 여섯 개까지 주막에 가져다줘. 값은 80%.', look: { sp: 'liebre', fur: '#c9bfb4', skin: '#fff3df', shirt: '#f2b84b', pat: 'raya', acc: 'cinta' } },
};
STAFF.leva = { n: '제빵사 레바', p: 900, wage: 55, lvl: 4, d: '진열대가 비면 가장 많이 팔리는 빵을 찬장 재료로 알아서 반죽하고 구워. 별 두 개짜리 빵: 별 세 개는 여전히 네 몫. 찬장만 채워 두고 나가서 삶을 살아.', look: { sp: 'buho', fur: '#d9c2a0', skin: '#fff3e2', shirt: '#e2664f', pat: 'liso', acc: 'gorro', lash: true, iris: '#7a5a2a', scale: 0.9 } };
export const STAFF_ORDER = ['lenador', 'amasadora', 'brasa', 'chispa', 'leva'];

export const SEASONS = [
  { n: '봄', ground: [1, 1, 1], leaf: null, wheat: '#b9d36a', up: ['semillas', 'brioche'], cheap: 'semillas', fx: 'petal' },
  { n: '여름', ground: [1.06, 1.0, 0.86], leaf: [1.0, 1.02, 0.86], wheat: null, up: ['coca', 'mollete', 'chapata'], cheap: 'aceitunas', fx: null },
  { n: '가을', ground: [1.26, 0.93, 0.56], leaf: [1.6, 0.84, 0.38], wheat: '#c9a05a', up: ['calabaza', 'nueces', 'centeno'], cheap: 'nueces', fx: 'leaf' },
  { n: '겨울', ground: [0.74, 0.8, 0.9], leaf: [1.2, 1.38, 1.5], wheat: '#e9eef2', up: ['caracola', 'brioche', 'hogaza'], cheap: 'chocolate', fx: 'snow' },
];
// Lazos: lo que cambia al llegar a tres y a cinco corazones con cada vecino.
export const BONDS = {
  lana: { 3: '라즈베리색 앞치마를 지어 줬어. 옷장에 있어.', 5: '여기선 편하게 기다린다는 소문이 났어: 손님이 15% 더 기다려.' },
  tejo: { 3: '밀가루 세 종을 10% 싸게 줘. "어디 가서 말하지 마라."', 5: '도끼를 날카롭게 갈아 줬어: 팬 통나무마다 장작 하나 더.' },
  brinco: { 3: '행운의 줄무늬 티셔츠를 선물받았어. 옷장에 있어.', 5: '달리며 숨쉬는 법을 배웠어: 6% 더 빠르게 걸어.' },
  charca: { 3: '주막에서 매일 전용 주문이 들어와.', 5: '주막이 배달품과 주문품을 20% 더 쳐 줘.' },
  pua: { 3: '분홍 티셔츠를 그려 줬어. 옷장에 있어.', 5: '마을 곳곳에 보물을 숨겨 둬: 매일 발견물 하나 더.' },
  zarza: { 3: '이제 우체통에 매일 편지가 와.', 5: '네 마을에 네 빵 얘기를 해: 하루 손님 두 명 더.' },
  ulular: { 3: '선생의 비법: 빵 숙련이 25% 적은 판 수로 올라.', 5: '인내의 가르침: 네 반죽은 언제나 한 단계 더 잘 돼.' },
};
// Emisoras de la radio del obrador. f: punto del dial. need: logro con el que empieza a llegar a Migas.
export const RADIO = [
  { id: 'migas', f: 89.3, n: '라디오 미가스', tag: '언제나 그 방송. 아침엔 화덕 왈츠, 해 질 녘엔 자장가.', tracks: { day: ['mus_day'], eve: ['mus_eve'] }, song: { day: '첫 오븐 판의 왈츠', eve: '잔불의 자장가' } },
  { id: 'abuela', f: 91.6, n: '할머니의 레코드', tag: '할머니의 축음기, 레코드, 그리고 반죽하며 흥얼거리던 노래.', song: { day: '사워도우' } },
  { id: 'molino', f: 94.2, n: '방앗간 전파', tag: '테호의 방앗간에서 기타와 하모니카. 내키면 방송함.', tracks: { day: ['mus_molino'] }, song: { day: '다른 포대의 밀가루' }, need: 'v50' },
  { id: 'swing', f: 97.0, n: '잡화점 스윙', tag: '피파가 밀가루 포대와 이스트 통 사이에서 틀어 주는 스윙.', tracks: { day: ['mus_day2', 'mus_swing'] }, song: { day: '이스트 스윙' }, need: 'rec5' },
  { id: 'fonda', f: 99.8, n: '주막 FM', tag: '차르카의 주막에서 흘러나오는 식후 보사노바. 개굴.', tracks: { day: ['mus_fonda'] }, song: { day: '긴 식후담' }, need: 's10' },
  { id: 'nocturno', f: 103.1, n: '야간 방송', tag: '하루의 마지막 오븐 판을 위한 졸린 피아노.', tracks: { day: ['mus_nocturno'] }, song: { day: '새벽의 빵 조각' }, need: 'e3000' },
  { id: 'charanga', f: 106.4, n: '마을 악대', tag: '오나다 축제 밤, 광장에서 녹음한 마을 밴드.', tracks: { day: ['mus_charanga'] }, song: { day: '오나다 파소도블레' }, need: 'hornada' },
];
export const LOGROS = [
  ['venta1', '첫 판매', '첫 빵을 팔아 보세요', 10], ['v50', '쉰 개', '빵 50개 판매', 25], ['v200', '우리의 빵', '빵 200개 판매', 60], ['v1000', '첫 천 개', '빵 1000개 판매', 200],
  ['e500', '저금통 소리', '500코인 벌기', 25], ['e3000', '알찬 장사', '3000코인 벌기', 80], ['e15000', '빵 조각 제국', '15000코인 벌기', 250],
  ['s10', '황금 손', '별 세 개 빵 10개 판매', 30], ['s100', '미가스 별 세 개', '별 세 개 빵 100개 판매', 120],
  ['rec5', '공책 절반', '레시피 5개 모으기', 30], ['rec10', '빈틈없는 공책', '레시피 10개 모으기', 120], ['h2', '모두의 사랑', '일곱 이웃 모두와 하트 두 개', 80], ['h5', '찰떡 사이', '이웃 한 명과 하트 다섯 개', 100],
  ['ob6', '공사 시작', '공사 6건 완료', 60], ['ob12', '빛나는 미가스', '공사 12건 완료', 250], ['casa', '달콤한 우리 집', '가구 전부 모으기', 100], ['lata', '개미의 저축', '저금통에 200코인 모으기', 40],
  ['racha', '오는 맛이 나네', '손님 열 명 연속 잘 응대', 50], ['hacha', '솜씨 좋은 도끼', '통나무 다섯 개 연속 깔끔하게', 40], ['gato', '고양이 친구', '고양이를 닷새 쓰다듬기', 30], ['brillo', '까치의 눈', '발견물 20개 줍기', 40],
  ['patos', '오리들의 사람', '오리에게 빵 12개 주기', 60], ['patitos', '대가족', '새끼 오리 여섯 마리 태어나기', 120],
  ['dial', '다이얼 전부', '라디오 채널 전부 맞추기', 80],
  ['anio', '사계절', '미가스에서 꽉 찬 1년 굽기', 150], ['hornada', '오나다', '오나다 축제 열기', 150], ['hornada3', '전통', '오나다 축제 세 번 열기', 300], ['m3', '한 빵의 명인', '한 빵에서 숙련 별 세 개', 80], ['equipo', '좋은 사장', '직원 전원 고용', 150],
];

// Historias que cuentan con cuatro corazones.
export const STORY = {
  lana: ['내가 왜 늘 이 빨간 안경을 쓰는지 아니? 겉뜨기 코가 안 보이기 시작한 날 네 할머니가 선물해 주셨어.', '"라나, 이제 나한테 목도리 못 떠 줄 핑계는 없어." 하시더라. 떠 드렸지. 한 번도 벗지 않으셨어.'],
  tejo: ['방앗간을 세운 건 네 화덕이 꺼진 날이었다. 지금껏 말한 적 없다.', '갈아 줄 제빵사 없는 방앗간은 비싼 선풍기일 뿐이야. 흠. 다시 소임이 생겨 기쁘구나.'],
  brinco: ['하나 말해 줄게! 첫 오나다 달리기에서 졌어. 꼴찌였다고!', '네 할머니가 결승점에서 따끈한 통밀빵을 들고 기다리시며 말했어. "꼴찌가 제일 많이 뛴 거야." 그 뒤로 멈춘 적이 없어.'],
  charca: ['주막은 우리 엄마 것, 올리브는 그 엄마 것. 개굴 소리만은 내 거야.', '네 할머니는 마을은 접시를 얼마나 긁어 먹는지로 재는 거라고 하셨어. 접시 좀 봐. 우리 잘 재고 있지?'],
  pua: ['비밀 하나 말해 줄까? 나 천둥이 무서워. 많이.', '천둥 치면 너네 문 앞으로 와. 화덕 소리가 벼락보다 크거든. 할아버지한텐 비밀이야.'],
  zarza: ['사랑 편지도 소송 편지도 유산 편지도 배달해 봤어. 제일 무거웠던 건 네 할머니가 너에게 보낸 편지야.', '육 년을 가방에 넣고 다녔어. 매일 아침 보며 생각했지. 오늘도 아니구나. 그러다 어느 날, 드디어.'],
  ulular: ['마흔 해 교직에서 딱 한 명을 인내 과목으로 낙제시켰네. 네 할머니였다.', '그 뒤 화덕을 여셨지. 세상에서 제일 참을성이 필요한 일을. 인생이 나보다 낫게 가르치더군.'],
};

export const ESPINO = {
  look: { sp: 'erizo', fur: '#b9b3b0', skin: '#f6e4d0', shirt: '#6d7d8f', pat: 'cuadros', acc: 'gorra', scale: 0.96 },
  hola: ['안녕하신가, 아가씨. 나는 에스피노, 푸아의 할아버지라네. 매일 오후 오리들 보러 오지.', '못 판 빵은 버리지 말게: 봉지에 담아 오면 이 게걸쟁이들에게 나눠 주지. 오리는 기억력이 좋아.'],
  charla: ['수컷은 함장, 갈색이는 비스코차. 흰 녀석은 이름이 없어. 불러도 안 오거든.', '우리 손녀는 오리가 행운을 부른다지만, 나는 새끼 오리를 부른다고 봐. 매한가지 아닌가.', '네 할머니는 그 주의 빵 끝토막을 들고 오셨네. 그때 오리들이 지금 녀석들의 조부모라네.', '바싹 탄 빵을 좋은 빵보다 더 좋아해. 나랑 닮았지.'],
  gracias: ['몰려오는 것 좀 보게! 고맙네, 아가씨.', '함장이 절을 하네. 음, 거의.', '이러니 오후가 즐겁지.'],
};

// ================= La vida en Migas: huerta, monte, río, regalos, calendario y almanaque =================
// Productos del zurrón. k: de dónde sale. sell: lo que paga la fonda. toque: lo que le hace a una hornada.
export const ITEMS = {
  fresa: { n: '딸기', k: 'huerta', sell: 8, d: '작고 새빨개. 절반은 바구니까지 못 와.', toque: { n: '딸기', k: 1.15, sweet: 1, c: '#e2475a' } },
  romero: { n: '로즈메리', k: 'huerta', sell: 5, d: '산과 일요일 냄새.', toque: { n: '로즈메리', k: 1.12, sweet: 0, c: '#5f9a5a' } },
  tomate: { n: '토마토', k: 'huerta', sell: 9, d: '토마토 맛 나는 진짜 토마토.', toque: { n: '토마토', k: 1.13, sweet: 0, c: '#e2553a' } },
  girasol: { n: '해바라기', k: 'huerta', sell: 7, d: '늘 화덕 쪽을 봐. 씨앗을 식료품 찬장에 줘.' },
  calabaza: { n: '호박', k: 'huerta', sell: 34, d: '주황색 뚱보. 테호 말로는 포대만큼 무겁대.' },
  uva: { n: '포도', k: 'huerta', sell: 11, d: '알이 꽉 찬 한 송이. 말리면 건포도.', toque: { n: '건포도', k: 1.12, sweet: null, c: '#6a4a8a' } },
  col: { n: '겨울 배추', k: 'huerta', sell: 17, d: '너보다 서리를 잘 견뎌.' },
  ajo: { n: '마늘', k: 'huerta', sell: 8, d: '한 다발. 감기와 손님을 쫓아.', toque: { n: '마늘', k: 1.1, sweet: 0, c: '#f3ead2' } },
  esparrago: { n: '야생 아스파라거스', k: 'monte', sell: 10, d: '보는 데는 안 나고 나고 싶은 데 나.' },
  menta: { n: '강가 민트', k: 'monte', sell: 6, d: '발을 물에 담그고 자라.' },
  mora: { n: '블랙베리', k: 'monte', sell: 9, d: '손가락이 얼룩져도 그럴 만해.', toque: { n: '블랙베리', k: 1.15, sweet: 1, c: '#4a2a5a' } },
  seta: { n: '송이버섯', k: 'monte', sell: 14, d: '비 온 뒤 소나무 아래 주황색.', toque: { n: '버섯', k: 1.18, sweet: 0, c: '#d98a4a' } },
  castana: { n: '밤', k: 'monte', sell: 9, d: '가시 송이 조심해. 푸아 말고 밖에 있는 거.', toque: { n: '밤', k: 1.14, sweet: null, c: '#8a5a34' } },
  pinon: { n: '잣', k: 'monte', sell: 13, d: '알맹이 하나에 솔방울 하나와 인내 반 통.', toque: { n: '잣', k: 1.14, sweet: null, c: '#f0e2b8' } },
  trucha: { n: '송어', k: 'rio', sell: 12, d: '늘 그 녀석. 은빛에 성격이 급해.' },
  barbo: { n: '모점무늬어', k: 'rio', sell: 16, d: '수염 난 바닥재. 보기보다 힘이 세.' },
  cangrejo: { n: '민물가재', k: 'rio', sell: 15, d: '옆으로 걷고 정면으로 집어.' },
  anguila: { n: '뱀장어', k: 'rio', sell: 26, d: '해 질 녘이나 비 올 때만 나와.' },
  dorada: { n: '황금 잉어', k: 'rio', sell: 60, d: '백 년째 같은 녀석이라는 말이 있어.' },
  miel: { n: '꿀', k: 'otro', sell: 18, d: '텃밭 벌들이 만든 거. 걸쭉하고 느긋해.', toque: { n: '꿀', k: 1.18, sweet: null, c: '#f2b84b' } },
};
export const ITEM_ORDER = ['fresa', 'romero', 'ajo', 'tomate', 'girasol', 'uva', 'calabaza', 'col', 'esparrago', 'menta', 'mora', 'seta', 'castana', 'pinon', 'trucha', 'barbo', 'cangrejo', 'anguila', 'dorada', 'miel'];
// Cultivos. se: estaciones (0 primavera … 3 invierno). days: noches regadas hasta cosechar. re: noches para volver a dar (0 = se arranca).
export const CROPS = {
  fresa: { se: [0], days: 2, re: 2, y: 2, seed: 10 },
  romero: { se: [0, 1], days: 2, re: 0, y: 2, seed: 6 },
  ajo: { se: [3, 0], days: 2, re: 0, y: 2, seed: 8 },
  tomate: { se: [1], days: 3, re: 2, y: 2, seed: 12 },
  girasol: { se: [1, 2], days: 4, re: 0, y: 1, seed: 8, ing: ['semillas', 4] },
  uva: { se: [2], days: 4, re: 2, y: 2, seed: 16 },
  calabaza: { se: [2], days: 5, re: 0, y: 1, seed: 18 },
  col: { se: [3], days: 3, re: 0, y: 1, seed: 10 },
};
export const CROP_ORDER = ['fresa', 'romero', 'ajo', 'tomate', 'girasol', 'uva', 'calabaza', 'col'];
export const FORAGE = {
  esparrago: { se: [0], at: ['pueblo', 'molino'] }, menta: { se: [0, 1], at: ['rio'] }, mora: { se: [1], at: ['pueblo', 'rio', 'molino'] },
  seta: { se: [2], at: ['rio', 'molino'] }, castana: { se: [2], at: ['pueblo', 'molino'] }, pinon: { se: [3], at: ['pueblo', 'rio', 'molino'] },
};
// Peces. w: lo fácil que es que piquen. dif: lo que tiran. late: solo de tarde o con lluvia.
export const FISH = {
  trucha: { se: [0, 1, 2, 3], w: 10, dif: 1, cm: [22, 46] },
  barbo: { se: [0, 1], w: 6, dif: 1.3, cm: [30, 62] },
  cangrejo: { se: [1, 2], w: 5, dif: 1.15, cm: [8, 15] },
  anguila: { se: [2, 3], w: 5, dif: 1.7, cm: [40, 95], late: true },
  dorada: { se: [0, 1, 2, 3], w: 0.7, dif: 2.2, cm: [50, 84] },
};
// Gustos de cada vecino: lo que le encanta, lo que le gusta y lo que no.
export const TASTE = {
  lana: { love: ['fresa', 'miel', 'castana'], like: ['uva', 'mora', 'col'], no: ['cangrejo', 'ajo'] },
  tejo: { love: ['seta', 'anguila', 'calabaza'], like: ['ajo', 'castana', 'trucha'], no: ['fresa', 'menta'] },
  brinco: { love: ['girasol', 'mora', 'tomate'], like: ['fresa', 'esparrago', 'menta'], no: ['anguila', 'seta'] },
  charca: { love: ['trucha', 'cangrejo', 'tomate'], like: ['barbo', 'ajo', 'romero', 'seta'], no: ['miel'] },
  pua: { love: ['fresa', 'mora', 'miel'], like: ['uva', 'castana', 'girasol'], no: ['col', 'ajo'] },
  zarza: { love: ['pinon', 'esparrago', 'barbo'], like: ['romero', 'menta', 'uva'], no: ['calabaza'] },
  ulular: { love: ['uva', 'seta', 'dorada'], like: ['col', 'pinon', 'miel'], no: ['cangrejo'] },
};
export const GIFT_SAY = {
  love: { lana: '어머, 얘야! 온몸이 바라던 바로 그거야.', tejo: '흠. … 흠. 이거 아주 좋군. 자꾸 주면 버릇되니 많이들 말게.', brinco: '나한테!! 오늘 네 바퀴 돈다, 전부 네 덕이야!', charca: '개굴. 개굴. 미안, 감동해서. 오늘 찌개로 간다.', pua: '우와!! 세상에서 제일 제일 좋아하는 거야!', zarza: '이건 마지막 마을까지 가방에 있… 아니, 두 번째 마을도 못 가겠네.', ulular: '특별 우수상이네. 가산점과 함께. 감사와 함께.' },
  like: { lana: '살가워라, 얘야. 아주 잘 쓸게.', tejo: '흠. 그래. 고맙네.', brinco: '오, 고마워! 동력 충전!', charca: '주막에 자리 있어. 고마워, 팬.', pua: '고마워! 좋은 주머니에 넣어 둘 거야.', zarza: '접수 후 배달 완료. 고마워, 동료.', ulular: '우상이네. 친절에 감사하네.' },
  meh: { lana: '아. 음… 고마워, 얘야.', tejo: '흠.', brinco: '아! 그래도! 고맙긴 해!', charca: '개굴. 어디 쓸 데 찾아 볼게.', pua: '아. 응. 고마워.', zarza: '보관함으로. 고마워.', ulular: '가. 마음은 감사하네.' },
  no: { lana: '어머, 얘야… 이건 나한테 영 안 맞아서.', tejo: '흠. 이건 아니야. 정말 아니야.', brinco: '우웩! 미안. 애정 담긴 우웩이야!', charca: '개굴… 이건 내 부엌에 못 들어가.', pua: '이건 어른 거잖아. 소라빵 가운데로 바꿔 줄래?', zarza: '발신인 반송. 악의 없음.', ulular: '불합격. 9월에 재시험이네.' },
};
// Cumpleaños: día del año (1 a 28, siete por estación).
export const BDAY = { lana: 4, brinco: 10, charca: 13, pua: 17, tejo: 20, zarza: 24, ulular: 27 };
export const WEEK_EV = { 2: { n: '골목 시장', d: '보따리상 돈 트라스토가 다섯 시까지 광장에 자리를 펴: 비철물품, 퇴비, 그리고 네 주머니 안 것도 사 줘.' }, 4: { n: '어시장', d: '금요일 생선: 주막이 생선을 한 배 반으로 쳐 줘.' }, 6: { n: '장날', d: '온 마을이 광장으로. 바구니 경연: 주머니와 진열대에서 제일 좋은 걸 내놔 봐.' } };
export const TRASTO_LOOK = { sp: 'zorro', fur: '#8f8f9a', skin: '#f6efe2', shirt: '#7b5ea7', pat: 'rombos', acc: 'gorra', brow: 'sabio', scale: 1.04 };
// El almanaque de la abuela: lotes que se entregan y lo que devuelve cada página.
export const ALM = {
  primavera: { n: '봄', need: ['fresa', 'esparrago', 'ajo', 'barbo'], rw: 'bancales', rn: '두둑 네 개 더', rd: '일꾼들이 텃밭 세 번째 줄을 열어.' },
  verano: { n: '여름', need: ['tomate', 'mora', 'girasol', 'cangrejo'], rw: 'aspersor', rn: '스프링클러', rd: '매일 아침 텃밭 전체에 물을 줘. 넌 심고 거두기만 하면 돼.' },
  otono: { n: '가을', need: ['calabaza', 'seta', 'castana', 'uva'], rw: 'colmena', rn: '벌통', rd: '매일 꿀 한 병. 네가 없어도 차올라.' },
  invierno: { n: '겨울', need: ['col', 'pinon', 'anguila'], rw: 'invernadero', rn: '온실', rd: '텃밭 첫 번째 줄은 계절 상관없이 뭐든 자라.' },
  rio: { n: '강', need: ['trucha', 'barbo', 'cangrejo', 'anguila', 'dorada'], rw: 'cana', rn: '할머니의 낚싯대', rd: '더 빨리 물고, 건지는 폭이 넓어지고, 황금 잉어가 자주 보여.' },
  horno: { n: '화덕', need: ['pan3', 'pan3', 'pan3'], rw: 'sello', rn: '할머니의 도장', rd: '네 빵이 개당 한 코인 더 비싸져.' },
  despensa: { n: '찬장', need: ['miel', 'romero', 'menta', 'oro'], rw: 'toques', rn: '토핑 노트', rd: '토핑 빵이 15% 더 비싸지고 애정도 한 점 더 줘.' },
};
export const ALM_ORDER = ['primavera', 'verano', 'otono', 'invierno', 'rio', 'horno', 'despensa'];
export const ALM_ORO = 250;
export const CARTA_ALM = [
  '팬:',
  '이 달력책은 화덕을 연 해에 시작했단다. 빵 공방 밖도 보라고, 미가스가 계절마다 주는 것을 적어 두었지.',
  '모든 페이지를 채웠다면 너도 잊지 않았다는 거야. 강이 가을에 어떤 냄새인지 아는 제빵사가 더 맛있는 빵을 굽는단다.',
  '허수아비는 그때부터 내 목도리를 하고 있었지. 이제 네 거야. 장날에 따뜻하길.',
  '낚시도 못했던 할머니가.',
];
// Oficios: experiencia fuera del horno. Cada nivel, una ventaja.
export const OFICIOS = {
  huerta: { n: '농사', perks: ['', '물뿌리개가 옆 두둑까지 적셔', '수확 세 번에 한 번은 한 개 더', '씨앗이 25% 싸져', '퇴비가 두 수확 동안 가'] },
  monte: { n: '채집', perks: ['', '자리마다 채집물 하나 더', '채집물 세 개 중 하나는 두 배', '자리마다 채집물 하나 더', '주머니 물건이 20% 더 비싸게 팔려'] },
  rio: { n: '낚시', perks: ['', '건지는 폭이 넓어져', '더 빨리 물어', '희귀한 물고기가 자주 보여', '네 번 던지면 한 번은 두 마리'] },
};
export const OFI_AT = [0, 15, 40, 80, 140];
export const RIBBON = [null, { n: '동리본', c: '#c98a5a', coins: 40, rep: 5, at: 5 }, { n: '은리본', c: '#c9d1d9', coins: 90, rep: 10, at: 9 }, { n: '금리본', c: '#f2c14e', coins: 180, rep: 20, at: 13 }];
LOGROS.push(['huerta1', '첫 수확', '텃밭에서 뭔가 거둬 보세요', 20], ['zurron', '이것저것', '주머니에 서로 다른 물품 10가지', 60], ['pesca5', '강의 다섯', '다섯 종 전부 낚기', 100], ['regalo', '센스 만점', '누군가의 최애 선물 맞히기', 30], ['gustos', '속속들이', '이웃들의 취향 20개 발견', 100], ['cinta', '옷깃의 리본', '장날 경연에서 리본 따기', 50], ['oro', '최고의 바구니', '금리본 따기', 150], ['alm3', '절반의 기억', '달력책 세 페이지 완성', 80], ['alm', '할머니의 달력책', '달력책 완성', 400], ['cumple', '생일 축하해!', '생일 선물 하기', 40], ['toque', '토핑 한 점', '토핑 빵 20개 판매', 50]);
