<div align="center">

  <img src="./assets/icon.png" alt="MARKIR Logo" width="120" height="120">

  # MARKIR : Digital Payment Ecosystem
  **Smart On-Street Parking Management System via NFC & RBAC**

  [![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
  [![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
  [![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
  [![NFC](https://img.shields.io/badge/NFC_Tag-13.56MHz-blue?style=for-the-badge)](#-spesifikasi-hardware-nfc)
  [![License](https://img.shields.io/badge/license-All%20Rights%20Reserved-red?style=for-the-badge)](#-lisensi)

  *Membangun akuntabilitas retribusi daerah melalui jejak digital yang tidak dapat dimanipulasi.*

</div>

---

## 📑 Daftar Isi

1. [Ringkasan Eksekutif](#-ringkasan-eksekutif)
2. [Latar Belakang & Filosofi](#-latar-belakang--filosofi)
3. [Fitur Kunci](#-fitur-kunci)
4. [Arsitektur Sistem & Alur Data](#️-arsitektur-sistem--alur-data)
5. [Relasi Basis Data (ERD)](#relasi-basis-data-erd)
6. [Keamanan Tingkat Database (Zero-Trust)](#-keamanan-tingkat-database-zero-trust)
7. [Kontrak API — Remote Procedure Calls](#-kontrak-api--remote-procedure-calls)
8. [Peran & Hak Akses (RBAC)](#-peran--hak-akses-rbac)
9. [Tech Stack](#️-tech-stack)
10. [Struktur Proyek](#-struktur-proyek)
11. [Panduan Instalasi & Menjalankan Proyek](#-panduan-instalasi--menjalankan-proyek)
12. [Environment Variables](#-environment-variables)
13. [Status Implementasi Fitur](#-status-implementasi-fitur)
14. [Performance Benchmarks](#-performance-benchmarks)
15. [Spesifikasi Hardware NFC](#-spesifikasi-hardware-nfc)
16. [Roadmap](#-roadmap)
17. [Kontribusi](#-kontribusi)
18. [FAQ](#-faq)
19. [Lisensi](#-lisensi)
20. [Kontak & Engineering Identity](#-kontak--engineering-identity)

---

## 🎯 Ringkasan Eksekutif

**MARKIR** adalah sistem manajemen retribusi parkir tepi jalan berbasis mobile yang menggantikan transaksi tunai dengan pembayaran digital melalui kartu/tag **NFC (Near Field Communication)**. Petugas lapangan menempelkan perangkat Android ber-NFC ke tag yang terpasang pada kendaraan, dan sistem secara otomatis memvalidasi identitas kendaraan, memotong saldo e-wallet pemilik melalui transaksi atomik di database, serta mencatatnya sebagai jejak audit yang tidak dapat diubah.

Proyek ini dibangun dengan disiplin **"Zero-Trust Backend"** — setiap operasi finansial (pemotongan saldo, top-up) tidak pernah dipercayakan pada logika di sisi klien. Seluruh keputusan finansial, penguncian baris (*row locking*), dan validasi otorisasi dieksekusi sebagai *Remote Procedure Call* (RPC) atomik di dalam PostgreSQL itu sendiri, menjadikan database sebagai *single source of truth* yang tidak dapat dimanipulasi oleh bug atau serangan di sisi aplikasi mobile.

Target pengguna sistem ini terbagi menjadi dua peran yang sepenuhnya terisolasi:

- **Petugas / Admin** — bertugas melakukan registrasi kendaraan baru dan memproses pembayaran retribusi via tap NFC di lapangan.
- **Pengguna / Pemilik Kendaraan** — memantau saldo e-wallet, riwayat transaksi, status membership, dan melakukan top-up saldo secara mandiri melalui aplikasi.

---

## 📖 Latar Belakang & Filosofi

Sektor parkir tepi jalan (*on-street, informal*) di banyak kota menghadapi tiga tantangan struktural yang saling berkaitan:

1. **Kebocoran pendapatan (*revenue leakage*)** — transaksi tunai antara petugas dan pengguna tidak tercatat secara terpusat, membuka ruang bagi ketidaksesuaian antara jumlah yang dipungut di lapangan dan yang dilaporkan ke kas daerah.
2. **Inefisiensi operasional** — proses pencatatan manual (buku, kertas retribusi) memperlambat sirkulasi kendaraan dan rentan terhadap kesalahan manusia.
3. **Minimnya akuntabilitas** — tanpa jejak digital, audit terhadap praktik pungutan di lapangan hampir mustahil dilakukan secara objektif.

**MARKIR** hadir sebagai ekosistem pembayaran digital terintegrasi yang memanfaatkan teknologi NFC untuk mengotomatisasi penagihan retribusi secara instan. Sistem ini memutus rantai uang tunai di lapangan, menciptakan *digital audit trail* secara *real-time* untuk setiap rupiah yang berpindah tangan, dan secara fundamental berfokus pada **Optimalisasi Pendapatan Asli Daerah (PAD)** melalui transparansi transaksi yang tidak dapat dimanipulasi oleh pihak manapun — termasuk oleh petugas yang memproses pembayaran itu sendiri.

---

## ✨ Fitur Kunci

### 1. Seamless NFC Tap-to-Pay (Atomic Transaction)
Tidak ada lagi uang kembalian. Petugas hanya perlu menempelkan ponsel pada Tag NFC kendaraan. Pemotongan saldo dan pencatatan retribusi terjadi dalam hitungan milidetik secara atomik di sisi server — tidak ada state antara yang bisa "gantung" jika koneksi terputus di tengah proses.

> **[URL_ANIMASI_GIF_TAP_NFC_DISINI]**

### 2. Role-Based Access Control (RBAC) End-to-End
Sistem memiliki dua antarmuka yang sepenuhnya terisolasi berdasarkan peran pengguna, ditegakkan bukan hanya di layer navigasi aplikasi, tapi hingga ke Row Level Security di database. Otoritas penagihan terkunci secara eksklusif untuk akun Petugas (Admin) — lihat [Peran & Hak Akses](#-peran--hak-akses-rbac) untuk rincian matriks izin.

### 3. Registrasi Kendaraan Berbasis Identitas Terverifikasi
Pendaftaran kendaraan baru tidak lagi mengandalkan input nama manual yang rawan salah ketik atau duplikasi. Petugas mencari pemilik berdasarkan email/nomor telepon yang tervalidasi ke tabel `profiles` **sebelum** perangkat NFC diaktifkan, menjamin setiap tag secara pasti terikat ke satu akun pengguna yang benar.

### 4. Integrated E-Wallet & Real-Time Audit
Pengguna dapat memantau riwayat transaksi secara transparan melalui riwayat yang tersinkronisasi secara *real-time* (TanStack Query), sementara pihak pengelola mendapatkan dasbor pemasukan yang terekam secara instan setiap kali transaksi berhasil (Zero Fraud, Zero Delay).

### 5. Financial Friction by Design
Aksi finansial (top-up, pembelian membership) tidak pernah dieksekusi dari satu ketukan. Setiap aksi tersebut melewati langkah konfirmasi eksplisit untuk mencegah kesalahan input yang tidak disengaja, konsisten dengan standar UX aplikasi fintech.

---

## 🏛️ Arsitektur Sistem & Alur Data

MARKIR mengadopsi Arsitektur 3-Tier dengan penegakan keamanan *Zero-Trust* di tingkat *database*.

```mermaid
sequenceDiagram
    participant P as Petugas (React Native)
    participant N as NFC Tag (Kendaraan)
    participant A as Supabase API
    participant D as PostgreSQL (RPC)

    P->>N: 1. Request Read (Tap NFC)
    N-->>P: 2. Return Tag UID
    P->>A: 3. POST /rpc/debit_parking_retribution (UID, PetugasToken)
    activate A
    A->>D: 4. Verify RBAC (is_admin + p_petugas_id = auth.uid())
    D->>D: 5. FOR UPDATE (Row-Level Lock on profiles)
    D->>D: 6. Deduct Saldo & Insert Transaction (single atomic tx)
    D-->>A: 7. Commit Success
    deactivate A
    A-->>P: 8. Return Status (LUNAS / TERTUNGGAK)
    P->>P: 9. Haptic Feedback & TanStack Query Cache Invalidation
```

> ⚠️ **Kejujuran arsitektural**: tidak ada API Gateway, Redis, atau backend Node.js/microservices terpisah di sistem ini. Supabase **adalah** backend — PostgREST men-generate REST API secara otomatis dari skema, dan seluruh logika transaksional (kunci baris, validasi saldo, audit trail) hidup di dalam RPC PL/pgSQL (`debit_parking_retribution`, `process_topup`) yang berjalan sebagai `SECURITY DEFINER` di database itu sendiri. Ini bukan penyederhanaan demi *README* — ini benar-benar bagaimana sistem berjalan di produksi.

### Mengapa Logika Finansial Hidup di Database, Bukan di Aplikasi?

Pendekatan konvensional menghitung `saldo_baru = saldo_lama - tarif` di sisi klien lalu mengirim hasilnya ke server rawan terhadap dua kelas bug fatal: *race condition* (dua transaksi simultan membaca saldo yang sama sebelum salah satu selesai menulis) dan manipulasi payload (klien mengirim saldo akhir yang direkayasa). MARKIR menghindari kedua kelas masalah ini sepenuhnya dengan mengunci baris `profiles` (`FOR UPDATE`) di dalam transaksi PostgreSQL yang sama dengan validasi dan penulisan saldo — klien hanya pernah mengirim UID tag dan tarif, tidak pernah mengirim angka saldo.

---

## Relasi Basis Data (ERD)

Skema aktual di Supabase (PostgreSQL), diverifikasi terhadap RLS policies dan RPC yang berjalan di produksi:

```mermaid
erDiagram
    ROLES ||--o{ PROFILES : "role_id"
    PROFILES ||--o{ MOTORCYCLES : "user_id (owns)"
    PROFILES ||--o{ TRANSACTIONS : "user_id (pays)"
    PROFILES ||--o{ TRANSACTIONS : "petugas_id (processes)"
    MOTORCYCLES ||--o{ TRANSACTIONS : "nfc_uid (charged via)"

    ROLES {
        int role_id PK
        text role_name "1=ADMIN, 2=USER"
    }
    PROFILES {
        uuid id PK "FK -> auth.users"
        text email
        text full_name
        text phone
        int role_id FK
        numeric saldo_ewallet "protected by trigger, RPC-only writes"
        text membership_status "Free/Silver/Gold/Platinum"
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
    }
    MOTORCYCLES {
        bigint motorcycle_id PK
        uuid user_id FK
        varchar plat_nomor "unique"
        varchar nfc_uid "unique, hardware UID"
        text jenis_kendaraan "Motor/Mobil"
        text merk
        text warna
        boolean is_active
        timestamptz updated_at
    }
    TRANSACTIONS {
        bigint transaction_id PK
        varchar nfc_uid FK
        uuid user_id FK
        uuid petugas_id FK
        varchar plat_nomor
        numeric amount_charged
        text status_bayar "LUNAS/TERTUNGGAK/GAGAL"
        numeric initial_balance
        numeric final_balance
        text location
        timestamptz created_at
    }
    PROMOTIONS {
        bigint promotion_id PK
        text title
        text code "unique"
        text discount_type "percentage/fixed"
        numeric discount_value
        timestamptz valid_until
        boolean is_active
    }
    APP_CONFIG {
        text key PK
        text value
    }
```

> **Catatan jujur:** `PROMOTIONS` sengaja digambar tanpa relasi ke tabel lain — saat ini memang **tidak ada** foreign key atau logika RPC yang menghubungkannya ke `TRANSACTIONS`. Tabel ini murni untuk konten marketing/CRUD admin (`ManagePromotionsScreen`) dan belum diterapkan sebagai diskon otomatis pada `debit_parking_retribution`. Mendokumentasikan gap ini secara terbuka lebih berharga daripada menggambar relasi yang belum ada.

---

## 🔐 Keamanan Tingkat Database (Zero-Trust)

Setiap kontrol keamanan berikut ditegakkan **di dalam PostgreSQL**, bukan hanya di kode aplikasi — artinya kontrol ini tetap berlaku bahkan jika seseorang memanggil API Supabase secara langsung tanpa melalui aplikasi MARKIR sama sekali.

| Kontrol | Mekanisme | Ancaman yang Ditutup |
| :--- | :--- | :--- |
| **Row Level Security (RLS)** | Aktif di setiap tabel `public.*`. User biasa hanya dapat membaca/mengubah baris miliknya sendiri (`profiles_select_own`); admin memiliki akses penuh via `profiles_select_admin` / `profiles_update_admin`. | Pengguna A membaca/mengubah data milik Pengguna B. |
| **Proteksi Kolom Saldo** | Trigger `protect_wallet_balance()` menolak `UPDATE` pada `saldo_ewallet` kecuali dijalankan di dalam konteks RPC (`markir.wallet_rpc_context`). | Klien menulis saldo secara langsung tanpa melalui RPC finansial. |
| **Proteksi Eskalasi Peran** | `handle_new_user()` selalu meng-hardcode `role_id = 2` (USER) untuk signup baru — metadata role dari klien tidak pernah dipercaya. Trigger `protect_role_id()` menolak perubahan `role_id` kecuali pemanggilnya sudah admin. | Pendaftar baru mendaftarkan dirinya sendiri sebagai admin melalui `raw_user_meta_data`. |
| **Verifikasi Identitas Pemanggil RPC** | `debit_parking_retribution` menolak eksekusi jika `p_petugas_id` yang dikirim tidak identik dengan `auth.uid()` milik sesi JWT yang aktif, dan menolak pemanggil yang bukan admin (`is_admin()`). | Klien mengklaim menjadi petugas lain saat memproses pembayaran. |
| **Sanitasi Error di Klien** | `parkingService.sanitizeParkingError()` memetakan setiap pesan `RAISE EXCEPTION` mentah dari Postgres ke pesan berbahasa Indonesia yang ramah pengguna sebelum ditampilkan ke `Alert`. | Kebocoran detail implementasi backend (nama kolom, struktur query) ke pengguna akhir. |
| **Idempotent, Additive Migrations** | Seluruh migrasi di `database/*.sql` menggunakan `CREATE OR REPLACE` / `ADD COLUMN IF NOT EXISTS` — tidak ada `DROP` destruktif terhadap data produksi. | Migrasi yang gagal di tengah jalan meninggalkan skema dalam kondisi tidak konsisten. |

---

## 🔌 Kontrak API — Remote Procedure Calls

Karena tidak ada REST controller kustom, seluruh kontrak API MARKIR terdefinisi sebagai fungsi PL/pgSQL yang dipanggil via `supabase.rpc()`. Berikut kontrak dua RPC finansial inti:

### `debit_parking_retribution`

Dipanggil oleh `src/services/parkingService.ts` setiap kali petugas berhasil membaca tag NFC.

| Parameter | Tipe | Keterangan |
| :--- | :--- | :--- |
| `p_nfc_uid` | `text` | UID mentah hasil pembacaan hardware NFC. |
| `p_tariff` | `numeric` | Tarif retribusi (default dari `app_config.parking_tariff`). |
| `p_petugas_id` | `uuid` | Wajib identik dengan `auth.uid()` sesi yang login. |

**Return (`json`):**

```jsonc
{
  "success": true,
  "status": "LUNAS",       // "LUNAS" | "TERTUNGGAK" | "GAGAL"
  "balance": 47000,          // saldo akhir setelah transaksi
  "message": "Pembayaran Berhasil"
}
```

**Efek samping:** mengunci baris `profiles` pemilik kendaraan (`FOR UPDATE`), menulis `saldo_ewallet` baru, dan menyisipkan satu baris audit ke `transactions` — seluruhnya dalam satu transaksi atomik.

### `process_topup`

Dipanggil oleh `src/hooks/mutations/useTopUpMutation.ts` setelah pengguna mengonfirmasi nominal top-up.

| Parameter | Tipe | Keterangan |
| :--- | :--- | :--- |
| `p_user_id` | `uuid` | Wajib identik dengan `auth.uid()`, kecuali pemanggil admin. |
| `p_amount` | `numeric` | Nominal top-up; ditolak jika di bawah `app_config.min_topup_amount`. |

**Return (`jsonb`):**

```jsonc
{
  "success": true,
  "previous_balance": 12000,
  "new_balance": 62000,
  "amount": 50000
}
```

**Prinsip desain:** klien tidak pernah mengirim saldo akhir yang diharapkan — hanya delta (`p_amount`). Server menghitung dan mengembalikan `new_balance` sebagai satu-satunya sumber kebenaran.

---

## 🛡️ Peran & Hak Akses (RBAC)

| Kapabilitas | Pengguna (User) | Petugas (Admin) |
| :--- | :---: | :---: |
| Registrasi & login mandiri | ✅ | ❌ (diprovisikan manual via SQL) |
| Melihat saldo & riwayat transaksi milik sendiri | ✅ | ✅ |
| Melihat saldo & riwayat transaksi pengguna lain | ❌ | ✅ |
| Top-up saldo e-wallet sendiri | ✅ | ✅ |
| Memproses pembayaran retribusi via tap NFC | ❌ | ✅ |
| Registrasi kendaraan baru (binding NFC ↔ pemilik) | ❌ | ✅ |
| Mengelola promosi (`ManagePromotionsScreen`) | ❌ | ✅ |
| Melihat dashboard pemasukan agregat | ❌ | ✅ |
| Mengubah `role_id` milik akun manapun | ❌ | ✅ |

Pemisahan ini ditegakkan berlapis: navigasi (`RootNavigator` merender stack Admin/User berbeda berdasarkan `role_id`), dan database (RLS policies + RPC yang memverifikasi `is_admin()` sebelum mengeksekusi logika finansial apa pun). Lapisan navigasi murni untuk UX; lapisan database yang benar-benar tidak dapat dilewati.

---

## 🛠️ Tech Stack

| Layer | Teknologi |
| :--- | :--- |
| **Mobile Framework** | React Native 0.81 (Expo SDK 54, managed workflow) |
| **Language** | TypeScript (strict mode, no `any`) |
| **Backend / Database** | Supabase (PostgreSQL + PostgREST + Auth + RLS) |
| **Financial Logic** | PL/pgSQL RPCs (`SECURITY DEFINER`, row-level locking) |
| **Server State** | TanStack Query (React Query) v5 |
| **Client/Global State** | Redux Toolkit |
| **Navigation** | React Navigation (native-stack + bottom-tabs) |
| **NFC Hardware** | `react-native-nfc-manager` (NDEF, ISO/IEC 14443 Type A) |
| **Design System** | Custom "Neo3D/Claymorphic" tokens + `react-native-reanimated` |
| **Haptics** | `expo-haptics` |
| **i18n** | `i18next` / `react-i18next` (ID/EN) |
| **Local Storage** | `react-native-mmkv` |
| **Crash/Error Tracking** | Sentry (`@sentry/react-native`) |
| **Build/Deploy** | EAS Build (Android) |

---

## 📂 Struktur Proyek

```text
NFC-Automated-Parking-Debit/
├── android/                  # Native Android project (EAS/Expo prebuild)
├── database/                 # Additive, idempotent SQL migrations (run in order)
│   ├── 04_rls_policies.sql
│   ├── 05_rpc_financial_functions.sql
│   ├── 06_schema_alignment.sql
│   ├── 07_secure_roles.sql
│   └── 08_seed_petugas_account.sql
├── markir-mcp-server/         # MCP server for live DB inspection during dev
├── src/
│   ├── components/            # Shared UI (Clay* design system, tab bar, skeletons)
│   ├── config/                 # Supabase client, env resolution
│   ├── constants/              # Static asset registry
│   ├── data/                   # Static/mock data + shared TS types
│   ├── hooks/                  # TanStack Query hooks (queries/mutations) + utility hooks
│   ├── i18n/                    # i18next setup
│   ├── lib/                     # MMKV storage, query client, query keys
│   ├── locales/                 # id.json / en.json translation strings
│   ├── navigation/               # Stack/Tab navigators (Auth/User/Admin/Root)
│   ├── providers/                 # App-wide providers (QueryClient, Toast)
│   ├── redux/                      # Redux Toolkit slices (auth, user, transaction)
│   ├── screens/                     # Feature screens (admin/, user/, auth/)
│   ├── services/                     # Supabase-backed service layer (one per domain)
│   ├── theme/                         # Design tokens, ThemeContext, neo3d style system
│   ├── types/                          # Supabase-generated/aligned TS interfaces
│   └── utils/                          # NFC service, promotion mapper, misc helpers
├── App.tsx                    # Application root
└── package.json               # Dependency manifest
```

---

## 🚀 Panduan Instalasi & Menjalankan Proyek

### Prasyarat

- Node.js 18 atau lebih baru, beserta npm
- Akun [Expo](https://expo.dev/) dan CLI EAS (`npm install -g eas-cli`) untuk build native
- Sebuah proyek [Supabase](https://supabase.com/) (tier gratis cukup untuk development)
- Perangkat Android fisik dengan chip NFC — **emulator tidak dapat mensimulasikan hardware NFC**

### Langkah-langkah

```bash
# 1. Clone repository dan install dependencies
git clone https://github.com/valdomuhammaddd/NFC-Automated-Parking-Debit.git
cd NFC-Automated-Parking-Debit
npm install

# 2. Konfigurasi environment
cp .env.example .env
# Isi EXPO_PUBLIC_SUPABASE_URL dan EXPO_PUBLIC_SUPABASE_ANON_KEY
# dari dashboard Supabase project Anda (Project Settings → API)

# 3. Jalankan migrasi database di Supabase SQL Editor, SECARA BERURUTAN:
#    04_rls_policies.sql
#    05_rpc_financial_functions.sql
#    06_schema_alignment.sql
#    07_secure_roles.sql
#    08_seed_petugas_account.sql   (opsional — provisioning akun petugas pertama)

# 4. Jalankan development server
npx expo start

# 5. Build development client (wajib untuk NFC — Expo Go tidak mendukung native module NFC)
npx expo run:android

# 6. Build produksi via EAS
eas build --platform android --profile production
```

### Menjalankan MCP Server (opsional, untuk development)

`markir-mcp-server/` menyediakan tool inspeksi database secara langsung dari agent AI selama development:

```bash
cd markir-mcp-server
npm install
node index.js
```

---

## 🔑 Environment Variables

| Variabel | Wajib | Keterangan |
| :--- | :---: | :--- |
| `EXPO_PUBLIC_SUPABASE_URL` | ✅ | URL proyek Supabase (`https://<project-id>.supabase.co`). |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | ✅ | Anon/public API key proyek Supabase — aman untuk dibundel di klien karena seluruh otorisasi ditegakkan oleh RLS + RPC, bukan oleh kerahasiaan key ini. |
| `EXPO_PUBLIC_SENTRY_DSN` | ❌ | DSN Sentry untuk crash reporting; kosongkan untuk menonaktifkan. |
| `EXPO_PUBLIC_APP_ENV` | ❌ | `development` / `production` — memengaruhi perilaku `__DEV__`-gated features. |

> Lihat `.env.example` untuk template lengkap.

---

## 📋 Status Implementasi Fitur

| Fitur | Status | Catatan |
| :--- | :--- | :--- |
| Login/Register + RBAC (Admin/User) | ✅ Production | `role_id` hardcoded aman di `handle_new_user()` |
| NFC Tap-to-Pay (Petugas-initiated) | ✅ Production | Atomic RPC, row-locked, audit trail lengkap |
| Registrasi Kendaraan (binding via email/telepon) | ✅ Production | Validasi pemilik sebelum hardware NFC disentuh |
| Top Up E-Wallet | ✅ Production | RPC `process_topup`, saldo server-side only |
| Riwayat Transaksi & Dashboard Admin | ✅ Production | TanStack Query, cache invalidation otomatis |
| Cari Parkir (radius 15km) | ⚠️ Partial | Lokasi masih data mock, filter radius sudah aktif |
| Booking Parkir | 🚧 UI-only | Belum ada tabel/RPC backend, disembunyikan di production build |
| Membership Premium (pembelian) | 🚧 UI-only | Belum ada RPC pemotongan saldo/aktivasi, disembunyikan di production build |
| Promosi otomatis pada transaksi NFC | 🚧 Not implemented | Tabel `promotions` ada, belum terhubung ke RPC pembayaran |

---

## ⚡ Performance Benchmarks

> **Status: belum diukur secara formal.** Bagian ini sengaja dikosongkan dengan target terukur, bukan angka rekaan — README yang jujur lebih bernilai daripada statistik yang tidak bisa dipertanggungjawabkan saat diverifikasi. Isi tabel di bawah begitu benchmark nyata (profiling di device fisik, load-test terhadap RPC Supabase) dijalankan.

| Metrik | Target | Metode Pengukuran | Status |
| :--- | :--- | :--- | :--- |
| Latensi `debit_parking_retribution` (tap → response) | < 500ms (p95) | Supabase Logs + client-side timestamp diff | 🔲 Belum diukur |
| Waktu deteksi Tag NFC (`requestTechnology` → `getTag`) | < 2s (kondisi tag optimal) | Instrumentasi `NFCService.readTag()` | 🔲 Belum diukur |
| Cold start aplikasi (Android, mid-range device) | < 3s | Expo/React Native performance profiler | 🔲 Belum diukur |
| Throughput RPC concurrent (`FOR UPDATE` row lock contention) | TBD | pgbench / load test terhadap Supabase project | 🔲 Belum diukur |

---

## 📡 Spesifikasi Hardware NFC

MARKIR secara eksklusif hanya mendukung **Tag NFC Pasif dengan standar ISO/IEC 14443 Type A** (seperti cip NTAG213, NTAG215, atau NTAG216). Sistem tidak dapat membaca Kartu RFID 125kHz (kartu akses gedung konvensional) atau kartu E-Money perbankan yang dienkripsi.

| Spesifikasi | Nilai |
| :--- | :--- |
| Frekuensi | 13.56 MHz |
| Standar | ISO/IEC 14443 Type A |
| Chip yang didukung | NTAG213, NTAG215, NTAG216 |
| Protokol data | NDEF |
| Tidak didukung | RFID 125kHz, kartu e-money terenkripsi |
| Timeout pembacaan/penulisan | 20 detik (dengan fallback error yang jelas) |

---

## 🚦 Roadmap

- [ ] Real backend untuk **Booking Parkir** (tabel + RPC + integrasi saldo)
- [ ] Real backend untuk **pembelian Membership** (RPC pemotongan saldo + aktivasi status)
- [ ] Menghubungkan `promotions` ke `debit_parking_retribution` sebagai diskon otomatis
- [ ] Lokasi parkir dari tabel Supabase real (menggantikan data mock) + query radius via PostGIS/RPC
- [ ] Formal performance benchmarking (lihat tabel di atas)
- [ ] Automated test suite + CI pipeline
- [ ] Upload foto profil pengguna via Supabase Storage
- [ ] Dashboard analitik pendapatan multi-lokasi untuk pengelola

---

## 🤝 Kontribusi

Proyek ini saat ini dikelola secara privat. Jika Anda adalah kolaborator yang diundang:

1. Buat branch baru dari `master` dengan format `feature/<nama-fitur>` atau `fix/<nama-bug>`.
2. Pastikan `npx tsc --noEmit` bersih tanpa error sebelum membuka Pull Request.
3. Migrasi database baru harus **additive dan idempotent** (`CREATE OR REPLACE`, `ADD COLUMN IF NOT EXISTS`) — jangan pernah `DROP` kolom/tabel yang berisi data produksi.
4. Sertakan konteks "mengapa", bukan hanya "apa", di deskripsi Pull Request.

---

## ❓ FAQ

**Kenapa tidak menggunakan Firebase/Node.js custom backend?**
Supabase memberi PostgreSQL penuh (bukan NoSQL) dengan RLS bawaan dan kemampuan menjalankan logika transaksional sebagai RPC — pas untuk kebutuhan finansial yang mengharuskan konsistensi ACID dan penguncian baris.

**Apakah aplikasi ini bisa dites di emulator?**
Alur umum (login, top-up, navigasi) bisa. Alur NFC tidak bisa — emulator Android tidak memiliki radio NFC, wajib menggunakan perangkat fisik.

**Bagaimana cara membuat akun petugas pertama?**
Jalankan `database/08_seed_petugas_account.sql` di SQL Editor Supabase. Signup mandiri **tidak pernah** menghasilkan akun admin — ini adalah kontrol keamanan yang disengaja, bukan keterbatasan.

**Apa yang terjadi jika saldo pengguna tidak cukup saat tap NFC?**
Transaksi tetap tercatat dengan status `TERTUNGGAK` (bukan digagalkan diam-diam), sehingga tunggakan tetap terlihat di audit trail dan dapat ditagih ulang.

---

## 📄 Lisensi

All Rights Reserved. © 2026 Valdo Muhammad. Kode dan aset dalam repositori ini tidak dilisensikan untuk penggunaan, distribusi, atau modifikasi oleh pihak ketiga tanpa izin tertulis dari pemilik.

---

## 👨‍💻 Kontak & Engineering Identity

**Valdo Muhammad**
Technology Architect & Systems Engineer

**Kontak:** [LinkedIn](https://www.linkedin.com/in/valdomuhammad/) | [GitHub](https://github.com/valdomuhammaddd)

