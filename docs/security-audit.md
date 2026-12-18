# Studi Kasus 3 — "Dependensi Usang & Rentan"

## Skenario

`npm audit` melaporkan 12 vulnerability (3 critical). Tim panik dan ingin langsung menjalankan `npm audit fix --force` pada branch `main`.

## 1. Mengapa `npm audit fix --force` Langsung Berbahaya?

Flag `--force` mengizinkan npm menaikkan versi *major* secara otomatis (*breaking change*) tanpa penyesuaian kode atau pengujian terlebih dahulu. Akibatnya, aplikasi bisa rusak di produksi (API berubah, perilaku berbeda, atau gagal build) justru ketika tim sedang terburu-buru menangani insiden keamanan.

## 2. Tabel Klasifikasi Vulnerability (Contoh Analisis Terstruktur)

| No | Paket | Jalur Dependensi | Tipe | Severity | CVE / Advisory | Fix Non-Breaking? | Prioritas |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `lodash` (`4.17.15`) | `root > lodash` | Direct | Critical / High | CVE-2020-8203, CVE-2021-23337 (Prototype Pollution, Command Injection) | Ya (minor/patch ke `4.17.21+`) | **P0 (Segera)** |
| 2 | `minimist` / `qs` | `root > legacy-pkg > qs` | Transitive | Critical | Prototype Pollution / DoS | Ya (update patch atau `overrides`) | **P0 (Segera)** |
| 3 | `jsonwebtoken` (`<9.0.0`) | `root > jsonwebtoken` | Direct | High | Improper Signature Verification | Tidak (major ke `9.x`, breaking) | **P1 (Branch terpisah)** |
| 4 | `semver` / `glob` | `devDependencies > eslint` | Transitive (Dev) | Moderate | ReDoS (hanya saat lint/build) | Ya / migrasi toolchain | **P2 (Terjadwal)** |
| 5 | `braces` / `picomatch` | `devDependencies` | Transitive (Dev) | Low | Algorithmic Complexity | Ya (`npm audit fix`) | **P3 (Rutin)** |

## 3. Rencana Perbaikan Bertahap (7 Langkah)

1. **Klasifikasi:** Jalankan `npm audit --json` / `npm audit`, kelompokkan berdasarkan *severity* (`critical`, `high`, `moderate`, `low`) dan apakah tersedia perbaikan non-breaking.
2. **Prioritas:** Tangani `critical` dan `high` pada dependensi produksi (*direct* maupun *transitive*) terlebih dahulu sebelum temuan `moderate`/`low` di `devDependencies`.
3. **Isolasi di Branch Terpisah:** Buat branch `fix/security-dependencies`, jangan pernah melakukan eksperimen upgrade langsung di `main`.
4. **Jalankan Perbaikan Aman:** Eksekusi `npm audit fix` (tanpa `--force`) untuk menerapkan pembaruan *patch/minor* yang kompatibel, lalu jalankan `npm test` dan `npm run check`.
5. **Tangani Breaking Change Secara Terkontrol:** Untuk paket yang memerlukan upgrade *major*, baca *changelog* / *migration guide*, perbarui kode yang terdampak, dan jalankan seluruh suite pengujian (unit + integrasi).
6. **Otomasi Pencegahan:** Aktifkan `.github/dependabot.yml` (sudah ditambahkan pada repository ini) agar pembaruan keamanan dibuat otomatis setiap minggu dalam PR kecil yang mudah direview.
7. **Dokumentasi:** Catat seluruh perubahan versi dan CVE yang ditutup pada `CHANGELOG.md` dan deskripsi Pull Request.

## 4. Verifikasi pada Repository Ini

- Dependensi produksi `express` dikunci pada versi `5.1.0` (`found 0 vulnerabilities`).
- Job `security-audit` pada `.github/workflows/ci.yml` menjalankan `npm audit --audit-level=high` secara otomatis pada setiap `push` dan `pull_request` ke `main`.
- `.github/dependabot.yml` aktif memantau ekosistem `npm` dan `github-actions` setiap minggu.
