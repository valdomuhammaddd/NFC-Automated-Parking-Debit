import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useTranslation } from 'react-i18next';
import { MascotConeFAB } from './neo3d/MascotConeFAB';
import { Neo3DTabIcon } from './neo3d/Neo3DTabIcon';
import { useTheme } from '../theme/ThemeContext';
import { useHaptics } from '../hooks/useHaptics';

const TAB_SLOTS = [
  { routeName: 'Home', labelKey: 'tabs.home', icon: 'home' as const },
  { routeName: 'FindParking', labelKey: 'tabs.parking', icon: 'compass' as const },
  { routeName: 'QuickTopUp', labelKey: 'tabs.topup', icon: null },
  { routeName: 'WalletHistory', labelKey: 'tabs.wallet', icon: 'wallet' as const },
  // This slot used to be labeled/iconed as "Kendaraan" (vehicle) but actually
  // renders the full Account/Profile hub — a UX paradox that mislead users.
  // "Kendaraan Saya" already lives inside that hub's menu, so the tab itself
  // is correctly relabeled as the Account entry point.
  { routeName: 'Account', labelKey: 'tabs.account', icon: 'person' as const },
];

export const CustomTabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { triggerImpact } = useHaptics();

  const handleTopUpPress = () => {
    void triggerImpact();
    // Parking payment itself is petugas-initiated (no self-scan screen in
    // the user app), so the center FAB is repurposed into a real, functional
    // shortcut — quick top-up — rather than a dead-end "you don't need to
    // scan" dialog.
    const parent = navigation.getParent();
    if (parent) {
      parent.navigate('TopUp' as never);
    }
  };

  return (
    <View
      style={[
        styles.tabBar,
        tokens.shadows.tabBar,
        { backgroundColor: tokens.colors.tabBar },
      ]}
    >
      {TAB_SLOTS.map((slot, index) => {
        const route = state.routes[index];
        if (!route) return null;

        const { options } = descriptors[route.key];
        const isFocused = state.index === index;
        const label = options.tabBarLabel?.toString() || t(slot.labelKey);

        if (index === 2) {
          return (
            <View key={route.key} style={styles.fabSlot}>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel={t('tabs.topup')}
                onPress={handleTopUpPress}
                activeOpacity={0.88}
              >
                <MascotConeFAB size={72} />
              </TouchableOpacity>
              <Text style={[styles.fabLabel, { color: tokens.colors.accentOrange }]}>
                {label}
              </Text>
            </View>
          );
        }

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            style={styles.tab}
            onPress={() => {
              void triggerImpact();
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            }}
            activeOpacity={0.75}
          >
            <Neo3DTabIcon name={slot.icon!} focused={isFocused} />
            <Text
              style={[
                styles.label,
                { color: isFocused ? tokens.colors.primaryContainer : tokens.colors.muted },
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    height: 78,
    paddingBottom: 8,
    paddingTop: 8,
    paddingHorizontal: 6,
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 2,
  },
  label: {
    fontSize: 10,
    marginTop: 5,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  fabSlot: {
    flex: 1,
    alignItems: 'center',
    marginTop: -34,
  },
  fabLabel: {
    marginTop: 6,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});

export default CustomTabBar;
