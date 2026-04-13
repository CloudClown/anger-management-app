import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  collection,
  addDoc,
  query,
  where,
  orderBy,
  limit,
  getDocs,
  Timestamp,
  runTransaction,
} from 'firebase/firestore';
import { db } from './firebase';

export interface UserProfile {
  name: string;
  email: string;
  triggers: string[];
  createdAt: Timestamp;
  reminderTime: string | null;
  reminderEnabled: boolean;
}

export interface Episode {
  id?: string;
  intensity: number;
  triggers: string[];
  note: string;
  timestamp: Timestamp;
}

export interface UserStats {
  streak: number;
  totalLogs: number;
  lastLogDate: string;
}

export async function createUserProfile(uid: string, profile: Omit<UserProfile, 'createdAt' | 'email' | 'reminderTime' | 'reminderEnabled'>): Promise<void> {
  const userRef = doc(db, 'users', uid);
  const fullProfile: UserProfile = {
    ...profile,
    email: '',
    createdAt: Timestamp.now(),
    reminderTime: null,
    reminderEnabled: false,
  };
  await setDoc(userRef, fullProfile);

  const statsRef = doc(db, 'logs', uid, 'stats', 'current');
  await setDoc(statsRef, {
    streak: 0,
    totalLogs: 0,
    lastLogDate: '',
  });
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const userRef = doc(db, 'users', uid);
  const docSnap = await getDoc(userRef);
  if (!docSnap.exists()) return null;
  return docSnap.data() as UserProfile;
}

export async function updateUserProfile(uid: string, updates: Partial<UserProfile>): Promise<void> {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, updates);
}

export async function saveEpisode(uid: string, episode: Omit<Episode, 'id'>): Promise<string> {
  const episodesRef = collection(db, 'logs', uid, 'episodes');
  const docRef = await addDoc(episodesRef, episode);

  const statsRef = doc(db, 'logs', uid, 'stats', 'current');
  const today = new Date().toISOString().split('T')[0];

  await runTransaction(db, async (transaction) => {
    const statsSnap = await transaction.get(statsRef);
    const currentStats = statsSnap.exists() ? statsSnap.data() as UserStats : { streak: 0, totalLogs: 0, lastLogDate: '' };

    let newStreak = currentStats.streak;
    if (currentStats.lastLogDate) {
      const lastDate = new Date(currentStats.lastLogDate);
      const todayDate = new Date(today);
      const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        newStreak += 1;
      } else if (diffDays > 1) {
        newStreak = 1;
      }
    } else {
      newStreak = 1;
    }

    transaction.set(statsRef, {
      streak: newStreak,
      totalLogs: currentStats.totalLogs + 1,
      lastLogDate: today,
    });
  });

  return docRef.id;
}

export async function getRecentEpisodes(uid: string, days: number = 7): Promise<Episode[]> {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  const cutoffTimestamp = Timestamp.fromDate(cutoff);

  const episodesRef = collection(db, 'logs', uid, 'episodes');
  const q = query(
    episodesRef,
    where('timestamp', '>=', cutoffTimestamp),
    orderBy('timestamp', 'desc')
  );

  const querySnap = await getDocs(q);
  return querySnap.docs.map((d) => ({ id: d.id, ...d.data() }) as Episode);
}

export async function getUserStats(uid: string): Promise<UserStats | null> {
  const statsRef = doc(db, 'logs', uid, 'stats', 'current');
  const docSnap = await getDoc(statsRef);
  if (!docSnap.exists()) return null;
  return docSnap.data() as UserStats;
}

export async function getEpisodesForDateRange(
  uid: string,
  startDate: Date,
  endDate: Date
): Promise<Episode[]> {
  const episodesRef = collection(db, 'logs', uid, 'episodes');
  const q = query(
    episodesRef,
    where('timestamp', '>=', Timestamp.fromDate(startDate)),
    where('timestamp', '<=', Timestamp.fromDate(endDate)),
    orderBy('timestamp', 'desc')
  );

  const querySnap = await getDocs(q);
  return querySnap.docs.map((d) => ({ id: d.id, ...d.data() }) as Episode);
}
