# Tugas Pertemuan 13 - Dependensi dan Build

## Menjalankan lokal

```bash
npm ci
npm test
npm run check
npm audit --audit-level=high
docker build -t dependency-build-app:1.0.0 .
docker run -p 3000:3000 dependency-build-app:1.0.0
```

Buka `http://localhost:3000/health` untuk memeriksa aplikasi.

## Standar yang diterapkan

- `.nvmrc` mengunci Node.js 20.11.1.
- `package-lock.json` di-commit untuk instalasi reproducible.
- Dockerfile memakai multi-stage build dan `npm ci`.
- Workflow CI menjalankan test, build, security audit, dan pemeriksaan reproducibility.
- Tiga studi kasus didokumentasikan pada folder `docs/`.
