import { StyleSheet } from 'react-native';

export const COLORS = {
  primary: '#0D47A1',
  secondary: '#4CAF50',
  background: '#F5F7FA',
  surface: '#FFFFFF',
  text: '#1D1B20',
  textSecondary: '#49454F',
  error: '#D32F2F',
  border: '#E0E0E0',
};

export const SPACING = 16;
export const RADIUS = 12;

const sharedStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    padding: SPACING,
    overflow: 'visible',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: SPACING,
    color: COLORS.text,
  },
  card: {
    marginBottom: SPACING,
    borderRadius: RADIUS,
    elevation: 2,
    backgroundColor: COLORS.surface,
  },
  fab: {
    position: 'absolute',
    margin: SPACING,
    right: 0,
    bottom: 0,
    zIndex: 10,
    elevation: 6,
    backgroundColor: COLORS.primary,
  },
  input: {
    marginBottom: SPACING,
    backgroundColor: COLORS.surface,
  },
  button: {
    marginTop: SPACING / 2,
  },
});

export default sharedStyles;
