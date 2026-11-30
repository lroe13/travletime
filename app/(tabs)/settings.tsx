import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput } from 'react-native';

import TravelScreen, { travelStyles as styles } from '@/components/TravelScreen';
import { getApiError, getUserData, updateUserProfile, uploadProfilePicture, type UserProfile } from '@/lib/api/client';
import { API_BASE_URL } from '@/lib/api/config';

export default function Settings() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [pictureVersion, setPictureVersion] = useState(0);
  const [showPicture, setShowPicture] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getUserData().then(data => {
      if (!active) return;
      setProfile(data);
      setUsername(data.personal_info.username ?? '');
      setEmail(data.personal_info.email);
    }).catch(() => {
      if (active) setError('Could not load your profile.');
    });
    return () => { active = false; };
  }, []);

  const usernameValue = username.trim();
  const emailValue = email.trim();
  const unchanged = usernameValue === (profile?.personal_info.username ?? '') && emailValue === profile?.personal_info.email;
  const saveDisabled = unchanged || !emailValue || submitting;

  async function saveChanges() {
    if (!profile || saveDisabled) return;
    setMessage('');
    setError('');
    setSubmitting(true);

    try {
      const update = {
        username: usernameValue !== (profile.personal_info.username ?? '') ? usernameValue : undefined,
        email: emailValue !== profile.personal_info.email ? emailValue : undefined,
      };
      if (update.username === '') throw new Error('Enter a username.');
      await updateUserProfile(update);
      setProfile({
        ...profile,
        personal_info: {
          ...profile.personal_info,
          username: update.username ?? profile.personal_info.username,
          email: emailValue,
        },
      });
      setMessage('Profile updated.');
    } catch (error) {
      setError(getApiError(error, 'Could not update your profile.'));
    } finally {
      setSubmitting(false);
    }
  }

  async function pickImage() {
    setMessage('');
    setError('');
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });
      if (result.canceled) return;
      const [asset] = result.assets;
      setSubmitting(true);
      await uploadProfilePicture({
        uri: asset.uri,
        name: asset.fileName ?? 'profile.jpg',
        type: asset.mimeType ?? 'image/jpeg',
        blob: asset.file,
      });
      setPictureVersion(Date.now());
      setShowPicture(true);
      setMessage('Profile picture updated.');
    } catch (error) {
      setError(getApiError(error, 'Could not upload your profile picture.'));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <TravelScreen title="Settings">
      {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
      {!!message && <Text accessibilityLiveRegion="polite" style={styles.text}>{message}</Text>}
      {!profile && !error && <Text style={styles.text}>Loading your profile…</Text>}
      {profile && (
        <>
          {showPicture && (
            <Image
              accessibilityLabel="Profile picture"
              source={{ uri: `${API_BASE_URL}${profile.personal_info.profile_picture_url}?v=${pictureVersion}` }}
              onError={() => setShowPicture(false)}
              style={localStyles.avatar}
            />
          )}
          <Pressable accessibilityRole="button" disabled={submitting} style={[styles.action, submitting && styles.disabled]} onPress={pickImage}>
            <Text style={styles.actionText}>Upload profile picture</Text>
          </Pressable>
          <Text style={styles.text}>Username</Text>
          <TextInput accessibilityLabel="Username" value={username} onChangeText={setUsername} style={styles.input} autoCapitalize="none" maxLength={50} />
          <Text style={styles.text}>Email</Text>
          <TextInput accessibilityLabel="Email" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" autoCapitalize="none" />
          <Pressable accessibilityRole="button" disabled={saveDisabled} style={[styles.action, saveDisabled && styles.disabled]} onPress={saveChanges}>
            <Text style={styles.actionText}>{submitting ? 'Saving…' : 'Save changes'}</Text>
          </Pressable>
        </>
      )}
    </TravelScreen>
  );
}

const localStyles = StyleSheet.create({
  avatar: { width: 84, height: 84, borderRadius: 42, backgroundColor: '#243f40' },
});
