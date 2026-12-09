import type { CSSProperties } from 'react';
import { CATEGORY_MAP, getItem, type CategoryId } from '../data/customizes';
import type { DemoSeq } from '../engine/demoSequence';
import { BOTTOM_H, GEAR_W, KEYS_CENTER, LANE_H, LANES, NOTE_H, unitsToPx } from '../engine/geometry';
import type { AppState } from '../state/useAppState';
import { LaneCover } from './LaneCover';
import { Explosion, FullComboEffect, JudgeText, keybeamStyle, noteStyle, Turntable } from './skins';

interface Props {
  state: AppState;
  t: number;
  seq: DemoSeq;
  speed: number; // px/ms
  onSelectCategory: (c: CategoryId) => void;
  setSudden: (u: number) => void;
  setLift: (u: number) => void;
  toggleSudden: () => void;
  toggleLift: () => void;
}

const KEY_PRESS_MS = 120;
const BEAM_MS = 320;
const EXPLOSION_MS = 300;
const JUDGE_MS = 700;
const EXPLOSION_SIZE = 72;
const TT_SIZE = 92;

export function Gear({ state, t, seq, speed, onSelectCategory, setSudden, setLift, toggleSudden, toggleLift }: Props) {
  const sel = state.selection;
  const noteItem = getItem('note', sel.note);
  const beamItem = getItem('keybeam', sel.keybeam);
  const expItem = getItem('explosion', sel.explosion);
  const judgeItem = getItem('judge', sel.judge);
  const ttItem = getItem('turntable', sel.turntable);
  const coverItem = getItem('laneCover', sel.laneCover);
  const fcItem = getItem('fullCombo', sel.fullCombo);

  const suddenPx = state.suddenOn ? unitsToPx(state.sudden) : 0;
  const liftPx = state.liftOn ? unitsToPx(state.lift) : 0;
  const judgeY = LANE_H - liftPx; // LIFT 사용 시 판정선이 가림막 위로 올라감

  // 진행 중 노트/키 상태
  const hits = seq.notes.filter((n) => t >= n.hit);
  const latest = hits[hits.length - 1];
  const showJudge = latest && t - latest.hit < JUDGE_MS && t < seq.fcStart;
  const exScore = hits.length * 2;

  const scratch = seq.notes[0];
  const scratchSpin = t >= scratch.hit ? Math.min(t - scratch.hit, 260) * 0.9 : 0;
  const ttAngle = t * 0.08 + scratchSpin;

  const hs = state.showHotspots;
  const active = state.activeCategory;
  const hotspot = (cat: CategoryId, rect: CSSProperties, extraClass = '') => (
    <div
      key={cat}
      className={`hotspot hotspot-zone ${active === cat ? 'active' : ''} ${hs ? '' : 'hidden'} ${extraClass}`}
      style={rect}
      onClick={() => onSelectCategory(cat)}
      title={`${CATEGORY_MAP[cat].name} 변경`}
    >
      {hs && <span className="hotspot-label">{CATEGORY_MAP[cat].name}</span>}
    </div>
  );

  const key1 = LANES[1];
  const key5 = LANES[5];
  const scratchLane = LANES[0];
  const zoneW = 180;
  const ttTop = LANE_H + (BOTTOM_H - TT_SIZE) / 2;

  return (
    <div className="gear-wrap">
      <div className="cover-toggles">
        <button className={state.suddenOn ? 'on' : ''} onClick={toggleSudden}>
          SUDDEN+
        </button>
        <button className={state.liftOn ? 'on' : ''} onClick={toggleLift}>
          LIFT
        </button>
      </div>

      <div className="gear-frame">
        <div className="gear-body" style={{ width: GEAR_W, height: LANE_H + BOTTOM_H }}>
          {/* ---- 노트 영역 ---- */}
          <div className="lane-area" style={{ width: GEAR_W, height: LANE_H }}>
            {LANES.map((l) => (
              <div
                key={l.index}
                className={`lane-bg lane-${l.kind}`}
                style={{ left: l.x, width: l.width, height: LANE_H }}
              />
            ))}

            {/* 키빔 */}
            {seq.notes.map((n) => {
              const dt = t - n.hit;
              if (dt < 0 || dt > BEAM_MS) return null;
              const lane = LANES[n.lane];
              const opacity = dt < KEY_PRESS_MS ? 1 : 1 - (dt - KEY_PRESS_MS) / (BEAM_MS - KEY_PRESS_MS);
              const h = judgeY * 0.85;
              return (
                <div
                  key={`beam-${n.lane}`}
                  className="keybeam"
                  style={{ ...keybeamStyle(beamItem), left: lane.x, width: lane.width, top: judgeY - h, height: h, opacity }}
                />
              );
            })}

            {state.suddenOn && (
              <LaneCover
                kind="sudden"
                units={state.sudden}
                item={coverItem}
                hotspot={hs}
                onChange={setSudden}
                onSelect={() => onSelectCategory('laneCover')}
              />
            )}
            {state.liftOn && (
              <LaneCover
                kind="lift"
                units={state.lift}
                item={coverItem}
                hotspot={hs}
                onChange={setLift}
                onSelect={() => onSelectCategory('laneCover')}
              />
            )}

            {/* 노트 */}
            {seq.notes.map((n) => {
              if (t >= n.hit) return null;
              const y = judgeY - (n.hit - t) * speed;
              if (y < -NOTE_H) return null;
              const lane = LANES[n.lane];
              return (
                <div
                  key={`note-${n.lane}`}
                  className="note"
                  style={{ ...noteStyle(noteItem, lane.kind), left: lane.x + 1, width: lane.width - 2, top: y - NOTE_H, height: NOTE_H }}
                />
              );
            })}

            {/* 판정선 */}
            <div className="judge-line" style={{ top: judgeY - 2, width: GEAR_W }} />

            {/* 폭발 */}
            {seq.notes.map((n) => {
              const dt = t - n.hit;
              if (dt < 0 || dt > EXPLOSION_MS) return null;
              const lane = LANES[n.lane];
              return (
                <div
                  key={`exp-${n.lane}`}
                  className="explosion"
                  style={{ left: lane.x + lane.width / 2 - EXPLOSION_SIZE / 2, top: judgeY - EXPLOSION_SIZE / 2 }}
                >
                  <Explosion item={expItem} p={dt / EXPLOSION_MS} size={EXPLOSION_SIZE} />
                </div>
              );
            })}

            {/* 판정문자 */}
            {showJudge && (
              <div className="judge-text" style={{ left: KEYS_CENTER, top: judgeY - 96 }}>
                <JudgeText item={judgeItem} t={t} combo={hits.length} />
              </div>
            )}

            {/* 풀콤보 (원래 판정선 ~ 레인 상단, LIFT 와 무관하게 고정) */}
            {t >= seq.fcStart && t <= seq.fcEnd && (
              <div className="fc-effect" style={{ left: 0, top: 0, width: GEAR_W, height: LANE_H }}>
                <FullComboEffect
                  item={fcItem}
                  p={(t - seq.fcStart) / (seq.fcEnd - seq.fcStart)}
                  width={GEAR_W}
                  height={LANE_H}
                />
              </div>
            )}
          </div>

          {/* ---- 턴테이블 / 키 ---- */}
          <div className="bottom-panel" style={{ top: LANE_H, width: GEAR_W, height: BOTTOM_H }}>
            {LANES.slice(1).map((l) => {
              const n = seq.notes[l.index];
              const pressed = t >= n.hit && t - n.hit < KEY_PRESS_MS;
              return (
                <div
                  key={l.index}
                  className={`key key-${l.kind}${pressed ? ' pressed' : ''}`}
                  style={{ left: l.x + 3, width: l.width - 6 }}
                />
              );
            })}
          </div>
          <div className="turntable" style={{ left: scratchLane.width / 2 - TT_SIZE / 2, top: ttTop }}>
            <Turntable item={ttItem} angle={ttAngle} size={TT_SIZE} />
          </div>

          {/* ---- 커스터마이즈 영역(레터박스) ---- */}
          {hotspot('keybeam', {
            left: key1.x,
            width: key1.width,
            top: suddenPx + 8,
            height: Math.max(30, judgeY - 160 - (suddenPx + 8)),
          })}
          {hotspot('note', { left: KEYS_CENTER - zoneW / 2, width: zoneW, top: judgeY - 150, height: 34 })}
          {hotspot('judge', { left: KEYS_CENTER - zoneW / 2, width: zoneW, top: judgeY - 104, height: 46 })}
          {hotspot('explosion', {
            left: key5.x + key5.width / 2 - EXPLOSION_SIZE / 2,
            width: EXPLOSION_SIZE,
            top: judgeY - EXPLOSION_SIZE / 2,
            height: EXPLOSION_SIZE,
          })}
          {hotspot(
            'turntable',
            { left: scratchLane.width / 2 - TT_SIZE / 2 - 4, width: TT_SIZE + 8, top: ttTop - 4, height: TT_SIZE + 8 },
            'round',
          )}
        </div>

        <div className="score-bar">
          <span>EX SCORE</span>
          <strong>{String(exScore).padStart(4, '0')}</strong>
          <span className="score-sep" />
          <span>COMBO</span>
          <strong>{hits.length}</strong>
        </div>
      </div>
    </div>
  );
}
