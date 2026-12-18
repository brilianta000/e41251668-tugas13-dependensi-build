# Studi Kasus 2 — "Build Tidak Reproducible"

## Skenario

Build berhasil di laptop developer, tetapi gagal di pipeline CI dengan galat `Error: Cannot find module '...'` (*module not found*).

## 1. Laporan Diagnosis Berurut (5 Langkah)

| Langkah | Area Pemeriksaan | Perintah / Pengecekan | Akar Masalah yang Ditemukan |
| :--- | :--- | :--- | :--- |
| **1** | **Lockfile** | `git ls-files \| grep lock` | `package-lock.json` sebelumnya ter-ignore atau belum di-commit sehingga CI menyelesaikan versi berbeda dari mesin lokal. |
| **2** | **Perintah Install** | Audit file `.github/workflows/ci.yml` | CI menjalankan `npm install` yang dapat memodifikasi pohon dependensi sesuai semver range (`^` / `~`), bukan `npm ci`. |
| **3** | **Versi Node.js** | Cek `.nvmrc` dan step `actions/setup-node` | Tidak ada `.nvmrc` dan CI memakai versi Node default runner (berbeda dengan laptop developer). |
| **4** | **Cache CI** | Cek konfigurasi cache di workflow | Cache `node_modules` tidak menggunakan key berbasis hash `package-lock.json`, sehingga cache lama (*stale*) ikut terpakai. |
| **5** | **Environment Variable** | Cek `NODE_ENV`, `npm_config_*`, `.env` | `NODE_ENV=production` terset saat tahap install sehingga `devDependencies` (tooling build/test) dilewati di CI. |

## 2. Diff Perbaikan Standar (`.github/workflows/ci.yml`)

```diff
       - uses: actions/checkout@v4
-      - uses: actions/setup-node@v4
-        with:
-          node-version: 'latest'
-      - run: npm install
+      - name: Setup Node.js from .nvmrc
+        uses: actions/setup-node@v4
+        with:
+          node-version-file: '.nvmrc'
+          cache: 'npm'
+      - name: Install dependencies (reproducible)
+        run: npm ci
```

Perbaikan tambahan pada repository:
1. Memastikan `package-lock.json` ter-commit (`git ls-files package-lock.json`) dan tidak masuk `.gitignore`.
2. Menambahkan file `.nvmrc` berisi `20.11.1` yang dibaca otomatis oleh `actions/setup-node@v4` via `node-version-file: '.nvmrc'`.
3. Menggunakan `cache: 'npm'` (yang secara bawaan memakai hash `package-lock.json` sebagai cache key).
4. Menambahkan job `reproducibility` di CI untuk memverifikasi dua instalasi `npm ci` berturut-turut menghasilkan checksum SHA-256 `node_modules` yang identik dan `git diff --exit-code package-lock.json` bersih.
