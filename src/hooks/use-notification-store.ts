
import { create } from 'zustand';

type State = {
  isOpen: boolean;
};

type Actions = {
  toggle: () => void;
  open: () => void;
  close: () => void;
};

export const useNotificationStore = create<State & Actions>((set) => ({
  isOpen: false,
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));
