# MARKIR — Panduan Darurat Sidang (Sidang-Ready Checklist)

Dokumen ini adalah rencana cadangan untuk demo sidang skripsi. Cetak atau simpan versi offline (screenshot/PDF) dari file ini di HP Anda — jangan bergantung pada koneksi internet untuk membaca panduan darurat saat internet sedang menjadi sumber masalah.

---

## 1. Rencana Pemulihan "Demo Crash" (NFC Gagal Tap)

Jika tag NFC tidak terbaca saat didemokan di depan penguji, **jangan panik dan jangan mengulang tap berkali-kali dengan cara yang sama** — itu paling sering karena posisi antena, bukan bug software. Ikuti urutan ini:

1. **Cek toggle NFC di HP masih ON.** Beberapa Android mematikan NFC otomatis setelah idle lama — cek Quick Settings.
2. **Lepas casing/pop-socket dari HP.** Casing tebal atau berbahan metal adalah penyebab #1 tag tidak terbaca — ini murni fisika radio, bukan bug.
3. **Geser posisi tag relatif ke bagian belakang HP.** Antena NFC biasanya terletak di bagian atas-tengah body belakang, bukan persis di tengah — coba tempelkan sedikit lebih ke atas.
4. **Tunggu penuh sampai timeout (20 detik)** sebelum menyimpulkan gagal — `nfcService.ts` sengaja punya timeout 20 detik dengan pesan error yang jelas, bukan hang selamanya. Jika muncul pesan "Tidak ada tag NFC yang terdeteksi", itu tanda sistem bekerja dengan benar (mendeteksi kegagalan dengan baik), bukan crash.
5. **Tag cadangan.** Selalu bawa **2 tag NFC** yang sudah terdaftar sebelumnya (lihat bagian 3 di bawah untuk memastikan datanya bersih). Jika tag A gagal 2x, langsung pindah ke tag B — jangan buang waktu sidang untuk debug hardware di tempat.
6. **Fallback terakhir — screen recording.** Siapkan **1 video screen-recording** (30–60 detik) yang merekam alur tap NFC → notifikasi sukses → saldo berkurang → riwayat transaksi muncul, direkam SEBELUM hari sidang saat semuanya bekerja normal. Jika hardware benar-benar tidak kooperatif di ruangan sidang (WiFi venue asing dapat mengganggu radio NFC/BLE di sekitar), putar video ini dan jelaskan: *"Ini rekaman alur yang sama, dieksekusi persis dengan kode yang sama seperti yang Bapak/Ibu lihat di aplikasi saya sekarang."*
7. **Fallback teknis — buktikan lewat backend, bukan hardware.** Jika NFC benar-benar tidak bisa didemokan live, buka **Supabase Dashboard → Table Editor → transactions** atau jalankan `audit_latest_transactions` via MCP inspector di depan penguji, dan tunjukkan baris transaksi asli dari pengujian yang sudah dilakukan sebelumnya. Ini membuktikan logika backend bekerja terlepas dari kondisi hardware/ruangan saat itu.

---

## 2. Skrip Reset Database untuk Demo Bersih

Skrip ini **menghapus seluruh riwayat transaksi** dan **mereset saldo semua wallet ke nominal demo yang seragam**, tapi **tidak menyentuh** akun (`profiles`), kendaraan (`motorcycles`), atau pemetaan NFC (`nfc_uid`) — jadi Anda tidak perlu registrasi ulang kendaraan sebelum sidang.

> ⚠️ **Jalankan ini HANYA di project Supabase yang memang dipakai untuk demo/sidang**, bukan project yang menyimpan data pengguna nyata. Skrip ini bersifat destruktif terhadap riwayat transaksi.

```sql
-- =====================================================
-- MARKIR — Demo Reset Script
-- =====================================================
-- Jalankan di Supabase SQL Editor sebelum sidang untuk memulai
-- dengan riwayat transaksi kosong dan saldo yang seragam & mudah
-- dihitung di depan penguji.
-- =====================================================
DO $$
DECLARE
  v_demo_balance NUMERIC := 50000; -- ganti sesuai kebutuhan demo
BEGIN
  -- saldo_ewallet hanya bisa ditulis lewat RPC (protect_wallet_balance
  -- trigger) -- set flag ini agar UPDATE manual di bawah tidak ditolak.
  PERFORM set_config('markir.wallet_rpc_context', 'true', true);

  UPDATE public.profiles
  SET saldo_ewallet = v_demo_balance,
      updated_at = NOW()
  WHERE role_id = 2; -- hanya reset wallet USER, biarkan akun petugas apa adanya

  TRUNCATE TABLE public.transactions;

  RAISE NOTICE 'Demo reset selesai: semua wallet USER = Rp %, riwayat transaksi dikosongkan.', v_demo_balance;
END $$;

-- Verifikasi:
SELECT id, email, full_name, role_id, saldo_ewallet FROM public.profiles ORDER BY role_id;
SELECT COUNT(*) AS total_transactions FROM public.transactions;
```

