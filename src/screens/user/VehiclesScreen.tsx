/**
 * MARKIR - Vehicles Screen
 * @author Valdo Muhammad
 * Fitur: Kelola data kendaraan dengan CRUD operations
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../theme/ThemeContext';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { ClayCard } from '../../components/ui/ClayCard';
import { ClayButton } from '../../components/ui/ClayButton';
import { ClayInput } from '../../components/ui/ClayInput';

interface Vehicle {
  id: string;
  plateNumber: string;
  brand: string;
  model: string;
  year: number;
  type: 'Motor' | 'Mobil';
  color: string;
  isActive: boolean;
}

// Mock vehicle data
const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: 'V001',
    plateNumber: 'B 1234 ABC',
    brand: 'Honda',
    model: 'Beat',
    year: 2021,
    type: 'Motor',
    color: 'Hitam',
    isActive: true,
  },
  {
    id: 'V002',
    plateNumber: 'B 5678 XYZ',
    brand: 'Yamaha',
    model: 'NMAX',
    year: 2022,
    type: 'Motor',
    color: 'Putih',
    isActive: false,
  },
];

export const VehiclesScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { colors, spacing, radius, typography } = tokens;

  const [vehicles, setVehicles] = useState<Vehicle[]>(INITIAL_VEHICLES);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);

  // Form state
  const [plateNumber, setPlateNumber] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [vehicleType, setVehicleType] = useState<'Motor' | 'Mobil'>('Motor');
  const [color, setColor] = useState('');

  const openAddModal = () => {
    resetForm();
    setEditingVehicle(null);
    setIsModalVisible(true);
  };

  const openEditModal = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle);
    setPlateNumber(vehicle.plateNumber);
    setBrand(vehicle.brand);
    setModel(vehicle.model);
    setYear(vehicle.year.toString());
    setVehicleType(vehicle.type);
    setColor(vehicle.color);
    setIsModalVisible(true);
  };

  const resetForm = () => {
    setPlateNumber('');
    setBrand('');
    setModel('');
    setYear('');
    setVehicleType('Motor');
    setColor('');
  };

  const handleSave = () => {
    if (!plateNumber || !brand || !model || !year || !color) {
      Alert.alert(t('common.error'), t('vehicles.fillAllFields'));
      return;
    }

    if (editingVehicle) {
      // Update existing vehicle
      setVehicles(prev =>
        prev.map(v =>
          v.id === editingVehicle.id
            ? {
                ...v,
                plateNumber,
                brand,
                model,
                year: parseInt(year),
                type: vehicleType,
                color,
              }
            : v
        )
      );
      Alert.alert(t('common.success'), t('vehicles.updateSuccess'));
    } else {
      // Add new vehicle
      const newVehicle: Vehicle = {
        id: `V${Date.now()}`,
        plateNumber,
        brand,
        model,
        year: parseInt(year),
        type: vehicleType,
        color,
        isActive: false,
      };
      setVehicles(prev => [...prev, newVehicle]);
      Alert.alert(t('common.success'), t('vehicles.addSuccess'));
    }

    setIsModalVisible(false);
    resetForm();
  };

  const handleDelete = (vehicleId: string) => {
    Alert.alert(t('vehicles.deleteTitle'), t('vehicles.deleteConfirm'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('vehicles.delete'),
        style: 'destructive',
        onPress: () => {
          setVehicles(prev => prev.filter(v => v.id !== vehicleId));
          Alert.alert(t('common.success'), t('vehicles.deleteSuccess'));
        },
      },
    ]);
  };

  const handleSetActive = (vehicleId: string) => {
    setVehicles(prev =>
      prev.map(v => ({
        ...v,
        isActive: v.id === vehicleId,
      }))
    );
    Alert.alert(t('common.success'), t('vehicles.activeSuccess'));
  };

  const getColorDot = (vehicleColor: string) => {
    if (vehicleColor === 'Hitam') return colors.onSurface;
    if (vehicleColor === 'Putih') return colors.white;
    return colors.primaryContainer;
  };

  const renderVehicle = ({ item }: { item: Vehicle }) => (
    <ClayCard style={styles.vehicleCard}>
      <View style={styles.vehicleHeader}>
        <View style={[styles.vehicleIcon, { backgroundColor: colors.surfaceContainerLow }]}>
          <Ionicons
            name={item.type === 'Motor' ? 'bicycle' : 'car'}
            size={32}
            color={item.isActive ? colors.primaryContainer : colors.onSurfaceVariant}
          />
        </View>
        <View style={styles.vehicleInfo}>
          <Text style={[styles.plateNumber, { color: colors.onSurface }]}>{item.plateNumber}</Text>
          <Text style={[styles.vehicleModel, { color: colors.onSurfaceVariant }]}>
            {item.brand} {item.model} ({item.year})
          </Text>
          <View style={styles.vehicleMeta}>
            <View
              style={[
                styles.colorDot,
                {
                  backgroundColor: getColorDot(item.color),
                  borderColor: colors.outlineVariant,
                },
              ]}
            />
            <Text style={[styles.metaText, { color: colors.onSurfaceVariant }]}>{item.color}</Text>
            <View style={[styles.metaDivider, { backgroundColor: colors.onSurfaceVariant }]} />
            <Text style={[styles.metaText, { color: colors.onSurfaceVariant }]}>
              {item.type === 'Motor' ? t('vehicles.motor') : t('vehicles.car')}
            </Text>
          </View>
        </View>
        {item.isActive && (
          <View style={[styles.activeBadge, { backgroundColor: colors.success }]}>
            <Text style={[styles.activeBadgeText, { color: colors.white }]}>{t('vehicles.active')}</Text>
          </View>
        )}
      </View>

      <View style={[styles.vehicleActions, { borderTopColor: colors.outlineVariant }]}>
        {!item.isActive && (
          <TouchableOpacity style={styles.actionButton} onPress={() => handleSetActive(item.id)}>
            <Ionicons name="checkmark-circle-outline" size={20} color={colors.success} />
            <Text style={[styles.actionButtonText, { color: colors.success }]}>
              {t('vehicles.setActive')}
            </Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.actionButton} onPress={() => openEditModal(item)}>
          <Ionicons name="create-outline" size={20} color={colors.primaryContainer} />
          <Text style={[styles.actionButtonText, { color: colors.primaryContainer }]}>
            {t('vehicles.edit')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={() => handleDelete(item.id)}>
          <Ionicons name="trash-outline" size={20} color={colors.error} />
          <Text style={[styles.actionButtonText, { color: colors.error }]}>{t('vehicles.delete')}</Text>
        </TouchableOpacity>
      </View>
    </ClayCard>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title={t('vehicles.title')}
        onBack={() => navigation.goBack()}
        showMascot
        right={
          <TouchableOpacity onPress={openAddModal} style={styles.addButton}>
            <Ionicons name="add-circle" size={28} color={colors.primaryContainer} />
          </TouchableOpacity>
        }
      />

      <FlatList
        data={vehicles}
        renderItem={renderVehicle}
        keyExtractor={item => item.id}
        contentContainerStyle={[styles.listContainer, { padding: spacing.screenPadding }]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="car-sport-outline" size={64} color={colors.onSurfaceVariant} />
            <Text style={[styles.emptyTitle, { color: colors.onSurface }]}>{t('vehicles.emptyTitle')}</Text>
            <Text style={[styles.emptyText, { color: colors.onSurfaceVariant }]}>
              {t('vehicles.emptyText')}
            </Text>
            <ClayButton label={t('vehicles.addVehicle')} onPress={openAddModal} style={styles.emptyButton} />
          </View>
        }
      />

      {/* Add/Edit Vehicle Modal */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContainer,
              {
                backgroundColor: colors.surface,
                borderTopLeftRadius: radius.xl,
                borderTopRightRadius: radius.xl,
              },
            ]}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.onSurface, fontSize: typography.title.fontSize }]}>
                {editingVehicle ? t('vehicles.editVehicle') : t('vehicles.addVehicle')}
              </Text>
              <TouchableOpacity onPress={() => setIsModalVisible(false)}>
                <Ionicons name="close" size={24} color={colors.onSurface} />
              </TouchableOpacity>
            </View>

            <View style={styles.formContainer}>
              <Text style={[styles.inputLabel, { color: colors.onSurface }]}>
                {t('vehicles.plateNumber')} *
              </Text>
              <ClayInput
                placeholder={t('vehicles.platePlaceholder')}
                value={plateNumber}
                onChangeText={setPlateNumber}
                autoCapitalize="characters"
              />

              <View style={styles.typeSelector}>
                <TouchableOpacity
                  style={[
                    styles.typeButton,
                    {
                      backgroundColor: vehicleType === 'Motor' ? colors.primaryContainer : colors.surfaceContainerLow,
                      borderRadius: radius.lg,
                    },
                  ]}
                  onPress={() => setVehicleType('Motor')}
                >
                  <Ionicons
                    name="bicycle"
                    size={24}
                    color={vehicleType === 'Motor' ? colors.white : colors.onSurfaceVariant}
                  />
                  <Text
                    style={[
                      styles.typeButtonText,
                      {
                        color: vehicleType === 'Motor' ? colors.white : colors.onSurfaceVariant,
                      },
                    ]}
                  >
                    {t('vehicles.motor')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.typeButton,
                    {
                      backgroundColor: vehicleType === 'Mobil' ? colors.primaryContainer : colors.surfaceContainerLow,
                      borderRadius: radius.lg,
                    },
                  ]}
                  onPress={() => setVehicleType('Mobil')}
                >
                  <Ionicons
                    name="car"
                    size={24}
                    color={vehicleType === 'Mobil' ? colors.white : colors.onSurfaceVariant}
                  />
                  <Text
                    style={[
                      styles.typeButtonText,
                      {
                        color: vehicleType === 'Mobil' ? colors.white : colors.onSurfaceVariant,
                      },
                    ]}
                  >
                    {t('vehicles.car')}
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={[styles.inputLabel, { color: colors.onSurface }]}>{t('vehicles.brand')} *</Text>
              <ClayInput
                placeholder={t('vehicles.brandPlaceholder')}
                value={brand}
                onChangeText={setBrand}
              />

              <Text style={[styles.inputLabel, { color: colors.onSurface }]}>{t('vehicles.model')} *</Text>
              <ClayInput
                placeholder={t('vehicles.modelPlaceholder')}
                value={model}
                onChangeText={setModel}
              />

              <View style={styles.rowInputs}>
                <View style={styles.halfInput}>
                  <Text style={[styles.inputLabel, { color: colors.onSurface }]}>{t('vehicles.year')} *</Text>
                  <ClayInput
                    placeholder={t('vehicles.yearPlaceholder')}
                    value={year}
                    onChangeText={setYear}
                    keyboardType="numeric"
                    maxLength={4}
                  />
                </View>
                <View style={styles.halfInput}>
                  <Text style={[styles.inputLabel, { color: colors.onSurface }]}>{t('vehicles.color')} *</Text>
                  <ClayInput
                    placeholder={t('vehicles.colorPlaceholder')}
                    value={color}
                    onChangeText={setColor}
                  />
                </View>
              </View>
            </View>

            <View style={styles.modalActions}>
              <ClayButton
                label={t('common.cancel')}
                variant="outline"
                onPress={() => setIsModalVisible(false)}
                style={styles.modalButton}
              />
              <ClayButton
                label={t('vehicles.save')}
                onPress={handleSave}
                style={styles.modalButton}
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  addButton: {
    padding: 4,
  },
  listContainer: {
    paddingBottom: 24,
  },
  vehicleCard: {
    padding: 16,
    marginBottom: 16,
  },
  vehicleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  vehicleIcon: {
    width: 60,
    height: 60,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  vehicleInfo: {
    flex: 1,
  },
  plateNumber: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'monospace',
  },
  vehicleModel: {
    fontSize: 14,
    marginBottom: 6,
  },
  vehicleMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 6,
    borderWidth: 1,
  },
  metaText: {
    fontSize: 12,
  },
  metaDivider: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginHorizontal: 8,
  },
  activeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  activeBadgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  vehicleActions: {
    flexDirection: 'row',
    paddingTop: 12,
    borderTopWidth: 1,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 24,
  },
  emptyButton: {
    minWidth: 200,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    padding: 24,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontWeight: '700',
  },
  formContainer: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  typeSelector: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
  },
  typeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  typeButtonText: {
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 8,
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 8,
  },
  halfInput: {
    flex: 1,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 8,
  },
  modalButton: {
    flex: 1,
    height: 52,
  },
});
