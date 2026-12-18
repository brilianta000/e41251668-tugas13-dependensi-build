# Tugas Pertemuan 13 — Standar Pengelolaan Dependensi dan Build

[![CI - Dependency and Build](https://github.com/brilianta000/e41251668-tugas13-dependensi-build/actions/workflows/ci.yml/badge.svg)](https://github.com/brilianta000/e41251668-tugas13-dependensi-build/actions/workflows/ci.yml)

Repository implementasi latihan dan studi kasus Pertemuan 13 (Mata Kuliah Standarisasi Coding).

- **Nama:** IDEA BRILIANTA
- **NIM:** E41251668
- **Repository:** https://github.com/brilianta000/e41251668-tugas13-dependensi-build

## Struktur Repository

```text
.
├── .github/
│   ├── dependabot.yml          # Otomasi update dependensi mingguan (Studi Kasus 3)
│   └── workflows/
│       └── ci.yml              # Pipeline 4 job: build, security-audit, reproducibility, docker-build
├── docs/
│   ├── dependencies.md         # Studi Kasus 1: Dependency Hell & Isolasi Container
│   ├── reproducible-build.md   # Studi Kasus 2: Diagnosis 5 Langkah Build Tidak Reproducible
│   └── security-audit.md       # Studi Kasus 3: Klasifikasi & Remediasi Dependensi Rentan
├── src/
│   └── app.js                  # Aplikasi Express (GET / dan GET /health)
├── test/
│   └── app.test.js             # Unit & HTTP integration test (node:test)
├── .dockerignore
├── .gitignore
├── .nvmrc                      # Kunci versi Node.js 20.11.1
├── CHANGELOG.md                # Dokumentasi riwayat perubahan & keamanan
├── Dockerfile                  # Multi-stage build (node:20.11.1-alpine + npm ci --omit=dev)
├── index.js                    # Entry point server HTTP
├── package.json                # Manifest dengan versi dependensi exact (express 5.1.0)
├── package-lock.json           # Lockfile ter-commit untuk reproducible install
└── README.md
```

## Menjalankan Secara Lokal

```bash
npm ci
npm run check
npm test
npm audit --audit-level=high
docker build -t latihan-app:1.0.0 .
docker run -d -p 3000:3000 --name latihan latihan-app:1.0.0
curl http://localhost:3000
curl http://localhost:3000/health
docker stop latihan && docker rm latihan
```

## Checklist Serah Terima Tugas (Bagian F)

- [x] Repo GitHub dengan `package-lock.json` ter-commit
- [x] `.nvmrc` (`20.11.1`) ada & dipakai CI (`node-version-file: '.nvmrc'`)
- [x] `Dockerfile` multi-stage dengan `npm ci --omit=dev`
- [x] Workflow CI hijau (4 job: `build`, `security-audit`, `reproducibility`, `docker-build`)
- [x] `npm audit` bersih (`0 vulnerabilities`) & strategi Dependabot terdokumentasi
- [x] Laporan lengkap sesuai template Bagian D & refleksi seluruh latihan (1–6) serta studi kasus (1–3)
