/**
 * 흰숫 / 녹숫 / 하이스피드 계산.
 *
 * - 흰숫(white number): 레인 전체를 1000으로 봤을 때 가림막(SUDDEN+ + LIFT)이 차지하는 양.
 * - 녹숫(green number): 노트가 보이는 시간. 녹숫 ≒ 가시시간(ms) × 0.6  (녹숫 300 ≒ 500ms)
 * - 하이스피드: 녹숫 = 174728 × (1000 - 흰숫) / 1000 / (BPM × HS)  →  HS 를 역산.
 */
export const HS_CONSTANT = 174728;

export function visibleMsFromGreen(green: number): number {
  return green / 0.6;
}

export function hiSpeedFor(bpm: number, green: number, white: number): number {
  if (bpm <= 0 || green <= 0) return 0;
  return (HS_CONSTANT * ((1000 - white) / 1000)) / (bpm * green);
}

/** 레인 맨 위 → 판정선까지 걸리는 시간 (가림막 무시, 실제 낙하 시간) */
export function travelMs(green: number, laneH: number, suddenPx: number, liftPx: number): number {
  const judgeY = laneH - liftPx;
  const visiblePx = Math.max(1, judgeY - suddenPx);
  const speed = visiblePx / visibleMsFromGreen(green); // px/ms
  return judgeY / speed;
}

/** px/ms 낙하 속도 */
export function fallSpeed(green: number, suddenPx: number, liftPx: number, laneH: number): number {
  const visiblePx = Math.max(1, laneH - liftPx - suddenPx);
  return visiblePx / visibleMsFromGreen(green);
}
