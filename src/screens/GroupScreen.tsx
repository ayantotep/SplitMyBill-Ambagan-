import React, { useState } from 'react';
import { Text, View } from 'react-native';
import type { Nav } from '../../App';
import { exportExcel, exportPdf } from '../export';
import { formatMoney, memberName, newId, today, type Expense, type Group } from '../model';
import { groupStats, settleUp } from '../split';
import { useStore } from '../store';
import { Button, Card, Muted, Row, Screen, Section, Segmented, colors, confirm, notify, s } from '../ui';

function splitLabel(e: Expense, g: Group): string {
  const n =
    e.mode === 'equal' ? e.participants.length
    : e.mode === 'itemized' ? new Set(e.items.flatMap((i) => i.memberIds)).size
    : Object.values(e.values).filter((v) => v > 0).length;
  return `${memberName(g, e.paidBy)} paid · split ${n} way${n === 1 ? '' : 's'}${e.mode === 'equal' ? '' : ` (${e.mode})`}`;
}

export function GroupScreen({ nav, groupId }: { nav: Nav; groupId: string }) {
  const { groups, updateGroup } = useStore();
  const [tab, setTab] = useState<'expenses' | 'balances'>('expenses');
  const g = groups.find((x) => x.id === groupId);
  if (!g) return <Screen title="Not found" onBack={nav.back}><Muted>This group no longer exists.</Muted></Screen>;

  const cur = g.homeCurrency;
  const stats = groupStats(g);
  const transfers = settleUp(stats.net);
  const expenses = [...g.expenses].sort((a, b) => b.date.localeCompare(a.date));

  const run = (fn: (g: Group) => Promise<void>) => () =>
    fn(g).catch((e) => notify('Export failed', String(e?.message ?? e)));

  const markPaid = (from: string, to: string, amount: number) =>
    updateGroup(g.id, (x) => ({ ...x, payments: [...x.payments, { id: newId(), from, to, amount, date: today() }] }));

  const undoPayment = async (id: string) => {
    if (await confirm('Remove payment?', 'The balance will go back to unpaid.', 'Remove'))
      updateGroup(g.id, (x) => ({ ...x, payments: x.payments.filter((p) => p.id !== id) }));
  };

  return (
    <Screen
      title={g.name}
      onBack={nav.back}
      right={<Button kind="link" label="Edit" onPress={() => nav.push({ name: 'groupEdit', groupId: g.id })} />}
      footer={<Button label="+ Add expense" onPress={() => nav.push({ name: 'expenseEdit', groupId: g.id })} />}
    >
      <Card>
        <Muted>Total spent</Muted>
        <Text style={{ fontSize: 26, fontWeight: '700', color: colors.text }}>{formatMoney(stats.total, cur)}</Text>
        <Muted>{g.members.map((m) => m.name).join(', ')}</Muted>
      </Card>

      <Segmented
        value={tab}
        onChange={setTab}
        options={[
          { value: 'expenses', label: `Expenses (${g.expenses.length})` },
          { value: 'balances', label: 'Balances & settle up' },
        ]}
      />

      {tab === 'expenses' ? (
        <>
          {expenses.length === 0 ? <Muted>No expenses yet. Tap “Add expense”.</Muted> : null}
          {expenses.map((e) => (
            <Card key={e.id} onPress={() => nav.push({ name: 'expenseEdit', groupId: g.id, expenseId: e.id })}>
              <Row>
                <Text style={[s.h, { flex: 1 }]} numberOfLines={1}>{e.title}</Text>
                <Text style={s.h}>{formatMoney(e.amount, e.currency)}</Text>
              </Row>
              <Muted>{e.date} · {splitLabel(e, g)}</Muted>
            </Card>
          ))}
        </>
      ) : (
        <>
          {g.members.map((m) => {
            const net = stats.net[m.id] ?? 0;
            return (
              <Row key={m.id} style={{ paddingVertical: 8, borderBottomWidth: 1, borderColor: colors.border }}>
                <Text style={[s.h, { flex: 1 }]}>{m.name}</Text>
                <Text style={{ color: net < 0 ? colors.danger : net > 0 ? colors.owed : colors.muted, fontWeight: '600' }}>
                  {net === 0 ? 'settled' : net > 0 ? `gets back ${formatMoney(net, cur)}` : `owes ${formatMoney(-net, cur)}`}
                </Text>
              </Row>
            );
          })}

          <Section title="Who pays whom" />
          {transfers.length === 0 ? <Muted>Everyone is settled up. 🎉</Muted> : null}
          {transfers.map((t) => (
            <Card key={`${t.from}-${t.to}`}>
              <Row>
                <Text style={{ flex: 1, color: colors.text }}>
                  <Text style={{ fontWeight: '700' }}>{memberName(g, t.from)}</Text> pays{' '}
                  <Text style={{ fontWeight: '700' }}>{memberName(g, t.to)}</Text> {formatMoney(t.amount, cur)}
                </Text>
                <Button kind="secondary" label="Mark paid" onPress={() => markPaid(t.from, t.to, t.amount)} />
              </Row>
            </Card>
          ))}

          {g.payments.length ? <Section title="Payments made" /> : null}
          {g.payments.map((p) => (
            <Row key={p.id} style={{ paddingVertical: 4 }}>
              <Text style={{ flex: 1, color: colors.text }}>
                {p.date}: {memberName(g, p.from)} → {memberName(g, p.to)} {formatMoney(p.amount, cur)}
              </Text>
              <Button kind="link" label="Undo" onPress={() => undoPayment(p.id)} />
            </Row>
          ))}

          <Section title="Export summary" />
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <View style={{ flex: 1 }}><Button kind="secondary" label="PDF" onPress={run(exportPdf)} /></View>
            <View style={{ flex: 1 }}><Button kind="secondary" label="Excel" onPress={run(exportExcel)} /></View>
          </View>
        </>
      )}
    </Screen>
  );
}
