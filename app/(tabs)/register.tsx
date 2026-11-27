import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text } from 'react-native';

import { AccountField, AccountForm, accountStyles as styles } from '@/components/AccountForm';
import { getApiError, register } from '@/lib/api/client';

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleRegistration() {
    if (!name.trim() || !username.trim() || !email.trim() || !password) {
      setError('Fill out all four fields to create an account.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await register({
        name: name.trim(),
        username: username.trim(),
        email: email.trim(),
        password,
        phonenumber: '',
        address: '',
      });
      router.replace('/(tabs)/dashboard');
    } catch (error) {
      setError(getApiError(error, 'Could not create an account. Check your details and try again.'));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AccountForm title="Create your account">
      <AccountField label="Name" value={name} onChangeText={setName} autoComplete="name" autoCapitalize="words" maxLength={100} />
      <AccountField label="Username" value={username} onChangeText={setUsername} autoComplete="username" autoCapitalize="none" maxLength={50} />
      <AccountField label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoComplete="email" autoCapitalize="none" />
      <AccountField label="Password" value={password} onChangeText={setPassword} secureTextEntry autoComplete="new-password" />
      {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
      <Pressable accessibilityRole="button" disabled={submitting} style={[styles.action, submitting && styles.disabled]} onPress={handleRegistration}>
        <Text style={styles.actionText}>{submitting ? 'Creating account…' : 'Create account'}</Text>
      </Pressable>
      <Link href="/(tabs)/login" style={styles.link}>Already have an account? Sign in</Link>
      <Link href="/" style={styles.link}>Back to TravelTime</Link>
    </AccountForm>
  );
}
