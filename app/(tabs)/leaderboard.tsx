import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

import TravelScreen, { travelStyles as styles } from '@/components/TravelScreen';
import { getLeaderboard } from '@/lib/api/client';

export default function Leaderboard() {
  const [users, setUsers] = useState<Awaited<ReturnType<typeof getLeaderboard>> | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getLeaderboard().then(entries => {
      if (active) setUsers(entries);
    }).catch(() => {
      if (active) setFailed(true);
    });
    return () => { active = false; };
  }, []);

  return (
    <TravelScreen title="Leaderboard">
      {failed && <Text accessibilityRole="alert" style={styles.error}>Could not load the leaderboard.</Text>}
      {!users && !failed && <Text style={styles.text}>Loading leaderboard…</Text>}
      {users?.length === 0 && <Text style={styles.text}>No travel time has been recorded yet.</Text>}
      {users?.map((user, index) => (
        <View key={user.user_id} style={styles.card}>
          <Text style={styles.heading}>{index + 1}. {user.username || 'TravelTime rider'}</Text>
          <Text style={styles.text}>{user.hoursTotal.toFixed(1)} hours</Text>
        </View>
      ))}
    </TravelScreen>
  );
}
