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

/** Center slot — NFC opens via FAB; tab body is a lightweight placeholder */
const ScanNFCScreen = () => {
  const navigation = useNavigation<any>();

  React.useEffect(() => {
    const parent = navigation.getParent();
    if (parent) {
      parent.navigate('NFCPayment');
      setTimeout(() => navigation.navigate('Home'), 100);
    }
  }, [navigation]);

  return (
    <View style={styles.placeholderContainer}>
      <Text style={styles.placeholderTitle}>Membuka Scanner NFC...</Text>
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
        name="Pay"
        component={ScanNFCScreen}
        options={{ tabBarLabel: 'Scan' }}
      />
      <Tab.Screen
        name="WalletHistory"
        component={HistoryScreen}
        options={{ tabBarLabel: 'Dompet' }}
      />
      <Tab.Screen
        name="VehicleProfile"
        component={AccountScreen}
        options={{ tabBarLabel: 'Kendaraan' }}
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
