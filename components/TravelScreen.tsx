import { Link } from 'expo-router';
import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TravelScreen({ title, children }: PropsWithChildren<{ title: string }>) {
  return (
    <SafeAreaView style={travelStyles.screen}>
      <ScrollView contentContainerStyle={travelStyles.content} keyboardShouldPersistTaps="handled">
        <Link href="/(tabs)/dashboard" style={travelStyles.link}>Back to dashboard</Link>
        <Text accessibilityRole="header" style={travelStyles.title}>{title}</Text>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export const travelStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#122b2d' },
  content: { width: '100%', maxWidth: 660, alignSelf: 'center', padding: 24, gap: 14 },
  title: { color: '#fff', fontSize: 32, fontWeight: '800', marginBottom: 4 },
  heading: { color: '#fff', fontSize: 20, fontWeight: '700' },
  text: { color: '#c5dcda', fontSize: 16, lineHeight: 23 },
  error: { color: '#ffc7ba', fontSize: 16, lineHeight: 23 },
  link: { color: '#a6d3c8', fontWeight: '700', marginBottom: 10, alignSelf: 'flex-start' },
  card: { backgroundColor: '#243f40', borderRadius: 12, padding: 16, gap: 8 },
  action: { backgroundColor: '#a6d3c8', borderRadius: 8, padding: 14, alignItems: 'center' },
  actionText: { color: '#122b2d', fontSize: 16, fontWeight: '700' },
  disabled: { opacity: 0.5 },
  input: { borderColor: '#a0b5b1', borderWidth: 1, borderRadius: 8, padding: 12, backgroundColor: '#fff', fontSize: 16, color: '#122b2d' },
});
