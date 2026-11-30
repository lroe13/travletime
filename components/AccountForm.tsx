import type { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, type TextInputProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export function AccountForm({ title, children }: PropsWithChildren<{ title: string }>) {
  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.body}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text accessibilityRole="header" style={styles.title}>{title}</Text>
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function AccountField({ label, ...props }: TextInputProps & { label: string }) {
  return (
    <>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        style={styles.input}
        placeholderTextColor="#617273"
        {...props}
      />
    </>
  );
}

export const accountStyles = StyleSheet.create({
  action: { backgroundColor: '#22605c', alignItems: 'center', borderRadius: 8, padding: 14, marginTop: 8 },
  actionText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  disabled: { opacity: 0.6 },
  error: { color: '#9b2822', fontSize: 15, lineHeight: 21 },
  link: { color: '#22605c', fontWeight: '700', paddingVertical: 10 },
});

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#edf4f1' },
  body: { flex: 1 },
  content: { width: '100%', maxWidth: 480, alignSelf: 'center', padding: 28, gap: 8 },
  title: { color: '#122b2d', fontSize: 32, fontWeight: '800', marginBottom: 14 },
  label: { color: '#263d3d', fontSize: 15, fontWeight: '600' },
  input: {
    backgroundColor: '#fff', borderColor: '#a0b5b1', borderWidth: 1,
    borderRadius: 8, padding: 12, fontSize: 16, color: '#122b2d', marginBottom: 6,
  },
});
