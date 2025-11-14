import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  collection,
  query,
  orderBy,
  limit as firestoreLimit,
  getDocs
} from 'firebase/firestore';
import { db } from '../config/firebase';

export interface GameProgress {
  userId: string;
  level: number;
  highestLevel: number;
  stats: {
    totalAttempts: number;
    correctAttempts: number;
    wrongAttempts: number;
    accuracy: number;
  };
  lastPlayed: Date;
}

export const saveGameProgress = async (progress: GameProgress) => {
  try {
    const docRef = doc(db, 'gameProgress', progress.userId);
    await setDoc(docRef, {
      ...progress,
      lastPlayed: new Date().toISOString()
    }, { merge: true });
  } catch (error) {
    console.error('Error saving game progress:', error);
    throw error;
  }
};

export const getGameProgress = async (userId: string): Promise<GameProgress | null> => {
  try {
    const docRef = doc(db, 'gameProgress', userId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return docSnap.data() as GameProgress;
    }
    return null;
  } catch (error) {
    console.error('Error getting game progress:', error);
    throw error;
  }
};

export const updateGameStats = async (userId: string, stats: Partial<GameProgress['stats']>) => {
  try {
    const docRef = doc(db, 'gameProgress', userId);
    await updateDoc(docRef, { stats });
  } catch (error) {
    console.error('Error updating game stats:', error);
    throw error;
  }
};

export const getLeaderboard = async (limitCount: number = 10) => {
  try {
    const leaderboardRef = collection(db, 'gameProgress');
    const q = query(
      leaderboardRef,
      orderBy('highestLevel', 'desc'),
      firestoreLimit(limitCount)
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error getting leaderboard:', error);
    return [];
  }
};