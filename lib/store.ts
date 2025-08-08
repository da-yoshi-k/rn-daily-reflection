import AsyncStorage from '@react-native-async-storage/async-storage';
import { format } from 'date-fns';
import { create } from 'zustand';
import { TEMPLATE_SECTIONS } from './templates';
import type { Entry, Section, TemplateKey } from './types';

type State = {
  entries: Entry[];
  hydrate: () => Promise<void>;
  add: (template: TemplateKey, date?: string) => Entry;
  update: (entry: Entry) => Promise<void>;
  remove: (id: string) => Promise<void>;
};

const STORAGE_KEY = 'daily_review_entries_v1';

export const useEntryStore = create<State>((set, get) => ({
  entries: [],
  hydrate: async () => {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw) set({ entries: JSON.parse(raw) as Entry[] });
  },
  add: (template, date) => {
    const today = date ?? format(new Date(), 'yyyy-MM-dd');
    const now = Date.now();
    const entry: Entry = {
      id: `${now}-${Math.random().toString(36).slice(2, 8)}`,
      date: today,
      template,
      sections: TEMPLATE_SECTIONS[template].map(s => ({ ...s, value: '' })) as Section[],
      createdAt: now,
      updatedAt: now,
    };
    const entries = [entry, ...get().entries].sort((a, b) => b.createdAt - a.createdAt);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    set({ entries });
    return entry;
  },
  update: async (entry) => {
    entry.updatedAt = Date.now();
    const entries = get().entries.map(e => (e.id === entry.id ? entry : e))
      .sort((a, b) => b.createdAt - a.createdAt);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    set({ entries });
  },
  remove: async (id) => {
    const entries = get().entries.filter(e => e.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    set({ entries });
  },
}));
