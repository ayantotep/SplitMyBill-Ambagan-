import React, { useState } from 'react';
import { View } from 'react-native';
import type { Nav } from '../../App';
import { formatMoney, fromCents, newId, toCents, today, type Expense, type SplitMode } from '../model';
import { itemizedTotal, shares, splitError } from '../split';
import { useT } from '../i18n';
import { useStore } from '../store';
import { CATEGORIES, guessCategory, type Category } from '../categories';
import { Avatar, Button, Chip, Dashes, Doodle, Field, Line, Muted, Receipt, Row, Screen, Section, Segmented, Squish, T, Wrap, colors, confirm, inkFor, s } from '../ui';

interface ItemDraft {
  id: string;
  name: string;
  price: string;
  memberIds: string[];
}

const MODES: SplitMode[] = ['equal', 'exact', 'percent', 'shares', 'itemized'];

const num = (t: string) => {
  const n = Number(t.replace(/,/g, ''));
  return t.trim() && Number.isFinite(n) ? n : 0;
};

export function ExpenseEditScreen({ nav, groupId, expenseId }: { nav: Nav; groupId: string; expenseId?: string }) {
  const { groups, updateGroup } = useStore();
  const t = useT();
  const g = groups.find((x) => x.id === groupId)!;
  const ex = g.expenses.find((e) => e.id === expenseId);
  const allIds = g.members.map((m) => m.id);

  const [title, setTitle] = useState(ex?.title ?? '');
  // Undefined until the person picks one: until then it follows the title ("Bar tab" → drinks).
  const [pickedCategory, setCategory] = useState<Category | undefined>(ex?.category);
  const category = pickedCategory ?? guessCategory(title);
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
    category,
  };

  const rateNum = num(rate);
  const error =
    splitError(expense, t.errors) ??
    (!/^[A-Z]{3}$/.test(code) ? t.errors.badCurrency : null) ??
    (!/^\d{4}-\d{2}-\d{2}$/.test(date) ? t.errors.badDate : null) ??
    (foreign && !(rateNum > 0) ? t.errors.needRate(code) : null);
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
    if (!ex || !(await confirm(t.expense.deleteTitle, t.expense.deleteMessage(ex.title), t.common.delete, t.common.cancel))) return;
    updateGroup(g.id, (x) => ({ ...x, expenses: x.expenses.filter((e) => e.id !== ex.id) }));
    nav.back();
  };

  const valueHint = mode === 'exact' ? code : mode === 'percent' ? '%' : '×';

  return (
    <Screen
      title={ex ? t.expense.editTitle : t.expense.newTitle}
      onBack={nav.back}
      footer={
        <>
          {error ? <T style={s.error}>{error}</T> : null}
          <Button label={t.common.save} onPress={save} disabled={!!error} />
        </>
      }
    >
      <Receipt>
        <Field label={t.expense.what} value={title} onChangeText={setTitle} placeholder={t.expense.whatPlaceholder} />
        <Row style={{ alignItems: 'flex-start' }}>
          {mode !== 'itemized' ? (
            <View style={{ flex: 2 }}>
              <Field label={t.expense.amount} value={amount} onChangeText={setAmount} keyboardType="decimal-pad" placeholder="0.00" />
            </View>
          ) : null}
          <View style={{ flex: 1 }}>
            <Field label={t.expense.currency} value={currency} onChangeText={setCurrency} autoCapitalize="characters" maxLength={3} />
          </View>
          <View style={{ flex: 2 }}>
            <Field label={t.expense.date} value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" />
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
          <Field label={t.expense.rate(code, g.homeCurrency)} value={rate} onChangeText={setRate} keyboardType="decimal-pad" placeholder={t.expense.ratePlaceholder} />
        ) : null}
      </Receipt>

      <Section title={t.categories.title} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
        {CATEGORIES.map((c) => {
          const on = c === category;
          return (
            <Squish key={c} onPress={() => setCategory(c)} label={t.categories[c]}>
              <View style={{ width: 74, alignItems: 'center', paddingVertical: 6, borderRadius: 10, borderWidth: 2, borderColor: on ? colors.ink : 'transparent', backgroundColor: on ? colors.paper : 'transparent', transform: [{ rotate: on ? '-3deg' : '0deg' }] }}>
                <View style={{ opacity: on ? 1 : 0.45 }}><Doodle category={c} size={on ? 40 : 34} /></View>
                <T style={{ fontSize: 13, textAlign: 'center', color: on ? colors.ink : colors.faint }} numberOfLines={2}>{t.categories[c]}</T>
              </View>
            </Squish>
          );
        })}
      </View>

      <Section title={t.expense.whoPaid} />
      <Wrap>
        {g.members.map((m, i) => (
          <Chip key={m.id} label={m.name} color={inkFor(i)} selected={paidBy === m.id} onPress={() => setPaidBy(m.id)} />
        ))}
      </Wrap>

      <Section title={t.expense.howSplit} />
      <Segmented value={mode} onChange={setMode} options={MODES.map((m) => ({ value: m, label: t.modes[m] }))} />

      {mode === 'equal' ? (
        <>
          <Muted>{t.expense.tapToggle}</Muted>
          <View style={{ height: 8 }} />
          <Wrap>
            {g.members.map((m, i) => (
              <Chip key={m.id} label={m.name} color={inkFor(i)} selected={participants.includes(m.id)} onPress={() => setParticipants((p) => toggle(p, m.id))} />
            ))}
            <Chip label={t.expense.everyone} onPress={() => setParticipants(allIds)} />
          </Wrap>
        </>
      ) : null}

      {mode === 'exact' || mode === 'percent' || mode === 'shares' ? (
        <Receipt>
          <Muted>{mode === 'exact' ? t.expense.hintExact : mode === 'percent' ? t.expense.hintPercent : t.expense.hintShares}</Muted>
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
                  <Field value={it.name} placeholder={t.expense.itemPlaceholder} onChangeText={(t) => setItems((xs) => xs.map((x) => (x.id === it.id ? { ...x, name: t } : x)))} />
                </View>
                <View style={{ flex: 1 }}>
                  <Field value={it.price} placeholder={t.expense.pricePlaceholder} keyboardType="decimal-pad" onChangeText={(t) => setItems((xs) => xs.map((x) => (x.id === it.id ? { ...x, price: t } : x)))} />
                </View>
              </Row>
              <Muted style={{ fontSize: 15, marginBottom: 6 }}>{t.expense.whoHadIt}</Muted>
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
              <Button kind="link" label={t.expense.removeItem} onPress={() => setItems((xs) => xs.filter((x) => x.id !== it.id))} />
            </Receipt>
          ))}
          <Button kind="secondary" label={t.expense.addItem} onPress={() => setItems((xs) => [...xs, { id: newId(), name: '', price: '', memberIds: [] }])} />
          <View style={{ height: 14 }} />
          <Receipt>
            <Row>
              <View style={{ flex: 1 }}><Field label={t.expense.tax} value={tax} onChangeText={setTax} keyboardType="decimal-pad" placeholder="0" /></View>
              <View style={{ flex: 1 }}><Field label={t.expense.service} value={service} onChangeText={setService} keyboardType="decimal-pad" placeholder="0" /></View>
              <View style={{ flex: 1 }}><Field label={t.expense.tip} value={tip} onChangeText={setTip} keyboardType="decimal-pad" placeholder="0.00" /></View>
            </Row>
            <Muted style={{ fontSize: 15 }}>{t.expense.extrasNote}</Muted>
            <Dashes />
            <Line label={t.common.total} amount={money(expense.amount)} bold />
          </Receipt>
        </>
      ) : null}

      {Object.keys(preview).length ? (
        <>
          <Section title={t.expense.eachShare} />
          <Receipt>
            {Object.entries(preview).map(([id, c]) => (
              <Line key={id} label={g.members.find((m) => m.id === id)?.name ?? '?'} amount={money(c)} />
            ))}
          </Receipt>
        </>
      ) : null}

      {ex ? <Button kind="danger" label={t.expense.deleteExpense} onPress={remove} /> : null}
    </Screen>
  );
}
