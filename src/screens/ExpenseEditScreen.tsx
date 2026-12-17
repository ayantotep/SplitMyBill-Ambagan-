import React, { useState } from 'react';
import { View } from 'react-native';
import type { Nav } from '../../App';
import { formatMoney, fromCents, newId, toCents, today, type Expense, type SplitMode } from '../model';
import { itemizedTotal, shares, splitError } from '../split';
import { useStore } from '../store';
import { Avatar, Button, Chip, Dashes, Field, Line, Muted, Receipt, Row, Screen, Section, Segmented, T, Wrap, confirm, inkFor, s } from '../ui';

interface ItemDraft {
  id: string;
  name: string;
  price: string;
  memberIds: string[];
}

const MODES: { value: SplitMode; label: string }[] = [
  { value: 'equal', label: 'Pantay' },
  { value: 'exact', label: 'Eksakto' },
  { value: 'percent', label: '%' },
  { value: 'shares', label: 'Shares' },
  { value: 'itemized', label: 'Per item' },
];

const MODE_HINT: Partial<Record<SplitMode, string>> = {
  exact: 'Ilagay kung magkano ang sa bawat isa.',
  percent: 'Dapat 100% ang total.',
  shares: 'hal. 2 para sa doble ang kain. Iwanang blangko kung hindi kasali.',
};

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
    (!/^[A-Z]{3}$/.test(code) ? '3 letra ang currency code.' : null) ??
    (!/^\d{4}-\d{2}-\d{2}$/.test(date) ? 'Ganito ang petsa: 2026-12-31.' : null) ??
    (foreign && !(rateNum > 0) ? `Ilagay ang palitan ng ${code}.` : null);
  const preview = error ? {} : shares(expense);
  const money = (c: number) => formatMoney(c, /^[A-Z]{3}$/.test(code) ? code : g.homeCurrency);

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
    if (!ex || !(await confirm('Burahin ang gastos?', `Mabubura ang "${ex.title}".`))) return;
    updateGroup(g.id, (x) => ({ ...x, expenses: x.expenses.filter((e) => e.id !== ex.id) }));
    nav.back();
  };

  const valueHint = mode === 'exact' ? code : mode === 'percent' ? '%' : '×';

  return (
    <Screen
      title={ex ? 'I-edit ang gastos' : 'Bagong gastos'}
      onBack={nav.back}
      footer={
        <>
          {error ? <T style={s.error}>{error}</T> : null}
          <Button label="I-save" onPress={save} disabled={!!error} />
        </>
      }
    >
      <Receipt>
        <Field label="Para saan?" value={title} onChangeText={setTitle} placeholder="hal. Samgyup sa Kapitolyo" />
        <Row style={{ alignItems: 'flex-start' }}>
          {mode !== 'itemized' ? (
            <View style={{ flex: 2 }}>
              <Field label="Magkano?" value={amount} onChangeText={setAmount} keyboardType="decimal-pad" placeholder="0.00" />
            </View>
          ) : null}
          <View style={{ flex: 1 }}>
            <Field label="Currency" value={currency} onChangeText={setCurrency} autoCapitalize="characters" maxLength={3} />
          </View>
          <View style={{ flex: 2 }}>
            <Field label="Kailan?" value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" />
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
          <Field label={`Palitan: 1 ${code} = ? ${g.homeCurrency}`} value={rate} onChangeText={setRate} keyboardType="decimal-pad" placeholder="hal. 56.20" />
        ) : null}
      </Receipt>

      <Section title="Sino nag-abono?" />
      <Wrap>
        {g.members.map((m, i) => (
          <Chip key={m.id} label={m.name} color={inkFor(i)} selected={paidBy === m.id} onPress={() => setPaidBy(m.id)} />
        ))}
      </Wrap>

      <Section title="Paano hahatiin?" />
      <Segmented value={mode} onChange={setMode} options={MODES} />

      {mode === 'equal' ? (
        <>
          <Muted>I-tap para isama o tanggalin.</Muted>
          <View style={{ height: 8 }} />
          <Wrap>
            {g.members.map((m, i) => (
              <Chip key={m.id} label={m.name} color={inkFor(i)} selected={participants.includes(m.id)} onPress={() => setParticipants((p) => toggle(p, m.id))} />
            ))}
            <Chip label="Lahat!" onPress={() => setParticipants(allIds)} />
          </Wrap>
        </>
      ) : null}

      {mode === 'exact' || mode === 'percent' || mode === 'shares' ? (
        <Receipt>
          <Muted>{MODE_HINT[mode]}</Muted>
          {g.members.map((m, i) => (
            <Row key={m.id}>
              <Avatar name={m.name} index={i} />
              <T style={{ flex: 1, fontSize: 19 }}>{m.name}</T>
              <View style={{ width: 110 }}>
                <Field value={values[m.id] ?? ''} onChangeText={(t) => setValues((v) => ({ ...v, [m.id]: t }))} keyboardType="decimal-pad" placeholder={valueHint} />
              </View>
            </Row>
          ))}
        </Receipt>
      ) : null}

      {mode === 'itemized' ? (
        <>
          {items.map((it) => (
            <Receipt key={it.id}>
              <Row>
                <View style={{ flex: 2 }}>
                  <Field value={it.name} placeholder="Ano'ng order?" onChangeText={(t) => setItems((xs) => xs.map((x) => (x.id === it.id ? { ...x, name: t } : x)))} />
                </View>
                <View style={{ flex: 1 }}>
                  <Field value={it.price} placeholder="Presyo" keyboardType="decimal-pad" onChangeText={(t) => setItems((xs) => xs.map((x) => (x.id === it.id ? { ...x, price: t } : x)))} />
                </View>
              </Row>
              <Muted style={{ fontSize: 15, marginBottom: 6 }}>Sino kumain/uminom nito?</Muted>
              <Wrap>
                {g.members.map((m, i) => (
                  <Chip
                    key={m.id}
                    label={m.name}
                    color={inkFor(i)}
                    selected={it.memberIds.includes(m.id)}
                    onPress={() => setItems((xs) => xs.map((x) => (x.id === it.id ? { ...x, memberIds: toggle(x.memberIds, m.id) } : x)))}
                  />
                ))}
              </Wrap>
              <Button kind="link" label="tanggalin ang item" onPress={() => setItems((xs) => xs.filter((x) => x.id !== it.id))} />
            </Receipt>
          ))}
          <Button kind="secondary" label="+ Dagdag item" onPress={() => setItems((xs) => [...xs, { id: newId(), name: '', price: '', memberIds: [] }])} />
          <View style={{ height: 14 }} />
          <Receipt>
            <Row>
              <View style={{ flex: 1 }}><Field label="Tax %" value={tax} onChangeText={setTax} keyboardType="decimal-pad" placeholder="0" /></View>
              <View style={{ flex: 1 }}><Field label="Service %" value={service} onChangeText={setService} keyboardType="decimal-pad" placeholder="0" /></View>
              <View style={{ flex: 1 }}><Field label="Tip" value={tip} onChangeText={setTip} keyboardType="decimal-pad" placeholder="0.00" /></View>
            </Row>
            <Muted style={{ fontSize: 15 }}>Hati sa tax, service at tip ayon sa order ng bawat isa.</Muted>
            <Dashes />
            <Line label="TOTAL" amount={money(expense.amount)} bold />
          </Receipt>
        </>
      ) : null}

      {Object.keys(preview).length ? (
        <>
          <Section title="Ambag ng bawat isa" />
          <Receipt>
            {Object.entries(preview).map(([id, c]) => (
              <Line key={id} label={g.members.find((m) => m.id === id)?.name ?? '?'} amount={money(c)} />
            ))}
          </Receipt>
        </>
      ) : null}

      {ex ? <Button kind="danger" label="Burahin ang gastos" onPress={remove} /> : null}
    </Screen>
  );
}
