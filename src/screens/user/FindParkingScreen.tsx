/**
 * MARKIR - Find Parking Screen (REAL LOCATION)
 * @author Valdo Muhammad
 * Fitur: Mencari lokasi parkir terdekat dengan GPS real-time
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  Alert,
  ActivityIndicator,
  Linking,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import * as Location from 'expo-location';
import { useTheme } from '../../theme/ThemeContext';
import { ClayCard } from '../../components/ui/ClayCard';
import { ClayButton } from '../../components/ui/ClayButton';

interface ParkingLocation {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  availableSpots: number;
  totalSpots: number;
  pricePerHour: number;
  distance?: number;
  facilities: string[];
  openHours: string;
}

/**
 * Maximum distance a parking location can be from the user and still show
 * up in results. Without this, "Cari Parkir" listed every mock location
 * regardless of distance — including ones hundreds of km away — which is
 * useless (and confusing) for a real-time "find nearby parking" feature.
 */
const MAX_RADIUS_KM = 15;

// Mock parking locations (ganti dengan data real dari backend)
const MOCK_PARKING_LOCATIONS: ParkingLocation[] = [
  {
    id: 'P001',
    name: 'Parkiran Mall Central Park',
    address: 'Jl. Central Park No. 1, Jakarta Barat',
    latitude: -6.175110,
    longitude: 106.790443,
    availableSpots: 45,
    totalSpots: 200,
    pricePerHour: 5000,
    facilities: ['CCTV', '24 Jam', 'Covered', 'Security'],
    openHours: '24 Jam',
  },
  {
    id: 'P002',
    name: 'Kampus UIGM Parkir Utama',
    address: 'Universitas Indo Global Mandiri, Palembang',
    latitude: -2.990934,
    longitude: 104.756554,
    availableSpots: 120,
    totalSpots: 300,
    pricePerHour: 2000,
    facilities: ['CCTV', 'Outdoor', 'Security'],
    openHours: '06:00 - 22:00',
  },
  {
    id: 'P003',
    name: 'Stasiun Kereta Api - Parkir A',
    address: 'Jl. Stasiun No. 1, Jakarta Pusat',
    latitude: -6.214800,
    longitude: 106.845600,
    availableSpots: 30,
    totalSpots: 150,
    pricePerHour: 3000,
    facilities: ['CCTV', 'Covered', '24 Jam'],
    openHours: '24 Jam',
  },
  {
    id: 'P004',
    name: 'Bandara Soekarno-Hatta Terminal 2',
    address: 'Bandara Soekarno-Hatta, Tangerang',
    latitude: -6.125660,
    longitude: 106.655800,
    availableSpots: 200,
    totalSpots: 500,
    pricePerHour: 8000,
    facilities: ['CCTV', 'Covered', '24 Jam', 'Valet'],
    openHours: '24 Jam',
  },
  {
    id: 'P005',
    name: 'Plaza Senayan Basement',
    address: 'Jl. Asia Afrika, Jakarta Selatan',
    latitude: -6.225000,
    longitude: 106.799700,
    availableSpots: 80,
    totalSpots: 400,
    pricePerHour: 6000,
    facilities: ['CCTV', 'Covered', 'Lift', 'Security'],
    openHours: '09:00 - 22:00',
  },
];

