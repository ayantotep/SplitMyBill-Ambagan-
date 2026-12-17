// Offline storage: everything lives on the device (AsyncStorage; localStorage on web).
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Group } from './model';

const KEY = 'billsplit:data';
const VERSION = 1; // bump and migrate in load() when the data shape changes

interface Store {
  ready: boolean;
  groups: Group[];
  setGroups: (fn: (groups: Group[]) => Group[]) => void;
  updateGroup: (id: string, fn: (g: Group) => Group) => void;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [groups, setGroupsState] = useState<Group[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) setGroupsState(JSON.parse(raw).groups ?? []);
      })
      .catch((e) => console.warn('Could not load data', e))
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify({ version: VERSION, groups })).catch(console.warn);
  }, [groups, ready]);

  const setGroups = (fn: (g: Group[]) => Group[]) => setGroupsState(fn);
  const updateGroup = (id: string, fn: (g: Group) => Group) =>
    setGroupsState((gs) => gs.map((g) => (g.id === id ? fn(g) : g)));

  return <Ctx.Provider value={{ ready, groups, setGroups, updateGroup }}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore must be used inside StoreProvider');
  return s;
}
