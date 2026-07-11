<div align="center">
  
  <img src="https://via.placeholder.com/150/007AFF/FFFFFF?text=MARKIR+LOGO" alt="MARKIR Logo" width="120" height="120">

  # MARKIR : Digital Payment Ecosystem
  **Smart On-Street Parking Management System via NFC & RBAC**

  [![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
  [![NFC](https://img.shields.io/badge/NFC_Tag-13.56MHz-blue?style=for-the-badge)](#)

  *Membangun akuntabilitas retribusi daerah melalui jejak digital yang tidak dapat dimanipulasi.*

</div>

---

## 📖 Visi & Filosofi
Sektor parkir tepi jalan (*informal*) seringkali menghadapi tantangan akuntabilitas dan inefisiensi transaksi tunai. **MARKIR** hadir sebagai ekosistem pembayaran digital terintegrasi yang memanfaatkan teknologi *Near Field Communication* (NFC) untuk mengotomatisasi penagihan retribusi secara instan. Sistem ini memutus rantai uang tunai di lapangan, menciptakan *digital audit trail* secara *real-time*, dan secara fundamental berfokus pada **Optimalisasi Pendapatan Asli Daerah (PAD)**.

---

## ✨ Fitur Kunci & Demonstrasi Visual

### 1. Seamless NFC Tap-to-Pay (Atomic Transaction)
Tidak ada lagi uang kembalian. Petugas hanya perlu menempelkan ponsel pada Tag NFC kendaraan. Pemotongan saldo dan pencatatan retribusi terjadi dalam hitungan milidetik secara atomik di sisi server.

> **[URL_ANIMASI_GIF_TAP_NFC_DISINI]**

### 2. Antarmuka Terpisah Berbasis RBAC (Role-Based Access Control)
Sistem memiliki dua antarmuka yang sepenuhnya terisolasi berdasarkan peran pengguna. Otoritas penagihan terkunci secara eksklusif untuk akun Petugas (Admin).

<p align="center">
  <img src="https://via.placeholder.com/250x500/007AFF/FFFFFF?text=Screenshot+Admin" alt="Admin UI" width="30%">
  &nbsp; &nbsp; &nbsp;
  <img src="https://via.placeholder.com/250x500/007AFF/FFFFFF?text=Screenshot+User" alt="User UI" width="30%">
</p>

### 3. Integrated E-Wallet & Real-Time Audit
Pengguna dapat memantau riwayat transaksi secara transparan, sementara pihak pengelola mendapatkan dasbor pemasukan yang terekam secara instan (Zero Fraud).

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

### Relasi Basis Data (ERD)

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

### Keamanan Tingkat Database (Zero-Trust)

- **Row Level Security (RLS)** aktif di setiap tabel `public.*`; user biasa hanya bisa membaca/mengubah baris miliknya sendiri (`profiles_select_own`), admin punya akses penuh via `profiles_select_admin` / `profiles_update_admin`.
- **`saldo_ewallet` tidak pernah ditulis langsung dari klien.** Trigger `protect_wallet_balance()` menolak `UPDATE` pada kolom tersebut kecuali dijalankan di dalam konteks RPC (`markir.wallet_rpc_context`), memaksa semua perubahan saldo lewat `debit_parking_retribution` atau `process_topup`.
- **`role_id` tidak bisa di-escalate sendiri.** `handle_new_user()` selalu meng-hardcode `role_id = 2` (USER) untuk signup baru — metadata role dari klien tidak pernah dipercaya. Trigger `protect_role_id()` menolak perubahan `role_id` kecuali pemanggilnya sudah admin.
- **RPC finansial memverifikasi identitas pemanggil**, bukan hanya parameter yang dikirim — `debit_parking_retribution` menolak eksekusi jika `p_petugas_id` tidak sama dengan `auth.uid()` milik sesi yang login, dan menolak pemanggil yang bukan admin (`is_admin()`).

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

## ✨ Fitur & Status Implementasi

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

## 📂 Project Structure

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

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
# Fill in EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY

# 3. Run the database migrations (Supabase SQL Editor), in order:
#    04_rls_policies.sql → 05_rpc_financial_functions.sql →
#    06_schema_alignment.sql → 07_secure_roles.sql →
#    (optional) 08_seed_petugas_account.sql

# 4. Start the dev server
npx expo start

# 5. Build for Android (production)
eas build --platform android --profile production
```

**Requirements:** Node.js 18+, an Expo/EAS account, a Supabase project, and an NFC-capable Android device (physical hardware — NFC cannot be tested on emulators).

---

## 📡 Spesifikasi Hardware NFC

MARKIR secara eksklusif hanya mendukung **Tag NFC Pasif dengan standar ISO/IEC 14443 Type A** (seperti cip NTAG213, NTAG215, atau NTAG216). Sistem tidak dapat membaca Kartu RFID 125kHz (kartu akses gedung konvensional) atau kartu E-Money perbankan yang dienkripsi.

---

## 🚦 Roadmap

- [ ] Real backend untuk **Booking Parkir** (tabel + RPC + integrasi saldo)
- [ ] Real backend untuk **pembelian Membership** (RPC pemotongan saldo + aktivasi status)
- [ ] Menghubungkan `promotions` ke `debit_parking_retribution` sebagai diskon otomatis
- [ ] Lokasi parkir dari tabel Supabase real (menggantikan data mock) + query radius via PostGIS/RPC
- [ ] Formal performance benchmarking (lihat tabel di atas)
- [ ] Automated test suite + CI pipeline

---

## 📄 License

All Rights Reserved. © 2026.
