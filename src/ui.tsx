// "Receipt doodle" UI kit: thermal-paper receipts, ballpoint handwriting,
// highlighter selections and rubber stamps.
import * as Haptics from 'expo-haptics';
import React, { useEffect, useRef, useState } from 'react';
import {
  Alert, Animated, PanResponder, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View,
  type StyleProp, type TextInputProps, type TextProps, type TextStyle, type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, SvgXml } from 'react-native-svg';
import { useT } from './i18n';
import { BRAND, logoSvg, thumbsUpSvg } from './logo';
import { doodleSvg, type Category } from './categories';

export const colors = {
  desk: '#EEE8DA', // the table the receipts lie on
  paper: BRAND.paper,
  ink: BRAND.ink, // ballpoint blue-black
  faint: '#7A7F8C',
  line: '#D6CEBC',
  red: BRAND.red, // rubber stamp
  blue: '#2B59C3',
  green: '#1A8F5A',
  yellow: BRAND.yellow, // highlighter
};

export const fonts = {
  hand: 'PatrickHand_400Regular',
  mono: 'CourierPrime_400Regular',
  monoBold: 'CourierPrime_700Bold',
};

const avatarInks = ['#2B59C3', '#D7263D', '#1A8F5A', '#E07A10', '#7B3FA0', '#00838F'];
const native = Platform.OS !== 'web';

export const tap = () => { if (native) Haptics.selectionAsync().catch(() => {}); };
export const celebrate = () => { if (native) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {}); };

/** Handwritten text. `mono` switches to receipt-printer type (for amounts). */
export function T({ style, mono, bold, ...rest }: TextProps & { mono?: boolean; bold?: boolean }) {
  return <Text {...rest} style={[{ fontFamily: mono ? (bold ? fonts.monoBold : fonts.mono) : fonts.hand, color: colors.ink, fontSize: mono ? 15 : 17 }, style]} />;
}

export function Logo({ size = 40 }: { size?: number }) {
  return <SvgXml xml={logoSvg()} width={size} height={size} />;
}

/** Wordmark: logo + "ambagan" with a highlighter swipe. */
export function Wordmark() {
  return (
    <View style={[s.row, { gap: 6 }]}>
      <Logo size={36} />
      <View>
        <View style={s.wordHighlight} />
        <T style={{ fontSize: 28, lineHeight: 32 }}>ambagan</T>
      </View>
    </View>
  );
}

export function Screen(props: { title?: string; brand?: boolean; onBack?: () => void; right?: React.ReactNode; children: React.ReactNode; footer?: React.ReactNode }) {
  const t = useT();
  return (
    <SafeAreaView style={s.safe} edges={['top', 'bottom']}>
      <View style={s.header}>
        {props.onBack ? (
          <Pressable onPress={props.onBack} hitSlop={12} accessibilityRole="button" accessibilityLabel={t.common.back}>
            <T style={{ fontSize: 22, color: colors.blue }}>‹ {t.common.back}</T>
          </Pressable>
        ) : null}
        <View style={{ flex: 1 }}>
          {props.brand ? <Wordmark /> : <T style={s.title} numberOfLines={1}>{props.title}</T>}
        </View>
        {props.right}
      </View>
      <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
        {props.children}
      </ScrollView>
      {props.footer ? <View style={s.footer}>{props.footer}</View> : null}
    </SafeAreaView>
  );
}

/** Shrinks slightly while pressed, like pushing a sticker. */
export function Squish({ onPress, style, children, disabled, label }: { onPress?: () => void; style?: StyleProp<ViewStyle>; children: React.ReactNode; disabled?: boolean; label?: string }) {
  const scale = useRef(new Animated.Value(1)).current;
  const to = (v: number) => Animated.spring(scale, { toValue: v, useNativeDriver: native, speed: 40, bounciness: 8 }).start();
  return (
    <Pressable
      onPress={() => { tap(); onPress?.(); }}
      onPressIn={() => to(0.96)}
      onPressOut={() => to(1)}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Animated.View style={[style, { transform: [{ scale }] }, disabled && { opacity: 0.45 }]}>{children}</Animated.View>
    </Pressable>
  );
}