**Kapan menjalankan ini:** malam sebelum sidang, dan sekali lagi ~30 menit sebelum sesi (jaga-jaga jika Anda sempat coba-coba tap beberapa kali untuk pemanasan).

**Setelah reset**, jalankan `select public.run_integrity_check();` (lihat `scripts/verify_integrity.sql`) atau tool MCP `run_integrity_check` untuk konfirmasi `"is_healthy": true` sebelum masuk ruangan.

---

## 3. Jawaban Singkat untuk Pertanyaan Penguji

### "Mengapa sistem Anda lebih baik daripada uang tunai?"

- **Akuntabilitas penuh**: setiap rupiah yang berpindah tercatat otomatis di `transactions` dengan `petugas_id`, `user_id`, timestamp, dan saldo sebelum/sesudah — tidak bisa dihapus atau diedit dari sisi aplikasi (tidak ada policy INSERT/UPDATE/DELETE client-side pada tabel ini, hanya RPC `SECURITY DEFINER` yang bisa menulis).
- **Tidak ada kebocoran di lapangan**: pemotongan saldo terjadi otomatis dan atomik di database saat tap — tidak ada uang fisik yang berpindah tangan antara pengguna dan petugas yang bisa "hilang" di antara pungutan dan pelaporan ke kas daerah.
- **Kecepatan & kenyamanan**: tidak perlu uang kembalian, tidak perlu petugas membawa uang tunai dalam jumlah besar (risiko keamanan), transaksi selesai dalam hitungan milidetik.

### "Bagaimana Anda menjamin NFC tidak bisa dipalsukan?"

- **UID adalah identitas hardware, bukan data yang bisa ditulis ulang sembarangan**: setiap chip NFC (NTAG213/215/216) memiliki UID unik yang di-*burn* dari fabrik dan bersifat read-only — aplikasi hanya *membaca* UID ini, tidak pernah menuliskannya.
- **Validasi terjadi 100% di server, bukan di HP petugas**: `debit_parking_retribution` mencari `nfc_uid` di tabel `motorcycles` dan mengunci baris pemiliknya (`FOR UPDATE`) sebelum memotong saldo — HP petugas hanya mengirim UID dan tarif, tidak pernah mengirim atau menghitung saldo akhir. Bahkan jika HP petugas di-*root*/dimodifikasi, ia tidak bisa memaksa server menerima saldo palsu.
- **Kolom `nfc_uid` bersifat `UNIQUE`** di database, sehingga satu UID fisik hanya bisa terikat ke satu kendaraan/pemilik — dibuktikan langsung oleh check #2 di `scripts/verify_integrity.sql`.

### "Bagaimana Anda menjamin data tetap konsisten jika koneksi internet tidak stabil?"

- **Server sebagai satu-satunya sumber kebenaran**: klien tidak pernah menghitung atau menyimpan saldo akhir secara lokal sebagai *source of truth* — setiap kali RPC gagal (timeout/putus), tidak ada state "setengah jadi" yang tersimpan di HP, karena seluruh mutasi terjadi dalam satu transaksi atomik di PostgreSQL (all-or-nothing).
- **TanStack Query menangani sinkronisasi ulang**: begitu koneksi kembali, `useParkingPaymentMutation`/`useTopUpMutation` menginvalidasi cache terkait (saldo, riwayat transaksi, dashboard admin) sehingga UI langsung menarik data terbaru dari server — tidak ada data lama yang "nyangkut" ditampilkan sebagai benar.
- **Idempotency by design**: karena setiap RPC call adalah operasi database yang lengkap (baca-kunci-tulis-catat dalam satu transaksi), request yang gagal di tengah jalan karena koneksi putus tidak meninggalkan efek samping — baik seluruhnya tercatat, baik seluruhnya tidak (Postgres otomatis rollback transaksi yang tidak sempat `COMMIT`).

---

## 4. Checklist Cepat Sebelum Masuk Ruangan Sidang

- [ ] Jalankan skrip reset demo (bagian 2) — saldo seragam, riwayat bersih.
- [ ] Jalankan `run_integrity_check` (MCP atau `SELECT public.run_integrity_check();`) → pastikan `is_healthy: true`.
- [ ] Jalankan `get_system_status` (MCP) → catat angka jumlah pengguna/kendaraan/transaksi sebagai baseline sebelum demo live.
- [ ] Baterai HP demo di atas 50%, mode pesawat OFF, WiFi/data seluler aktif dan stabil.
- [ ] NFC toggle ON, casing HP dilepas.
- [ ] 2 tag NFC cadangan sudah terdaftar dan siap.
- [ ] Video screen-recording alur tap NFC sukses sudah tersimpan offline di HP.
- [ ] Akun petugas (`petugas@markir.com`) sudah bisa login — test sekali sebelum masuk ruangan.
- [ ] Tab browser Supabase Dashboard sudah login dan siap dibuka sebagai fallback pembuktian backend.
