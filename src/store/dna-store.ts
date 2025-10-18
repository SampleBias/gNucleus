import { create } from 'zustand';
export type DnaComponentId = 
  | 'phosphate-backbone' 
  | 'deoxyribose-sugar' 
  | 'adenine' 
  | 'thymine' 
  | 'guanine' 
  | 'cytosine' 
  | 'hydrogen-bonds'
  | 'base-pair-at'
  | 'base-pair-gc';
interface DnaState {
  hoveredComponentId: DnaComponentId | null;
  selectedComponentId: DnaComponentId | null;
  setHoveredComponentId: (id: DnaComponentId | null) => void;
  setSelectedComponentId: (id: DnaComponentId | null) => void;
  toggleSelectedComponentId: (id: DnaComponentId) => void;
}
export const useDnaStore = create<DnaState>((set) => ({
  hoveredComponentId: null,
  selectedComponentId: null,
  setHoveredComponentId: (id) => set({ hoveredComponentId: id }),
  setSelectedComponentId: (id) => set({ selectedComponentId: id }),
  toggleSelectedComponentId: (id) => set((state) => ({
    selectedComponentId: state.selectedComponentId === id ? null : id,
  })),
}));