export function Button(props: { label: string; onPress: () => void; kind?: 'primary' | 'secondary' | 'danger' | 'link'; disabled?: boolean }) {
  const kind = props.kind ?? 'primary';
  if (kind === 'link') {
    return (
      <Pressable onPress={props.onPress} hitSlop={8} accessibilityRole="button" style={{ padding: 6 }}>
        <T style={{ color: colors.blue, textDecorationLine: 'underline' }}>{props.label}</T>
      </Pressable>
    );
  }
  const bg = kind === 'primary' ? colors.ink : kind === 'danger' ? colors.paper : colors.yellow;
  const fg = kind === 'primary' ? colors.paper : kind === 'danger' ? colors.red : colors.ink;
  const border = kind === 'danger' ? colors.red : colors.ink;
  const shadow = kind === 'primary' ? colors.yellow : border;
  return (
    <Squish onPress={props.onPress} disabled={props.disabled} label={props.label}>
      <View style={[s.btnShadow, { backgroundColor: shadow }]} />
      <View style={[s.btn, { backgroundColor: bg, borderColor: border }]}>
        <T style={{ color: fg, fontSize: 19 }}>{props.label}</T>
      </View>
    </Squish>
  );
}

/** A line you write on, like a blank on a form. */
export function Field(props: TextInputProps & { label?: string }) {
  const { label, style, ...rest } = props;
  return (
    <View style={{ marginBottom: 14, flexGrow: 1 }}>
      {label ? <T style={s.label}>{label}</T> : null}
      <TextInput placeholderTextColor="#A9A59A" style={[s.input, style]} {...rest} />
    </View>
  );
}

/** Selected chips get a highlighter swipe. */
export function Chip(props: { label: string; selected?: boolean; onPress: () => void; color?: string }) {
  return (
    <Squish onPress={props.onPress} label={props.label} style={[s.chip, props.selected && s.chipOn]}>
      {props.color ? <View style={[s.dot, { backgroundColor: props.color }]} /> : null}
      <T style={{ fontSize: 17 }}>{props.label}</T>
    </Squish>
  );
}

export function Segmented<T extends string>(props: { value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <View style={s.seg}>
      {props.options.map((o) => {
        const on = props.value === o.value;
        return (
          <Pressable key={o.value} onPress={() => { tap(); props.onChange(o.value); }} style={[s.segItem, on && s.segOn]} accessibilityRole="tab" accessibilityState={{ selected: on }}>
            <T style={{ fontSize: 15, lineHeight: 17, textAlign: 'center', color: on ? colors.ink : colors.faint }}>{o.label}</T>
          </Pressable>
        );
      })}
    </View>
  );
}

/** Zig-zag torn bottom edge of a receipt. */
function TornEdge() {
  let d = 'M0 0';
  for (let x = 0; x < 400; x += 10) d += ` L${x + 5} 8 L${x + 10} 0`;
  return (
    <Svg width="100%" height={8} viewBox="0 0 400 8" preserveAspectRatio="none">
      <Path d={`${d} Z`} fill={colors.paper} />
    </Svg>
  );
}

/** A receipt slip. `tilt` rotates it slightly for a scattered-on-the-table feel. */
export function Receipt({ children, onPress, tilt = 0 }: { children: React.ReactNode; onPress?: () => void; tilt?: number }) {
  const body = (
    <>
      <View style={s.receipt}>{children}</View>
      <TornEdge />
    </>
  );
  const style = [{ marginBottom: 16, transform: [{ rotate: `${tilt}deg` }] }, s.receiptShadow];
  return onPress ? <Squish onPress={onPress} style={style}>{body}</Squish> : <View style={style}>{body}</View>;
}

const SWIPE = 92;

/** Swipe right to uncover a delete button. Tap the card or swipe back to close. */
export function SwipeToDelete({ label, closeLabel, onDelete, children }: { label: string; closeLabel: string; onDelete: () => Promise<unknown>; children: React.ReactNode }) {
  const x = useRef(new Animated.Value(0)).current;
  const open = useRef(false);
  const [shown, setShown] = useState(false); // the button exists only while uncovered, so it can't be reached by accident
  const settle = (to: boolean) => {
    open.current = to;
    Animated.spring(x, { toValue: to ? SWIPE : 0, bounciness: 4, useNativeDriver: false }).start(({ finished }) => {
      if (finished && !to) setShown(false);
    });
  };
  const at = (dx: number) => Math.min(Math.max((open.current ? SWIPE : 0) + dx, 0), SWIPE * 1.2);
  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponderCapture: (_, g) => Math.abs(g.dx) > 10 && Math.abs(g.dx) > 2 * Math.abs(g.dy) && (g.dx > 0 || open.current),
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => setShown(true),
      onPanResponderMove: (_, g) => x.setValue(at(g.dx)),
      onPanResponderRelease: (_, g) => settle(at(g.dx) > SWIPE / 2),
      onPanResponderTerminate: () => settle(open.current),
    }),
  ).current;
  return (
    <View>
      {shown ? (
        <Pressable style={s.swipeDelete} accessibilityRole="button" accessibilityLabel={label} onPress={async () => { tap(); await onDelete(); settle(false); }}>
          <T style={{ color: colors.paper, fontSize: 18 }}>{label}</T>
        </Pressable>
      ) : null}
      <Animated.View {...pan.panHandlers} style={[{ transform: [{ translateX: x }] }, !native && ({ touchAction: 'pan-y' } as ViewStyle)]}>
        {children}
        {shown ? <Pressable style={StyleSheet.absoluteFill} accessibilityRole="button" accessibilityLabel={closeLabel} onPress={() => settle(false)} /> : null}
      </Animated.View>
    </View>
  );
}

