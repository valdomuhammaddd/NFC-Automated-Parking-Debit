/**
 * MARKIR — Bottom Tab Navigator (Strict 5-Slot Neo-3D Blueprint)
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { CustomTabBar } from '../components/CustomTabBar';
import { neo3d } from '../theme/neo3d';

import { UserHomeScreen } from '../screens/user/UserHomeScreen';
import { FindParkingScreen } from '../screens/user/FindParkingScreen';
import { HistoryScreen } from '../screens/user/HistoryScreen';
import { AccountScreen } from '../screens/user/AccountScreen';

/**
 * Center slot — normally intercepted by CustomTabBar's FAB press handler
 * (which navigates straight to the TopUp stack screen instead of landing
 * here). This body only renders in the rare case the tab is reached
 * directly (e.g. programmatic navigation.navigate('QuickTopUp')); it
 * forwards to the same TopUp screen on the parent stack so there is no
 * dead-end behind this tab either way.
 */
const QuickTopUpScreen = () => {
  const navigation = useNavigation<any>();

  React.useEffect(() => {
    const parent = navigation.getParent();
    if (parent) {
      parent.navigate('TopUp');
    } else {
      navigation.navigate('Home');
    }
  }, [navigation]);

  return (
    <View style={styles.placeholderContainer}>
      <Text style={styles.placeholderTitle}>Membuka Top Up...</Text>
    </View>
  );
};

const Tab = createBottomTabNavigator();

export const UserTabNavigator = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen
        name="Home"
        component={UserHomeScreen}
        options={{ tabBarLabel: 'Home' }}
      />
      <Tab.Screen
        name="FindParking"
        component={FindParkingScreen}
        options={{ tabBarLabel: 'Parkir' }}
      />
      <Tab.Screen
        name="QuickTopUp"
        component={QuickTopUpScreen}
        options={{ tabBarLabel: 'Top Up' }}
      />
      <Tab.Screen
        name="WalletHistory"
        component={HistoryScreen}
        options={{ tabBarLabel: 'Dompet' }}
      />
      <Tab.Screen
        name="Account"
        component={AccountScreen}
        options={{ tabBarLabel: 'Akun' }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: neo3d.white,
  },
  placeholderTitle: {
    fontSize: 14,
    color: neo3d.textMuted,
    fontWeight: '600',
  },
});
