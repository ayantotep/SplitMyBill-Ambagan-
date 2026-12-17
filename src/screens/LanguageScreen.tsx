import React from 'react';
import { View } from 'react-native';
import type { Nav } from '../../App';
import { LANGUAGES, useLanguage } from '../i18n';
import { Muted, Receipt, Row, Screen, Squish, T, colors } from '../ui';

export function LanguageScreen({ nav }: { nav: Nav }) {
  const { code, t, setLanguage } = useLanguage();
  return (
    <Screen title={t.language.title} onBack={nav.back}>
      <Muted style={{ marginBottom: 14 }}>{t.language.help}</Muted>
      <Receipt>
        {LANGUAGES.map((l) => {
          const on = l.code === code;
          return (
            <Squish key={l.code} onPress={() => setLanguage(l.code)} label={l.name}>
              <Row style={{ paddingVertical: 8 }}>
                <T style={{ fontSize: 22, color: on ? colors.red : colors.line }}>{on ? '☑' : '☐'}</T>
                <View style={{ flex: 1, alignItems: 'flex-start' }}>
                  <T style={{ fontSize: 21, backgroundColor: on ? colors.yellow : 'transparent', paddingHorizontal: 4 }}>{l.name}</T>
                  {l.english !== l.name ? <Muted style={{ paddingHorizontal: 4 }}>{l.english}</Muted> : null}
                </View>
                <T mono style={{ color: colors.faint }}>{l.code.toUpperCase()}</T>
              </Row>
            </Squish>
          );
        })}
      </Receipt>
    </Screen>
  );
}
