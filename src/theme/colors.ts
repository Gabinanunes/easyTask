export const colors = {
  // Marca / ações
  primary: '#1F6FEB',
  primaryDark: '#0F1F4D',
  brandViolet: '#6A3DE8',

  // Status
  success: '#1E9E4A',
  successLight: '#DDF4E4',
  danger: '#E53935',
  dangerLight: '#FDE4E6',

  // Prioridades
  priority: {
    alta: { text: '#D32F2F', bg: '#FDE0E2', dot: '#E53935' },
    media: { text: '#B76E00', bg: '#FFF1CC', dot: '#F5A623' },
    baixa: { text: '#1B8A3E', bg: '#DDF4E4', dot: '#2EAD52' },
  },

  // Neutros
  white: '#FFFFFF',
  background: '#F4F8FD',
  backgroundBlue: '#EEF4FC',
  card: '#FFFFFF',
  inputBg: '#F7F9FC',
  border: '#E3E9F2',
  textPrimary: '#0F1F4D',
  textSecondary: '#6B7A90',
  placeholder: '#9AA7B8',
  avatar: '#34425A',
  overlay: 'rgba(0, 0, 0, 0.55)',
} as const;

export type Priority = keyof typeof colors.priority;