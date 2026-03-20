import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { Todo, TaskStatus } from '../types';
import { Colors, Spacing, Radius, Typography } from '../theme';

interface Props {
  todo: Todo;
  isEditing: boolean;
  onCycleStatus: (id: string) => void;
  onDelete: (id: string) => void;
  onOpenEdit: (id: string) => void;
}

const STATUS_CONFIG: Record<
  TaskStatus,
  { icon: string; badgeColor: string; textColor: string; label: string }
> = {
  pending: {
    icon: '○',
    badgeColor: Colors.pendingBadge,
    textColor: Colors.pendingText,
    label: 'Pending',
  },
  'in-progress': {
    icon: '◑',
    badgeColor: Colors.inProgressBadge,
    textColor: Colors.inProgressText,
    label: 'In Progress',
  },
  done: {
    icon: '✔',
    badgeColor: Colors.doneBadge,
    textColor: Colors.doneText,
    label: 'Done',
  },
};

const TodoItem: React.FC<Props> = ({
  todo,
  isEditing,
  onCycleStatus,
  onDelete,
  onOpenEdit,
}) => {
  const config = STATUS_CONFIG[todo.status];

  if (isEditing) {
    return (
      <View style={styles.row}>
        <TouchableOpacity
          onPress={() => onDelete(todo.id)}
          style={styles.deleteBtn}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.deleteIcon}>⊖</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.titleArea}
          onPress={() => onOpenEdit(todo.id)}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.title,
              todo.status === 'done' && styles.titleDone,
            ]}
            numberOfLines={2}
          >
            {todo.title}
          </Text>
        </TouchableOpacity>
        <View
          style={[
            styles.badge,
            { backgroundColor: config.badgeColor },
          ]}
        >
          <Text style={[styles.badgeText, { color: config.textColor }]}>
            {config.label}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <TouchableOpacity
      style={styles.row}
      onPress={() => onCycleStatus(todo.id)}
      activeOpacity={0.7}
    >
      <Text style={[styles.statusIcon, { color: config.textColor }]}>
        {config.icon}
      </Text>
      <Text
        style={[
          styles.title,
          styles.titleFlex,
          todo.status === 'done' && styles.titleDone,
        ]}
        numberOfLines={2}
      >
        {todo.title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
    marginBottom: Spacing.sm,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  statusIcon: {
    fontSize: 20,
    marginRight: Spacing.sm,
    width: 24,
    textAlign: 'center',
  },
  titleArea: {
    flex: 1,
  },
  titleFlex: {
    flex: 1,
  },
  title: {
    ...Typography.body,
    color: Colors.textPrimary,
  },
  titleDone: {
    textDecorationLine: 'line-through',
    color: Colors.textSecondary,
  },
  deleteBtn: {
    marginRight: Spacing.sm,
  },
  deleteIcon: {
    fontSize: 22,
    color: Colors.red,
  },
  badge: {
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.xs + 2,
    paddingVertical: 2,
    marginLeft: Spacing.xs,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
});

export default TodoItem;
