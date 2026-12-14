import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';

type PlacesStateProps = {
  status: 'loading' | 'empty' | 'error';
  onReset?: () => void;
  onRetry?: () => void;
};

export function PlacesState({ status, onReset, onRetry }: PlacesStateProps) {
  const theme = useTheme();
  const title =
    status === 'loading'
      ? 'Finding your next favorite…'
      : status === 'error'
        ? 'Let’s try that again'
        : 'No places found';
  const message =
    status === 'loading'
      ? 'Getting the collection ready.'
      : status === 'error'
        ? 'The places collection couldn’t be loaded.'
        : 'Try another name or choose a different category.';
  const action = status === 'error' ? onRetry : status === 'empty' ? onReset : undefined;

  return (
    <View
      style={[styles.container, { backgroundColor: theme.backgroundElement }]}
      accessibilityLiveRegion="polite"
    >
      <View style={[styles.icon, { backgroundColor: theme.background }]}>
        {status === 'loading' ? (
          <ActivityIndicator color="#1764B8" accessibilityLabel="Loading places" />
        ) : (
          <ThemedText style={styles.iconText}>{status === 'error' ? '↻' : '⌕'}</ThemedText>
        )}
      </View>
      <ThemedText style={styles.title}>{title}</ThemedText>
      <ThemedText type="small" themeColor="textSecondary" style={styles.message}>
        {message}
      </ThemedText>
      {action && (
        <Pressable
          accessibilityRole="button"
          onPress={action}
          style={({ pressed }) => [styles.button, { opacity: pressed ? 0.75 : 1 }]}
        >
          <ThemedText style={styles.buttonText}>
            {status === 'error' ? 'Try again' : 'Reset filters'}
          </ThemedText>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 22,
    padding: 30,
    alignItems: 'center',
    gap: 10,
    marginTop: 8,
    minHeight: 270,
    justifyContent: 'center',
  },
  icon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  iconText: { fontSize: 30, lineHeight: 36 },
  title: { fontSize: 21, lineHeight: 28, fontWeight: 600, textAlign: 'center' },
  message: { textAlign: 'center', maxWidth: 270 },
  button: {
    backgroundColor: '#1764B8',
    paddingHorizontal: 22,
    minHeight: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  buttonText: { color: '#FFFFFF', fontSize: 14, lineHeight: 20, fontWeight: 600 },
});
