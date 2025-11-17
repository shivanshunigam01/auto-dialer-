import { create } from 'zustand';
import { Lead } from '../types';

interface LeadState {
  leads: Lead[];
  currentLeadIndex: number;
  isPaused: boolean;
  importLeads: (fileData: Omit<Lead, 'id' | 'called' | 'skipped'>[]) => void;
  markCalled: () => void;
  skipLead: () => void;
  getCurrentLead: () => Lead | null;
  nextLead: () => void;
  reset: () => void;
  togglePause: () => void;
  setCurrentLeadIndex: (index: number) => void;
}

export const useLeadStore = create<LeadState>((set, get) => ({
  leads: [],
  currentLeadIndex: 0,
  isPaused: false,

  importLeads: (fileData) => {
    const leadsWithIds: Lead[] = fileData.map((lead, index) => ({
      ...lead,
      id: `lead-${Date.now()}-${index}`,
      called: false,
      skipped: false,
    }));
    set({ leads: leadsWithIds, currentLeadIndex: 0 });
  },

  markCalled: () => {
    const { leads, currentLeadIndex } = get();
    if (currentLeadIndex >= 0 && currentLeadIndex < leads.length) {
      const updatedLeads = [...leads];
      updatedLeads[currentLeadIndex] = {
        ...updatedLeads[currentLeadIndex],
        called: true,
        calledAt: new Date(),
      };
      set({ leads: updatedLeads });
    }
  },

  skipLead: () => {
    const { leads, currentLeadIndex } = get();
    if (currentLeadIndex >= 0 && currentLeadIndex < leads.length) {
      const updatedLeads = [...leads];
      updatedLeads[currentLeadIndex] = {
        ...updatedLeads[currentLeadIndex],
        skipped: true,
      };
      set({ leads: updatedLeads });
    }
  },

  getCurrentLead: () => {
    const { leads, currentLeadIndex } = get();
    if (currentLeadIndex >= 0 && currentLeadIndex < leads.length) {
      return leads[currentLeadIndex];
    }
    return null;
  },

  nextLead: () => {
    const { leads, currentLeadIndex } = get();
    const nextIndex = currentLeadIndex + 1;
    if (nextIndex < leads.length) {
      set({ currentLeadIndex: nextIndex });
    }
  },

  setCurrentLeadIndex: (index: number) => {
    set({ currentLeadIndex: index });
  },

  togglePause: () => {
    set((state) => ({ isPaused: !state.isPaused }));
  },

  reset: () => {
    set({ leads: [], currentLeadIndex: 0, isPaused: false });
  },
}));

