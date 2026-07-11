/**
 * MARKIR - Help & Support Screen
 * @author Valdo Muhammad
 * Fitur: Panduan lengkap penggunaan aplikasi + customer service
 */

import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../theme/ThemeContext';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { ClayCard } from '../../components/ui/ClayCard';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    id: 'FAQ001',
    question: 'Bagaimana cara menggunakan MARKIR?',
    answer:
      '1. Daftar/Login ke aplikasi\n2. Isi saldo e-wallet atau beli membership\n3. Scan NFC tag di parkiran atau pilih lokasi parkir\n4. Pembayaran otomatis terpotong dari saldo\n5. Selesai! Lihat riwayat di menu History',
    category: 'Umum',
  },
  {
    id: 'FAQ002',
    question: 'Apa itu NFC dan bagaimana cara menggunakannya?',
    answer:
      'NFC (Near Field Communication) adalah teknologi untuk pembayaran contactless. Pembayaran dilakukan oleh Petugas parkir dengan men-tap Tag NFC pada kendaraan Anda saat keluar/masuk parkiran — Anda tidak perlu men-scan apa pun sendiri.',
    category: 'NFC',
  },
  {
    id: 'FAQ002B',
    question: 'Jenis Tag NFC apa yang didukung MARKIR?',
    answer:
      'MARKIR secara eksklusif hanya mendukung Tag NFC Pasif dengan standar ISO/IEC 14443 Type A (seperti cip NTAG213, NTAG215, atau NTAG216). Sistem tidak dapat membaca Kartu RFID 125kHz (kartu akses gedung konvensional) atau kartu E-Money perbankan yang dienkripsi.\n\nPastikan tag yang digunakan sesuai standar ini agar dapat didaftarkan dan digunakan untuk transaksi parkir.',
    category: 'NFC',
  },
  {
    id: 'FAQ003',
    question: 'Bagaimana cara top up saldo?',
    answer:
      'Saat ini top up bisa dilakukan melalui:\n1. Transfer bank (BCA, Mandiri, BNI)\n2. E-wallet (DANA, GoPay, OVO)\n3. Minimarket (Alfamart, Indomaret)\n\nKode pembayaran akan muncul setelah Anda pilih metode top up di menu Wallet.',
    category: 'Pembayaran',
  },
  {
    id: 'FAQ004',
    question: 'Apa keuntungan membership premium?',
    answer:
      'Keuntungan membership:\n• Parkir GRATIS unlimited di semua lokasi MARKIR\n• Tidak ada biaya admin\n• Priority customer service 24/7\n• Akses priority parking spot\n• Bonus voucher dan diskon\n\nHarga: Rp 50.000/bulan atau Rp 500.000/tahun (hemat 100k!)',
    category: 'Membership',
  },
  {
    id: 'FAQ006',
    question: 'Bagaimana jika NFC tidak berfungsi?',
    answer:
      'Solusi:\n1. Pastikan NFC aktif di pengaturan HP\n2. Restart aplikasi MARKIR\n3. Tempelkan HP lebih dekat ke tag NFC\n4. Coba gunakan mode simulasi untuk testing\n5. Jika masih error, hubungi CS kami atau Petugas parkir di lokasi.',
    category: 'Troubleshooting',
  },
  {
    id: 'FAQ007',
    question: 'Bagaimana cara menambah kendaraan?',
    answer:
      '1. Buka menu "Vehicles"\n2. Klik tombol + di pojok kanan atas\n3. Isi data kendaraan (plat, merk, model, tahun, warna)\n4. Simpan\n5. Set kendaraan aktif untuk transaksi\n\nAnda bisa menambahkan unlimited kendaraan.',
    category: 'Kendaraan',
  },
  {
    id: 'FAQ008',
    question: 'Bagaimana cara refund jika salah bayar?',
    answer:
      'Untuk refund:\n1. Screenshot bukti transaksi\n2. Hubungi CS via WhatsApp/Email\n3. Jelaskan kronologi kesalahan\n4. CS akan proses refund dalam 1x24 jam\n\nRefund akan masuk ke saldo e-wallet MARKIR Anda.',
    category: 'Pembayaran',
  },
];

