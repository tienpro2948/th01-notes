import React, { useLayoutEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { addNote, updateNote, getNoteById } from '../storage/notesStorage';
import { colors } from '../theme/colors';

export default function NoteFormScreen({ navigation, route }) {
  const noteId = route.params?.noteId || null;
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useLayoutEffect(() => {
    navigation.setOptions({ title: noteId ? 'Sửa ghi chú' : 'Ghi chú mới' });
  }, [navigation, noteId]);

  useLayoutEffect(() => {
    let alive = true;
    if (noteId) {
      getNoteById(noteId).then((note) => {
        if (alive && note) {
          setTitle(note.title || '');
          setContent(note.content || '');
        }
      });
    }
    return () => {
      alive = false;
    };
  }, [noteId]);

  const handleSave = async () => {
    const cleanTitle = title.trim();
    const cleanContent = content.trim();

    if (!cleanTitle && !cleanContent) {
      Alert.alert('Thiếu nội dung', 'Hãy nhập tiêu đề hoặc nội dung ghi chú.');
      return;
    }

    const data = {
      title: cleanTitle || '(Không có tiêu đề)',
      content: cleanContent,
    };

    if (noteId) {
      await updateNote(noteId, data);
    } else {
      await addNote(data);
    }
    navigation.goBack();
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.label}>Tiêu đề</Text>
      <TextInput
        style={styles.input}
        placeholder="Ví dụ: Đi chợ, Học bài..."
        placeholderTextColor={colors.subtext}
        value={title}
        onChangeText={setTitle}
        maxLength={100}
      />

      <Text style={styles.label}>Nội dung</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Viết nội dung ghi chú..."
        placeholderTextColor={colors.subtext}
        value={content}
        onChangeText={setContent}
        multiline
        textAlignVertical="top"
      />

      <TouchableOpacity
        style={styles.saveBtn}
        activeOpacity={0.8}
        onPress={handleSave}
      >
        <Text style={styles.saveText}>
          {noteId ? 'Lưu thay đổi' : 'Lưu ghi chú'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text,
  },
  textArea: {
    minHeight: 180,
  },
  saveBtn: {
    marginTop: 24,
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  saveText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
