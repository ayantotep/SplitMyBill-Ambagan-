import { CourierPrime_400Regular, CourierPrime_700Bold } from '@expo-google-fonts/courier-prime';
import { PatrickHand_400Regular } from '@expo-google-fonts/patrick-hand';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, BackHandler, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ExpenseEditScreen } from './src/screens/ExpenseEditScreen';
import { GroupEditScreen } from './src/screens/GroupEditScreen';
import { GroupScreen } from './src/screens/GroupScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { LanguageProvider, useLanguage } from './src/i18n';
import { LanguageScreen } from './src/screens/LanguageScreen';
import { StoreProvider, useStore } from './src/store';

export type Route =
  | { name: 'home' }
  | { name: 'language' }
  | { name: 'groupEdit'; groupId?: string }
  | { name: 'group'; groupId: string }
  | { name: 'expenseEdit'; groupId: string; expenseId?: string };

export interface Nav {
  push: (r: Route) => void;
  replace: (r: Route) => void;
  back: () => void;
}

function Router() {
  const { ready: dataReady } = useStore();
  const [fontsReady] = useFonts({ PatrickHand_400Regular, CourierPrime_400Regular, CourierPrime_700Bold });
  const { ready: langReady } = useLanguage();
  const ready = dataReady && fontsReady && langReady;
  const [stack, setStack] = useState<Route[]>([{ name: 'home' }]);
  const nav: Nav = {
    push: (r) => setStack((st) => [...st, r]),
    replace: (r) => setStack((st) => [...st.slice(0, -1), r]),
    back: () => setStack((st) => (st.length > 1 ? st.slice(0, -1) : st)),
  };

  // Android hardware back button pops our stack.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stack.length <= 1) return false;
      nav.back();
      return true;
    });
    return () => sub.remove();
  });

  if (!ready) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', backgroundColor: '#EEE8DA' }}>
        <ActivityIndicator color="#1F2A44" />
      </View>
    );
  }

  const route = stack[stack.length - 1];
  switch (route.name) {
    case 'home':
      return <HomeScreen nav={nav} />;
    case 'language':
      return <LanguageScreen nav={nav} />;
    case 'groupEdit':
      return <GroupEditScreen nav={nav} groupId={route.groupId} />;
    case 'group':
      return <GroupScreen nav={nav} groupId={route.groupId} />;
    case 'expenseEdit':
      return <ExpenseEditScreen key={route.expenseId ?? 'new'} nav={nav} groupId={route.groupId} expenseId={route.expenseId} />;
  }
}

export default function App() {
  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <StoreProvider>
          <StatusBar style="dark" />
          <Router />
        </StoreProvider>
      </LanguageProvider>
    </SafeAreaProvider>
  );
}
