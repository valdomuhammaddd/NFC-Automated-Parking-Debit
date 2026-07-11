/**
 * MARKIR - Booking Screen
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import * as Location from 'expo-location';
import { useTheme } from '../../theme/ThemeContext';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { ClayCard } from '../../components/ui/ClayCard';
import { ClayButton } from '../../components/ui/ClayButton';

interface ParkingSpot {
  id: string;
  name: string;
  address: string;
  availableSpots: number;
  distance?: number;
  pricePerHour: number;
}

const MOCK_PARKING_SPOTS: ParkingSpot[] = [
  { id: 'P001', name: 'Mall Central Park', address: 'Jl. Central Park No. 1', availableSpots: 45, pricePerHour: 5000 },
  { id: 'P002', name: 'Kampus UIGM', address: 'Universitas Indo Global Mandiri', availableSpots: 120, pricePerHour: 2000 },
  { id: 'P003', name: 'Stasiun Kereta', address: 'Jl. Stasiun No. 1', availableSpots: 30, pricePerHour: 3000 },
];

export const BookingScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const [parkingSpots] = useState<ParkingSpot[]>(MOCK_PARKING_SPOTS);
  const [selectedSpot, setSelectedSpot] = useState<ParkingSpot | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [bookingDate] = useState(new Date());
  const [duration, setDuration] = useState(2);

  useEffect(() => {
    const load = async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status === 'granted') {
          await Location.getCurrentPositionAsync({});
        }
      } catch (error) {
        console.error('Location Error:', error);
      } finally {
        setIsLoading(false);
      }
    };
    void load();
  }, []);

  const handleBooking = () => {
    if (!selectedSpot) {
      Alert.alert(t('common.error'), t('booking.selectFirst'));
      return;
    }

    const totalCost = selectedSpot.pricePerHour * duration;
    Alert.alert(
      t('booking.successTitle'),
      t('booking.successBody', {
        name: selectedSpot.name,
        hours: duration,
        currency: t('common.currency'),
        total: totalCost.toLocaleString('id-ID'),
        id: `BK${Date.now()}`,
      }),
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: tokens.colors.background }]}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={tokens.colors.primaryContainer} />
          <Text style={[styles.loadingText, { color: tokens.colors.onSurfaceVariant }]}>
            {t('booking.searching')}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: tokens.colors.background }]}>
      <ScreenHeader title={t('booking.title')} onBack={() => navigation.goBack()} showMascot />

      <ScrollView showsVerticalScrollIndicator={false}>
        <ClayCard style={[styles.infoCard, { backgroundColor: tokens.colors.primaryContainer }]}>
          <Ionicons name="calendar" size={24} color={tokens.colors.onPrimary} />
          <View style={styles.infoTextContainer}>
            <Text style={[styles.infoTitle, { color: tokens.colors.onPrimary }]}>
              {t('booking.todayBooking')}
            </Text>
            <Text style={[styles.infoSubtitle, { color: tokens.colors.onPrimaryContainer }]}>
              {bookingDate.toLocaleDateString('id-ID', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </Text>
          </View>
        </ClayCard>

        <View style={styles.durationSelector}>
          <Text style={[styles.sectionTitle, { color: tokens.colors.onSurface }]}>
            {t('booking.duration')}
          </Text>
          <View style={styles.durationButtons}>
            {[1, 2, 3, 4, 6, 8].map((hours) => {
              const isActive = duration === hours;
              return (
                <TouchableOpacity
                  key={hours}
                  style={[
                    styles.durationButton,
                    {
                      backgroundColor: isActive ? tokens.colors.accentOrange : tokens.colors.card,
                      borderColor: isActive ? tokens.colors.accentOrangeDark : tokens.colors.outlineVariant,
                    },
                  ]}
                  onPress={() => setDuration(hours)}
                >
                  <Text
                    style={[
                      styles.durationButtonText,
                      { color: isActive ? tokens.colors.white : tokens.colors.onSurface },
                    ]}
                  >
                    {t('booking.hours', { count: hours })}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: tokens.colors.onSurface, paddingHorizontal: 20 }]}>
          {t('booking.selectLocation')}
        </Text>

        {parkingSpots.map((spot) => {
          const isSelected = selectedSpot?.id === spot.id;
          return (
            <TouchableOpacity key={spot.id} onPress={() => setSelectedSpot(spot)} activeOpacity={0.85}>
              <ClayCard
                style={[
                  styles.spotCard,
                  isSelected && { borderColor: tokens.colors.marineBlue, borderWidth: 2 },
                ]}
              >
                <View style={styles.spotHeader}>
                  <Ionicons
                    name="location"
                    size={24}
                    color={isSelected ? tokens.colors.marineBlue : tokens.colors.muted}
                  />
                  <View style={styles.spotInfo}>
                    <Text style={[styles.spotName, { color: tokens.colors.onSurface }]}>{spot.name}</Text>
                    <Text style={[styles.spotAddress, { color: tokens.colors.onSurfaceVariant }]}>
                      {spot.address}
                    </Text>
                  </View>
                  {isSelected && (
                    <Ionicons name="checkmark-circle" size={28} color={tokens.colors.success} />
                  )}
                </View>
                <View style={styles.spotDetails}>
                  <View style={styles.spotDetailItem}>
                    <Ionicons name="car-sport-outline" size={16} color={tokens.colors.muted} />
                    <Text style={[styles.spotDetailText, { color: tokens.colors.onSurfaceVariant }]}>
                      {t('booking.available', { count: spot.availableSpots })}
                    </Text>
                  </View>
                  <View style={styles.spotDetailItem}>
                    <Ionicons name="cash-outline" size={16} color={tokens.colors.muted} />
                    <Text style={[styles.spotDetailText, { color: tokens.colors.onSurfaceVariant }]}>
                      {t('common.currency')} {spot.pricePerHour.toLocaleString()}
                      {t('parking.perHour')}
                    </Text>
                  </View>
                </View>
              </ClayCard>
            </TouchableOpacity>
          );
        })}

        {selectedSpot && (
          <ClayCard style={styles.summaryCard}>
            <Text style={[styles.summaryTitle, { color: tokens.colors.onSurface }]}>
              {t('booking.summary')}
            </Text>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: tokens.colors.onSurfaceVariant }]}>
                {t('booking.location')}
              </Text>
              <Text style={[styles.summaryValue, { color: tokens.colors.onSurface }]}>
                {selectedSpot.name}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: tokens.colors.onSurfaceVariant }]}>
                {t('booking.durationLabel')}
              </Text>
              <Text style={[styles.summaryValue, { color: tokens.colors.onSurface }]}>
                {t('booking.hours', { count: duration })}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: tokens.colors.onSurfaceVariant }]}>
                {t('booking.ratePerHour')}
              </Text>
              <Text style={[styles.summaryValue, { color: tokens.colors.onSurface }]}>
                {t('common.currency')} {selectedSpot.pricePerHour.toLocaleString()}
              </Text>
            </View>
            <View style={[styles.summaryRow, styles.summaryTotal, { borderTopColor: tokens.colors.outlineVariant }]}>
              <Text style={[styles.summaryTotalLabel, { color: tokens.colors.onSurface }]}>
                {t('booking.total')}
              </Text>
              <Text style={[styles.summaryTotalValue, { color: tokens.colors.primaryContainer }]}>
                {t('common.currency')}{' '}
                {(selectedSpot.pricePerHour * duration).toLocaleString('id-ID')}
              </Text>
            </View>
          </ClayCard>
        )}
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: tokens.colors.surface, borderTopColor: tokens.colors.outlineVariant }]}>
        <ClayButton label={t('booking.confirm')} onPress={handleBooking} variant="accent" />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 16, fontSize: 16 },
  infoCard: { flexDirection: 'row', margin: 20, padding: 16, alignItems: 'center' },
  infoTextContainer: { marginLeft: 12, flex: 1 },
  infoTitle: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  infoSubtitle: { fontSize: 13 },
  durationSelector: { paddingHorizontal: 20, marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  durationButtons: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  durationButton: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, borderWidth: 1 },
  durationButtonText: { fontSize: 14, fontWeight: '600' },
  spotCard: { marginHorizontal: 20, marginBottom: 12, padding: 16 },
  spotHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  spotInfo: { flex: 1, marginLeft: 12 },
  spotName: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  spotAddress: { fontSize: 13 },
  spotDetails: { flexDirection: 'row' },
  spotDetailItem: { flexDirection: 'row', alignItems: 'center', marginRight: 16 },
  spotDetailText: { fontSize: 13, marginLeft: 6 },
  summaryCard: { margin: 20, padding: 20 },
  summaryTitle: { fontSize: 18, fontWeight: '700', marginBottom: 16 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  summaryLabel: { fontSize: 14 },
  summaryValue: { fontSize: 14, fontWeight: '600' },
  summaryTotal: { paddingTop: 16, borderTopWidth: 1, marginTop: 8 },
  summaryTotalLabel: { fontSize: 16, fontWeight: '700' },
  summaryTotalValue: { fontSize: 20, fontWeight: '700' },
  footer: { padding: 20, borderTopWidth: 1 },
});