/** "Label ........ amount" receipt line. */
export function Line({ label, amount, bold, color }: { label: React.ReactNode; amount: string; bold?: boolean; color?: string }) {
  return (
    <View style={[s.row, { alignItems: 'flex-end', marginVertical: 2 }]}>
      <T mono bold={bold} style={{ color: color ?? colors.ink }} numberOfLines={1}>{label}</T>
      <View style={s.leader} />
      <T mono bold={bold} style={{ color: color ?? colors.ink }}>{amount}</T>
    </View>
  );
}

export const Dashes = () => (
  <Svg width="100%" height={2} style={{ marginVertical: 14 }}>
    <Path d="M0 1 H2000" stroke={colors.line} strokeWidth={2} strokeDasharray="8 8" />
  </Svg>
);

export function Avatar({ name, index, size = 30 }: { name: string; index: number; size?: number }) {
  const c = avatarInks[index % avatarInks.length];
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, borderWidth: 2, borderColor: c, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.paper }}>
      <T style={{ color: c, fontSize: size * 0.55, lineHeight: size * 0.75 }}>{name.trim().charAt(0).toUpperCase() || '?'}</T>
    </View>
  );
}
export const inkFor = (index: number) => avatarInks[index % avatarInks.length];

/** Hand-drawn category doodle (dinner, drinks, ...). */
export const Doodle = ({ category, size = 36 }: { category: Category; size?: number }) => (
  <SvgXml xml={doodleSvg(category)} width={size} height={size} />
);

/** Drops a stamp onto the page with a bounce (and a success buzz on phones). */
function useSlam(slam?: boolean) {
  const a = useRef(new Animated.Value(slam ? 0 : 1)).current;
  useEffect(() => {
    if (!slam) return;
    Animated.spring(a, { toValue: 1, friction: 4, tension: 140, useNativeDriver: native }).start();
    celebrate();
  }, [a, slam]);
  return {
    scale: a.interpolate({ inputRange: [0, 1], outputRange: [3, 1] }),
    opacity: a.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0, 1, 1] }),
  };
}

/** Certified payment seal: double border, thumbs-up, "CERTIFIED", "BAYAD NA" and the date. */
export function PaidStamp({ label, certified, date, slam, size = 1 }: { label: string; certified: string; date: string; slam?: boolean; size?: number }) {
  const { scale, opacity } = useSlam(slam);
  const c = colors.red;
  return (
    <Animated.View style={{ opacity, transform: [{ rotate: '-6deg' }, { scale }], borderWidth: 2.5 * size, borderColor: c, borderRadius: 7 * size, padding: 2 * size }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 * size, borderWidth: 1, borderColor: c, borderRadius: 4 * size, paddingHorizontal: 6 * size, paddingVertical: 2 * size }}>
        <SvgXml xml={thumbsUpSvg(c)} width={24 * size} height={24 * size} />
        <View style={{ alignItems: 'center' }}>
          <T mono bold style={{ color: c, fontSize: 7.5 * size, letterSpacing: 2 * size, lineHeight: 9 * size }}>✓ {certified}</T>
          <T mono bold style={{ color: c, fontSize: 15 * size, letterSpacing: 1.5 * size, lineHeight: 17 * size }}>{label}</T>
          <T mono style={{ color: c, fontSize: 7.5 * size, lineHeight: 9 * size }}>{date}</T>
        </View>
      </View>
    </Animated.View>
  );
}

