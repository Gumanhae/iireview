/**
 * 커스터마이즈 스킨 렌더러.
 * 항목에 image 가 있으면 이미지를, 없으면 colors/variant 기반 플레이스홀더를 그린다.
 */
import type { CSSProperties, ReactNode } from 'react';
import { assetUrl, type CustomizeItem } from '../data/customizes';
import type { LaneKind } from '../engine/geometry';

function imageBg(item: CustomizeItem, size = '100% 100%'): CSSProperties | null {
  if (!item.image) return null;
  return {
    backgroundImage: `url("${assetUrl(item.image)}")`,
    backgroundSize: size,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
  };
}

/* ---------- 노트 ---------- */
export function noteStyle(item: CustomizeItem, kind: LaneKind): CSSProperties {
  const im = imageBg(item);
  if (im) return im;
  const c = kind === 'white' ? item.colors[0] : kind === 'black' ? item.colors[1] : item.colors[2];
  switch (item.variant) {
    case 'gradient':
      return {
        background: `linear-gradient(180deg, #ffffff 0%, ${c} 45%, ${c} 70%, rgba(0,0,0,0.35) 100%)`,
        borderRadius: 2,
      };
    case 'outline':
      return {
        background: 'rgba(255,255,255,0.08)',
        border: `2px solid ${c}`,
        boxShadow: `0 0 6px ${c}`,
        borderRadius: 3,
      };
    default:
      return { background: c, borderRadius: 1 };
  }
}

/* ---------- 키빔 ---------- */
export function keybeamStyle(item: CustomizeItem): CSSProperties {
  const im = imageBg(item);
  if (im) return im;
  const c = item.colors[0];
  switch (item.variant) {
    case 'hard':
      return { background: `linear-gradient(to top, ${c}dd 0%, ${c}99 55%, ${c}00 56%)` };
    case 'rainbow':
      return {
        background:
          'linear-gradient(to top, rgba(255,80,80,.85), rgba(255,220,80,.65) 25%, rgba(80,255,120,.5) 50%, rgba(80,160,255,.35) 75%, transparent)',
      };
    default:
      return { background: `linear-gradient(to top, ${c}cc 0%, ${c}55 40%, ${c}00 85%)` };
  }
}

/* ---------- 레인커버 ---------- */
export function laneCoverStyle(item: CustomizeItem): CSSProperties {
  const im = imageBg(item, 'cover');
  if (im) return im;
  const [c0, c1] = item.colors;
  switch (item.variant) {
    case 'stripe':
      return { background: `repeating-linear-gradient(135deg, ${c0} 0 14px, ${c1} 14px 28px)` };
    case 'grid':
      return {
        background: `linear-gradient(${c1} 1px, transparent 1px) 0 0 / 20px 20px, linear-gradient(90deg, ${c1} 1px, transparent 1px) 0 0 / 20px 20px, ${c0}`,
      };
    default:
      return { background: `linear-gradient(180deg, ${c1}, ${c0})` };
  }
}

/* ---------- 폭발 ---------- */
export function Explosion({ item, p, size }: { item: CustomizeItem; p: number; size: number }) {
  const [c0, c1] = item.colors;
  const base: CSSProperties = { width: size, height: size, position: 'absolute', inset: 0 };
  const im = imageBg(item);
  let style: CSSProperties;
  if (im) {
    style = { ...base, ...im, transform: `scale(${0.7 + 0.6 * p})`, opacity: 1 - p };
  } else {
    switch (item.variant) {
      case 'ring':
        style = {
          ...base,
          borderRadius: '50%',
          border: `${Math.max(1, 6 * (1 - p))}px solid ${c0}`,
          boxShadow: `0 0 14px ${c1}, inset 0 0 14px ${c1}`,
          transform: `scale(${0.3 + 0.9 * p})`,
          opacity: 1 - p * 0.8,
        };
        break;
      case 'flash':
        style = {
          ...base,
          background: `radial-gradient(circle, ${c0} 0%, ${c1} 45%, transparent 72%)`,
          opacity: (1 - p) ** 2,
        };
        break;
      case 'square':
        style = {
          ...base,
          border: `3px solid ${c0}`,
          boxShadow: `0 0 12px ${c1}, inset 0 0 8px ${c1}`,
          transform: `rotate(45deg) scale(${0.35 + 0.75 * p})`,
          opacity: 1 - p,
        };
        break;
      default:
        style = {
          ...base,
          background: `radial-gradient(circle, ${c0} 0%, ${c1} 35%, transparent 70%)`,
          transform: `scale(${0.5 + 0.9 * p})`,
          opacity: 1 - p,
        };
    }
  }
  return (
    <div style={{ width: size, height: size, position: 'relative' }}>
      <div style={style} />
    </div>
  );
}

