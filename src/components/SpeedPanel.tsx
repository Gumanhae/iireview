import { hiSpeedFor, visibleMsFromGreen } from '../engine/speed';
import type { AppState } from '../state/useAppState';

interface Props {
  state: AppState;
  white: number;
  travel: number;
  onChange: (patch: Partial<AppState>) => void;
}

const num = (v: string, fallback: number) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : fallback;
};

/** 흰숫 / 녹숫 계산기. 녹숫을 고정하면 가림막을 조절해도 노트의 가시시간이 유지된다. */
export function SpeedPanel({ state, white, travel, onChange }: Props) {
  const hs = hiSpeedFor(state.bpm, state.green, white);
  const sud = state.suddenOn ? state.sudden : 0;
  const lift = state.liftOn ? state.lift : 0;
  return (
    <section className="panel speed-panel">
      <h2>
        노트 속도
        <small>녹숫을 기준으로 실제 낙하 속도에 반영됩니다</small>
      </h2>
      <div className="speed-inputs">
        <label>
          BPM
          <input
            type="number"
            min={1}
            max={999}
            value={state.bpm}
            onChange={(e) => onChange({ bpm: num(e.target.value, state.bpm) })}
          />
        </label>
        <label>
          녹숫
          <input
            type="number"
            min={50}
            max={1200}
            value={state.green}
            onChange={(e) => onChange({ green: num(e.target.value, state.green) })}
          />
        </label>
        <input
          className="green-slider"
          type="range"
          min={100}
          max={1000}
          step={5}
          value={state.green}
          onChange={(e) => onChange({ green: Number(e.target.value) })}
        />
      </div>
      <dl className="speed-stats">
        <dt>흰숫 (SUD+ / LIFT)</dt>
        <dd>
          <span className="white-num">{white}</span> ({sud} / {lift})
        </dd>
        <dt>하이스피드</dt>
        <dd>≈ {hs.toFixed(2)}</dd>
        <dt>노트 가시시간</dt>
        <dd>{Math.round(visibleMsFromGreen(state.green))} ms</dd>
        <dt>레인 전체 낙하시간</dt>
        <dd>{Math.round(travel)} ms</dd>
      </dl>
      <p className="hint">
        녹숫 ≒ 가시시간(ms) × 0.6, HS = 174728 × (1000 − 흰숫) ÷ 1000 ÷ (BPM × 녹숫)
      </p>
    </section>
  );
}
