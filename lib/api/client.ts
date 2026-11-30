import type { LocationObject } from 'expo-location';
import { Platform } from 'react-native';

import { API_BASE_URL } from './config';
import { clearSession, getSession, saveSession } from './session';

interface LoginData {
  email: string;
  password: string;
}

interface RegisterData extends LoginData {
  name: string;
  username: string;
  phonenumber: string;
  address: string;
}

interface AuthResponse {
  access_token?: string;
  userID: number;
  mfa_required?: boolean;
}

export interface UserProfile {
  user_id: string;
  personal_info: {
    username: string | null;
    email: string;
    profile_picture_url: string;
  };
  points_and_level: {
    total_points: number;
    level: number;
    points_to_next_level: number;
  };
  travel_statistics: {
    total_duration_minutes: number;
    total_distance_km: number;
    trip_count: number;
  };
}

interface LeaderboardEntry {
  user_id: number;
  hoursTotal: number;
  username?: string | null;
}

export interface ProfileUpdate {
  username?: string;
  email?: string;
}

export interface ProfilePicture {
  uri: string;
  name: string;
  type: string;
  blob?: Blob;
}

interface TrackingResult {
  success: boolean;
  data?: { travel_status: 'on_transport' | 'off_transport'; points_awarded?: number };
  error?: string;
}

class ApiError extends Error {
  constructor(readonly status: number, detail?: string) {
    super(detail || `Request failed with status ${status}.`);
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set('Accept', 'application/json');
  if (path !== '/login' && path !== '/register') {
    const session = await getSession();
    if (session) headers.set('Authorization', `Bearer ${session.token}`);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10_000);
  try {
    const response = await fetch(API_BASE_URL + path, { ...options, headers, signal: controller.signal });
    const data = await response.json().catch(() => null);
    if (!response.ok) {
      const detail = typeof data?.detail === 'string' ? data.detail : undefined;
      throw new ApiError(response.status, detail);
    }
    return data as T;
  } catch (error) {
    if (controller.signal.aborted) throw new Error('The server is taking too long to respond.');
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

function postJson<T>(path: string, body: object) {
  return request<T>(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

async function getUserPath() {
  const session = await getSession();
  if (!session) throw new Error('Sign in to continue.');
  return `/user/${encodeURIComponent(session.userId)}`;
}

async function authenticate(path: '/login' | '/register', credentials: LoginData | RegisterData) {
  const data = await postJson<AuthResponse>(path, credentials);
  if (data?.mfa_required) {
    throw new Error('This account requires two-factor sign-in, which this version of the app does not support.');
  }
  if (!data?.access_token || data.userID == null) {
    throw new Error('The server did not return a session.');
  }
  await saveSession({ token: data.access_token, userId: String(data.userID) });
}

export function login(credentials: LoginData) {
  return authenticate('/login', credentials);
}

export function register(account: RegisterData) {
  return authenticate('/register', account);
}

export async function checkToken() {
  try {
    if (!await getSession()) return false;
    const data = await request<{ valid: boolean }>('/check-token', { method: 'POST' });
    return data?.valid === true;
  } catch {
    return false;
  }
}

export async function logout() {
  try {
    await request('/logout', { method: 'POST' });
  } finally {
    await clearSession();
  }
}

export async function getUserData() {
  const { data } = await request<{ data: UserProfile }>(`${await getUserPath()}/profile`);
  return data;
}

export async function updateUserProfile(update: ProfileUpdate) {
  const fields = new URLSearchParams();
  if (update.username !== undefined) fields.append('username', update.username);
  if (update.email !== undefined) fields.append('email', update.email);
  await request(`${await getUserPath()}/profile`, {
    method: 'PUT',
    body: fields.toString(),
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  });
}

export async function uploadProfilePicture(picture: ProfilePicture) {
  const body = new FormData();
  if (Platform.OS === 'web') {
    const blob = picture.blob ?? await (await fetch(picture.uri)).blob();
    body.append('file', blob, picture.name);
  } else {
    // React Native FormData accepts a file descriptor that XHR reads from disk.
    body.append('file', { uri: picture.uri, name: picture.name, type: picture.type } as unknown as Blob);
  }
  await request(`${await getUserPath()}/picture`, { method: 'POST', body });
}

export async function getLeaderboard() {
  const { leaderboard } = await request<{ leaderboard: LeaderboardEntry[] }>('/stats/leaderboard');
  return leaderboard;
}

export async function trackLocation({ coords, timestamp }: LocationObject) {
  const session = await getSession();
  if (!session) throw new Error('Sign in to track a journey.');

  const data = await postJson<TrackingResult>(`/gps/track/${encodeURIComponent(session.userId)}`, {
    user_id: session.userId,
    latitude: coords.latitude,
    longitude: coords.longitude,
    accuracy: coords.accuracy,
    altitude: coords.altitude,
    speed: coords.speed,
    bearing: coords.heading,
    timestamp: new Date(timestamp).toISOString(),
  });

  if (!data?.success || !data.data) throw new Error(data?.error || 'Location update failed.');
  return data.data;
}

export async function finishTrackedRide() {
  const session = await getSession();
  if (!session) return 0;
  const { data } = await request<{ data: { points_awarded: number } }>(
    `/gps/stop/${encodeURIComponent(session.userId)}`, { method: 'POST' }
  );
  return data.points_awarded;
}

export function getApiError(error: unknown, fallback: string) {
  if (error instanceof ApiError) return error.status >= 500 ? fallback : error.message;
  if (error instanceof TypeError) return fallback;
  return error instanceof Error ? error.message : fallback;
}