/* ---------- 턴테이블 ---------- */
export function Turntable({ item, angle, size }: { item: CustomizeItem; angle: number; size: number }) {
  const [c0, c1, c2] = item.colors;
  const im = imageBg(item, 'contain');
  const rot: CSSProperties = {
    position: 'absolute',
    inset: 0,
    borderRadius: '50%',
    transform: `rotate(${angle}deg)`,
  };
  let disc: ReactNode;
  if (im) {
    disc = <div style={{ ...rot, ...im }} />;
  } else if (item.variant === 'lines') {
    disc = (
      <div
        style={{
          ...rot,
          background: `radial-gradient(circle, ${c2} 0 10%, transparent 11%), repeating-conic-gradient(${c1} 0 5deg, ${c0} 5deg 30deg)`,
          border: `3px solid ${c1}`,
        }}
      />
    );
  } else if (item.variant === 'dots') {
    disc = (
      <div style={{ ...rot, background: `radial-gradient(circle, ${c2} 0 10%, ${c0} 11%)`, border: `3px solid ${c1}` }}>
        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: size * 0.1,
              height: size * 0.1,
              borderRadius: '50%',
              background: c1,
              left: '50%',
              top: '50%',
              transform: `translate(-50%, -50%) rotate(${i * 45}deg) translateY(${-size * 0.34}px)`,
            }}
          />
        ))}
      </div>
    );
  } else {
    disc = (
      <div
        style={{
          ...rot,
          background: `radial-gradient(circle, ${c2} 0 12%, ${c0} 13% 70%, ${c1} 71% 73%, ${c0} 74%)`,
          border: `3px solid ${c1}`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '6%',
            width: 4,
            height: '32%',
            marginLeft: -2,
            background: c2,
            borderRadius: 2,
          }}
        />
      </div>
    );
  }
  return <div style={{ width: size, height: size, position: 'relative' }}>{disc}</div>;
}

/* ---------- 판정문자 ---------- */
export function JudgeText({
  item,
  t,
  combo,
  fontSize = 30,
}: {
  item: CustomizeItem;
  t: number;
  combo?: number;
  fontSize?: number;
}) {
  const [c0, c1] = item.colors;
  const flash = Math.floor(t / 60) % 2 === 0;
  const wrap: CSSProperties = {
    fontSize,
    fontWeight: 900,
    fontStyle: 'italic',
    letterSpacing: 2,
    whiteSpace: 'nowrap',
    lineHeight: 1,
    fontFamily: 'Impact, "Arial Black", sans-serif',
  };
  const comboEl = combo !== undefined ? <span style={{ marginLeft: fontSize * 0.4 }}>{combo}</span> : null;
  if (item.image) {
    return (
      <div style={{ ...wrap, display: 'flex', alignItems: 'center', color: c0 }}>
        <img src={assetUrl(item.image)} alt="GREAT" style={{ height: fontSize }} />
        {comboEl}
      </div>
    );
  }
  let style: CSSProperties;
  switch (item.variant) {
    case 'mono':
      style = { ...wrap, color: c0, textShadow: `0 0 6px ${c1}` };
      break;
    case 'outline':
      style = {
        ...wrap,
        color: 'transparent',
        WebkitTextStroke: `1.5px ${flash ? c0 : c1}`,
        textShadow: `0 0 10px ${flash ? c0 : c1}`,
      };
      break;
    default:
      style = { ...wrap, color: flash ? c0 : c1, textShadow: `0 0 8px ${flash ? c0 : c1}` };
  }
  return (
    <div style={style}>
      GREAT{comboEl}
    </div>
  );
}

