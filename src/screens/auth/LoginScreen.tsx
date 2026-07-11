/**
 * MARKIR — Login Screen (Neo-Skeuomorphic + Supabase)
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { loginWithEmail } from '../../redux/slices/authSlice_api';
import { LoadingOverlay } from '../../components/LoadingOverlay';
import { useTheme } from '../../theme/ThemeContext';
import { MascotConeFAB } from '../../components/neo3d/MascotConeFAB';
import { ClayButton } from '../../components/ui/ClayButton';
import { ClayInput } from '../../components/ui/ClayInput';
import { AuthStackParamList } from '../../navigation/AuthStackNavigator';
import { useHaptics } from '../../hooks/useHaptics';

type Nav = NativeStackNavigationProp<AuthStackParamList, 'Login'>;

export const LoginScreen = () => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const navigation = useNavigation<Nav>();
  const dispatch = useAppDispatch();
  const { isLoading } = useAppSelector((state) => state.auth);
  const { triggerImpact } = useHaptics();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert(t('common.error'), t('auth.fillAllFields'));
      return;
    }

    void triggerImpact();

    try {
      const result = await dispatch(loginWithEmail({ email, password })).unwrap();
      Alert.alert(t('auth.loginSuccess'), t('auth.welcomeUser', { name: result.user.name }));
    } catch (error: unknown) {
      const message = typeof error === 'string' ? error : t('auth.invalidCredentials');
      Alert.alert(t('auth.loginFailed'), message);
    }
  };

  const handleGoogleLogin = () => {
    void triggerImpact();
    Alert.alert(t('common.error'), t('auth.googleUnavailable'));
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: tokens.colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={[styles.scroll, { padding: tokens.spacing.screenPadding }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Animated.View entering={FadeIn.duration(500)} style={styles.logoBlock}>
            <MascotConeFAB size={100} />
            <Text style={[styles.appName, { color: tokens.colors.primaryContainer }]}>
              {t('common.appName')}
            </Text>
            <Text style={[styles.tagline, { color: tokens.colors.onSurfaceVariant }]}>
              {t('common.tagline')}
            </Text>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(150).duration(500)}>
            <Text style={[styles.title, { color: tokens.colors.onSurface }]}>
              {t('auth.welcomeBack')}
            </Text>
            <Text style={[styles.subtitle, { color: tokens.colors.onSurfaceVariant }]}>
              {t('auth.signInContinue')}
            </Text>

            <ClayInput
              icon="mail-outline"
              placeholder={t('auth.email')}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />

            <ClayInput
              icon="lock-closed-outline"
              placeholder={t('auth.password')}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              rightIcon={showPassword ? 'eye-outline' : 'eye-off-outline'}
              onRightIconPress={() => setShowPassword((v) => !v)}
            />

            <ClayButton label={t('auth.login')} onPress={handleLogin} variant="primary" />

            <TouchableOpacity
              onPress={() => navigation.navigate('Register')}
              style={styles.linkRow}
            >
              <Text style={[styles.linkText, { color: tokens.colors.onSurfaceVariant }]}>
                {t('auth.noAccount')}{' '}
                <Text style={{ color: tokens.colors.primaryContainer, fontWeight: '700' }}>
                  {t('auth.signUp')}
                </Text>
              </Text>
            </TouchableOpacity>

            <View style={styles.dividerRow}>
              <View style={[styles.line, { backgroundColor: tokens.colors.outlineVariant }]} />
              <Text style={[styles.orText, { color: tokens.colors.muted }]}>{t('common.or')}</Text>
              <View style={[styles.line, { backgroundColor: tokens.colors.outlineVariant }]} />
            </View>

            <ClayButton
              label={t('auth.googleLogin')}
              onPress={handleGoogleLogin}
              variant="outline"
            />
          </Animated.View>

          <Text style={[styles.footer, { color: tokens.colors.muted }]}>
            {t('common.developedBy')}
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>

      <LoadingOverlay visible={isLoading} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  scroll: { flexGrow: 1 },
  logoBlock: { alignItems: 'center', marginBottom: 28, marginTop: 16 },
  appName: { fontSize: 32, fontWeight: '800', marginTop: 16, letterSpacing: 2 },
  tagline: { fontSize: 14, marginTop: 4 },
  title: { fontSize: 28, fontWeight: '800', marginBottom: 8 },
  subtitle: { fontSize: 16, marginBottom: 24 },
  linkRow: { alignItems: 'center', marginVertical: 16 },
  linkText: { fontSize: 14 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 20 },
  line: { flex: 1, height: 1 },
  orText: { marginHorizontal: 16, fontSize: 14 },
  footer: { textAlign: 'center', fontSize: 12, marginTop: 32, marginBottom: 16 },
});
