import { StyleSheet } from 'react-native';

export const Colors = {
  primary: '#012c5f', // dark navy — nav backgrounds, headers
  secondary: '#0796ee', // royal blue — CTAs, active states, links
  background: '#FFFFFF', // page background
  surface: '#F3F4F6', // cards, input fields
  text: '#111827', // body text
  textMuted: '#6B7280', // secondary labels
  success: '#16A34A', // Found badge
  warning: '#F59E0B', // Lost badge
  error: '#DC2626', // errors, reject actions
  border: '#E5E7EB', // borders
};

export const Layout = {
  borderRadius: 12,
  padding: 16,
  gap: 8,
};

export const Typography = StyleSheet.create({
  heading1: {
    fontWeight: 'bold',
    letterSpacing: -0.5, // tracking-tight
    fontSize: 24,
    color: Colors.text,
  },
  heading2: {
    fontWeight: 'bold',
    letterSpacing: -0.5,
    fontSize: 20,
    color: Colors.text,
  },
  body: {
    fontWeight: 'normal',
    lineHeight: 24, // leading-relaxed equivalent
    fontSize: 16,
    color: Colors.text,
  },
  bodyMuted: {
    fontWeight: 'normal',
    lineHeight: 20,
    fontSize: 14,
    color: Colors.textMuted,
  },
});

export const SharedStyles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.borderRadius,
    padding: Layout.padding,
    marginBottom: Layout.gap,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2, // for Android
    borderWidth: 1,
    borderColor: Colors.border,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999, // full pill shape
    alignSelf: 'flex-start',
  },
  badgeFound: {
    backgroundColor: Colors.success,
  },
  badgeLost: {
    backgroundColor: Colors.warning,
  },
  imageThumbnail: {
    width: '100%',
    aspectRatio: 16 / 9,
    resizeMode: 'cover',
    borderRadius: Layout.borderRadius,
  },
  badgeText: {
    fontWeight: '600',
    textTransform: 'uppercase',
    fontSize: 12,
    color: '#FFFFFF',
  },
});
