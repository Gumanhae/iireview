/**
 * 커스터마이즈 데이터.
 *
 * 각 항목은 `image`가 있으면 해당 이미지를 사용하고, 없으면 `colors`/`variant`로
 * 그려지는 플레이스홀더 스킨을 사용한다.
 * 실제 스킨 이미지를 쓰려면 public/assets/<category>/ 에 파일을 넣고
 * `image: 'assets/<category>/<file>.png'` 를 지정하면 된다.
 */

export type CategoryId =
  | 'explosion'
  | 'turntable'
  | 'laneCover'
  | 'judge'
  | 'note'
  | 'keybeam'
  | 'fullCombo';

export interface CustomizeItem {
  id: string;
  name: string;
  desc?: string;
  /** public 폴더 기준 이미지 경로 (예: assets/note/foo.png) */
  image?: string;
  /** 플레이스홀더 렌더링에 쓰는 색상들 (카테고리별 의미는 아래 주석 참고) */
  colors: string[];
  /** 플레이스홀더 형태 변형 */
  variant: string;
}

export interface Category {
  id: CategoryId;
  name: string;
  desc: string;
  items: CustomizeItem[];
}

export const CATEGORIES: Category[] = [
  {
    id: 'explosion',
    name: '폭발',
    desc: '노트가 판정선에 닿을 때 표시되는 이펙트',
    // colors: [메인, 서브]  variant: ring | burst | flash | square
    items: [
      { id: 'exp-default', name: '기본', colors: ['#ffffff', '#4fc3ff'], variant: 'burst' },
      { id: 'exp-ring', name: '링', colors: ['#ffe066', '#ff8a00'], variant: 'ring' },
      { id: 'exp-flash', name: '플래시', colors: ['#ffffff', '#ff4fd8'], variant: 'flash' },
      { id: 'exp-square', name: '스퀘어', colors: ['#7dff9b', '#00b35a'], variant: 'square' },
      { id: 'exp-crimson', name: '크림슨', colors: ['#ff5a5a', '#8a0000'], variant: 'burst' },
    ],
  },
  {
    id: 'turntable',
    name: '턴테이블',
    desc: '스크래치 위치에 표시되는 턴테이블',
    // colors: [디스크, 테두리, 중앙]  variant: classic | dots | lines
    items: [
      { id: 'tt-default', name: '기본', colors: ['#2b2b2b', '#9a9a9a', '#d0d0d0'], variant: 'classic' },
      { id: 'tt-blue', name: '블루 라인', colors: ['#0b1d3a', '#3aa0ff', '#bfe3ff'], variant: 'lines' },
      { id: 'tt-gold', name: '골드 도트', colors: ['#2a1f05', '#e0b13a', '#fff0b8'], variant: 'dots' },
      { id: 'tt-red', name: '레드', colors: ['#3a0b0b', '#ff4040', '#ffb3b3'], variant: 'classic' },
    ],
  },
  {
    id: 'laneCover',
    name: '레인커버',
    desc: 'SUDDEN+ / LIFT 사용 시 가림막에 표시',
    // colors: [배경1, 배경2]  variant: solid | stripe | grid
    items: [
      { id: 'lc-default', name: '기본', colors: ['#1a1a1a', '#2c2c2c'], variant: 'solid' },
      { id: 'lc-stripe', name: '스트라이프', colors: ['#14233d', '#1f3a66'], variant: 'stripe' },
      { id: 'lc-grid', name: '그리드', colors: ['#0d1a0d', '#2f6b2f'], variant: 'grid' },
      { id: 'lc-pink', name: '핑크', colors: ['#3d1430', '#7a2a5f'], variant: 'stripe' },
    ],
  },
  {
    id: 'judge',
    name: '판정문자',
    desc: '판정선 약간 위에 표시되는 판정 문자',
    // colors: [색1, 색2(점멸)]  variant: default | mono | outline
    items: [
      { id: 'jd-default', name: '기본', colors: ['#ffe14d', '#4dd2ff'], variant: 'default' },
      { id: 'jd-mono', name: '모노', colors: ['#ffffff', '#bbbbbb'], variant: 'mono' },
      { id: 'jd-outline', name: '아웃라인', colors: ['#ff6ad5', '#6af0ff'], variant: 'outline' },
      { id: 'jd-gold', name: '골드', colors: ['#ffcc33', '#ff8800'], variant: 'default' },
    ],
  },
  {
    id: 'note',
    name: '노트',
    desc: '레인을 따라 내려오는 노트',
    // colors: [흰건반 노트, 검은건반 노트, 스크래치 노트]  variant: flat | gradient | outline
    items: [
      { id: 'nt-default', name: '기본', colors: ['#ffffff', '#3f8cff', '#ff3b3b'], variant: 'flat' },
      { id: 'nt-gradient', name: '그라데이션', colors: ['#e8f4ff', '#59a8ff', '#ff6b6b'], variant: 'gradient' },
      { id: 'nt-outline', name: '아웃라인', colors: ['#ffffff', '#7fd3ff', '#ff8a8a'], variant: 'outline' },
      { id: 'nt-mono', name: '모노', colors: ['#ffffff', '#ffffff', '#ffffff'], variant: 'flat' },
      { id: 'nt-candy', name: '캔디', colors: ['#ffd1f0', '#a98bff', '#ffe066'], variant: 'gradient' },
    ],
  },
  {
    id: 'keybeam',
    name: '키빔',
    desc: '키 입력 시 레인을 따라 길게 표시',
    // colors: [색]  variant: soft | hard | rainbow
    items: [
      { id: 'kb-default', name: '기본', colors: ['#9fd8ff'], variant: 'soft' },
      { id: 'kb-hard', name: '하드', colors: ['#ffffff'], variant: 'hard' },
      { id: 'kb-rainbow', name: '레인보우', colors: ['#ffffff'], variant: 'rainbow' },
      { id: 'kb-red', name: '레드', colors: ['#ff6060'], variant: 'soft' },
      { id: 'kb-green', name: '그린', colors: ['#6dff8c'], variant: 'soft' },
    ],
  },
  {
    id: 'fullCombo',
    name: '풀콤보',
    desc: '마지막 노트 처리 후 표시되는 풀콤보 이펙트',
    // colors: [색1, 색2]  variant: default | shine | rainbow
    items: [
      { id: 'fc-default', name: '기본', colors: ['#ffffff', '#4fc3ff'], variant: 'default' },
      { id: 'fc-shine', name: '샤인', colors: ['#fff3a8', '#ffb300'], variant: 'shine' },
      { id: 'fc-rainbow', name: '레인보우', colors: ['#ffffff', '#ffffff'], variant: 'rainbow' },
    ],
  },
];

export const CATEGORY_MAP: Record<CategoryId, Category> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<CategoryId, Category>;

export type Selection = Record<CategoryId, string>;

export const DEFAULT_SELECTION: Selection = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.items[0].id]),
) as Selection;

export function getItem(cat: CategoryId, id: string): CustomizeItem {
  const items = CATEGORY_MAP[cat].items;
  return items.find((i) => i.id === id) ?? items[0];
}

/** public 기준 이미지 경로를 실제 URL로 */
export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}
