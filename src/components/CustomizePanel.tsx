import { CATEGORIES, CATEGORY_MAP, type CategoryId, type CustomizeItem } from '../data/customizes';
import type { LaneKind } from '../engine/geometry';
import { Explosion, FullComboText, JudgeText, keybeamStyle, laneCoverStyle, noteStyle, Turntable } from './skins';

interface Props {
  active: CategoryId;
  selection: Record<CategoryId, string>;
  onSelectCategory: (c: CategoryId) => void;
  onSelectItem: (c: CategoryId, id: string) => void;
}

const NOTE_KINDS: LaneKind[] = ['scratch', 'white', 'black', 'white'];

function Thumbnail({ cat, item }: { cat: CategoryId; item: CustomizeItem }) {
  switch (cat) {
    case 'note':
      return (
        <div className="thumb-notes">
          {NOTE_KINDS.map((k, i) => (
            <div key={i} className="thumb-note" style={{ ...noteStyle(item, k), width: k === 'scratch' ? 30 : 18 }} />
          ))}
        </div>
      );
    case 'keybeam':
      return (
        <div className="thumb-lane">
          <div style={{ ...keybeamStyle(item), width: 26, height: '100%' }} />
        </div>
      );
    case 'laneCover':
      return <div className="thumb-cover" style={laneCoverStyle(item)} />;
    case 'explosion':
      return <Explosion item={item} p={0.3} size={56} />;
    case 'turntable':
      return <Turntable item={item} angle={20} size={60} />;
    case 'judge':
      return <JudgeText item={item} t={0} fontSize={18} />;
    case 'fullCombo':
      return <FullComboText item={item} p={0.5} fontSize={14} />;
  }
}

/** 우측 영역: 선택한 카테고리에 적용 가능한 커스터마이즈 목록 */
export function CustomizePanel({ active, selection, onSelectCategory, onSelectItem }: Props) {
  const cat = CATEGORY_MAP[active];
  return (
    <section className="panel">
      <div className="cat-tabs">
        {CATEGORIES.map((c) => (
          <button key={c.id} className={c.id === active ? 'on' : ''} onClick={() => onSelectCategory(c.id)}>
            {c.name}
          </button>
        ))}
      </div>
      <h2>
        {cat.name}
        <small>{cat.desc}</small>
      </h2>
      <div className="item-grid">
        {cat.items.map((item) => (
          <button
            key={item.id}
            className={`item-card${selection[active] === item.id ? ' selected' : ''}`}
            onClick={() => onSelectItem(active, item.id)}
          >
            <div className="item-thumb">
              <Thumbnail cat={active} item={item} />
            </div>
            <div className="item-name">{item.name}</div>
            {item.desc && <div className="item-desc">{item.desc}</div>}
          </button>
        ))}
      </div>
    </section>
  );
}
