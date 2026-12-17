import React, { useState } from 'react';
import { Text, View } from 'react-native';
import type { Nav } from '../../App';
import { formatMoney, fromCents, newId, toCents, today, type Expense, type SplitMode } from '../model';
import { itemizedTotal, shares, splitError } from '../split';
import { useStore } from '../store';
import { Button, Card, Chip, Field, Muted, Row, Screen, Section, Segmented, Wrap, colors, confirm, s } from '../ui';

interface ItemDraft {
  id: string;
  name: string;
  price: string;
  memberIds: string[];
}

const MODES: { value: SplitMode; label: string }[] = [
  { value: 'equal', label: 'Equal' },
  { value: 'exact', label: 'Exact' },
  { value: 'percent', label: '%' },
  { value: 'shares', label: 'Shares' },
  { value: 'itemized', label: 'Items' },
];

const num = (t: string) => {
  const n = Number(t.replace(/,/g, ''));
  return t.trim() && Number.isFinite(n) ? n : 0;
};

export function ExpenseEditScreen({ nav, groupId, expenseId }: { nav: Nav; groupId: string; expenseId?: string }) {
  const { groups, updateGroup } = useStore();
  const g = groups.find((x) => x.id === groupId)!;
  const ex = g.expenses.find((e) => e.id === expenseId);
  const allIds = g.members.map((m) => m.id);

  const [title, setTitle] = useState(ex?.title ?? '');
  const [amount, setAmount] = useState(ex ? fromCents(ex.amount) : '');
  const [currency, setCurrency] = useState(ex?.currency ?? g.homeCurrency);
  const [rate, setRate] = useState(ex && g.rates[ex.currency] ? String(g.rates[ex.currency]) : '');
  const [date, setDate] = useState(ex?.date ?? today());
  const [paidBy, setPaidBy] = useState(ex?.paidBy ?? allIds[0]);
  const [mode, setMode] = useState<SplitMode>(ex?.mode ?? 'equal');
  const [participants, setParticipants] = useState<string[]>(ex?.participants.length ? ex.participants : allIds);
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(Object.entries(ex?.values ?? {}).map(([id, v]) => [id, ex?.mode === 'exact' ? fromCents(v) : String(v)])),
  );
  const [items, setItems] = useState<ItemDraft[]>(
    ex?.items.map((i) => ({ id: i.id, name: i.name, price: fromCents(i.amount), memberIds: i.memberIds })) ?? [],
  );
  const [tax, setTax] = useState(ex?.taxPct ? String(ex.taxPct) : '');
  const [service, setService] = useState(ex?.servicePct ? String(ex.servicePct) : '');
  const [tip, setTip] = useState(ex?.tip ? fromCents(ex.tip) : '');

  const code = currency.trim().toUpperCase();
  const foreign = code !== g.homeCurrency;
  const knownCurrencies = [...new Set([g.homeCurrency, ...Object.keys(g.rates)])];

  // Build the expense from the form on every render so the preview is always live.
  const draftItems = items.map((i) => ({ id: i.id, name: i.name.trim(), amount: toCents(i.price) || 0, memberIds: i.memberIds }));
  const taxPct = num(tax);
  const servicePct = num(service);
  const tipCents = toCents(tip) || 0;
  const expense: Expense = {
    id: ex?.id ?? newId(),
    title: title.trim(),
    date,
    currency: code,
    amount: mode === 'itemized' ? itemizedTotal(draftItems, taxPct, servicePct, tipCents) : toCents(amount) || 0,
    paidBy,
    mode,
    participants: mode === 'equal' ? participants : [],
    values:
      mode === 'exact' || mode === 'percent' || mode === 'shares'
        ? Object.fromEntries(
            Object.entries(values)
              .map(([id, t]) => [id, mode === 'exact' ? toCents(t) || 0 : num(t)] as const)
              .filter(([id, v]) => v > 0 && allIds.includes(id)),
          )
        : {},
    items: mode === 'itemized' ? draftItems : [],
    taxPct: mode === 'itemized' ? taxPct : 0,
    servicePct: mode === 'itemized' ? servicePct : 0,
    tip: mode === 'itemized' ? tipCents : 0,
  };

  const rateNum = num(rate);
  const error =
    splitError(expense) ??
    (!/^[A-Z]{3}$/.test(code) ? 'Currency must be a 3-letter code.' : null) ??
    (!/^\d{4}-\d{2}-\d{2}$/.test(date) ? 'Date must look like 2026-12-31.' : null) ??
    (foreign && !(rateNum > 0) ? `Enter the exchange rate for ${code}.` : null);
  const preview = error ? {} : shares(expense);

  const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const save = () => {
    if (error) return;
    updateGroup(g.id, (x) => ({
      ...x,
      rates: foreign ? { ...x.rates, [code]: rateNum } : x.rates,
      expenses: ex ? x.expenses.map((e) => (e.id === ex.id ? expense : e)) : [...x.expenses, expense],
    }));
    nav.back();
  };

  const remove = async () => {
    if (!ex || !(await confirm('Delete expense?', `"${ex.title}" will be removed.`))) return;
    updateGroup(g.id, (x) => ({ ...x, expenses: x.expenses.filter((e) => e.id !== ex.id) }));
    nav.back();
  };

  const valueHint = mode === 'exact' ? code : mode === 'percent' ? '%' : '×';

  return (
    <Screen
      title={ex ? 'Edit expense' : 'Add expense'}
      onBack={nav.back}
      footer={
        <>
          {error ? <Text style={s.error}>{error}</Text> : null}
          <Button label="Save" onPress={save} disabled={!!error} />
        </>
      }
    >
      <Field label="Description" value={title} onChangeText={setTitle} placeholder="e.g. Dinner at Mesa" />

      <Row style={{ alignItems: 'flex-start' }}>
        {mode !== 'itemized' ? (
          <View style={{ flex: 2 }}>
            <Field label="Amount" value={amount} onChangeText={setAmount} keyboardType="decimal-pad" placeholder="0.00" />
          </View>
        ) : null}
        <View style={{ flex: 1 }}>
          <Field label="Currency" value={currency} onChangeText={setCurrency} autoCapitalize="characters" maxLength={3} />
        </View>
        <View style={{ flex: 2 }}>
          <Field label="Date" value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" />
        </View>
      </Row>
      {knownCurrencies.length > 1 ? (
        <Wrap>
          {knownCurrencies.map((c) => (
            <Chip key={c} label={c} selected={code === c} onPress={() => { setCurrency(c); setRate(g.rates[c] ? String(g.rates[c]) : ''); }} />
          ))}
        </Wrap>
      ) : null}
      {foreign ? (
        <Field label={`Exchange rate: 1 ${code} = ? ${g.homeCurrency}`} value={rate} onChangeText={setRate} keyboardType="decimal-pad" placeholder="e.g. 56.20" />
      ) : null}

      <Section title="Paid by" />
      <Wrap>
        {g.members.map((m) => (
          <Chip key={m.id} label={m.name} selected={paidBy === m.id} onPress={() => setPaidBy(m.id)} />
        ))}
      </Wrap>

      <Section title="Split" />
      <Segmented value={mode} onChange={setMode} options={MODES} />

      {mode === 'equal' ? (
        <>
          <Muted>Tap to include or leave out people.</Muted>
          <View style={{ height: 8 }} />
          <Wrap>
            {g.members.map((m) => (
              <Chip key={m.id} label={m.name} selected={participants.includes(m.id)} onPress={() => setParticipants((p) => toggle(p, m.id))} />
            ))}
            <Chip label="All" onPress={() => setParticipants(allIds)} />
          </Wrap>
        </>
      ) : null}

      {mode === 'exact' || mode === 'percent' || mode === 'shares' ? (
        <>
          <Muted>
            {mode === 'exact' ? 'Enter what each person owes.' : mode === 'percent' ? 'Percentages must add up to 100.' : 'e.g. 2 for someone who counts double. Leave blank to exclude.'}
          </Muted>
          <View style={{ height: 8 }} />
          {g.members.map((m) => (
            <Row key={m.id}>
              <Text style={{ flex: 1, color: colors.text }}>{m.name}</Text>
              <View style={{ width: 120 }}>
                <Field value={values[m.id] ?? ''} onChangeText={(t) => setValues((v) => ({ ...v, [m.id]: t }))} keyboardType="decimal-pad" placeholder={valueHint} />
              </View>
            </Row>
          ))}
        </>
      ) : null}

      {mode === 'itemized' ? (
        <>
          {items.map((it) => (
            <Card key={it.id}>
              <Row>
                <View style={{ flex: 2 }}>
                  <Field value={it.name} placeholder="Item" onChangeText={(t) => setItems((xs) => xs.map((x) => (x.id === it.id ? { ...x, name: t } : x)))} />
                </View>
                <View style={{ flex: 1 }}>
                  <Field value={it.price} placeholder="Price" keyboardType="decimal-pad" onChangeText={(t) => setItems((xs) => xs.map((x) => (x.id === it.id ? { ...x, price: t } : x)))} />
                </View>
              </Row>
              <Wrap>
                {g.members.map((m) => (
                  <Chip
                    key={m.id}
                    label={m.name}
                    selected={it.memberIds.includes(m.id)}
                    onPress={() => setItems((xs) => xs.map((x) => (x.id === it.id ? { ...x, memberIds: toggle(x.memberIds, m.id) } : x)))}
                  />
                ))}
              </Wrap>
              <Button kind="link" label="Remove item" onPress={() => setItems((xs) => xs.filter((x) => x.id !== it.id))} />
            </Card>
          ))}
          <Button kind="secondary" label="+ Add item" onPress={() => setItems((xs) => [...xs, { id: newId(), name: '', price: '', memberIds: [] }])} />
          <View style={{ height: 12 }} />
          <Row>
            <View style={{ flex: 1 }}><Field label="Tax %" value={tax} onChangeText={setTax} keyboardType="decimal-pad" placeholder="0" /></View>
            <View style={{ flex: 1 }}><Field label="Service %" value={service} onChangeText={setService} keyboardType="decimal-pad" placeholder="0" /></View>
            <View style={{ flex: 1 }}><Field label="Tip" value={tip} onChangeText={setTip} keyboardType="decimal-pad" placeholder="0.00" /></View>
          </Row>
          <Muted>Tax, service and tip are shared in proportion to what each person ordered.</Muted>
          <Text style={[s.h, { marginTop: 8 }]}>Total: {formatMoney(expense.amount, code.length === 3 ? code : g.homeCurrency)}</Text>
        </>
      ) : null}

      {Object.keys(preview).length ? (
        <>
          <Section title="Each person owes" />
          <Card>
            {Object.entries(preview).map(([id, c]) => (
              <Row key={id} style={{ paddingVertical: 2 }}>
                <Text style={{ flex: 1, color: colors.text }}>{g.members.find((m) => m.id === id)?.name}</Text>
                <Text style={{ color: colors.text }}>{formatMoney(c, code)}</Text>
              </Row>
            ))}
          </Card>
        </>
      ) : null}

      {ex ? <Button kind="danger" label="Delete expense" onPress={remove} /> : null}
    </Screen>
  );
}
