import { CustomizePanel } from './components/CustomizePanel';
import { FullComboBox } from './components/FullComboBox';
import { Gear } from './components/Gear';
import { SpeedPanel } from './components/SpeedPanel';
import { useDemoClock } from './engine/demoSequence';
import { LANE_H, unitsToPx } from './engine/geometry';
import { fallSpeed, travelMs } from './engine/speed';
import { useAppState } from './state/useAppState';

export default function App() {
  const { state, update, select, setSudden, setLift, toggleSudden, toggleLift } = useAppState();

  const sudden = state.suddenOn ? state.sudden : 0;
  const lift = state.liftOn ? state.lift : 0;
  const white = sudden + lift;
  const green = Math.min(2000, Math.max(50, state.green));
  const speed = fallSpeed(green, unitsToPx(sudden), unitsToPx(lift), LANE_H);
  const travel = travelMs(green, LANE_H, unitsToPx(sudden), unitsToPx(lift));

  // 커스터마이즈나 녹숫이 바뀌면 데모를 처음부터 다시 재생
  const resetKey = `${JSON.stringify(state.selection)}|${green}`;
  const { t, seq } = useDemoClock(travel, resetKey);

  const selectCategory = (c: typeof state.activeCategory) => update({ activeCategory: c });

  return (
    <div className="app">
      <header className="app-header">
        <h1>iiReview</h1>
        <p>beatmania IIDX 커스터마이즈 미리보기 — 빨간 영역을 클릭해 커스터마이즈를 바꿔보세요</p>
      </header>
      <main className="layout">
        <div className="left">
          <Gear
            state={state}
            t={t}
            seq={seq}
            speed={speed}
            onSelectCategory={selectCategory}
            setSudden={setSudden}
            setLift={setLift}
            toggleSudden={toggleSudden}
            toggleLift={toggleLift}
          />
          <FullComboBox state={state} t={t} seq={seq} onSelectCategory={selectCategory} />
        </div>
        <div className="right">
          <CustomizePanel
            active={state.activeCategory}
            selection={state.selection}
            onSelectCategory={selectCategory}
            onSelectItem={select}
          />
          <SpeedPanel state={state} white={white} travel={travel} onChange={update} />
          <label className="option">
            <input
              type="checkbox"
              checked={state.showHotspots}
              onChange={(e) => update({ showHotspots: e.target.checked })}
            />
            커스터마이즈 영역(빨간 레터박스) 표시
          </label>
        </div>
      </main>
    </div>
  );
}
