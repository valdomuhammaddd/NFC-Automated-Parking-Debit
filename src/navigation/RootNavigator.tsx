/**
 * MARKIR - Root Navigator (splash gate + navigation)
 */

import React, { useEffect, useState } from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store } from '../redux/store';
import { useAppSelector } from '../redux/hooks';
import { useTheme } from '../theme/ThemeContext';
import { restoreSession } from '../redux/slices/authSlice_api';
import { loadStoredLanguage } from '../i18n';
import { useProfileQuery } from '../hooks/queries/useProfileQuery';
import { useAppConfigQuery } from '../hooks/queries/useAppConfigQuery';
import { GuardConeIntro } from '../components/neo3d/GuardConeIntro';
import { MaintenanceScreen } from '../screens/MaintenanceScreen';
import UserStackNavigator from './UserStackNavigator';
import { AdminStackNavigator } from './AdminStackNavigator';
import { AuthStackNavigator } from './AuthStackNavigator';

const Stack = createNativeStackNavigator();

function AuthenticatedQueryWarmup() {
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  useProfileQuery(isAuthenticated ? user?.id : undefined);
  return null;
}

function NavigationTree() {
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const { tokens, isDark } = useTheme();

  const navTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      background: tokens.colors.background,
      card: tokens.colors.card,
      text: tokens.colors.onSurface,
      border: tokens.colors.outlineVariant,
      primary: tokens.colors.primaryContainer,
    },
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={navTheme}>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            animation: 'fade',
            contentStyle: { backgroundColor: tokens.colors.background },
          }}
        >
          {!isAuthenticated ? (
            <Stack.Screen name="AuthStack" component={AuthStackNavigator} />
          ) : user?.role === 'admin' ? (
            <Stack.Screen
              name="AdminStack"
              component={AdminStackNavigator}
              options={{ animation: 'slide_from_right' }}
            />
          ) : (
            <Stack.Screen
              name="UserStack"
              component={UserStackNavigator}
              options={{ animation: 'slide_from_right' }}
            />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const RootNavigator = () => {
  const [animationFinished, setAnimationFinished] = useState(false);
  const [sessionInitialized, setSessionInitialized] = useState(false);
  const { data: config } = useAppConfigQuery();

  useEffect(() => {
    const init = async () => {
      try {
        await loadStoredLanguage();
        await store.dispatch(restoreSession());
      } catch (error) {
        if (__DEV__) {
          console.warn('[RootNavigator] Init failed:', error);
        }
      } finally {
        setSessionInitialized(true);
      }
    };
    void init();
  }, []);

  const waitingForReady = !sessionInitialized;

  if (!animationFinished || waitingForReady) {
    return (
      <GuardConeIntro
        onAnimationFinish={() => setAnimationFinished(true)}
        waitingForReady={animationFinished && waitingForReady}
      />
    );
  }

  if (config?.maintenance_mode) {
    return <MaintenanceScreen />;
  }

  return (
    <>
      <AuthenticatedQueryWarmup />
      <NavigationTree />
    </>
  );
};

export default RootNavigator;
