import React, { useState } from 'react';
import { View } from 'react-native';
import type { Nav } from '../../App';
import { exportExcel, exportPdf } from '../export';
import { formatMoney, memberName, newId, today, type Expense, type Group } from '../model';
import { groupStats, settleUp } from '../split';
import { useStore } from '../store';
import { Avatar, Button, Dashes, Line, Muted, Receipt, Row, Screen, Section, Segmented, Squish, Stamp, T, colors, confirm, inkFor, notify } from '../ui';

const MODE: Record<Expense['mode'], string> = { equal: 'pantay', exact: 'eksakto', percent: '%', shares: 'shares', itemized: 'per item' };

function splitLabel(e: Expense, g: Group): string {
  const n =
    e.mode === 'equal' ? e.participants.length
    : e.mode === 'itemized' ? new Set(e.items.flatMap((i) => i.memberIds)).size
    : Object.values(e.values).filter((v) => v > 0).length;
  return `${memberName(g, e.paidBy)} nag-abono · hati sa ${n} (${MODE[e.mode]})`;
}

export function GroupScreen({ nav, groupId }: { nav: Nav; groupId: string }) {
  const { groups, updateGroup } = useStore();
  const [tab, setTab] = useState<'expenses' | 'balances'>('expenses');
  const [justSettled, setJustSettled] = useState(false);
  const g = groups.find((x) => x.id === groupId);
  if (!g) return <Screen title="Wala na" onBack={nav.back}><Muted>Nabura na ang lakad na ito.</Muted></Screen>;

  const cur = g.homeCurrency;
  const stats = groupStats(g);
  const transfers = settleUp(stats.net);
  const expenses = [...g.expenses].sort((a, b) => b.date.localeCompare(a.date));
  const idx = (id: string) => Math.max(0, g.members.findIndex((m) => m.id === id));

  const run = (fn: (g: Group) => Promise<void>) => () => fn(g).catch((e) => notify('Hindi na-export', String(e?.message ?? e)));

  const markPaid = (from: string, to: string, amount: number) => {
    const payments = [...g.payments, { id: newId(), from, to, amount, date: today() }];
    updateGroup(g.id, (x) => ({ ...x, payments }));
    if (settleUp(groupStats({ ...g, payments }).net).length === 0) setJustSettled(true);
  };

  const undoPayment = async (id: string) => {
    if (await confirm('Ibalik ang bayad?', 'Babalik ulit sa listahan ng utang.', 'Ibalik')) {
      updateGroup(g.id, (x) => ({ ...x, payments: x.payments.filter((p) => p.id !== id) }));
      setJustSettled(false);
    }
  };

  return (
    <Screen
      title={g.name}
      onBack={nav.back}
      right={<Button kind="link" label="i-edit" onPress={() => nav.push({ name: 'groupEdit', groupId: g.id })} />}
      footer={<Button label="+ Dagdag gastos" onPress={() => nav.push({ name: 'expenseEdit', groupId: g.id })} />}
    >
      <Receipt>
        <Muted>Total na gastos</Muted>
        <T mono bold style={{ fontSize: 30 }}>{formatMoney(stats.total, cur)}</T>
        <Row style={{ flexWrap: 'wrap', marginTop: 8 }}>
          {g.members.map((m, i) => (
            <Row key={m.id} style={{ gap: 4 }}>
              <Avatar name={m.name} index={i} size={24} />
              <T style={{ fontSize: 16 }}>{m.name}</T>
            </Row>
          ))}
        </Row>
      </Receipt>

      <Segmented
        value={tab}
        onChange={setTab}
        options={[
          { value: 'expenses', label: `Gastos (${g.expenses.length})` },
          { value: 'balances', label: 'Singilan' },
        ]}
      />

      {tab === 'expenses' ? (
        <Receipt>
          {expenses.length === 0 ? <Muted>Wala pang gastos. Pindutin ang “Dagdag gastos”.</Muted> : null}
          {expenses.map((e, i) => (
            <View key={e.id}>
              {i ? <Dashes /> : null}
              <ExpenseLine e={e} g={g} onPress={() => nav.push({ name: 'expenseEdit', groupId: g.id, expenseId: e.id })} />
            </View>
          ))}
        </Receipt>
      ) : (
        <>
          <Receipt>
            {g.members.map((m, i) => {
              const net = stats.net[m.id] ?? 0;
              return (
                <Row key={m.id} style={{ paddingVertical: 4 }}>
                  <Avatar name={m.name} index={i} size={26} />
                  <T style={{ flex: 1, fontSize: 19 }}>{m.name}</T>
                  <T mono bold style={{ color: net < 0 ? colors.red : net > 0 ? colors.green : colors.faint }}>
                    {net === 0 ? 'quits' : net > 0 ? `+${formatMoney(net, cur)}` : `-${formatMoney(-net, cur)}`}
                  </T>
                </Row>
              );
            })}
            <Muted style={{ marginTop: 6, fontSize: 14 }}>+ may babalik sa kanya · − may utang pa</Muted>
          </Receipt>

          <Section title="Sino magbabayad kanino" />
          {transfers.length === 0 && g.expenses.length ? (
            <View style={{ paddingVertical: 32, alignItems: 'center', gap: 28 }}>
              <Stamp key={String(justSettled)} text="QUITS NA!" size={1.8} slam={justSettled} />
              <Muted>Bayad na lahat. Walang iwanan! 🎉</Muted>
            </View>
          ) : null}
          {transfers.map((t) => (
            <Receipt key={`${t.from}-${t.to}`}>
              <Row>
                <Avatar name={memberName(g, t.from)} index={idx(t.from)} />
                <T style={{ fontSize: 22, color: colors.faint }}>→</T>
                <Avatar name={memberName(g, t.to)} index={idx(t.to)} />
                <T style={{ flex: 1, fontSize: 18 }}>
                  <T style={{ color: inkFor(idx(t.from)), fontSize: 18 }}>{memberName(g, t.from)}</T> magbabayad kay{' '}
                  <T style={{ color: inkFor(idx(t.to)), fontSize: 18 }}>{memberName(g, t.to)}</T>
                </T>
              </Row>
              <Row style={{ marginTop: 10 }}>
                <T mono bold style={{ flex: 1, fontSize: 22 }}>{formatMoney(t.amount, cur)}</T>
                <Button kind="secondary" label="Bayad na!" onPress={() => markPaid(t.from, t.to, t.amount)} />
              </Row>
            </Receipt>
          ))}

          {g.payments.length ? <Section title="Mga nabayaran" /> : null}
          {g.payments.map((p) => (
            <Row key={p.id} style={{ paddingVertical: 4 }}>
              <Stamp text="BAYAD" size={0.55} rotate={-6} />
              <T style={{ flex: 1, fontSize: 16 }}>
                {memberName(g, p.from)} → {memberName(g, p.to)} <T mono>{formatMoney(p.amount, cur)}</T>
              </T>
              <Button kind="link" label="undo" onPress={() => undoPayment(p.id)} />
            </Row>
          ))}

          <Section title="Ipadala ang resibo" />
          <Row style={{ gap: 12 }}>
            <View style={{ flex: 1 }}><Button kind="secondary" label="PDF" onPress={run(exportPdf)} /></View>
            <View style={{ flex: 1 }}><Button kind="secondary" label="Excel" onPress={run(exportExcel)} /></View>
          </Row>
        </>
      )}
    </Screen>
  );
}

function ExpenseLine({ e, g, onPress }: { e: Expense; g: Group; onPress: () => void }) {
  return (
    <Squish onPress={onPress} label={e.title}>
      <Line label={e.title} amount={formatMoney(e.amount, e.currency)} bold />
      <Muted style={{ fontSize: 15 }}>{e.date} · {splitLabel(e, g)}</Muted>
    </Squish>
  );
}
