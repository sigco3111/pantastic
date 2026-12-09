// Catálogo del sonido grabado (snd/*.mp3, generado con tools/sonido.mjs): nombre para la página de escucha y número de tomas.
// Las tomas de pasos y de amasado se alternan solas; en el resto se usa una, la de PICK (o la que elijas en escucha.html).
export const SFX_LIST = {
  step_wood: ['나무 위 발소리', 3, 1], step_stone: ['돌길 발소리', 3, 1], step_grass: ['풀밭 발소리', 3, 1], squish: ['반죽하기', 3, 1],
  place: ['철판 내려놓기', 2], pick: ['철판 들기', 2], coin: ['동전 소리', 2], buy: ['금전등록기', 2], ding: ['화덕 알림', 2], tick: ['나무 톡', 2],
  bell: ['문 방울', 2], page: ['공책 페이지', 2], stamp: ['도장', 2], poof: ['밀가루 한 줌', 2], whoosh: ['빠른 움직임', 2], fire: ['장작 넣기', 2], quack: ['오리', 2],
  no: ['「안 돼」', 2], pop: ['무언가 나타남', 2], perfect: ['완벽', 2], good: ['좋아', 2], meh: ['그저 그래', 2], heart: ['호감', 2], fanfare: ['업적', 2], day: ['좋은 아침', 2],
  sweep: ['쓸기', 2], cut: ['칼집 내기', 2], knock: ['노크', 2], splash: ['낚싯대 찌퐁', 2],
};
export const AMB_LIST = { amb_day: '아침의 마을', amb_eve: '귀뚜라미 우는 저녁', amb_rain: '비', amb_wind: '바람', amb_fire: '화덕 불', amb_fountain: '분수', amb_river: '강' };
export const MUS_LIST = { mus_title: '타이틀', mus_day: '미가스 라디오 · 아침', mus_day2: '잡화점 스윙 · 1', mus_eve: '미가스 라디오 · 저녁', mus_fiesta: '오나다', mus_swing: '잡화점 스윙 · 2', mus_molino: '방앗간 물결', mus_fonda: '주막 FM', mus_nocturno: '야상곡', mus_charanga: '라 차랑가' };
/** Toma elegida de cada efecto (a o b). */
export const PICK = { place: 'b', coin: 'b', bell: 'b', quack: 'b', no: 'b' };
/** Volumen relativo de cada efecto, para que los pasos no tapen la campanilla. */
export const GAIN = { step_wood: 0.3, step_stone: 0.26, step_grass: 0.24, squish: 0.75, place: 0.7, pick: 0.5, coin: 0.6, buy: 0.6, ding: 0.55, tick: 0.35, bell: 0.6, page: 0.55, stamp: 0.75, poof: 0.5, whoosh: 0.35, fire: 0.7, quack: 0.6, no: 0.45, pop: 0.45, perfect: 0.6, good: 0.5, meh: 0.45, heart: 0.55, fanfare: 0.7, day: 0.7, sweep: 0.6, cut: 0.6, knock: 0.7, splash: 0.6 };
