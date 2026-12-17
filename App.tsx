import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, BackHandler, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ExpenseEditScreen } from './src/screens/ExpenseEditScreen';
import { GroupEditScreen } from './src/screens/GroupEditScreen';
import { GroupScreen } from './src/screens/GroupScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { StoreProvider, useStore } from './src/store';

export type Route =
  | { name: 'home' }
  | { name: 'groupEdit'; groupId?: string }
  | { name: 'group'; groupId: string }
  | { name: 'expenseEdit'; groupId: string; expenseId?: string };

export interface Nav {
  push: (r: Route) => void;
  replace: (r: Route) => void;
  back: () => void;
}

function Router() {
  const { ready } = useStore();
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
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  const route = stack[stack.length - 1];
  switch (route.name) {
    case 'home':
      return <HomeScreen nav={nav} />;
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
      <StoreProvider>
        <StatusBar style="dark" />
        <Router />
      </StoreProvider>
    </SafeAreaProvider>
  );
}
