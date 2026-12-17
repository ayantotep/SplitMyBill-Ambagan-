import React from 'react';
import { View } from 'react-native';
import type { Nav } from '../../App';
import { formatMoney } from '../model';
import { groupStats, settleUp } from '../split';
import { useStore } from '../store';
import { Avatar, Button, Logo, Muted, Receipt, Row, Screen, Stamp, T } from '../ui';

const tilts = [-1.2, 0.8, -0.4, 1.3, -0.9];

export function HomeScreen({ nav }: { nav: Nav }) {
  const { groups } = useStore();
  const sorted = [...groups].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <Screen brand footer={<Button label="+ Bagong lakad" onPress={() => nav.push({ name: 'groupEdit' })} />}>
      {sorted.length === 0 ? (
        <View style={{ alignItems: 'center', marginTop: 48, gap: 10 }}>
          <Logo size={110} />
          <T style={{ fontSize: 26, textAlign: 'center' }}>Wala pang lakad.</T>
          <Muted style={{ textAlign: 'center', maxWidth: 300 }}>
            Gawa ng lakad para sa kainan, gala o trip. Ilista kung sino nag-abono, kami na bahala sa hatian.
          </Muted>
        </View>
      ) : null}
      {sorted.map((g, i) => {
        const stats = groupStats(g);
        const settled = g.expenses.length > 0 && settleUp(stats.net).length === 0;
        return (
          <Receipt key={g.id} tilt={tilts[i % tilts.length]} onPress={() => nav.push({ name: 'group', groupId: g.id })}>
            <Row>
              <T style={{ fontSize: 24, flex: 1 }} numberOfLines={1}>{g.name}</T>
              {settled ? <Stamp text="QUITS" size={0.7} /> : null}
            </Row>
            <Row style={{ marginVertical: 6, gap: 0 }}>
              {g.members.slice(0, 7).map((m, j) => (
                <View key={m.id} style={{ marginLeft: j ? -6 : 0 }}>
                  <Avatar name={m.name} index={j} size={28} />
                </View>
              ))}
              {g.members.length > 7 ? <Muted style={{ marginLeft: 6 }}>+{g.members.length - 7}</Muted> : null}
            </Row>
            <Row>
              <Muted style={{ flex: 1 }}>{g.expenses.length} gastos</Muted>
              <T mono bold style={{ fontSize: 18 }}>{formatMoney(stats.total, g.homeCurrency)}</T>
            </Row>
          </Receipt>
        );
      })}
    </Screen>
  );
}
