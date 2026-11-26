import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

import TravelScreen, { travelStyles as styles } from '@/components/TravelScreen';
import { getUserData, type UserProfile } from '@/lib/api/client';

export default function OverviewHours() {
  const [stats, setStats] = useState<UserProfile['travel_statistics'] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getUserData().then(profile => {
      if (active) setStats(profile.travel_statistics);
    }).catch(() => {
      if (active) setFailed(true);
    });
    return () => { active = false; };
  }, []);

  return (
    <TravelScreen title="Travel overview">
      {!stats && !failed && <Text style={styles.text}>Loading travel stats…</Text>}
      {failed && <Text accessibilityRole="alert" style={styles.error}>Could not load your travel stats.</Text>}
      {stats && (
        <>
          <View style={styles.card}>
            <Text style={styles.heading}>{(stats.total_duration_minutes / 60).toFixed(1)} hours</Text>
            <Text style={styles.text}>Travel time</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.heading}>{stats.total_distance_km.toFixed(1)} km</Text>
            <Text style={styles.text}>Distance travelled</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.heading}>{stats.trip_count}</Text>
            <Text style={styles.text}>Recorded journeys</Text>
          </View>
          {stats.trip_count === 0 && <Text style={styles.text}>Your recorded journeys will appear here.</Text>}
        </>
      )}
    </TravelScreen>
  );
}
