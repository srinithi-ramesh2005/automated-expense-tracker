import { initializeApp, getApp, getApps } from 'firebase/app';
import {
  getAuth,
  initializeAuth
} from 'firebase/auth';
// ✅ Import RN persistence from the correct path
// @ts-ignore
import { getReactNativePersistence } from 'firebase/auth';
import { getFirestore, initializeFirestore, memoryLocalCache } from 'firebase/firestore';
import { getRemoteConfig, fetchAndActivate, getAll } from 'firebase/remote-config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

// Firebase configuration
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || Constants.expoConfig?.extra?.firebaseApiKey,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase App
let app: any;
let auth: any;
let db: any;

if (!getApps().length) {
  app = initializeApp(firebaseConfig);
  
  try {
    // ✅ Use React Native persistence for auth
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch (e) {
    // Fallback if already initialized
    auth = getAuth(app);
  }
  
  // Initialize Firestore with memory cache
  db = initializeFirestore(app, {
    localCache: memoryLocalCache(),
  });
} else {
  app = getApp();
  
  try {
    auth = getAuth(app);
  } catch (e) {
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  }
  
  try {
    db = getFirestore(app);
  } catch (e) {
    db = initializeFirestore(app, {
      localCache: memoryLocalCache(),
    });
  }
}

// Remote Config with fallback
let remoteConfig: any = null;
let useMockRemoteConfig = false;

const DEFAULT_BANK_PATTERNS = [
  { bank: 'HDFC', type: 'debit', pattern: '(?i)debited.*?rs\\.?\\s*(?<amount>[\\d,]+\\.?\\d*).*?a/c\\s*(?<account>\\d+)' },
  { bank: 'HDFC', type: 'credit', pattern: '(?i)credited.*?rs\\.?\\s*(?<amount>[\\d,]+\\.?\\d*).*?a/c\\s*(?<account>\\d+)' },
  { bank: 'SBI', type: 'debit', pattern: '(?i)debited.*?inr\\s*(?<amount>[\\d,]+\\.?\\d*).*?a/c\\s*(?<account>\\d+)' },
  { bank: 'SBI', type: 'credit', pattern: '(?i)credited.*?inr\\s*(?<amount>[\\d,]+\\.?\\d*).*?a/c\\s*(?<account>\\d+)' },
];

try {
  remoteConfig = getRemoteConfig(app);
  remoteConfig.settings.minimumFetchIntervalMillis = 3600000;
  remoteConfig.defaultConfig = {
    bank_patterns: JSON.stringify(DEFAULT_BANK_PATTERNS),
  };
} catch (e) {
  console.warn('[RemoteConfig] Not supported, using fallbacks:', e);
  useMockRemoteConfig = true;
  remoteConfig = {
    _isMock: true,
    defaultConfig: {
      bank_patterns: JSON.stringify(DEFAULT_BANK_PATTERNS),
    },
  };
}

const customFetchAndActivate = async (rc: any) => {
  if (rc?._isMock) return false;
  return fetchAndActivate(rc);
};

const customGetAll = (rc: any) => {
  if (rc?._isMock) {
    return {
      bank_patterns: {
        asString: () => rc.defaultConfig.bank_patterns,
      },
    };
  }
  return getAll(rc);
};

export { app, auth, db, remoteConfig, customFetchAndActivate as fetchAndActivate, customGetAll as getAll };