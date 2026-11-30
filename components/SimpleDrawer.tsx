import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { finishTrackedRide, logout } from '@/lib/api/client';
import { stopLocationTracking } from '@/lib/tracking/location';

export default function SimpleDrawer({ isOpen, toggleDrawer }: { isOpen: boolean; toggleDrawer: () => void }) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);
  if (!isOpen) return null;

  async function signOut() {
    setSigningOut(true);
    await stopLocationTracking().then(async stopped => {
      if (stopped) await finishTrackedRide();
    }).catch(() => {});
    await logout().catch(() => {});
    setSigningOut(false);
    toggleDrawer();
    router.replace('/(tabs)/login');
  }

  return (
    <View style={styles.overlay}>
      <Pressable accessibilityRole="button" accessibilityLabel="Close menu" style={StyleSheet.absoluteFill} onPress={toggleDrawer} />
      <View style={styles.drawer}>
        <Text style={styles.title}>TravelTime</Text>
        <Link onPress={toggleDrawer} href="/(tabs)/dashboard" style={styles.item}>Dashboard</Link>
        <Link onPress={toggleDrawer} href="/(tabs)/tracking" style={styles.item}>Journey tracker</Link>
        <Link onPress={toggleDrawer} href="/(tabs)/overviewHours" style={styles.item}>Travel overview</Link>
        <Link onPress={toggleDrawer} href="/(tabs)/leaderboard" style={styles.item}>Leaderboard</Link>
        <Link onPress={toggleDrawer} href="/(tabs)/settings" style={styles.item}>Settings</Link>
        <Pressable accessibilityRole="button" onPress={signOut} disabled={signingOut}>
          <Text style={styles.item}>{signingOut ? 'Signing out…' : 'Sign out'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: '#0008', zIndex: 10 },
  drawer: { width: '78%', maxWidth: 300, height: '100%', backgroundColor: '#182f30', paddingHorizontal: 22, paddingTop: 56 },
  title: { color: '#fff', fontSize: 22, fontWeight: '800', marginBottom: 20 },
  item: { color: '#fff', fontSize: 16, paddingVertical: 13 },
});