/* ---------- 풀콤보 ---------- */
/** 기어 안(판정선 ~ 레인 상단)을 가득 채우는 풀콤보 이펙트 */
export function FullComboEffect({
  item,
  p,
  width,
  height,
}: {
  item: CustomizeItem;
  p: number;
  width: number;
  height: number;
}) {
  const appear = Math.min(1, p / 0.12);
  const fade = p > 0.85 ? 1 - (p - 0.85) / 0.15 : 1;
  const opacity = appear * fade;
  const im = imageBg(item, '100% 100%');
  if (im) {
    return <div style={{ width, height, ...im, opacity }} />;
  }
  const [, c1] = item.colors;
  const glow =
    item.variant === 'rainbow'
      ? 'linear-gradient(to top, rgba(255,80,80,.55), rgba(255,220,80,.35) 25%, rgba(80,255,120,.25) 50%, rgba(80,160,255,.15) 75%, transparent)'
      : `linear-gradient(to top, ${c1}aa 0%, ${c1}44 35%, ${c1}11 75%, transparent 100%)`;
  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: glow,
          opacity: opacity * (0.75 + 0.25 * Math.sin(p * Math.PI * 8)),
          filter: item.variant === 'rainbow' ? `hue-rotate(${p * 360}deg)` : undefined,
        }}
      />
      <FullComboText item={item} p={p} fontSize={Math.round(width / 8)} />
    </div>
  );
}

export function FullComboText({ item, p, fontSize = 34 }: { item: CustomizeItem; p: number; fontSize?: number }) {
  const [c0, c1] = item.colors;
  // 등장(0~0.12) → 유지 → 퇴장(0.85~1)
  const appear = Math.min(1, p / 0.12);
  const fade = p > 0.85 ? 1 - (p - 0.85) / 0.15 : 1;
  const scale = 1.6 - 0.6 * appear;
  const base: CSSProperties = {
    fontSize,
    fontWeight: 900,
    fontStyle: 'italic',
    whiteSpace: 'nowrap',
    letterSpacing: 2,
    fontFamily: 'Impact, "Arial Black", sans-serif',
    transform: `scale(${scale})`,
    opacity: appear * fade,
  };
  if (item.image) {
    return <img src={assetUrl(item.image)} alt="FULL COMBO" style={{ ...base, height: fontSize * 2 }} />;
  }
  let style: CSSProperties;
  switch (item.variant) {
    case 'shine':
      style = {
        ...base,
        background: `linear-gradient(100deg, ${c1} 0%, ${c1} 40%, #ffffff 50%, ${c1} 60%, ${c1} 100%)`,
        backgroundSize: '300% 100%',
        backgroundPosition: `${100 - ((p * 3) % 1) * 100}% 0`,
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        filter: `drop-shadow(0 0 6px ${c0})`,
      };
      break;
    case 'rainbow':
      style = {
        ...base,
        background: 'linear-gradient(90deg, #ff5050, #ffd050, #50ff80, #50c0ff, #c050ff)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        filter: `hue-rotate(${p * 720}deg) drop-shadow(0 0 4px ${c0})`,
      };
      break;
    default:
      style = { ...base, color: c0, textShadow: `0 0 12px ${c1}, 0 0 24px ${c1}` };
  }
  return <div style={style}>FULL COMBO</div>;
}
