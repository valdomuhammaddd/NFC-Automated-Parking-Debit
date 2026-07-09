/**
 * MARKIR - Global maintenance mode screen
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../theme/ThemeContext';
import { ClayCard } from '../components/ui/ClayCard';
import { MascotConeFAB } from '../components/neo3d/MascotConeFAB';

export function MaintenanceScreen() {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { colors, spacing } = tokens;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.content, { paddingHorizontal: spacing.screenPadding }]}>
        <MascotConeFAB size={120} />
        <Text style={[styles.title, { color: colors.onSurface }]}>{t('maintenance.title')}</Text>
        <Text style={[styles.subtitle, { color: colors.onSurfaceVariant }]}>
          {t('maintenance.subtitle')}
        </Text>

        <ClayCard style={styles.card}>
          <Text style={[styles.body, { color: colors.onSurfaceVariant }]}>
            {t('maintenance.body')}
          </Text>
          <Text style={[styles.hint, { color: colors.primaryContainer }]}>
            {t('maintenance.hint')}
          </Text>
        </ClayCard>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    marginTop: 24,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 24,
  },
  card: {
    marginTop: 32,
    padding: 20,
    width: '100%',
  },
  body: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 12,
  },
  hint: {
    fontSize: 13,
    fontWeight: '600',
  },
});
