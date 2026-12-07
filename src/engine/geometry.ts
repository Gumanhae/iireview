/** 기어 레이아웃 상수 (px) */
export type LaneKind = 'scratch' | 'white' | 'black';

export interface Lane {
  index: number; // 0 = 스크래치, 1..7 = 건반
  kind: LaneKind;
  x: number;
  width: number;
  label: string;
}

export const LANE_H = 560; // 노트가 내려오는 영역 높이
export const BOTTOM_H = 150; // 턴테이블/키 표시 영역 높이
export const NOTE_H = 12;

const SCRATCH_W = 96;
const WHITE_W = 44;
const BLACK_W = 34;

export const LANES: Lane[] = (() => {
  const lanes: Lane[] = [{ index: 0, kind: 'scratch', x: 0, width: SCRATCH_W, label: 'S' }];
  let x = SCRATCH_W;
  for (let k = 1; k <= 7; k++) {
    const kind: LaneKind = k % 2 === 1 ? 'white' : 'black';
    const width = kind === 'white' ? WHITE_W : BLACK_W;
    lanes.push({ index: k, kind, x, width, label: String(k) });
    x += width;
  }
  return lanes;
})();

export const GEAR_W = LANES[LANES.length - 1].x + LANES[LANES.length - 1].width;
export const KEYS_X = SCRATCH_W;
export const KEYS_W = GEAR_W - SCRATCH_W;
export const KEYS_CENTER = KEYS_X + KEYS_W / 2;

/** 가림막 단위(0~1000) → px */
export const unitsToPx = (u: number) => (u / 1000) * LANE_H;
export const pxToUnits = (px: number) => (px / LANE_H) * 1000;

/** SUDDEN+ + LIFT 합의 최대값 (보이는 영역이 최소한 남도록) */
export const MAX_COVER_TOTAL = 850;
