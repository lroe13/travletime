import { Link, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { checkToken } from '@/lib/api/client';

export default function Welcome() {
  const router = useRouter();

  useEffect(() => {
    let active = true;
    checkToken().then(valid => {
      if (active && valid) router.replace('/(tabs)/dashboard');
    });
    return () => { active = false; };
  }, [router]);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.brand}>TravelTime</Text>
        <Text accessibilityRole="header" style={styles.title}>Make your commute count.</Text>
        <Text style={styles.description}>
          Record public transport journeys and earn points as you ride.
        </Text>
        <Link href="/demo" asChild>
          <Pressable accessibilityRole="link" style={styles.primary}>
            <Text style={styles.primaryLabel}>Try the demo</Text>
          </Pressable>
        </Link>
        <View style={styles.links}>
          <Link href="/(tabs)/login" style={styles.link}>Sign in</Link>
          <Link href="/(tabs)/register" style={styles.link}>Create account</Link>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#122b2d', alignItems: 'center', justifyContent: 'center' },
  content: { width: '100%', maxWidth: 520, padding: 28, gap: 16 },
  brand: { color: '#a6d3c8', fontSize: 18, fontWeight: '700' },
  title: { color: '#fff', fontSize: 46, fontWeight: '800', lineHeight: 51 },
  description: { color: '#cee0db', fontSize: 17, lineHeight: 25 },
  primary: { marginTop: 12, backgroundColor: '#a6d3c8', padding: 16, borderRadius: 10, alignItems: 'center' },
  primaryLabel: { color: '#122b2d', fontSize: 16, fontWeight: '700' },
  links: { flexDirection: 'row', justifyContent: 'center', gap: 24, padding: 10 },
  link: { color: '#cff4e9', fontSize: 16, fontWeight: '600' },
});
