import React from 'react';
import { Text } from 'react-native';
import type { Nav } from '../../App';
import { formatMoney } from '../model';
import { groupStats } from '../split';
import { useStore } from '../store';
import { Button, Card, Muted, Screen, s } from '../ui';

export function HomeScreen({ nav }: { nav: Nav }) {
  const { groups } = useStore();
  const sorted = [...groups].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <Screen title="BillSplit" footer={<Button label="+ New group" onPress={() => nav.push({ name: 'groupEdit' })} />}>
      {sorted.length === 0 ? (
        <Card>
          <Text style={s.h}>No groups yet</Text>
          <Muted>Create a group for a dinner, outing or trip, add the people, then log who paid for what.</Muted>
        </Card>
      ) : null}
      {sorted.map((g) => (
        <Card key={g.id} onPress={() => nav.push({ name: 'group', groupId: g.id })}>
          <Text style={s.h}>{g.name}</Text>
          <Muted>
            {g.members.length} people · {g.expenses.length} expenses · {formatMoney(groupStats(g).total, g.homeCurrency)}
          </Muted>
        </Card>
      ))}
    </Screen>
  );
}
