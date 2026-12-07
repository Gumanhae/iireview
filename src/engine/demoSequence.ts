import { useEffect, useRef, useState } from 'react';

export interface DemoNote {
  lane: number;
  hit: number; // 판정선 도달 시각 (ms, 사이클 시작 기준)
}

export interface DemoSeq {
  notes: DemoNote[];
  lastHit: number;
  fcStart: number;
  fcEnd: number;
  cycle: number;
}

export const NOTE_INTERVAL = 380;
export const FC_DURATION = 2400;

/** 스크래치 → 1 → … → 7 순서로 노트가 내려오는 데모 시퀀스 */
export function buildDemo(travel: number): DemoSeq {
  const lead = travel + 350;
  const notes: DemoNote[] = [];
  for (let lane = 0; lane <= 7; lane++) {
    notes.push({ lane, hit: lead + lane * NOTE_INTERVAL });
  }
  const lastHit = notes[notes.length - 1].hit;
  const fcStart = lastHit + 150;
  const fcEnd = fcStart + FC_DURATION;
  return { notes, lastHit, fcStart, fcEnd, cycle: fcEnd + 600 };
}

/**
 * 데모 재생 시계. resetKey 가 바뀌면 처음부터 다시 재생하고,
 * 한 사이클이 끝날 때마다 그 시점의 낙하 시간으로 시퀀스를 다시 만든다.
 */
export function useDemoClock(travel: number, resetKey: string) {
  const travelRef = useRef(travel);
  travelRef.current = travel;
  const [state, setState] = useState(() => ({ t: 0, seq: buildDemo(travel) }));

  useEffect(() => {
    let start = performance.now();
    let seq = buildDemo(travelRef.current);
    let raf = 0;
    const loop = (now: number) => {
      let t = now - start;
      if (t > seq.cycle) {
        start = now;
        t = 0;
        seq = buildDemo(travelRef.current);
      }
      setState({ t, seq });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [resetKey]);

  return state;
}
