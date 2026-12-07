import { useCallback, useEffect, useState } from 'react';
import { CATEGORY_MAP, DEFAULT_SELECTION, type CategoryId, type Selection } from '../data/customizes';
import { MAX_COVER_TOTAL } from '../engine/geometry';

export interface AppState {
  selection: Selection;
  activeCategory: CategoryId;
  suddenOn: boolean;
  liftOn: boolean;
  /** 가림막 길이, 레인 전체 = 1000 */
  sudden: number;
  lift: number;
  bpm: number;
  green: number;
  showHotspots: boolean;
}

const STORAGE_KEY = 'iireview-state-v1';

const DEFAULT_STATE: AppState = {
  selection: DEFAULT_SELECTION,
  activeCategory: 'note',
  suddenOn: false,
  liftOn: false,
  sudden: 250,
  lift: 120,
  bpm: 150,
  green: 300,
  showHotspots: true,
};

function load(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const saved = JSON.parse(raw) as Partial<AppState>;
    const merged: AppState = { ...DEFAULT_STATE, ...saved, selection: { ...DEFAULT_SELECTION, ...saved.selection } };
    // 데이터에서 사라진 항목/카테고리 정리
    for (const cat of Object.keys(merged.selection) as CategoryId[]) {
      if (!CATEGORY_MAP[cat] || !CATEGORY_MAP[cat].items.some((i) => i.id === merged.selection[cat])) {
        merged.selection[cat] = DEFAULT_SELECTION[cat];
      }
    }
    if (!CATEGORY_MAP[merged.activeCategory]) merged.activeCategory = DEFAULT_STATE.activeCategory;
    return merged;
  } catch {
    return DEFAULT_STATE;
  }
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function useAppState() {
  const [state, setState] = useState<AppState>(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const update = useCallback((patch: Partial<AppState>) => setState((s) => ({ ...s, ...patch })), []);

  const select = useCallback(
    (cat: CategoryId, id: string) => setState((s) => ({ ...s, selection: { ...s.selection, [cat]: id } })),
    [],
  );

  const setSudden = useCallback(
    (v: number) =>
      setState((s) => ({ ...s, sudden: clamp(Math.round(v), 0, MAX_COVER_TOTAL - (s.liftOn ? s.lift : 0)) })),
    [],
  );

  const setLift = useCallback(
    (v: number) =>
      setState((s) => ({ ...s, lift: clamp(Math.round(v), 0, MAX_COVER_TOTAL - (s.suddenOn ? s.sudden : 0)) })),
    [],
  );

  const toggleSudden = useCallback(
    () =>
      setState((s) => {
        const on = !s.suddenOn;
        const sudden = on ? Math.min(s.sudden, MAX_COVER_TOTAL - (s.liftOn ? s.lift : 0)) : s.sudden;
        return { ...s, suddenOn: on, sudden };
      }),
    [],
  );

  const toggleLift = useCallback(
    () =>
      setState((s) => {
        const on = !s.liftOn;
        const lift = on ? Math.min(s.lift, MAX_COVER_TOTAL - (s.suddenOn ? s.sudden : 0)) : s.lift;
        return { ...s, liftOn: on, lift };
      }),
    [],
  );

  return { state, update, select, setSudden, setLift, toggleSudden, toggleLift };
}
