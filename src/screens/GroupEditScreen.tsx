import { getLocales } from 'expo-localization';
import React, { useState } from 'react';
import { View } from 'react-native';
import type { Nav } from '../../App';
import { newId, type Group, type Member } from '../model';
import { useStore } from '../store';
import { Avatar, Button, Field, Muted, Receipt, Row, Screen, Section, T, confirm, notify, s } from '../ui';

const defaultCurrency = () => getLocales()[0]?.currencyCode ?? 'PHP';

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
    if (!name.trim()) return notify('Lagyan ng pangalan ang lakad.');
    if (!/^[A-Z]{3}$/.test(code)) return notify('3 letra ang currency code, hal. PHP, USD, JPY.');
    const cleanMembers = members.map((m) => ({ ...m, name: m.name.trim() })).filter((m) => m.name);
    if (cleanMembers.length < 2) return notify('Kailangan ng kahit dalawang tao. Walang KKB nang mag-isa!');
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
    if (!(await confirm('Burahin ang lakad?', `Mabubura ang "${existing.name}" at lahat ng gastos nito sa phone na ito.`))) return;
    setGroups((gs) => gs.filter((g) => g.id !== existing.id));
    nav.replace({ name: 'home' });
  };

  return (
    <Screen title={existing ? 'I-edit ang lakad' : 'Bagong lakad'} onBack={nav.back} footer={<Button label="I-save" onPress={save} />}>
      <Receipt>
        <Field label="Anong lakad?" value={name} onChangeText={setName} placeholder="hal. Samgyup Friday, Baguio trip" />
        <Field label="Currency (dito ipapakita ang singilan)" value={currency} onChangeText={setCurrency} autoCapitalize="characters" maxLength={3} />
        {existing && currency.trim().toUpperCase() !== existing.homeCurrency ? (
          <T style={s.error}>Hindi nako-convert ang mga rate kapag pinalitan ang currency. Silipin sa baba.</T>
        ) : null}
      </Receipt>

      <Section title="Mga kasama" />
      <Receipt>
        {members.map((m, i) => (
          <Row key={m.id} style={{ marginBottom: 2 }}>
            <Avatar name={m.name} index={i} />
            <View style={{ flex: 1 }}>
              <Field value={m.name} onChangeText={(t) => setMembers((ms) => ms.map((x) => (x.id === m.id ? { ...x, name: t } : x)))} />
            </View>
            {usedIds.has(m.id) ? (
              <Muted style={{ fontSize: 14 }}>may gastos</Muted>
            ) : (
              <Button kind="link" label="tanggalin" onPress={() => setMembers((ms) => ms.filter((x) => x.id !== m.id))} />
            )}
          </Row>
        ))}
        <Row>
          <Avatar name={newMember || '+'} index={members.length} />
          <View style={{ flex: 1 }}>
            <Field value={newMember} onChangeText={setNewMember} placeholder="Sino pa kasama?" onSubmitEditing={addMember} returnKeyType="done" />
          </View>
          <Button kind="secondary" label="Idagdag" onPress={addMember} />
        </Row>
      </Receipt>

      {Object.keys(rates).length ? (
        <>
          <Section title="Palitan (exchange rate)" />
          <Receipt>
            <Muted>Pang-convert ng foreign gastos papuntang {currency.toUpperCase()}.</Muted>
            {Object.entries(rates).map(([c, r]) => (
              <Field key={c} label={`1 ${c} = ? ${currency.toUpperCase()}`} value={r} keyboardType="decimal-pad" onChangeText={(t) => setRates((rs) => ({ ...rs, [c]: t }))} />
            ))}
          </Receipt>
        </>
      ) : null}

      {existing ? (
        <View style={{ marginTop: 16 }}>
          <Button kind="danger" label="Burahin ang lakad" onPress={remove} />
        </View>
      ) : null}
    </Screen>
  );
}