const ALL_CATEGORY = 'Semua';

export const HelpScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { tokens } = useTheme();
  const { colors, spacing, radius, typography } = tokens;

  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_CATEGORY);

  const categories = useMemo(
    () => [
      ALL_CATEGORY,
      'Umum',
      'NFC',
      'Pembayaran',
      'Membership',
      'Kendaraan',
      'Troubleshooting',
    ],
    []
  );

  const filteredFAQ =
    selectedCategory === ALL_CATEGORY
      ? FAQ_DATA
      : FAQ_DATA.filter((faq) => faq.category === selectedCategory);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleContactCS = (method: 'whatsapp' | 'email' | 'phone') => {
    switch (method) {
      case 'whatsapp':
        Linking.openURL(
          'https://wa.me/6281234567890?text=Halo%20MARKIR,%20saya%20butuh%20bantuan'
        );
        break;
      case 'email':
        Linking.openURL('mailto:support@markir.com?subject=Bantuan%20MARKIR');
        break;
      case 'phone':
        Linking.openURL('tel:+6281234567890');
        break;
    }
  };

  const getCategoryLabel = (cat: string) => (cat === ALL_CATEGORY ? t('help.all') : cat);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <ScreenHeader title={t('help.title')} onBack={() => navigation.goBack()} showMascot />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <ClayCard style={[styles.appInfoCard, { margin: spacing.screenPadding }]}>
          <View
            style={[
              styles.appIconContainer,
              { backgroundColor: colors.surfaceContainer, borderRadius: radius.lg },
            ]}
          >
            <Ionicons name="car-sport" size={48} color={colors.primaryContainer} />
          </View>
          <Text style={[styles.appName, { color: colors.onSurface, fontSize: typography.headline.fontSize }]}>
            {t('common.appName')}
          </Text>
          <Text style={[styles.appTagline, { color: colors.onSurfaceVariant }]}>
            {t('help.tagline')}
          </Text>
          <View style={styles.appMetaRow}>
            <View style={styles.appMetaItem}>
              <Ionicons name="calendar-outline" size={16} color={colors.onSurfaceVariant} />
              <Text style={[styles.appMetaText, { color: colors.onSurfaceVariant }]}>
                {t('help.created')}
              </Text>
            </View>
            <View style={styles.appMetaItem}>
              <Ionicons name="person-outline" size={16} color={colors.onSurfaceVariant} />
              <Text style={[styles.appMetaText, { color: colors.onSurfaceVariant }]}>
                Valdo Muhammad
              </Text>
            </View>
          </View>
          <View
            style={[
              styles.versionBadge,
              { backgroundColor: colors.surfaceContainer, borderRadius: radius.sm },
            ]}
          >
            <Text style={[styles.versionText, { color: colors.onSurface }]}>
              {t('help.versionShort')}
            </Text>
          </View>
        </ClayCard>

        <ClayCard style={[styles.contactCard, { marginHorizontal: spacing.screenPadding }]}>
          <Text style={[styles.contactTitle, { color: colors.onSurface }]}>{t('help.contactTitle')}</Text>
          <Text style={[styles.contactSubtitle, { color: colors.onSurfaceVariant }]}>
            {t('help.contactSubtitle')}
          </Text>
          <View style={styles.contactButtons}>
            <TouchableOpacity
              style={[
                styles.contactButton,
                { backgroundColor: colors.success, borderRadius: radius.md },
              ]}
              onPress={() => handleContactCS('whatsapp')}
            >
              <Ionicons name="logo-whatsapp" size={24} color={colors.white} />
              <Text style={[styles.contactButtonText, { color: colors.white }]}>
                {t('help.whatsapp')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.contactButton,
                { backgroundColor: colors.primaryContainer, borderRadius: radius.md },
              ]}
              onPress={() => handleContactCS('email')}
            >
              <Ionicons name="mail" size={24} color={colors.white} />
              <Text style={[styles.contactButtonText, { color: colors.white }]}>
                {t('help.email')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.contactButton,
                { backgroundColor: colors.error, borderRadius: radius.md },
              ]}
              onPress={() => handleContactCS('phone')}
            >
              <Ionicons name="call" size={24} color={colors.white} />
              <Text style={[styles.contactButtonText, { color: colors.white }]}>
                {t('help.phone')}
              </Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.contactInfo, { borderTopColor: colors.outlineVariant }]}>
            <View style={styles.contactInfoRow}>
              <Ionicons name="logo-whatsapp" size={16} color={colors.onSurfaceVariant} />
              <Text style={[styles.contactInfoText, { color: colors.onSurfaceVariant }]}>
                +62 812-3456-7890
              </Text>
            </View>
            <View style={styles.contactInfoRow}>
              <Ionicons name="mail-outline" size={16} color={colors.onSurfaceVariant} />
              <Text style={[styles.contactInfoText, { color: colors.onSurfaceVariant }]}>
                support@markir.com
              </Text>
            </View>
            <View style={styles.contactInfoRow}>
              <Ionicons name="globe-outline" size={16} color={colors.onSurfaceVariant} />
              <Text style={[styles.contactInfoText, { color: colors.onSurfaceVariant }]}>
                www.markir.com
              </Text>
            </View>
          </View>
        </ClayCard>

        <Text
          style={[
            styles.sectionTitle,
            { color: colors.onSurface, marginHorizontal: spacing.screenPadding },
          ]}
        >
          {t('help.faqTitle')}
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
          contentContainerStyle={[styles.categoryContainer, { paddingHorizontal: spacing.screenPadding }]}
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryChip,
                  {
                    borderRadius: radius.full,
                    backgroundColor: isActive ? colors.primaryContainer : colors.card,
                    borderColor: isActive ? colors.primaryContainer : colors.outlineVariant,
                  },
                ]}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    { color: isActive ? colors.white : colors.onSurface },
                  ]}
                >
                  {getCategoryLabel(cat)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={[styles.faqContainer, { paddingHorizontal: spacing.screenPadding }]}>
          {filteredFAQ.map((faq, index) => (
            <ClayCard key={faq.id} style={styles.faqItem} elevated={false}>
              <TouchableOpacity
                style={styles.faqQuestion}
                onPress={() => toggleExpand(faq.id)}
                activeOpacity={0.7}
              >
                <View style={styles.faqQuestionLeft}>
                  <View
                    style={[
                      styles.faqNumber,
                      { backgroundColor: colors.primaryContainer, borderRadius: radius.full },
                    ]}
                  >
                    <Text style={[styles.faqNumberText, { color: colors.white }]}>{index + 1}</Text>
                  </View>
                  <Text style={[styles.faqQuestionText, { color: colors.onSurface }]}>
                    {faq.question}
                  </Text>
                </View>
                <Ionicons
                  name={expandedId === faq.id ? 'chevron-up' : 'chevron-down'}
                  size={24}
                  color={colors.onSurfaceVariant}
                />
              </TouchableOpacity>
              {expandedId === faq.id && (
                <View style={styles.faqAnswer}>
                  <Text style={[styles.faqAnswerText, { color: colors.onSurfaceVariant }]}>
                    {faq.answer}
                  </Text>
                  <View
                    style={[
                      styles.faqCategory,
                      {
                        backgroundColor: colors.surfaceContainer,
                        borderRadius: radius.sm,
                      },
                    ]}
                  >
                    <Ionicons name="pricetag-outline" size={14} color={colors.primaryContainer} />
                    <Text style={[styles.faqCategoryText, { color: colors.primaryContainer }]}>
                      {faq.category}
                    </Text>
                  </View>
                </View>
              )}
            </ClayCard>
          ))}
        </View>

        <ClayCard style={[styles.developerCard, { margin: spacing.screenPadding }]}>
          <Text style={[styles.developerTitle, { color: colors.onSurface }]}>
            {t('help.developerTitle')}
          </Text>
          <View style={styles.developerInfo}>
            <Ionicons name="person-circle" size={60} color={colors.primaryContainer} />
            <View style={styles.developerDetails}>
              <Text style={[styles.developerName, { color: colors.onSurface }]}>Valdo Muhammad</Text>
              <Text style={[styles.developerRole, { color: colors.primaryContainer }]}>
                {t('help.developerRole')}
              </Text>
              <Text style={[styles.developerUniversity, { color: colors.onSurfaceVariant }]}>
                {t('help.developerUniversity')}
              </Text>
              <Text style={[styles.developerMajor, { color: colors.onSurfaceVariant }]}>
                {t('help.developerMajor')}
              </Text>
            </View>
          </View>
          <View style={[styles.developerSocial, { borderTopColor: colors.outlineVariant }]}>
            <TouchableOpacity
              style={[
                styles.socialButton,
                { backgroundColor: colors.surfaceContainer, borderRadius: radius.md },
              ]}
              onPress={() => Linking.openURL('https://instagram.com/valdomuhammadd')}
            >
              <Ionicons name="logo-instagram" size={20} color={colors.primaryContainer} />
              <Text style={[styles.socialButtonText, { color: colors.primaryContainer }]}>
                @valdomuhammadd
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.socialButton,
                { backgroundColor: colors.surfaceContainer, borderRadius: radius.md },
              ]}
              onPress={() => Linking.openURL('mailto:valdo@markir.com')}
            >
              <Ionicons name="mail-outline" size={20} color={colors.primaryContainer} />
              <Text style={[styles.socialButtonText, { color: colors.primaryContainer }]}>
                valdo@markir.com
              </Text>
            </TouchableOpacity>
          </View>
        </ClayCard>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.onSurface }]}>{t('help.footer')}</Text>
          <Text style={[styles.footerSubtext, { color: colors.onSurfaceVariant }]}>
            {t('help.footerLove')}
          </Text>
          <Text style={[styles.footerVersion, { color: colors.muted }]}>{t('help.version')}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  appInfoCard: {
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
  },
  appIconContainer: {
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  appName: {
    fontWeight: '700',
    marginBottom: 4,
  },
  appTagline: {
    fontSize: 14,
    marginBottom: 16,
    textAlign: 'center',
  },
  appMetaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 12,
  },
  appMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 8,
    marginBottom: 8,
  },
  appMetaText: {
    fontSize: 12,
    marginLeft: 6,
  },
  versionBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  versionText: {
    fontSize: 12,
    fontWeight: '600',
  },
  contactCard: {
    padding: 20,
    marginBottom: 24,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  contactSubtitle: {
    fontSize: 14,
    marginBottom: 16,
  },
  contactButtons: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  contactButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    marginHorizontal: 4,
  },
  contactButtonText: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  contactInfo: {
    paddingTop: 16,
    borderTopWidth: 1,
  },
  contactInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  contactInfoText: {
    fontSize: 13,
    marginLeft: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  categoryScroll: {
    marginBottom: 16,
  },
  categoryContainer: {
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderWidth: 1,
  },
  categoryChipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  faqContainer: {
    gap: 12,
  },
  faqItem: {
    marginBottom: 0,
  },
  faqQuestion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  faqQuestionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  faqNumber: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  faqNumberText: {
    fontSize: 14,
    fontWeight: '700',
  },
  faqQuestionText: {
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
  faqAnswer: {
    padding: 16,
    paddingTop: 0,
  },
  faqAnswerText: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 12,
  },
  faqCategory: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignSelf: 'flex-start',
  },
  faqCategoryText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  developerCard: {
    padding: 20,
  },
  developerTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  developerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  developerDetails: {
    marginLeft: 16,
    flex: 1,
  },
  developerName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  developerRole: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  developerUniversity: {
    fontSize: 13,
    marginBottom: 2,
  },
  developerMajor: {
    fontSize: 13,
  },
  developerSocial: {
    paddingTop: 16,
    borderTopWidth: 1,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  socialButtonText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 10,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  footerText: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 12,
    marginBottom: 8,
  },
  footerVersion: {
    fontSize: 11,
    fontFamily: 'monospace',
  },
});
