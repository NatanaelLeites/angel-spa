import { db, isFirebaseConfigured } from './firebase-config.js';
import {
  DEFAULT_SETTINGS,
  DEFAULT_CUPONERAS,
  DEFAULT_SERVICES
} from './catalog-seed.js';
import {
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  query,
  orderBy
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

const LOCAL_KEYS = {
  settings: 'angelspa_settings_v1',
  cuponeras: 'angelspa_cuponeras_v1',
  services: 'angelspa_services_v1',
  ledger: 'angelspa_ledger_v1'
};

function readLocal(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

function writeLocal(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ==================== AJUSTES & AGENDA ====================
export async function getSettings() {
  if (!isFirebaseConfigured) {
    return readLocal(LOCAL_KEYS.settings, DEFAULT_SETTINGS);
  }
  const snap = await getDoc(doc(db, 'angelspa', 'settings'));
  if (!snap.exists()) {
    await setDoc(doc(db, 'angelspa', 'settings'), DEFAULT_SETTINGS);
    return structuredClone(DEFAULT_SETTINGS);
  }
  return { ...DEFAULT_SETTINGS, ...snap.data() };
}

export async function saveSettings(settings) {
  if (!isFirebaseConfigured) {
    writeLocal(LOCAL_KEYS.settings, settings);
    return;
  }
  await setDoc(doc(db, 'angelspa', 'settings'), settings, { merge: true });
}

// ==================== CUPONERAS ====================
export async function getCuponeras() {
  if (!isFirebaseConfigured) {
    return readLocal(LOCAL_KEYS.cuponeras, DEFAULT_CUPONERAS);
  }
  const snap = await getDoc(doc(db, 'angelspa', 'catalog'));
  if (!snap.exists() || !Array.isArray(snap.data().cuponeras)) {
    await setDoc(
      doc(db, 'angelspa', 'catalog'),
      { cuponeras: DEFAULT_CUPONERAS, services: DEFAULT_SERVICES },
      { merge: true }
    );
    return structuredClone(DEFAULT_CUPONERAS);
  }
  return snap.data().cuponeras;
}

export async function saveCuponeras(cuponeras) {
  if (!isFirebaseConfigured) {
    writeLocal(LOCAL_KEYS.cuponeras, cuponeras);
    return;
  }
  await setDoc(doc(db, 'angelspa', 'catalog'), { cuponeras }, { merge: true });
}

// ==================== SERVICIOS ====================
export async function getServices() {
  if (!isFirebaseConfigured) {
    return readLocal(LOCAL_KEYS.services, DEFAULT_SERVICES);
  }
  const snap = await getDoc(doc(db, 'angelspa', 'catalog'));
  if (!snap.exists() || !Array.isArray(snap.data().services)) {
    await setDoc(
      doc(db, 'angelspa', 'catalog'),
      { cuponeras: DEFAULT_CUPONERAS, services: DEFAULT_SERVICES },
      { merge: true }
    );
    return structuredClone(DEFAULT_SERVICES);
  }
  return snap.data().services;
}

export async function saveServices(services) {
  if (!isFirebaseConfigured) {
    writeLocal(LOCAL_KEYS.services, services);
    return;
  }
  await setDoc(doc(db, 'angelspa', 'catalog'), { services }, { merge: true });
}

// ==================== CAJA (INGRESOS Y GASTOS) ====================
export async function getLedgerEntries() {
  if (!isFirebaseConfigured) {
    const items = readLocal(LOCAL_KEYS.ledger, []);
    return items.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }
  const q = query(collection(db, 'angelspa_ledger'), orderBy('date', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function addLedgerEntry(entry) {
  const cleanEntry = {
    date: entry.date,
    type: entry.type, // 'ingreso' | 'gasto'
    category: entry.category,
    concept: entry.concept.trim(),
    paymentMethod: entry.paymentMethod,
    amount: Number(entry.amount) || 0,
    notes: (entry.notes || '').trim(),
    createdAt: new Date().toISOString()
  };

  if (!isFirebaseConfigured) {
    const current = readLocal(LOCAL_KEYS.ledger, []);
    const created = { id: `mov_${Date.now()}`, ...cleanEntry };
    current.unshift(created);
    writeLocal(LOCAL_KEYS.ledger, current);
    return created;
  }

  const ref = await addDoc(collection(db, 'angelspa_ledger'), cleanEntry);
  return { id: ref.id, ...cleanEntry };
}

export async function deleteLedgerEntry(id) {
  if (!isFirebaseConfigured) {
    const current = readLocal(LOCAL_KEYS.ledger, []).filter((item) => item.id !== id);
    writeLocal(LOCAL_KEYS.ledger, current);
    return;
  }
  await deleteDoc(doc(db, 'angelspa_ledger', id));
}