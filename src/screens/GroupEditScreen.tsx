import { getLocales } from 'expo-localization';
import React, { useState } from 'react';
import { Text, View } from 'react-native';
import type { Nav } from '../../App';
import { newId, today, type Group, type Member } from '../model';
import { useStore } from '../store';
import { Button, Card, Field, Muted, Row, Screen, Section, confirm, notify, s } from '../ui';

const defaultCurrency = () => getLocales()[0]?.currencyCode ?? 'USD';

export function GroupEditScreen({ nav, groupId }: { nav: Nav; groupId?: string }) {
  const { groups, setGroups } = useStore();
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
    if (!name.trim()) return notify('Give the group a name.');
    if (!/^[A-Z]{3}$/.test(code)) return notify('Use a 3-letter currency code, e.g. PHP, USD, EUR.');
    const cleanMembers = members.map((m) => ({ ...m, name: m.name.trim() })).filter((m) => m.name);
    if (cleanMembers.length < 2) return notify('Add at least two people.');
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
    if (!(await confirm('Delete group?', `"${existing.name}" and all its expenses will be removed from this device.`))) return;
    setGroups((gs) => gs.filter((g) => g.id !== existing.id));
    nav.replace({ name: 'home' });
  };

  return (
    <Screen title={existing ? 'Edit group' : 'New group'} onBack={nav.back} footer={<Button label="Save" onPress={save} />}>
      <Field label="Group name" value={name} onChangeText={setName} placeholder="e.g. Friday dinner, Cebu trip" />
      <Field label="Home currency (balances are shown in this)" value={currency} onChangeText={setCurrency} autoCapitalize="characters" maxLength={3} />
      {existing && currency.trim().toUpperCase() !== existing.homeCurrency ? (
        <Text style={s.error}>Changing the home currency does not convert existing rates — check them below.</Text>
      ) : null}

      <Section title="People" />
      {members.map((m) => (
        <Row key={m.id} style={{ marginBottom: 4 }}>
          <View style={{ flex: 1 }}>
            <Field value={m.name} onChangeText={(t) => setMembers((ms) => ms.map((x) => (x.id === m.id ? { ...x, name: t } : x)))} />
          </View>
          {usedIds.has(m.id) ? (
            <Muted>in use</Muted>
          ) : (
            <Button kind="link" label="Remove" onPress={() => setMembers((ms) => ms.filter((x) => x.id !== m.id))} />
          )}
        </Row>
      ))}
      <Row>
        <View style={{ flex: 1 }}>
          <Field value={newMember} onChangeText={setNewMember} placeholder="Add a person" onSubmitEditing={addMember} returnKeyType="done" />
        </View>
        <Button kind="secondary" label="Add" onPress={addMember} />
      </Row>

      {Object.keys(rates).length ? (
        <>
          <Section title="Exchange rates" />
          <Muted>Used to convert foreign-currency expenses into {currency.toUpperCase()}.</Muted>
          {Object.entries(rates).map(([c, r]) => (
            <Field key={c} label={`1 ${c} = ? ${currency.toUpperCase()}`} value={r} keyboardType="decimal-pad" onChangeText={(t) => setRates((rs) => ({ ...rs, [c]: t }))} />
          ))}
        </>
      ) : null}

      {existing ? (
        <Card>
          <Muted>Created {existing.createdAt.slice(0, 10) || today()}</Muted>
          <View style={{ height: 8 }} />
          <Button kind="danger" label="Delete group" onPress={remove} />
        </Card>
      ) : null}
    </Screen>
  );
}
