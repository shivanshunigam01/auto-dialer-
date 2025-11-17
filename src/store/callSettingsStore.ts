import { create } from 'zustand';
import { CallSettings, SimChoice, CallMode } from '../types';

interface CallSettingsState extends CallSettings {
  setSpeaker: (val: boolean) => void;
  setSim: (sim: SimChoice) => void;
  setCallMode: (mode: CallMode) => void;
  reset: () => void;
}

const initialState: CallSettings = {
  useSpeaker: false,
  simChoice: "SIM1",
  callMode: "NORMAL",
};

export const useCallSettingsStore = create<CallSettingsState>((set) => ({
  ...initialState,

  setSpeaker: (val: boolean) => {
    set({ useSpeaker: val });
  },

  setSim: (sim: SimChoice) => {
    set({ simChoice: sim });
  },

  setCallMode: (mode: CallMode) => {
    set({ callMode: mode });
  },

  reset: () => {
    set(initialState);
  },
}));