/** Rubber stamp. With `slam`, it drops onto the page with a bounce. */
export function Stamp({ text, color = colors.red, size = 1, slam, rotate = -10 }: { text: string; color?: string; size?: number; slam?: boolean; rotate?: number }) {
  const { scale, opacity } = useSlam(slam);
  return (
    <Animated.View style={{ alignSelf: 'center', opacity, transform: [{ rotate: `${rotate}deg` }, { scale }], borderWidth: 3 * size, borderColor: color, borderRadius: 6 * size, paddingHorizontal: 10 * size, paddingVertical: 2 * size }}>
      <T mono bold style={{ color, fontSize: 18 * size, letterSpacing: 2 * size }}>{text}</T>
    </Animated.View>
  );
}

export const Row = ({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) => <View style={[s.row, style]}>{children}</View>;
export const Wrap = ({ children }: { children: React.ReactNode }) => <View style={s.wrap}>{children}</View>;
export const Section = ({ title }: { title: string }) => (
  <View style={{ marginTop: 14, marginBottom: 8, alignSelf: 'flex-start' }}>
    <T style={{ fontSize: 21 }}>{title}</T>
    <Svg width="100%" height={6} viewBox="0 0 100 6" preserveAspectRatio="none">
      <Path d="M1 4 C 20 1, 40 6, 60 3 S 90 2, 99 4" stroke={colors.blue} strokeWidth={1.6} fill="none" strokeLinecap="round" />
    </Svg>
  </View>
);
export const Muted = ({ children, style }: { children: React.ReactNode; style?: StyleProp<TextStyle> }) => <T style={[{ color: colors.faint, fontSize: 16 }, style]}>{children}</T>;

/** Alert.alert has no buttons on web, so fall back to window.confirm/alert there. */
export function confirm(title: string, message: string, okLabel: string, cancelLabel: string): Promise<boolean> {
  if (!native) return Promise.resolve(window.confirm(`${title}\n\n${message}`));
  return new Promise((resolve) =>
    Alert.alert(title, message, [
      { text: cancelLabel, style: 'cancel', onPress: () => resolve(false) },
      { text: okLabel, style: 'destructive', onPress: () => resolve(true) },
    ]),
  );
}

export function notify(title: string, message = '') {
  if (!native) window.alert(message ? `${title}\n\n${message}` : title);
  else Alert.alert(title, message);
}

export const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.desk },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 10 },
  title: { fontSize: 26 },
  content: { padding: 16, paddingBottom: 48, maxWidth: 640, width: '100%', alignSelf: 'center' },
  footer: { padding: 12, paddingBottom: 16, backgroundColor: colors.desk },
  wordHighlight: { position: 'absolute', left: -2, right: -4, bottom: 4, height: 13, backgroundColor: colors.yellow, borderRadius: 3, transform: [{ rotate: '-2deg' }] },
  btn: { paddingVertical: 10, paddingHorizontal: 18, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  btnShadow: { position: 'absolute', top: 4, left: 4, right: -4, bottom: -4, borderRadius: 12 },
  label: { fontSize: 16, color: colors.faint, marginBottom: 2 },
  input: { borderBottomWidth: 2, borderColor: colors.ink, borderStyle: 'dashed', paddingHorizontal: 2, paddingVertical: 6, fontSize: 20, fontFamily: fonts.hand, color: colors.blue },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 5, paddingHorizontal: 12, borderRadius: 999, borderWidth: 1.5, borderColor: colors.line, backgroundColor: colors.paper },
  chipOn: { backgroundColor: colors.yellow, borderColor: colors.ink },
  dot: { width: 8, height: 8, borderRadius: 4 },
  seg: { flexDirection: 'row', borderBottomWidth: 2, borderColor: colors.ink, marginBottom: 14 },
  segItem: { flex: 1, paddingVertical: 8, paddingHorizontal: 2, alignItems: 'center', justifyContent: 'center', borderTopLeftRadius: 10, borderTopRightRadius: 10 },
  segOn: { backgroundColor: colors.paper, borderWidth: 2, borderBottomWidth: 0, borderColor: colors.ink, marginBottom: -2 },
  receipt: { backgroundColor: colors.paper, paddingHorizontal: 16, paddingTop: 14, paddingBottom: 10 },
  receiptShadow: { shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 2 },
  swipeDelete: { position: 'absolute', left: 0, top: 4, bottom: 24, width: SWIPE - 10, borderRadius: 12, backgroundColor: colors.red, alignItems: 'center', justifyContent: 'center' },
  leader: { flex: 1, borderBottomWidth: 2, borderStyle: 'dotted', borderColor: colors.line, marginHorizontal: 6, marginBottom: 5 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  error: { color: colors.red, marginBottom: 8, fontSize: 17, fontFamily: fonts.hand },
});
