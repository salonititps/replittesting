import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { updateTodoTitle, selectAllTodos } from '../store/todosSlice';
import { AppDispatch } from '../store';
import { Colors, Spacing, Radius, Typography } from '../theme';

interface Props {
  todoId: string;
  onBack: () => void;
}

const TaskEditScreen: React.FC<Props> = ({ todoId, onBack }) => {
  const dispatch = useDispatch<AppDispatch>();
  const todos = useSelector(selectAllTodos);
  const todo = todos.find((t) => t.id === todoId);

  const [draft, setDraft] = useState(todo?.title ?? '');
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 100);
  }, []);

  useEffect(() => {
    if (!todo) {
      onBack();
    }
  }, [todo, onBack]);

  const handleSave = () => {
    if (draft.trim() && todo) {
      dispatch(updateTodoTitle({ id: todo.id, title: draft }));
    }
    onBack();
  };

  if (!todo) return null;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleSave} style={styles.backBtn}>
            <Text style={styles.backText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Task 📝</Text>
          <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
            <Text style={styles.saveBtnText}>Save</Text>
          </TouchableOpacity>
        </View>

        {/* Edit field */}
        <View style={styles.content}>
          <TextInput
            ref={inputRef}
            style={styles.input}
            value={draft}
            onChangeText={(text) => {
              setDraft(text);
              dispatch(updateTodoTitle({ id: todo.id, title: text }));
            }}
            placeholder="Enter New Title..."
            placeholderTextColor={Colors.textSecondary}
            returnKeyType="done"
            onSubmitEditing={handleSave}
            multiline={false}
            autoCorrect
          />
          <Text style={styles.hint}>Changes are saved automatically.</Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backBtn: {
    minWidth: 60,
  },
  backText: {
    fontSize: 16,
    color: Colors.primary,
  },
  headerTitle: {
    ...Typography.headerTitle,
  },
  saveBtn: {
    minWidth: 60,
    alignItems: 'flex-end',
  },
  saveBtnText: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: '600',
  },
  content: {
    padding: Spacing.md,
    paddingTop: Spacing.lg,
  },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
    fontSize: 16,
    color: Colors.textPrimary,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 3,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  hint: {
    marginTop: Spacing.sm,
    fontSize: 13,
    color: Colors.textSecondary,
  },
});

export default TaskEditScreen;
