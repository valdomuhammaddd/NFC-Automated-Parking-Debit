/**
 * MARKIR - Kendaraan Saya Screen
 * Vehicle Management with CRUD
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Vehicle } from '../../types/vehicle';
import { useTheme } from '../../theme/ThemeContext';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { ClayCard } from '../../components/ui/ClayCard';
import { ClayButton } from '../../components/ui/ClayButton';
import { useHaptics } from '../../hooks/useHaptics';

export const KendaraanSayaScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { triggerImpact } = useHaptics();
  const { colors, spacing, typography, shadows, radius } = tokens;

  const [vehicles, setVehicles] = useState<Vehicle[]>([
    {
      id: '1',
      plateNumber: 'B 1234 XYZ',
      type: 'Motor',
      nfcTagId: 'NFC001',
      brand: 'Yamaha',
      model: 'NMAX',
      color: 'Hitam',
    },
    {
      id: '2',
      plateNumber: 'B 5678 ABC',
      type: 'Mobil',
      nfcTagId: 'NFC002',
      brand: 'Toyota',
      model: 'Avanza',
      color: 'Silver',
    },
    {
      id: '3',
      plateNumber: 'B 9012 DEF',
      type: 'Motor',
      nfcTagId: 'NFC003',
      brand: 'Honda',
      model: 'Beat',
      color: 'Merah',
    },
  ]);

  const handleAddVehicle = () => {
    void triggerImpact();
    navigation.navigate('Vehicles');
  };

  const handleEditVehicle = (vehicle: Vehicle) => {
    void triggerImpact();
    Alert.alert(t('vehicles.editVehicle'), `${t('vehicles.edit')} ${vehicle.plateNumber}`, [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('vehicles.edit'), onPress: () => navigation.navigate('Vehicles') },
    ]);
  };

  const handleDeleteVehicle = (vehicleId: string) => {
    void triggerImpact();
    Alert.alert(t('vehicles.deleteTitle'), t('vehicles.deleteConfirm'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('vehicles.delete'),
        style: 'destructive',
        onPress: () => {
          setVehicles((prev) => prev.filter((v) => v.id !== vehicleId));
          Alert.alert(t('common.success'), t('vehicles.deleteSuccess'));
        },
      },
    ]);
  };

  const renderVehicleItem = ({ item }: { item: Vehicle }) => {
    const isMotor = item.type === 'Motor';

    return (
      <TouchableOpacity
        onPress={() => handleEditVehicle(item)}
        onLongPress={() => handleDeleteVehicle(item.id)}
        activeOpacity={0.7}
      >
        <ClayCard style={styles.vehicleCard}>
          <View style={styles.vehicleRow}>
            <View
              style={[
                styles.vehicleIcon,
                {
                  backgroundColor: isMotor ? colors.primaryContainer : colors.accentOrange,
                  borderRadius: radius.full,
                },
              ]}
            >
              <Ionicons name={isMotor ? 'bicycle' : 'car'} size={32} color={colors.white} />
            </View>

            <View style={styles.vehicleInfo}>
              <Text style={[styles.plateNumber, { color: colors.onSurface }]}>{item.plateNumber}</Text>
              <View style={styles.vehicleDetails}>
                <View style={styles.detailRow}>
                  <Ionicons name="pricetag" size={14} color={colors.onSurfaceVariant} />
                  <Text style={[styles.detailText, { color: colors.onSurfaceVariant }]}>{item.type}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="construct" size={14} color={colors.onSurfaceVariant} />
                  <Text style={[styles.detailText, { color: colors.onSurfaceVariant }]}>
                    {item.brand} {item.model}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="color-palette" size={14} color={colors.onSurfaceVariant} />
                  <Text style={[styles.detailText, { color: colors.onSurfaceVariant }]}>{item.color}</Text>
                </View>
              </View>
              <View
                style={[
                  styles.nfcBadge,
                  {
                    backgroundColor: `${colors.primaryContainer}1A`,
                    borderRadius: radius.lg,
                  },
                ]}
              >
                <Ionicons name="wifi" size={12} color={colors.primaryContainer} />
                <Text style={[styles.nfcText, { color: colors.primaryContainer }]}>
                  {t('vehicles.nfc')}: {item.nfcTagId}
                </Text>
              </View>
            </View>

            <TouchableOpacity style={styles.moreButton} onPress={() => handleEditVehicle(item)}>
              <Ionicons name="ellipsis-vertical" size={20} color={colors.onSurfaceVariant} />
            </TouchableOpacity>
          </View>
        </ClayCard>
      </TouchableOpacity>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="car-outline" size={80} color={colors.muted} />
      <Text style={[styles.emptyTitle, { color: colors.onSurface, fontSize: typography.title.fontSize }]}>
        {t('vehicles.emptyTitle')}
      </Text>
      <Text style={[styles.emptyText, { color: colors.onSurfaceVariant }]}>
        {t('vehicles.emptyText')}
      </Text>
      <ClayButton label={t('vehicles.addVehicle')} onPress={handleAddVehicle} variant="primary" />
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.surface }]} edges={['top']}>
      <ScreenHeader
        title={t('vehicles.title')}
        onBack={() => navigation.goBack()}
      />

      <View style={[styles.countSection, { backgroundColor: colors.surfaceContainerLow }]}>
        <Text style={[styles.countText, { color: colors.onSurfaceVariant }]}>
          {t('vehicles.registeredCount', { count: vehicles.length })}
        </Text>
      </View>

      <FlatList
        data={vehicles}
        renderItem={renderVehicleItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.listContent, { padding: spacing.screenPadding, paddingBottom: 100 }]}
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
      />

      <TouchableOpacity
        style={[
          styles.fab,
          shadows.fab,
          {
            backgroundColor: colors.primaryContainer,
            borderRadius: radius.full,
          },
        ]}
        onPress={handleAddVehicle}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={28} color={colors.white} />
      </TouchableOpacity>

      <View style={[styles.helperBox, { backgroundColor: colors.surfaceContainerLow }]}>
        <Ionicons name="information-circle" size={16} color={colors.primaryContainer} />
        <Text style={[styles.helperText, { color: colors.onSurfaceVariant }]}>
          {t('vehicles.longPressHint')}
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  countSection: { paddingHorizontal: 20, paddingVertical: 12 },
  countText: { fontSize: 14, fontWeight: '600' },
  listContent: {},
  vehicleCard: { marginBottom: 16, padding: 16 },
  vehicleRow: { flexDirection: 'row', alignItems: 'flex-start' },
  vehicleIcon: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  vehicleInfo: { flex: 1 },
  plateNumber: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  vehicleDetails: { marginBottom: 8 },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  detailText: { fontSize: 13, marginLeft: 6 },
  nfcBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  nfcText: { fontSize: 11, fontWeight: '600', marginLeft: 4 },
  moreButton: { padding: 8 },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 80, gap: 12 },
  emptyTitle: { fontWeight: '700', marginTop: 16 },
  emptyText: { fontSize: 14, textAlign: 'center', marginBottom: 12, paddingHorizontal: 40 },
  fab: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    width: 64,
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
  },
  helperBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  helperText: { fontSize: 12, marginLeft: 6 },
});
