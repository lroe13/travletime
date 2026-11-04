import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

interface Session {
  token: string;
  userId: string;
}

const SESSION_KEY = 'traveltime.session';

export async function getSession(): Promise<Session | null> {
  const raw = await (Platform.OS === 'web'
    ? AsyncStorage.getItem(SESSION_KEY)
    : SecureStore.getItemAsync(SESSION_KEY));

  if (raw) {
    const { token, userId } = JSON.parse(raw) as Session;
    return { token, userId };
  }

  // Upgrade saved sessions from the previous two-key format.
  const [legacyToken, legacyUserId] = await Promise.all(
    ['userToken', 'userID'].map(key => (
      Platform.OS === 'web' ? AsyncStorage.getItem(key) : SecureStore.getItemAsync(key)
    ))
  );
  if (!legacyToken || !legacyUserId) return null;

  return Platform.OS === 'web'
    ? { token: legacyToken, userId: legacyUserId }
    : { token: JSON.parse(legacyToken), userId: String(JSON.parse(legacyUserId)) };
}

export async function saveSession(session: Session) {
  const raw = JSON.stringify(session);
  if (Platform.OS === 'web') {
    await AsyncStorage.setItem(SESSION_KEY, raw);
    return;
  }
  await SecureStore.setItemAsync(SESSION_KEY, raw, {
    keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
  });
}

export async function clearSession() {
  const keys = [SESSION_KEY, 'userToken', 'userID'];
  if (Platform.OS === 'web') {
    await AsyncStorage.multiRemove(keys);
    return;
  }

  await Promise.all(keys.map(key => SecureStore.deleteItemAsync(key)));
}
