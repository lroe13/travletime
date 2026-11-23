import { AntDesign } from '@expo/vector-icons';
import { Link, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import SimpleDrawer from '@/components/SimpleDrawer';
import { getUserData, type UserProfile } from '@/lib/api/client';
import { API_BASE_URL } from '@/lib/api/config';

const links = [
  { href: '/(tabs)/tracking', title: 'Journey tracker', description: 'Start or stop native journey tracking.' },
  { href: '/(tabs)/overviewHours', title: 'Travel overview', description: 'Review time, distance, and recorded journeys.' },
  { href: '/(tabs)/leaderboard', title: 'Leaderboard', description: 'See how your travel time compares.' },
] as const;

export default function Dashboard() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [pictureMissing, setPictureMissing] = useState(false);
  const [error, setError] = useState(false);

  useFocusEffect(useCallback(() => {
    let active = true;
    getUserData().then(data => {
      if (active) {
        setProfile(data);
        setPictureMissing(false);
        setError(false);
      }
    }).catch(() => {
      if (active) setError(true);
    });
    return () => { active = false; };
  }, []));

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable accessibilityRole="button" accessibilityLabel="Open menu" onPress={() => setDrawerOpen(true)} style={styles.menu}>
          <AntDesign name="menu-fold" size={24} color="#fff" />
        </Pressable>
        {profile && (
          <View style={styles.profile}>
            {!pictureMissing && (
              <Image
                accessibilityIgnoresInvertColors
                source={{ uri: API_BASE_URL + profile.personal_info.profile_picture_url }}
                style={styles.avatar}
                onError={() => setPictureMissing(true)}
              />
            )}
            <View>
              <Text style={styles.name}>{profile.personal_info.username ?? 'Your commute'}</Text>
              <Text style={styles.description}>{profile.points_and_level.total_points} points</Text>
            </View>
          </View>
        )}
        {!profile && !error && <Text style={styles.description}>Loading your profile…</Text>}
        {error && <Text accessibilityRole="alert" style={styles.description}>Could not load your profile. Reopen the dashboard to retry.</Text>}
        <Text accessibilityRole="header" style={styles.title}>Explore TravelTime</Text>
        {links.map(({ href, title, description }) => (
          <Link key={href} href={href} asChild>
            <Pressable accessibilityRole="link" style={styles.card}>
              <Text style={styles.cardTitle}>{title}</Text>
              <Text style={styles.description}>{description}</Text>
            </Pressable>
          </Link>
        ))}
      </ScrollView>
      <SimpleDrawer isOpen={drawerOpen} toggleDrawer={() => setDrawerOpen(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#122b2d' },
  content: { width: '100%', maxWidth: 660, alignSelf: 'center', padding: 24, gap: 12 },
  menu: { alignSelf: 'flex-start', padding: 8, marginLeft: -8 },
  profile: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 14 },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#244747' },
  name: { color: '#fff', fontSize: 24, fontWeight: '700' },
  title: { color: '#fff', fontSize: 28, fontWeight: '800', marginBottom: 4 },
  card: { backgroundColor: '#233e3f', padding: 16, borderRadius: 12, gap: 4 },
  cardTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },
  description: { color: '#c5dcda', fontSize: 15, lineHeight: 21 },
});
