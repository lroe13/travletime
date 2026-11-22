import { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import TravelScreen, { travelStyles as shared } from '@/components/TravelScreen';
import { finishTrackedRide } from '@/lib/api/client';
import { getTrackingStartTime, startLocationTracking, stopLocationTracking } from '@/lib/tracking/location';

function formatDuration(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return [hours, minutes, seconds % 60].map(value => String(value).padStart(2, '0')).join(':');
}

export default function Tracking() {
  const supported = Platform.OS !== 'web';
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now);
  const [pending, setPending] = useState(supported);
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!supported) return;
    let active = true;
    getTrackingStartTime().then(startTime => {
      if (active) setStartedAt(startTime);
    }).catch(() => {
      if (active) setMessage('Could not check tracking status.');
    }).finally(() => {
      if (active) setPending(false);
    });
    return () => { active = false; };
  }, [supported]);

  useEffect(() => {
    if (startedAt === null) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [startedAt]);

  async function toggleTracking() {
    setPending(true);
    setMessage('');
    setNotice('');
    try {
      if (startedAt === null) {
        setStartedAt(await startLocationTracking());
        setNow(Date.now());
      } else {
        await stopLocationTracking();
        setStartedAt(null);
        try {
          const points = await finishTrackedRide();
          setNotice(points > 0 ? `Journey saved. You earned ${points} points.` : 'Tracking stopped.');
        } catch {
          setMessage('Tracking stopped on this device. The server could not finish the journey.');
        }
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not change tracking status.');
    } finally {
      setPending(false);
    }
  }

  const elapsed = startedAt === null ? 0 : Math.max(0, Math.floor((now - startedAt) / 1000));

  return (
    <TravelScreen title="Journey tracker">
      <View style={shared.card}>
        <Text style={shared.heading}>{startedAt === null ? 'Tracking is off' : 'Tracking is active'}</Text>
        <Text style={styles.timer}>{formatDuration(elapsed)}</Text>
        <Text style={shared.text}>
          {supported
            ? 'While tracking is active, TravelTime sends location updates to match your journey with public transport routes.'
            : 'Background location is available in the iOS and Android development builds.'}
        </Text>
      </View>
      {!!message && <Text accessibilityRole="alert" style={shared.error}>{message}</Text>}
      {!!notice && <Text accessibilityLiveRegion="polite" style={shared.text}>{notice}</Text>}
      {supported && (
        <Pressable accessibilityRole="button" disabled={pending} style={[shared.action, pending && shared.disabled]} onPress={toggleTracking}>
          <Text style={shared.actionText}>
            {pending ? 'Please wait…' : startedAt === null ? 'Start tracking' : 'Stop tracking'}
          </Text>
        </Pressable>
      )}
    </TravelScreen>
  );
}

const styles = StyleSheet.create({
  timer: { color: '#a6d3c8', fontSize: 38, fontWeight: '700', fontVariant: ['tabular-nums'] },
});
