import { getItem, type CategoryId } from '../data/customizes';
import type { AppState } from '../state/useAppState';
import { FullComboText } from './skins';

interface Props {
  state: AppState;
  onSelectCategory: (c: CategoryId) => void;
}

/**
 * 풀콤보 커스터마이즈 선택용 레터박스.
 * 실제 이펙트는 기어 안(판정선 ~ 레인 상단)에서 재생되고, 여기는 선택 영역만 담당한다.
 */
export function FullComboBox({ state, onSelectCategory }: Props) {
  const item = getItem('fullCombo', state.selection.fullCombo);
  const active = state.activeCategory === 'fullCombo';
  return (
    <div
      className={`fc-box hotspot ${active ? 'active' : ''} ${state.showHotspots ? '' : 'hidden'}`}
      onClick={() => onSelectCategory('fullCombo')}
      title="풀콤보 변경"
    >
      {state.showHotspots && <span className="hotspot-label">풀콤보</span>}
      <FullComboText item={item} p={0.5} fontSize={16} />
    </div>
  );
}
