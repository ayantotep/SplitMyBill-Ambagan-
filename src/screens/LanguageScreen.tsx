import React from 'react';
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
              <Row style={{ paddingVertical: 10 }}>
                <T style={{ fontSize: 22, color: on ? colors.red : colors.line }}>{on ? '☑' : '☐'}</T>
                <T style={{ fontSize: 22, flex: 1, backgroundColor: on ? colors.yellow : 'transparent', alignSelf: 'flex-start', paddingHorizontal: 4 }}>{l.name}</T>
                <T mono style={{ color: colors.faint }}>{l.code.toUpperCase()}</T>
              </Row>
            </Squish>
          );
        })}
      </Receipt>
    </Screen>
  );
}
