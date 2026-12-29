import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getNoteById, deleteNote } from '../storage/notesStorage';
import { colors } from '../theme/colors';

export default function NoteDetailScreen({ navigation, route }) {
  const noteId = route.params?.noteId;
  const [note, setNote] = useState(null);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      getNoteById(noteId).then((data) => {
        if (alive) setNote(data);
      });
      return () => {
        alive = false;
      };
    }, [noteId])
  );

  const handleDelete = () => {
    Alert.alert('Xóa ghi chú', 'Bạn có chắc muốn xóa ghi chú này không?', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: async () => {
          await deleteNote(noteId);
          navigation.goBack();
        },
      },
    ]);
  };

  if (!note) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>Không tìm thấy ghi chú này.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{note.title || '(Không có tiêu đề)'}</Text>
        <Text style={styles.date}>
          Cập nhật: {new Date(note.updatedAt || note.createdAt).toLocaleString('vi-VN')}
        </Text>
        <Text style={styles.body}>{note.content || '(Không có nội dung)'}</Text>
      </ScrollView>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.btn, styles.editBtn]}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('NoteForm', { noteId })}
        >
          <Text style={styles.btnText}>Sửa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, styles.deleteBtn]}
          activeOpacity={0.8}
          onPress={handleDelete}
        >
          <Text style={styles.btnText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  emptyText: {
    fontSize: 15,
    color: colors.subtext,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 6,
  },
  date: {
    fontSize: 12,
    color: colors.subtext,
    marginBottom: 16,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  actions: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  btn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  editBtn: {
    backgroundColor: colors.primary,
  },
  deleteBtn: {
    backgroundColor: colors.danger,
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
