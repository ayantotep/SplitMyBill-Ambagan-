import { getLocales } from 'expo-localization';
import React, { useState } from 'react';
import { View } from 'react-native';
import type { Nav } from '../../App';
import { useT } from '../i18n';
import { newId, type Group, type Member } from '../model';
import { useStore } from '../store';
import { Avatar, Button, Field, Muted, Receipt, Row, Screen, Section, T, confirm, notify, s } from '../ui';

const defaultCurrency = () => getLocales()[0]?.currencyCode ?? 'PHP';

export function GroupEditScreen({ nav, groupId }: { nav: Nav; groupId?: string }) {
  const { groups, setGroups } = useStore();
  const t = useT();
  const existing = groups.find((g) => g.id === groupId);

  const [name, setName] = useState(existing?.name ?? '');
  const [currency, setCurrency] = useState(existing?.homeCurrency ?? defaultCurrency());
  const [members, setMembers] = useState<Member[]>(existing?.members ?? []);
  const [rates, setRates] = useState<Record<string, string>>(
    Object.fromEntries(Object.entries(existing?.rates ?? {}).map(([c, r]) => [c, String(r)])),
  );
  const [newMember, setNewMember] = useState('');

  const usedIds = new Set(
    (existing?.expenses ?? []).flatMap((e) => [e.paidBy, ...Object.keys(e.values), ...e.participants, ...e.items.flatMap((i) => i.memberIds)])
      .concat((existing?.payments ?? []).flatMap((p) => [p.from, p.to])),
  );

  const addMember = () => {
    const n = newMember.trim();
    if (!n) return;
    setMembers((ms) => [...ms, { id: newId(), name: n }]);
    setNewMember('');
  };

  const save = () => {
    const code = currency.trim().toUpperCase();
    if (!name.trim()) return notify(t.groupEdit.needName);
    if (!/^[A-Z]{3}$/.test(code)) return notify(t.groupEdit.needCurrency);
    const cleanMembers = members.map((m) => ({ ...m, name: m.name.trim() })).filter((m) => m.name);
    if (cleanMembers.length < 2) return notify(t.groupEdit.needTwo);
    const cleanRates: Record<string, number> = {};
    for (const [c, r] of Object.entries(rates)) {
      const v = Number(r);
      if (v > 0) cleanRates[c] = v;
    }
    if (existing) {
      setGroups((gs) => gs.map((g) => (g.id === existing.id ? { ...g, name: name.trim(), homeCurrency: code, members: cleanMembers, rates: cleanRates } : g)));
      nav.back();
    } else {
      const g: Group = { id: newId(), name: name.trim(), homeCurrency: code, members: cleanMembers, rates: {}, expenses: [], payments: [], createdAt: new Date().toISOString() };
      setGroups((gs) => [...gs, g]);
      nav.replace({ name: 'group', groupId: g.id });
    }
  };

  const remove = async () => {
    if (!existing) return;
    if (!(await confirm(t.groupEdit.deleteTitle, t.groupEdit.deleteMessage(existing.name), t.common.delete, t.common.cancel))) return;
    setGroups((gs) => gs.filter((g) => g.id !== existing.id));
    nav.replace({ name: 'home' });
  };

  return (
    <Screen title={existing ? t.groupEdit.editTitle : t.groupEdit.newTitle} onBack={nav.back} footer={<Button label={t.common.save} onPress={save} />}>
      <Receipt>
        <Field label={t.groupEdit.name} value={name} onChangeText={setName} placeholder={t.groupEdit.namePlaceholder} />
        <Field label={t.groupEdit.currency} value={currency} onChangeText={setCurrency} autoCapitalize="characters" maxLength={3} />
        {existing && currency.trim().toUpperCase() !== existing.homeCurrency ? <T style={s.error}>{t.groupEdit.currencyWarn}</T> : null}
      </Receipt>

      <Section title={t.groupEdit.people} />
      <Receipt>
        {members.map((m, i) => (
          <Row key={m.id} style={{ marginBottom: 2 }}>
            <Avatar name={m.name} index={i} />
            <View style={{ flex: 1 }}>
              <Field value={m.name} onChangeText={(v) => setMembers((ms) => ms.map((x) => (x.id === m.id ? { ...x, name: v } : x)))} />
            </View>
            {usedIds.has(m.id) ? (
              <Muted style={{ fontSize: 14 }}>{t.groupEdit.inUse}</Muted>
            ) : (
              <Button kind="link" label={t.common.remove} onPress={() => setMembers((ms) => ms.filter((x) => x.id !== m.id))} />
            )}
          </Row>
        ))}
        <Row>
          <Avatar name={newMember || '+'} index={members.length} />
          <View style={{ flex: 1 }}>
            <Field value={newMember} onChangeText={setNewMember} placeholder={t.groupEdit.addPlaceholder} onSubmitEditing={addMember} returnKeyType="done" />
          </View>
          <Button kind="secondary" label={t.common.add} onPress={addMember} />
        </Row>
      </Receipt>

      {Object.keys(rates).length ? (
        <>
          <Section title={t.groupEdit.rates} />
          <Receipt>
            <Muted>{t.groupEdit.ratesHelp(currency.toUpperCase())}</Muted>
            {Object.entries(rates).map(([c, r]) => (
              <Field key={c} label={`1 ${c} = ? ${currency.toUpperCase()}`} value={r} keyboardType="decimal-pad" onChangeText={(v) => setRates((rs) => ({ ...rs, [c]: v }))} />
            ))}
          </Receipt>
        </>
      ) : null}

      {existing ? (
        <View style={{ marginTop: 16 }}>
          <Button kind="danger" label={t.groupEdit.deleteGroup} onPress={remove} />
        </View>
      ) : null}
    </Screen>
  );
}