export const FindParkingScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { tokens, isDark } = useTheme();
  const [userLocation, setUserLocation] = useState<Location.LocationObject | null>(null);
  const [parkingLocations, setParkingLocations] = useState<ParkingLocation[]>([]);
  const [isLoadingLocation, setIsLoadingLocation] = useState(true);
  const [locationPermission, setLocationPermission] = useState<boolean | null>(null);

  useEffect(() => {
    requestLocationPermission();
  }, []);

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setLocationPermission(status === 'granted');

      if (status === 'granted') {
        getUserLocation();
      } else {
        setIsLoadingLocation(false);
        Alert.alert(t('parking.permissionTitle'), t('parking.permissionMessage'), [
          { text: t('common.cancel'), style: 'cancel' },
          { text: t('nfc.openSettings'), onPress: () => Linking.openSettings() },
        ]);
      }
    } catch (error) {
      console.error('Location Permission Error:', error);
      setIsLoadingLocation(false);
      setLocationPermission(false);
    }
  };

  const getUserLocation = async () => {
    try {
      setIsLoadingLocation(true);
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      setUserLocation(location);
      calculateDistances(location);
    } catch (error) {
      console.error('Get Location Error:', error);
      Alert.alert(t('common.error'), t('parking.locationError'));
    } finally {
      setIsLoadingLocation(false);
    }
  };

  const calculateDistances = (userLoc: Location.LocationObject) => {
    const locationsWithDistance = MOCK_PARKING_LOCATIONS.map(parking => {
      const distance = calculateDistance(
        userLoc.coords.latitude,
        userLoc.coords.longitude,
        parking.latitude,
        parking.longitude
      );
      return { ...parking, distance };
    })
      // Radius filter: only show parking within MAX_RADIUS_KM. Previously
      // every mock location was returned regardless of distance, which
      // could surface spots hundreds of km away as "nearby" results.
      .filter((parking) => (parking.distance ?? Infinity) <= MAX_RADIUS_KM);

    // Sort by distance (nearest first)
    locationsWithDistance.sort((a, b) => (a.distance || 0) - (b.distance || 0));
    setParkingLocations(locationsWithDistance);
  };

  // Haversine formula untuk menghitung jarak antara 2 koordinat GPS
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Radius bumi dalam km
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const toRad = (value: number): number => {
    return (value * Math.PI) / 180;
  };

  const openDirections = (parking: ParkingLocation) => {
    const scheme = Platform.select({
      ios: 'maps:',
      android: 'geo:',
      default: 'https://www.google.com/maps',
    });
    
    const url = Platform.select({
      ios: `${scheme}?daddr=${parking.latitude},${parking.longitude}`,
      android: `${scheme}${parking.latitude},${parking.longitude}?q=${parking.latitude},${parking.longitude}(${parking.name})`,
      default: `${scheme}?q=${parking.latitude},${parking.longitude}`,
    });

    Linking.openURL(url as string).catch(() => {
      Alert.alert(t('common.error'), t('parking.mapsError'));
    });
  };

  const getAvailabilityColor = (available: number, total: number): string => {
    const percentage = (available / total) * 100;
    if (percentage > 50) return tokens.colors.success;
    if (percentage > 20) return tokens.colors.warning;
    return tokens.colors.error;
  };

  if (isLoadingLocation) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: tokens.colors.background }]}>
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={tokens.colors.surface} />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={tokens.colors.primaryContainer} />
          <Text style={[styles.loadingText, { color: tokens.colors.onSurface }]}>
            {t('parking.searching')}
          </Text>
          <Text style={[styles.loadingSubtext, { color: tokens.colors.onSurfaceVariant }]}>
            {t('parking.gpsHint')}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!locationPermission) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: tokens.colors.background }]}>
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={tokens.colors.surface} />
        <View style={[styles.header, { backgroundColor: tokens.colors.surface, borderBottomColor: tokens.colors.outlineVariant }]}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={tokens.colors.onSurface} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: tokens.colors.onSurface }]}>{t('parking.title')}</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.errorContainer}>
          <Ionicons name="location-outline" size={80} color={tokens.colors.muted} />
          <Text style={[styles.errorTitle, { color: tokens.colors.onSurface }]}>
            {t('parking.permissionTitle')}
          </Text>
          <Text style={[styles.errorText, { color: tokens.colors.onSurfaceVariant }]}>
            {t('parking.permissionDenied')}
          </Text>
          <ClayButton label={t('parking.grantPermission')} onPress={requestLocationPermission} variant="primary" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: tokens.colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={tokens.colors.surface} />

      <View style={[styles.header, { backgroundColor: tokens.colors.surface, borderBottomColor: tokens.colors.outlineVariant }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={tokens.colors.onSurface} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: tokens.colors.onSurface }]}>{t('parking.title')}</Text>
        <TouchableOpacity onPress={getUserLocation} style={styles.refreshButton}>
          <Ionicons name="refresh" size={24} color={tokens.colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {userLocation && (
          <ClayCard style={[styles.locationCard, { backgroundColor: tokens.colors.primaryContainer }]}>
            <Ionicons name="location" size={24} color={tokens.colors.onPrimary} />
            <View style={styles.locationInfo}>
              <Text style={[styles.locationTitle, { color: tokens.colors.onPrimaryContainer }]}>
                {t('parking.currentLocation')}
              </Text>
              <Text style={[styles.locationCoords, { color: tokens.colors.onPrimaryContainer }]}>
                {userLocation.coords.latitude.toFixed(6)}, {userLocation.coords.longitude.toFixed(6)}
              </Text>
            </View>
          </ClayCard>
        )}

        <View
          style={[
            styles.infoBanner,
            {
              backgroundColor: tokens.colors.surfaceContainerLow,
              borderLeftColor: tokens.colors.marineBlue,
            },
          ]}
        >
          <Ionicons name="information-circle" size={20} color={tokens.colors.marineBlue} />
          <Text style={[styles.infoBannerText, { color: tokens.colors.onSurface }]}>
            {parkingLocations.length > 0
              ? t('parking.showingCount', { count: parkingLocations.length })
              : t('parking.radiusHint', { radius: MAX_RADIUS_KM })}
          </Text>
        </View>

        {parkingLocations.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="car-outline" size={64} color={tokens.colors.muted} />
            <Text style={[styles.emptyStateTitle, { color: tokens.colors.onSurface }]}>
              {t('parking.noneNearby')}
            </Text>
            <Text style={[styles.emptyStateText, { color: tokens.colors.onSurfaceVariant }]}>
              {t('parking.noneNearbyHint', { radius: MAX_RADIUS_KM })}
            </Text>
          </View>
        )}

        {parkingLocations.map((parking) => (
          <ClayCard key={parking.id} style={styles.parkingCard}>
            <View style={styles.parkingHeader}>
              <View style={styles.parkingTitleRow}>
                <Ionicons name="car-sport" size={24} color={tokens.colors.accentOrange} />
                <Text style={[styles.parkingName, { color: tokens.colors.onSurface }]}>{parking.name}</Text>
              </View>
              {parking.distance !== undefined && (
                <View style={[styles.distanceBadge, { backgroundColor: tokens.colors.marineBlue }]}>
                  <Ionicons name="navigate" size={14} color={tokens.colors.white} />
                  <Text style={[styles.distanceText, { color: tokens.colors.white }]}>
                    {parking.distance.toFixed(1)} km
                  </Text>
                </View>
              )}
            </View>

            <Text style={[styles.parkingAddress, { color: tokens.colors.onSurfaceVariant }]}>
              {parking.address}
            </Text>

            <View style={styles.availabilityContainer}>
              <View style={[styles.availabilityBar, { backgroundColor: tokens.colors.surfaceContainer }]}>
                <View
                  style={[
                    styles.availabilityFill,
                    {
                      width: `${(parking.availableSpots / parking.totalSpots) * 100}%`,
                      backgroundColor: getAvailabilityColor(parking.availableSpots, parking.totalSpots),
                    },
                  ]}
                />
              </View>
              <Text style={[styles.availabilityText, { color: tokens.colors.onSurfaceVariant }]}>
                {t('parking.available', {
                  available: parking.availableSpots,
                  total: parking.totalSpots,
                })}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <Ionicons name="cash-outline" size={16} color={tokens.colors.muted} />
                <Text style={[styles.infoItemText, { color: tokens.colors.onSurfaceVariant }]}>
                  {t('common.currency')} {parking.pricePerHour.toLocaleString()}
                  {t('parking.perHour')}
                </Text>
              </View>
              <View style={styles.infoItem}>
                <Ionicons name="time-outline" size={16} color={tokens.colors.muted} />
                <Text style={[styles.infoItemText, { color: tokens.colors.onSurfaceVariant }]}>
                  {parking.openHours}
                </Text>
              </View>
            </View>

            <View style={styles.facilitiesRow}>
              {parking.facilities.map((facility, index) => (
                <View
                  key={index}
                  style={[styles.facilityBadge, { backgroundColor: tokens.colors.surfaceContainer }]}
                >
                  <Text style={[styles.facilityText, { color: tokens.colors.onSurface }]}>{facility}</Text>
                </View>
              ))}
            </View>

            <View style={styles.actionRow}>
              <ClayButton
                label={t('parking.route')}
                onPress={() => openDirections(parking)}
                variant="primary"
                style={styles.directionsButton}
              />
              {/*
                Booking has no real backend yet (no `bookings` table, no
                persistence, no wallet integration). Hidden in production so
                the app doesn't advertise a non-functional feature; kept
                visible in dev so it stays on our radar until it's built.
              */}
              {__DEV__ && (
                <TouchableOpacity
                  style={[
                    styles.bookButton,
                    { borderColor: tokens.colors.primaryContainer, backgroundColor: tokens.colors.surfaceContainerLow },
                  ]}
                  onPress={() =>
                    navigation.navigate('Booking', { parkingId: parking.id, parkingName: parking.name })
                  }
                >
                  <Ionicons name="calendar-outline" size={20} color={tokens.colors.primaryContainer} />
                  <Text style={[styles.bookButtonText, { color: tokens.colors.primaryContainer }]}>
                    {t('parking.booking')}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </ClayCard>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: { marginTop: 16, fontSize: 18, fontWeight: '600' },
  loadingSubtext: { marginTop: 8, fontSize: 14 },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    gap: 16,
  },
  errorTitle: { fontSize: 20, fontWeight: '700', marginTop: 16, marginBottom: 12 },
  errorText: { fontSize: 15, textAlign: 'center', lineHeight: 22, marginBottom: 24 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backButton: { padding: 8 },
  headerTitle: { fontSize: 18, fontWeight: '700' },
  refreshButton: { padding: 8 },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 20,
    padding: 16,
  },
  locationInfo: { marginLeft: 12, flex: 1 },
  locationTitle: { fontSize: 14, marginBottom: 4 },
  locationCoords: { fontSize: 12, fontFamily: 'monospace' },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
  },
  infoBannerText: { marginLeft: 12, fontSize: 13, flex: 1 },
  emptyState: { alignItems: 'center', paddingVertical: 48, paddingHorizontal: 32 },
  emptyStateTitle: { fontSize: 16, fontWeight: '700', marginTop: 16, marginBottom: 8 },
  emptyStateText: { fontSize: 13, textAlign: 'center', lineHeight: 20 },
  parkingCard: { marginHorizontal: 20, marginBottom: 16, padding: 16 },
  parkingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  parkingTitleRow: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  parkingName: { fontSize: 16, fontWeight: '700', marginLeft: 12, flex: 1 },
  distanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  distanceText: { fontSize: 12, fontWeight: '600', marginLeft: 4 },
  parkingAddress: { fontSize: 13, marginBottom: 12, lineHeight: 18 },
  availabilityContainer: { marginBottom: 12 },
  availabilityBar: { height: 8, borderRadius: 4, overflow: 'hidden', marginBottom: 6 },
  availabilityFill: { height: '100%', borderRadius: 4 },
  availabilityText: { fontSize: 12, fontWeight: '500' },
  infoRow: { flexDirection: 'row', marginBottom: 12 },
  infoItem: { flexDirection: 'row', alignItems: 'center', marginRight: 20 },
  infoItemText: { fontSize: 13, marginLeft: 6 },
  facilitiesRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 16 },
  facilityBadge: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, marginRight: 8, marginBottom: 8 },
  facilityText: { fontSize: 11, fontWeight: '500' },
  actionRow: { flexDirection: 'row', gap: 8 },
  directionsButton: { flex: 1, height: 48 },
  bookButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  bookButtonText: { fontSize: 15, fontWeight: '600', marginLeft: 8 },
});
