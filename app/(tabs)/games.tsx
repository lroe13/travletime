import { Text } from 'react-native';

import TravelScreen, { travelStyles as styles } from '@/components/TravelScreen';

export default function Games() {
  return (
    <TravelScreen title="Games and challenges">
      <Text style={styles.text}>Games and challenges are unavailable in this version of the app.</Text>
    </TravelScreen>
  );
}
