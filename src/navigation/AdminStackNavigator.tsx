/**
 * MARKIR E-Parking - Admin Stack Navigator
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { AdminStackParamList } from '../data/types';
import { useTheme } from '../theme/ThemeContext';
import { AdminHomeScreen } from '../screens/admin/AdminHomeScreen';
import { PenagihanScreen } from '../screens/admin/PenagihanScreen';
import { RegistrasiMotorScreen } from '../screens/admin/RegistrasiMotorScreen';
import { WriteNFCScreen } from '../screens/admin/WriteNFCScreen';
import { ManagePromotionsScreen } from '../screens/admin/ManagePromotionsScreen';
import { AboutScreen } from '../screens/AboutScreen';

const Stack = createNativeStackNavigator<AdminStackParamList>();

export const AdminStackNavigator = () => {
  const { tokens } = useTheme();
  const { t } = useTranslation();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        animationDuration: 280,
        contentStyle: { backgroundColor: tokens.colors.background },
      }}
    >
      <Stack.Screen name="AdminHome" component={AdminHomeScreen} />
      <Stack.Screen name="Penagihan" component={PenagihanScreen} />
      <Stack.Screen name="RegistrasiMotor" component={RegistrasiMotorScreen} />
      <Stack.Screen name="WriteNFC" component={WriteNFCScreen} />
      <Stack.Screen name="ManagePromotions" component={ManagePromotionsScreen} />
      <Stack.Screen
        name="About"
        component={AboutScreen}
        options={{
          headerShown: true,
          title: t('about.title'),
          headerStyle: { backgroundColor: tokens.colors.surface },
          headerTintColor: tokens.colors.onSurface,
          headerShadowVisible: false,
        }}
      />
    </Stack.Navigator>
  );
};
