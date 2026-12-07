import { useEffect, useRef } from 'react';
import type { CustomizeItem } from '../data/customizes';
import { GEAR_W, LANE_H, pxToUnits, unitsToPx } from '../engine/geometry';
import { laneCoverStyle } from './skins';

interface Props {
  kind: 'sudden' | 'lift';
  units: number;
  item: CustomizeItem;
  hotspot: boolean;
  onChange: (units: number) => void;
  onSelect: () => void;
}

const WHEEL_STEP = 10;
const DRAG_THRESHOLD = 3;

/**
 * SUDDEN+(상단) / LIFT(하단) 가림막.
 * 클릭: 레인커버 카테고리 선택 / 드래그·휠: 길이 조절.
 * 노트는 가림막 위에 그려지므로 가려지지 않는다.
 */
export function LaneCover({ kind, units, item, hotspot, onChange, onSelect }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const unitsRef = useRef(units);
  unitsRef.current = units;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const drag = useRef<{ y: number; u: number; moved: boolean } | null>(null);
  const dir = kind === 'sudden' ? 1 : -1; // 아래로 끌면 SUDDEN+ 증가, LIFT 감소

  // React onWheel 은 passive 라 preventDefault 가 안 되므로 직접 등록
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const step = Math.sign(e.deltaY) * WHEEL_STEP * dir;
      onChangeRef.current(unitsRef.current + step);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [dir]);

  const h = unitsToPx(units);

  return (
    <div
      ref={ref}
      className={`lane-cover lane-cover-${kind}${hotspot ? ' hotspot' : ''}`}
      style={{
        ...laneCoverStyle(item),
        width: GEAR_W,
        height: h,
        top: kind === 'sudden' ? 0 : LANE_H - h,
      }}
      title={`${kind === 'sudden' ? 'SUDDEN+' : 'LIFT'} — 클릭: 레인커버 선택 / 드래그·휠: 길이 조절`}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { y: e.clientY, u: units, moved: false };
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d) return;
        const dy = e.clientY - d.y;
        if (!d.moved && Math.abs(dy) < DRAG_THRESHOLD) return;
        d.moved = true;
        onChange(d.u + pxToUnits(dy) * dir);
      }}
      onPointerUp={() => {
        const d = drag.current;
        drag.current = null;
        if (d && !d.moved) onSelect();
      }}
      onPointerCancel={() => (drag.current = null)}
    >
      <div className={`lane-cover-label lane-cover-label-${kind}`}>
        {kind === 'sudden' ? 'SUDDEN+' : 'LIFT'} {units}
      </div>
    </div>
  );
}
