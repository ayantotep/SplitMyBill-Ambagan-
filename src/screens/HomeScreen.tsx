import React from 'react';
import { View } from 'react-native';
import type { Nav } from '../../App';
import { useLanguage } from '../i18n';
import { categoryOf, formatMoney, type Group } from '../model';
import { groupStats, settleUp } from '../split';
import { useStore } from '../store';
import { Avatar, Button, Doodle, Logo, Muted, Receipt, Row, Screen, Squish, Stamp, SwipeToDelete, T, confirm, s } from '../ui';

const tilts = [-1.2, 0.8, -0.4, 1.3, -0.9];

export function HomeScreen({ nav }: { nav: Nav }) {
  const { groups, setGroups } = useStore();
  const { t, code } = useLanguage();
  const sorted = [...groups].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const remove = async (g: Group) => {
    if (await confirm(t.groupEdit.deleteTitle, t.groupEdit.deleteMessage(g.name), t.common.delete, t.common.cancel))
      setGroups((gs) => gs.filter((x) => x.id !== g.id));
  };

  const languageButton = (
    <Squish onPress={() => nav.push({ name: 'language' })} label={t.language.title} style={[s.chip, { paddingVertical: 3 }]}>
      <T style={{ fontSize: 16 }}>🌐 {code.toUpperCase()}</T>
    </Squish>
  );

  return (
    <Screen brand right={languageButton} footer={<Button label={t.home.newGroup} onPress={() => nav.push({ name: 'groupEdit' })} />}>
      {sorted.length === 0 ? (
        <View style={{ alignItems: 'center', marginTop: 48, gap: 10 }}>
          <Logo size={110} />
          <T style={{ fontSize: 26, textAlign: 'center' }}>{t.home.emptyTitle}</T>
          <Muted style={{ textAlign: 'center', maxWidth: 300 }}>{t.home.emptyBody}</Muted>
        </View>
      ) : null}
      {sorted.map((g, i) => {
        const stats = groupStats(g);
        const settled = g.expenses.length > 0 && settleUp(stats.net).length === 0;
        return (
          <SwipeToDelete key={g.id} label={t.common.delete} closeLabel={t.common.cancel} onDelete={() => remove(g)}>
          <Receipt tilt={tilts[i % tilts.length]} onPress={() => nav.push({ name: 'group', groupId: g.id })}>
            <Row>
              <T style={{ fontSize: 24, flex: 1 }} numberOfLines={1}>{g.name}</T>
              {settled ? <Stamp text={t.home.settledStamp} size={0.7} /> : null}
            </Row>
            <Row style={{ marginVertical: 6, gap: 0 }}>
              {g.members.slice(0, 7).map((m, j) => (
                <View key={m.id} style={{ marginLeft: j ? -6 : 0 }}>
                  <Avatar name={m.name} index={j} size={28} />
                </View>
              ))}
              {g.members.length > 7 ? <Muted style={{ marginLeft: 6 }}>+{g.members.length - 7}</Muted> : null}
              <View style={{ flex: 1 }} />
              {[...new Set(g.expenses.map(categoryOf))].slice(0, 4).map((c, j) => (
                <View key={c} style={{ marginLeft: j ? -4 : 0, transform: [{ rotate: `${j % 2 ? 8 : -8}deg` }] }}>
                  <Doodle category={c} size={30} />
                </View>
              ))}
            </Row>
            <Row>
              <Muted style={{ flex: 1 }}>{t.home.expenseCount(g.expenses.length)}</Muted>
              <T mono bold style={{ fontSize: 18 }}>{formatMoney(stats.total, g.homeCurrency)}</T>
            </Row>
          </Receipt>
          </SwipeToDelete>
        );
      })}
    </Screen>
  );
}
