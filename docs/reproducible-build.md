# Studi Kasus 2 Build Tidak Reproducible

## Diagnosis

1. Pastikan `package-lock.json` di-commit dengan `git ls-files package-lock.json`.
2. Pastikan CI dan Dockerfile menggunakan `npm ci`, bukan `npm install`.
3. Pastikan `.nvmrc` menetapkan Node.js 20.11.1 dan workflow memakai `node-version-file`.
4. Pastikan cache CI memakai dependency cache npm yang mengikuti lockfile.
5. Periksa environment variable yang dapat mengubah proses build.

## Perbaikan

Repository ini meng-commit lockfile, memakai `npm ci` pada workflow dan Dockerfile, serta memakai `.nvmrc` pada GitHub Actions. Job `reproducibility` menjalankan `npm ci` berulang dan memeriksa bahwa lockfile tidak berubah.
