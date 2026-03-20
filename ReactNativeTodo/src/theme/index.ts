import { Platform } from 'react-native';

export const Colors = {
  background: '#F2F2F7',
  surface: '#FFFFFF',
  primary: '#007AFF',
  red: '#E53935',
  green: '#4CAF50',
  orange: '#FF9500',
  border: '#E0E0E0',
  textPrimary: '#000000',
  textSecondary: '#8E8E93',
  pendingBadge: '#E3F2FD',
  pendingText: '#1565C0',
  inProgressBadge: '#FFF3E0',
  inProgressText: '#E65100',
  doneBadge: '#E8F5E9',
  doneText: '#2E7D32',
  filterActive: '#007AFF',
  filterInactive: '#F2F2F7',
};

export const Typography = {
  headerTitle: {
    fontSize: 18,
    fontWeight: '600' as const,
  },
  body: {
    fontSize: 16,
  },
  caption: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const Radius = {
  sm: 6,
  md: 10,
  lg: 16,
};

export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';
