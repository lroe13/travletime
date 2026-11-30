export const API_BASE_URL = (
  process.env.EXPO_PUBLIC_API_URL?.trim() || 'https://tt.owohappy.com:8080'
).replace(/\/+$/, '');
