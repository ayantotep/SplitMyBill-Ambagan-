// Small shared UI building blocks.
import React from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const colors = {
  bg: '#f6f7f9',
  card: '#ffffff',
  text: '#1f2937',
  muted: '#6b7280',
  border: '#e5e7eb',
  primary: '#0f766e',
  primarySoft: '#ccfbf1',
  danger: '#b91c1c',
  owed: '#047857',
};

export function Screen(props: {
  title: string;
  onBack?: () => void;
  right?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <SafeAreaView style={s.safe} edges={['top', 'bottom']}>
      <View style={s.header}>
        {props.onBack ? (
          <Pressable onPress={props.onBack} hitSlop={12} accessibilityRole="button" accessibilityLabel="Back">
            <Text style={s.back}>‹ Back</Text>
          </Pressable>
        ) : null}
        <Text style={s.title} numberOfLines={1}>
          {props.title}
        </Text>
        <View>{props.right}</View>
      </View>
      <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
        {props.children}
      </ScrollView>
      {props.footer ? <View style={s.footer}>{props.footer}</View> : null}
    </SafeAreaView>
  );
}

export function Button(props: { label: string; onPress: () => void; kind?: 'primary' | 'secondary' | 'danger' | 'link'; disabled?: boolean }) {
  const kind = props.kind ?? 'primary';
  return (
    <Pressable
      onPress={props.onPress}
      disabled={props.disabled}
      accessibilityRole="button"
      style={({ pressed }) => [s.btn, s[kind], (pressed || props.disabled) && { opacity: 0.6 }]}
    >
      <Text style={[s.btnText, kind !== 'primary' && { color: kind === 'danger' ? colors.danger : colors.primary }]}>{props.label}</Text>
    </Pressable>
  );
}

export function Field(props: TextInputProps & { label?: string }) {
  const { label, style, ...rest } = props;
  return (
    <View style={{ marginBottom: 12, flexGrow: 1 }}>
      {label ? <Text style={s.label}>{label}</Text> : null}
      <TextInput placeholderTextColor="#9ca3af" style={[s.input, style]} {...rest} />
    </View>
  );
}

export function Chip(props: { label: string; selected?: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={props.onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!props.selected }}
      style={[s.chip, props.selected && s.chipOn]}
    >
      <Text style={[s.chipText, props.selected && { color: colors.primary, fontWeight: '600' }]}>{props.label}</Text>
    </Pressable>
  );
}

export function Segmented<T extends string>(props: { value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <View style={s.seg}>
      {props.options.map((o) => (
        <Pressable key={o.value} onPress={() => props.onChange(o.value)} style={[s.segItem, props.value === o.value && s.segOn]}>
          <Text style={[s.segText, props.value === o.value && { color: colors.text, fontWeight: '600' }]}>{o.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export const Card = ({ children, onPress }: { children: React.ReactNode; onPress?: () => void }) =>
  onPress ? (
    <Pressable onPress={onPress} style={({ pressed }) => [s.card, pressed && { opacity: 0.8 }]}>
      {children}
    </Pressable>
  ) : (
    <View style={s.card}>{children}</View>
  );

export const Row = ({ children, style }: { children: React.ReactNode; style?: object }) => <View style={[s.row, style]}>{children}</View>;
export const Wrap = ({ children }: { children: React.ReactNode }) => <View style={s.wrap}>{children}</View>;
export const Section = ({ title }: { title: string }) => <Text style={s.section}>{title}</Text>;
export const Muted = ({ children }: { children: React.ReactNode }) => <Text style={s.muted}>{children}</Text>;

/** Alert.alert has no buttons on web, so fall back to window.confirm/alert there. */
export function confirm(title: string, message: string, okLabel = 'Delete'): Promise<boolean> {
  if (Platform.OS === 'web') return Promise.resolve(window.confirm(`${title}\n\n${message}`));
  return new Promise((resolve) =>
    Alert.alert(title, message, [
      { text: 'Cancel', style: 'cancel', onPress: () => resolve(false) },
      { text: okLabel, style: 'destructive', onPress: () => resolve(true) },
    ]),
  );
}

export function notify(title: string, message = '') {
  if (Platform.OS === 'web') window.alert(message ? `${title}\n\n${message}` : title);
  else Alert.alert(title, message);
}

export const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderColor: colors.border, backgroundColor: colors.card },
  back: { color: colors.primary, fontSize: 16 },
  title: { flex: 1, fontSize: 18, fontWeight: '700', color: colors.text },
  content: { padding: 16, paddingBottom: 48, maxWidth: 720, width: '100%', alignSelf: 'center' },
  footer: { padding: 12, borderTopWidth: 1, borderColor: colors.border, backgroundColor: colors.card },
  btn: { paddingVertical: 12, paddingHorizontal: 16, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.primarySoft },
  danger: { backgroundColor: '#fee2e2' },
  link: { paddingVertical: 6, paddingHorizontal: 6 },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 15 },
  label: { fontSize: 13, color: colors.muted, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: colors.border, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16, backgroundColor: colors.card, color: colors.text },
  chip: { paddingVertical: 7, paddingHorizontal: 12, borderRadius: 999, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card },
  chipOn: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  chipText: { color: colors.text, fontSize: 14 },
  seg: { flexDirection: 'row', backgroundColor: '#e5e7eb', borderRadius: 10, padding: 3, marginBottom: 12 },
  segItem: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 8 },
  segOn: { backgroundColor: colors.card },
  segText: { color: colors.muted, fontSize: 13 },
  card: { backgroundColor: colors.card, borderRadius: 12, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: colors.border },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  section: { fontSize: 13, fontWeight: '700', color: colors.muted, textTransform: 'uppercase', marginTop: 12, marginBottom: 8, letterSpacing: 0.5 },
  muted: { color: colors.muted, fontSize: 13 },
  h: { fontSize: 16, fontWeight: '600', color: colors.text },
  error: { color: colors.danger, marginBottom: 8 },
});
