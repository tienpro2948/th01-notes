import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'notes';

export async function loadNotes() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}

export async function saveNotes(list) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch (error) {
    return false;
  }
}

export async function addNote({ title, content }) {
  const list = await loadNotes();
  const now = new Date().toISOString();
  const note = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: (title || '').trim(),
    content: (content || '').trim(),
    createdAt: now,
    updatedAt: now,
  };
  await saveNotes([note, ...list]);
  return note;
}

export async function updateNote(id, data) {
  const list = await loadNotes();
  const next = list.map((note) =>
    note.id === id
      ? { ...note, ...data, updatedAt: new Date().toISOString() }
      : note
  );
  await saveNotes(next);
  return next.find((note) => note.id === id) || null;
}

export async function deleteNote(id) {
  const list = await loadNotes();
  await saveNotes(list.filter((note) => note.id !== id));
  return true;
}

export async function getNoteById(id) {
  const list = await loadNotes();
  return list.find((note) => note.id === id) || null;
}
