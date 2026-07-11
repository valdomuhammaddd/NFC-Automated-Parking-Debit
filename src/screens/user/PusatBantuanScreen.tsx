/**
 * MARKIR - Pusat Bantuan Screen
 * Help Center with FAQ Accordion
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../theme/ThemeContext';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { ClayInput } from '../../components/ui/ClayInput';
import { ClayCard } from '../../components/ui/ClayCard';
import { ClayButton } from '../../components/ui/ClayButton';
import { useHaptics } from '../../hooks/useHaptics';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    id: '0',
    question: '📘 Tata Cara Penggunaan Aplikasi MARKIR',
    answer: `Panduan lengkap menggunakan MARKIR E-Parking:

🔹 LANGKAH 1: Persiapan Akun & Saldo
Lakukan Login/Registrasi. Siapkan saldo dengan Top Up melalui menu Dompet (E-Wallet). Pastikan saldo mencukupi untuk transaksi parkir Anda.

🔹 LANGKAH 2: Daftar Kendaraan
Masuk ke menu Kendaraan Saya. Daftarkan Plat Nomor Anda dan inisiasi permintaan Tag NFC baru melalui aplikasi.

🔹 LANGKAH 3: Aktivasi NFC Fisik
Kunjungi Petugas/Pos MARKIR terdekat untuk men-'tap' Tag NFC fisik pada kendaraan Anda. Status NFC Anda di aplikasi akan berubah menjadi 'Terikat'.

🔹 LANGKAH 4: Transaksi (Tap & Done)
Ketika Anda parkir, Petugas akan men-'tap' Tag NFC Anda. Saldo akan dipotong otomatis secara real-time. Tidak perlu membuka aplikasi!

🔹 LANGKAH 5: Verifikasi
Cek notifikasi dan menu Riwayat Transaksi untuk memastikan pembayaran tercatat Lunas. Anda juga akan menerima bukti transaksi digital.

✨ Dengan sistem "Tap and Done", parkir menjadi lebih cepat dan efisien!`,
  },
  {
    id: '1',
    question: 'Bagaimana cara menggunakan NFC untuk parkir?',
    answer: 'Pastikan Tag NFC Anda sudah terikat dengan kendaraan melalui Pos MARKIR. Ketika parkir, Petugas akan men-tap Tag NFC pada kendaraan Anda. Sistem akan otomatis memotong saldo dan mencatat transaksi. Anda akan menerima notifikasi konfirmasi pembayaran.',
  },
  {
    id: '1b',
    question: '⚠️ Jenis Tag NFC apa yang didukung MARKIR?',
    answer:
      "MARKIR secara eksklusif hanya mendukung Tag NFC Pasif dengan standar ISO/IEC 14443 Type A (seperti cip NTAG213, NTAG215, atau NTAG216). Sistem tidak dapat membaca Kartu RFID 125kHz (kartu akses gedung konvensional) atau kartu E-Money perbankan yang dienkripsi.\n\nSaat mendaftarkan kendaraan, pastikan Petugas menggunakan Tag NFC yang sesuai standar ini — tag lain tidak akan dapat ditulis atau dibaca oleh sistem MARKIR.",
  },
  {
    id: '2',
    question: 'Apa itu Membership Premium dan apa keuntungannya?',
    answer: 'Membership Premium memberikan diskon 50% untuk semua transaksi parkir, layanan pelanggan prioritas, parkir gratis di area tertentu, dan laporan transaksi bulanan. Biaya hanya Rp 299.000/tahun. Hemat hingga 60% dari biaya parkir reguler!',
  },
  {
    id: '3',
    question: 'Bagaimana cara top-up saldo wallet?',
    answer: 'Buka menu Account → Wallet, pilih nominal top-up, lalu pilih metode pembayaran (Transfer Bank, E-Wallet, atau Kartu Kredit/Debit). Saldo akan terisi dalam 1-5 menit. Minimum top-up Rp 50.000.',
  },
  {
    id: '4',
    question: 'Apakah saya bisa mendaftarkan lebih dari 1 kendaraan?',
    answer: 'Ya! Anda bisa mendaftarkan hingga 5 kendaraan (motor atau mobil) dalam 1 akun. Buka menu Account → Kendaraan Saya, lalu tap tombol + untuk menambahkan kendaraan baru. Setiap kendaraan memerlukan Tag NFC unik.',
  },
  {
    id: '5',
    question: 'Bagaimana cara mendapatkan Tag NFC fisik?',
    answer: 'Setelah mendaftarkan kendaraan di aplikasi, kunjungi Pos MARKIR terdekat dengan membawa STNK kendaraan. Petugas akan memberikan Tag NFC dan mengaktifkannya. Tag NFC gratis untuk pengguna baru!',
  },
  {
    id: '6',
    question: 'Apakah data pribadi saya aman?',
    answer: 'Keamanan data Anda adalah prioritas kami. Semua data dienkripsi menggunakan standar industri (AES-256) dan disimpan di server aman. Kami tidak membagikan data pribadi Anda kepada pihak ketiga.',
  },
  {
    id: '7',
    question: 'Bagaimana cara menghubungi customer service?',
    answer: 'Anda bisa menghubungi kami melalui WhatsApp di nomor +62 812-3456-7890 atau email support@markir.com. Tim kami siap membantu Senin-Jumat pukul 08.00-17.00 WIB.',
  },
];

export const PusatBantuanScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { triggerImpact } = useHaptics();
  const { colors, spacing, typography } = tokens;

  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleToggleExpand = (id: string) => {
    void triggerImpact();
    setExpandedId(expandedId === id ? null : id);
  };

  const handleContactUs = () => {
    void triggerImpact();
    Alert.alert(t('helpCenter.contactUs'), t('helpCenter.contactMethodPrompt'), [
      {
        text: t('helpCenter.whatsapp'),
        onPress: () => {
          Linking.openURL('https://wa.me/6281234567890').catch(() =>
            Alert.alert(t('common.error'), t('helpCenter.openWhatsAppError'))
          );
        },
      },
      {
        text: t('helpCenter.email'),
        onPress: () => {
          Linking.openURL('mailto:support@markir.com').catch(() =>
            Alert.alert(t('common.error'), t('helpCenter.openEmailError'))
          );
        },
      },
      { text: t('common.cancel'), style: 'cancel' },
    ]);
  };

  const filteredFAQ = FAQ_DATA.filter(
    (item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.surface }]} edges={['top']}>
      <ScreenHeader
        title={t('helpCenter.title')}
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.searchSection, { backgroundColor: colors.surfaceContainerLow, padding: spacing.screenPadding }]}>
          <ClayInput
            icon="search"
            placeholder={t('helpCenter.searchPlaceholder')}
            value={searchQuery}
            onChangeText={setSearchQuery}
            rightIcon={searchQuery.length > 0 ? 'close-circle' : undefined}
            onRightIconPress={() => setSearchQuery('')}
            style={{ marginBottom: 0 }}
          />
        </View>

        <View style={[styles.faqSection, { paddingHorizontal: spacing.screenPadding }]}>
          <Text style={[styles.sectionTitle, { color: colors.onSurface, fontSize: typography.title.fontSize }]}>
            {t('helpCenter.faqTitle')}
          </Text>

          {filteredFAQ.length === 0 ? (
            <View style={styles.noResults}>
              <Ionicons name="search-outline" size={60} color={colors.muted} />
              <Text style={[styles.noResultsText, { color: colors.onSurfaceVariant }]}>
                {t('helpCenter.noResults', { query: searchQuery })}
              </Text>
            </View>
          ) : (
            filteredFAQ.map((item, index) => {
              const isExpanded = expandedId === item.id;
              const isGuideItem = item.id === '0';

              return (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => handleToggleExpand(item.id)}
                  activeOpacity={0.7}
                >
                  <ClayCard
                    style={[
                      styles.faqItem,
                      index === 0 && styles.firstFaqItem,
                      index === filteredFAQ.length - 1 && styles.lastFaqItem,
                      isExpanded && { backgroundColor: `${colors.primaryContainer}05` },
                      isGuideItem && {
                        backgroundColor: `${colors.primaryContainer}14`,
                        borderColor: colors.primaryContainer,
                        borderWidth: 2,
                      },
                    ]}
                    elevated={false}
                  >
                    <View style={styles.faqHeader}>
                      <Text
                        style={[
                          styles.faqQuestion,
                          { color: colors.onSurface },
                          isGuideItem && { color: colors.primaryContainer, fontWeight: '700', fontSize: 16 },
                        ]}
                      >
                        {item.question}
                      </Text>
                      <Ionicons
                        name={isExpanded ? 'chevron-up' : 'chevron-down'}
                        size={20}
                        color={isGuideItem ? colors.primaryContainer : isExpanded ? colors.primaryContainer : colors.onSurfaceVariant}
                      />
                    </View>
                    {isExpanded && (
                      <View style={[styles.faqAnswerContainer, { borderTopColor: colors.outlineVariant }]}>
                        <Text
                          style={[
                            styles.faqAnswer,
                            { color: colors.onSurfaceVariant },
                            isGuideItem && { color: colors.onSurface, fontWeight: '500', lineHeight: 24 },
                          ]}
                        >
                          {item.answer}
                        </Text>
                      </View>
                    )}
                  </ClayCard>
                </TouchableOpacity>
              );
            })
          )}
        </View>

        <ClayCard style={[styles.contactSection, { marginHorizontal: spacing.screenPadding, padding: spacing.screenPadding }]}>
          <View style={styles.contactHeader}>
            <Ionicons name="help-circle" size={24} color={colors.primaryContainer} />
            <Text style={[styles.contactTitle, { color: colors.onSurface, fontSize: typography.title.fontSize }]}>
              {t('helpCenter.stillNeedHelp')}
            </Text>
          </View>
          <Text style={[styles.contactDescription, { color: colors.onSurfaceVariant }]}>
            {t('helpCenter.contactDescription')}
          </Text>
          <ClayButton label={t('helpCenter.contactUs')} onPress={handleContactUs} variant="primary" />

          <View style={[styles.contactInfo, { borderTopColor: colors.outlineVariant }]}>
            <View style={styles.infoRow}>
              <Ionicons name="logo-whatsapp" size={18} color="#25D366" />
              <Text style={[styles.infoText, { color: colors.onSurfaceVariant }]}>{t('helpCenter.supportPhone')}</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="mail" size={18} color={colors.primaryContainer} />
              <Text style={[styles.infoText, { color: colors.onSurfaceVariant }]}>{t('helpCenter.supportEmail')}</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="time" size={18} color={colors.muted} />
              <Text style={[styles.infoText, { color: colors.onSurfaceVariant }]}>{t('helpCenter.supportHours')}</Text>
            </View>
          </View>
        </ClayCard>

        <View style={styles.versionSection}>
          <Text style={[styles.versionText, { color: colors.onSurfaceVariant }]}>{t('helpCenter.appName')}</Text>
          <Text style={[styles.versionNumber, { color: colors.muted }]}>{t('helpCenter.version')}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollView: { flex: 1 },
  scrollContent: { paddingBottom: 40 },
  searchSection: {},
  faqSection: { paddingTop: 24 },
  sectionTitle: { fontWeight: '700', marginBottom: 16 },
  faqItem: { marginBottom: 0, padding: 16, borderRadius: 0 },
  firstFaqItem: { borderTopLeftRadius: 12, borderTopRightRadius: 12 },
  lastFaqItem: { borderBottomLeftRadius: 12, borderBottomRightRadius: 12, marginBottom: 0 },
  faqHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  faqQuestion: { flex: 1, fontSize: 15, fontWeight: '600', lineHeight: 22, marginRight: 12 },
  faqAnswerContainer: { marginTop: 12, paddingTop: 12, borderTopWidth: 1 },
  faqAnswer: { fontSize: 14, lineHeight: 21 },
  noResults: { alignItems: 'center', paddingVertical: 60 },
  noResultsText: { fontSize: 14, marginTop: 16, textAlign: 'center' },
  contactSection: { marginTop: 32 },
  contactHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  contactTitle: { fontWeight: '700', marginLeft: 10 },
  contactDescription: { fontSize: 14, lineHeight: 20, marginBottom: 20 },
  contactInfo: { paddingTop: 16, borderTopWidth: 1, marginTop: 20 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  infoText: { fontSize: 14, marginLeft: 12 },
  versionSection: { alignItems: 'center', paddingTop: 32, paddingBottom: 20 },
  versionText: { fontSize: 14, fontWeight: '600', marginBottom: 4 },
  versionNumber: { fontSize: 12 },
});
