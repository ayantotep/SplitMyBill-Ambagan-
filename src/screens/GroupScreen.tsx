import React, { useState } from 'react';
import { View } from 'react-native';
import type { Nav } from '../../App';
import { exportExcel, exportPdf } from '../export';
import { useT, type Strings } from '../i18n';
import { categoryOf, formatMoney, memberName, newId, today, type Expense, type Group } from '../model';
import { groupStats, settleUp } from '../split';
import { useStore } from '../store';
import { Avatar, Button, Dashes, Doodle, Line, Muted, Receipt, Row, Screen, Section, Segmented, PaidStamp, Squish, Stamp, T, colors, confirm, inkFor, notify } from '../ui';

function splitLabel(e: Expense, g: Group, t: Strings): string {
  const n =
    e.mode === 'equal' ? e.participants.length
    : e.mode === 'itemized' ? new Set(e.items.flatMap((i) => i.memberIds)).size
    : Object.values(e.values).filter((v) => v > 0).length;
  return t.group.paidSplit(memberName(g, e.paidBy), n, t.modes[e.mode].toLowerCase());
}

export function GroupScreen({ nav, groupId }: { nav: Nav; groupId: string }) {
  const { groups, updateGroup } = useStore();
  const t = useT();
  const [tab, setTab] = useState<'expenses' | 'balances'>('expenses');
  const [justSettled, setJustSettled] = useState(false);
  const [lastPaid, setLastPaid] = useState<string | null>(null);
  const g = groups.find((x) => x.id === groupId);
  if (!g) return <Screen title={t.group.notFound} onBack={nav.back}><Muted>{t.group.notFoundMessage}</Muted></Screen>;

  const cur = g.homeCurrency;
  const stats = groupStats(g);
  const transfers = settleUp(stats.net);
  const expenses = [...g.expenses].sort((a, b) => b.date.localeCompare(a.date));
  const idx = (id: string) => Math.max(0, g.members.findIndex((m) => m.id === id));

  const run = (fn: (g: Group, t: Strings) => Promise<void>) => () =>
    fn(g, t).catch((e) => notify(t.group.exportFailed, String(e?.message ?? e)));

  const markPaid = (from: string, to: string, amount: number) => {
    const payment = { id: newId(), from, to, amount, date: today() };
    const payments = [...g.payments, payment];
    updateGroup(g.id, (x) => ({ ...x, payments }));
    setLastPaid(payment.id);
    if (settleUp(groupStats({ ...g, payments }).net).length === 0) setJustSettled(true);
  };

  const undoPayment = async (id: string) => {
    if (await confirm(t.group.undoTitle, t.group.undoMessage, t.group.undoConfirm, t.common.cancel)) {
      updateGroup(g.id, (x) => ({ ...x, payments: x.payments.filter((p) => p.id !== id) }));
      setJustSettled(false);
    }
  };

  return (
    <Screen
      title={g.name}
      onBack={nav.back}
      right={<Button kind="link" label={t.common.edit} onPress={() => nav.push({ name: 'groupEdit', groupId: g.id })} />}
      footer={<Button label={t.group.addExpense} onPress={() => nav.push({ name: 'expenseEdit', groupId: g.id })} />}
    >
      <Receipt>
        <Muted>{t.group.totalSpent}</Muted>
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
          { value: 'expenses', label: t.group.tabExpenses(g.expenses.length) },
          { value: 'balances', label: t.group.tabBalances },
        ]}
      />

      {tab === 'expenses' ? (
        <Receipt>
          {expenses.length === 0 ? <Muted>{t.group.noExpenses}</Muted> : null}
          {expenses.map((e, i) => (
            <View key={e.id}>
              {i ? <Dashes /> : null}
              <Squish onPress={() => nav.push({ name: 'expenseEdit', groupId: g.id, expenseId: e.id })} label={e.title}>
                <Row style={{ alignItems: 'flex-start' }}>
                  <View style={{ transform: [{ rotate: i % 2 ? '6deg' : '-6deg' }] }}><Doodle category={categoryOf(e)} size={38} /></View>
                  <View style={{ flex: 1 }}>
                    <Line label={e.title} amount={formatMoney(e.amount, e.currency)} bold />
                    <Muted style={{ fontSize: 15 }}>{e.date} · {splitLabel(e, g, t)}</Muted>
                  </View>
                </Row>
              </Squish>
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
                    {net === 0 ? t.group.settled : net > 0 ? `+${formatMoney(net, cur)}` : `-${formatMoney(-net, cur)}`}
                  </T>
                </Row>
              );
            })}
            <Muted style={{ marginTop: 6, fontSize: 14 }}>{t.group.legend}</Muted>
          </Receipt>

          <Section title={t.group.whoPaysWhom} />
          {transfers.length === 0 && g.expenses.length ? (
            <View style={{ paddingVertical: 32, alignItems: 'center', gap: 28 }}>
              <Stamp key={String(justSettled)} text={t.group.allSettledStamp} size={1.8} slam={justSettled} />
              <Muted>{t.group.allSettledMessage}</Muted>
            </View>
          ) : null}
          {transfers.map((tr) => (
            <Receipt key={`${tr.from}-${tr.to}`}>
              <Row>
                <Avatar name={memberName(g, tr.from)} index={idx(tr.from)} />
                <T style={{ fontSize: 22, color: colors.faint }}>→</T>
                <Avatar name={memberName(g, tr.to)} index={idx(tr.to)} />
                <T style={{ flex: 1, fontSize: 18 }}>
                  <T style={{ color: inkFor(idx(tr.from)), fontSize: 18 }}>{memberName(g, tr.from)}</T> {t.group.pays}{' '}
                  <T style={{ color: inkFor(idx(tr.to)), fontSize: 18 }}>{memberName(g, tr.to)}</T>
                </T>
              </Row>
              <Row style={{ marginTop: 10 }}>
                <T mono bold style={{ flex: 1, fontSize: 22 }}>{formatMoney(tr.amount, cur)}</T>
                <Button kind="secondary" label={t.group.markPaid} onPress={() => markPaid(tr.from, tr.to, tr.amount)} />
              </Row>
            </Receipt>
          ))}

          {g.payments.length ? <Section title={t.group.paymentsMade} /> : null}
          {g.payments.map((p) => (
            <Row key={p.id} style={{ paddingVertical: 8, gap: 18 }}>
              <PaidStamp key={p.id === lastPaid ? 'new' : 'old'} label={t.group.paidStamp} certified={t.group.certified} date={p.date} slam={p.id === lastPaid} />
              <T style={{ flex: 1, fontSize: 16 }}>
                {memberName(g, p.from)} → {memberName(g, p.to)} <T mono>{formatMoney(p.amount, cur)}</T>
              </T>
              <Button kind="link" label={t.common.undo} onPress={() => undoPayment(p.id)} />
            </Row>
          ))}

          <Section title={t.group.exportTitle} />
          <Row style={{ gap: 12 }}>
            <View style={{ flex: 1 }}><Button kind="secondary" label="PDF" onPress={run(exportPdf)} /></View>
            <View style={{ flex: 1 }}><Button kind="secondary" label="Excel" onPress={run(exportExcel)} /></View>
          </Row>
        </>
      )}
    </Screen>
  );
}
