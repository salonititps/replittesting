import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Platform,
  useWindowDimensions,
  ActivityIndicator,
  KeyboardAvoidingView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import {
  loadTodos,
  addTodo,
  deleteTodo,
  cycleTodoStatus,
  setFilter,
  selectFilteredTodos,
  selectFilter,
  selectLoading,
  selectAllTodos,
} from '../store/todosSlice';
import { AppDispatch } from '../store';
import { FilterType, Todo } from '../types';
import { Colors, Spacing, Radius, Typography } from '../theme';
import TodoItem from '../components/TodoItem';

interface Props {
  onNavigateToEdit: (todoId: string) => void;
}

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'In Progress', value: 'in-progress' },
  { label: 'Done', value: 'done' },
];

const TaskListScreen: React.FC<Props> = ({ onNavigateToEdit }) => {
  const dispatch = useDispatch<AppDispatch>();
  const filteredTodos = useSelector(selectFilteredTodos);
  const allTodos = useSelector(selectAllTodos);
  const filter = useSelector(selectFilter);
  const loading = useSelector(selectLoading);

  const [draft, setDraft] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const { width } = useWindowDimensions();
  const isLandscape = width > 600;

  useEffect(() => {
    dispatch(loadTodos());
  }, [dispatch]);

  useEffect(() => {
    if (allTodos.length === 0) {
      setIsEditing(false);
    }
  }, [allTodos.length]);

  const handleCreate = useCallback(() => {
    if (draft.trim()) {
      dispatch(addTodo(draft));
      setDraft('');
      inputRef.current?.blur();
    }
  }, [draft, dispatch]);

  const handleDelete = useCallback(
    (id: string) => {
      dispatch(deleteTodo(id));
    },
    [dispatch]
  );

  const handleCycleStatus = useCallback(
    (id: string) => {
      dispatch(cycleTodoStatus(id));
    },
    [dispatch]
  );

  const handleSetFilter = useCallback(
    (f: FilterType) => {
      dispatch(setFilter(f));
    },
    [dispatch]
  );

  const renderItem = useCallback(
    ({ item }: { item: Todo }) => (
      <TodoItem
        todo={item}
        isEditing={isEditing}
        onCycleStatus={handleCycleStatus}
        onDelete={handleDelete}
        onOpenEdit={onNavigateToEdit}
      />
    ),
    [isEditing, handleCycleStatus, handleDelete, onNavigateToEdit]
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Tasks 👀</Text>
          {allTodos.length > 0 && (
            <TouchableOpacity
              onPress={() => setIsEditing((v) => !v)}
              style={styles.editBtn}
            >
              <Text style={styles.editBtnText}>
                {isEditing ? 'Done' : 'Edit'}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Create input */}
        <View style={styles.inputRow}>
          <TextInput
            ref={inputRef}
            style={styles.input}
            placeholder="Create a New Task..."
            placeholderTextColor={Colors.textSecondary}
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={handleCreate}
            returnKeyType="done"
            blurOnSubmit={false}
          />
        </View>

        {/* Filter bar */}
        <View style={styles.filterBar}>
          {FILTERS.map((f) => (
            <TouchableOpacity
              key={f.value}
              style={[
                styles.filterChip,
                filter === f.value && styles.filterChipActive,
              ]}
              onPress={() => handleSetFilter(f.value)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  filter === f.value && styles.filterChipTextActive,
                ]}
              >
                {f.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Content */}
        {loading ? (
          <View style={styles.centered}>
            <ActivityIndicator size="large" color={Colors.primary} />
          </View>
        ) : filteredTodos.length === 0 ? (
          <View style={styles.centered}>
            <Text style={styles.emptyText}>
              {filter === 'all'
                ? 'No tasks yet. Create one above!'
                : `No ${filter} tasks.`}
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredTodos}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={[
              styles.list,
              isLandscape && styles.listLandscape,
            ]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          />
        )}

        {/* Status hint */}
        {!isEditing && allTodos.length > 0 && (
          <View style={styles.hint}>
            <Text style={styles.hintText}>
              Tap a task to cycle: Pending → In Progress → Done
            </Text>
          </View>
        )}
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
  headerTitle: {
    ...Typography.headerTitle,
  },
  editBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.md,
  },
  editBtnText: {
    color: Colors.surface,
    fontWeight: '600',
    fontSize: 14,
  },
  inputRow: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  input: {
    fontSize: 16,
    color: Colors.textPrimary,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  filterBar: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.xs,
  },
  filterChip: {
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.lg,
    backgroundColor: Colors.filterInactive,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterChipText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  filterChipTextActive: {
    color: Colors.surface,
    fontWeight: '600',
  },
  list: {
    padding: Spacing.md,
  },
  listLandscape: {
    paddingHorizontal: Spacing.xl * 2,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  hint: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingBottom: Spacing.md,
  },
  hintText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
});

export default TaskListScreen;
