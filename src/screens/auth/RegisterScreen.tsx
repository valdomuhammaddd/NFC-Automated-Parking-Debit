/**
 * MARKIR — Register Screen (Neo-Skeuomorphic + Supabase)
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
import { registerWithEmail } from '../../redux/slices/authSlice_api';
import { LoadingOverlay } from '../../components/LoadingOverlay';
import { useTheme } from '../../theme/ThemeContext';
import { MascotConeFAB } from '../../components/neo3d/MascotConeFAB';
import { ClayButton } from '../../components/ui/ClayButton';
import { ClayInput } from '../../components/ui/ClayInput';
import { AuthStackParamList } from '../../navigation/AuthStackNavigator';
import { useHaptics } from '../../hooks/useHaptics';

type Nav = NativeStackNavigationProp<AuthStackParamList, 'Register'>;

export const RegisterScreen = () => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const navigation = useNavigation<Nav>();
  const dispatch = useAppDispatch();
  const { isLoading } = useAppSelector((state) => state.auth);
  const { triggerImpact } = useHaptics();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert(t('common.error'), t('auth.fillAllFields'));
      return;
    }

    void triggerImpact();

    try {
      const result = await dispatch(
        registerWithEmail({ email, password, name, phone: phone || undefined })
      ).unwrap();
      Alert.alert(t('common.success'), t('auth.welcomeUser', { name: result.user.name }));
    } catch (error: unknown) {
      const message = typeof error === 'string' ? error : t('auth.registerFailed');
      Alert.alert(t('auth.registerFailed'), message);
    }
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
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
            <Text style={{ color: tokens.colors.primaryContainer, fontWeight: '600' }}>
              ← {t('auth.signIn')}
            </Text>
          </TouchableOpacity>

          <Animated.View entering={FadeIn.duration(500)} style={styles.logoBlock}>
            <MascotConeFAB size={80} />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(150).duration(500)}>
            <Text style={[styles.title, { color: tokens.colors.onSurface }]}>
              {t('auth.createAccount')}
            </Text>
            <Text style={[styles.subtitle, { color: tokens.colors.onSurfaceVariant }]}>
              {t('auth.signUpContinue')}
            </Text>

            <ClayInput
              icon="person-outline"
              placeholder={t('auth.name')}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
            <ClayInput
              icon="mail-outline"
              placeholder={t('auth.email')}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <ClayInput
              icon="call-outline"
              placeholder={t('auth.phone')}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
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

            <ClayButton label={t('auth.register')} onPress={handleRegister} variant="accent" />

            <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.linkRow}>
              <Text style={[styles.linkText, { color: tokens.colors.onSurfaceVariant }]}>
                {t('auth.hasAccount')}{' '}
                <Text style={{ color: tokens.colors.primaryContainer, fontWeight: '700' }}>
                  {t('auth.signIn')}
                </Text>
              </Text>
            </TouchableOpacity>
          </Animated.View>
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
  back: { marginBottom: 8 },
  logoBlock: { alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 28, fontWeight: '800', marginBottom: 8 },
  subtitle: { fontSize: 16, marginBottom: 24 },
  linkRow: { alignItems: 'center', marginTop: 16 },
  linkText: { fontSize: 14 },
});
