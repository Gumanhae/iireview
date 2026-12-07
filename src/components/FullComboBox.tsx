import { getItem, type CategoryId } from '../data/customizes';
import type { DemoSeq } from '../engine/demoSequence';
import type { AppState } from '../state/useAppState';
import { FullComboText } from './skins';

interface Props {
  state: AppState;
  t: number;
  seq: DemoSeq;
  onSelectCategory: (c: CategoryId) => void;
}

/** 기어 밖에 따로 표시되는 풀콤보 이펙트 영역 */
export function FullComboBox({ state, t, seq, onSelectCategory }: Props) {
  const item = getItem('fullCombo', state.selection.fullCombo);
  const playing = t >= seq.fcStart && t <= seq.fcEnd;
  const p = (t - seq.fcStart) / (seq.fcEnd - seq.fcStart);
  const active = state.activeCategory === 'fullCombo';
  return (
    <div
      className={`fc-box hotspot ${active ? 'active' : ''} ${state.showHotspots ? '' : 'hidden'}`}
      onClick={() => onSelectCategory('fullCombo')}
      title="풀콤보 변경"
    >
      {state.showHotspots && <span className="hotspot-label">풀콤보</span>}
      {playing ? <FullComboText item={item} p={p} /> : <span className="fc-idle">FULL COMBO 표시 영역</span>}
    </div>
  );
}
