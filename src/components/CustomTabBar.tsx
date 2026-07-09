import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Vibration } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useTranslation } from 'react-i18next';
import { MascotConeFAB } from './neo3d/MascotConeFAB';
import { Neo3DTabIcon } from './neo3d/Neo3DTabIcon';
import { useTheme } from '../theme/ThemeContext';

const TAB_SLOTS = [
  { routeName: 'Home', labelKey: 'tabs.home', icon: 'home' as const },
  { routeName: 'FindParking', labelKey: 'tabs.parking', icon: 'compass' as const },
  { routeName: 'Pay', labelKey: 'tabs.scan', icon: null },
  { routeName: 'WalletHistory', labelKey: 'tabs.wallet', icon: 'wallet' as const },
  { routeName: 'VehicleProfile', labelKey: 'tabs.vehicle', icon: 'car-sport' as const },
];

export const CustomTabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();

  const handleNFCPress = () => {
    Vibration.vibrate(15);
    const parent = navigation.getParent();
    if (parent) {
      parent.navigate('NFCPayment');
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
                accessibilityLabel={t('tabs.scan')}
                onPress={handleNFCPress}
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
              Vibration.vibrate(10);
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
