import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text } from 'react-native';

import { AccountField, AccountForm, accountStyles as styles } from '@/components/AccountForm';
import { getApiError, login } from '@/lib/api/client';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleLogin() {
    if (!email.trim() || !password) {
      setError('Enter your email and password.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await login({ email: email.trim(), password });
      router.replace('/(tabs)/dashboard');
    } catch (error) {
      setError(getApiError(error, 'Could not sign in. Check the API connection and try again.'));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AccountForm title="Sign in to TravelTime">
      <AccountField label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoComplete="email" autoCapitalize="none" />
      <AccountField label="Password" value={password} onChangeText={setPassword} secureTextEntry autoComplete="current-password" />
      {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
      <Pressable accessibilityRole="button" disabled={submitting} style={[styles.action, submitting && styles.disabled]} onPress={handleLogin}>
        <Text style={styles.actionText}>{submitting ? 'Signing in…' : 'Sign in'}</Text>
      </Pressable>
      <Link href="/(tabs)/register" style={styles.link}>Create account</Link>
      <Link href="/" style={styles.link}>Back to TravelTime</Link>
    </AccountForm>
  );
}
