import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import { Platform } from 'react-native';

import { trackLocation } from '../api/client';
import { getSession } from '../api/session';

const TASK = 'location-tracking';
const STARTED_AT_KEY = 'traveltime.trackingStartedAt';
let pendingUpdate = Promise.resolve();

if (Platform.OS !== 'web') {
  TaskManager.defineTask<{ locations: Location.LocationObject[] }>(TASK, async ({ data, error }) => {
    if (error || !data?.locations.length) return;
    const location = data.locations[data.locations.length - 1];
    pendingUpdate = pendingUpdate.then(async () => {
      if (await AsyncStorage.getItem(STARTED_AT_KEY) && await getSession()) {
        await trackLocation(location);
      }
    }).catch(() => {
      console.warn('TravelTime could not submit a background location update.');
    });
    return pendingUpdate;
  });
}

export async function getTrackingStartTime() {
  if (Platform.OS === 'web' || !await TaskManager.isAvailableAsync() || !await Location.hasStartedLocationUpdatesAsync(TASK)) return null;
  const saved = await AsyncStorage.getItem(STARTED_AT_KEY);
  return saved ? Number(saved) : Date.now();
}

export async function startLocationTracking() {
  if (Platform.OS === 'web') throw new Error('Journey tracking requires the native app.');
  if (!await getSession()) throw new Error('Sign in to track a journey.');
  if (!await TaskManager.isAvailableAsync()) {
    throw new Error('Background location requires a TravelTime development build.');
  }

  const foreground = await Location.requestForegroundPermissionsAsync();
  if (!foreground.granted) throw new Error('Allow location access to start tracking.');
  const background = await Location.requestBackgroundPermissionsAsync();
  if (!background.granted) throw new Error('Allow background location to track while the app is closed.');

  const startedAt = Date.now();
  await AsyncStorage.setItem(STARTED_AT_KEY, String(startedAt));
  try {
    await Location.startLocationUpdatesAsync(TASK, {
      accuracy: Location.Accuracy.Balanced,
      timeInterval: 30_000,
      distanceInterval: 10,
      foregroundService: {
        notificationTitle: 'TravelTime is tracking a journey',
        notificationBody: 'Stop tracking anytime in TravelTime.',
      },
      activityType: Location.ActivityType.OtherNavigation,
      showsBackgroundLocationIndicator: true,
    });
  } catch (error) {
    await AsyncStorage.removeItem(STARTED_AT_KEY);
    throw error;
  }

  return startedAt;
}

export async function stopLocationTracking() {
  if (Platform.OS === 'web' || !await TaskManager.isAvailableAsync()) return false;
  const wasTracking = await Location.hasStartedLocationUpdatesAsync(TASK);
  if (wasTracking) {
    await Location.stopLocationUpdatesAsync(TASK);
  }
  await AsyncStorage.removeItem(STARTED_AT_KEY);
  await pendingUpdate;
  return wasTracking;
}
