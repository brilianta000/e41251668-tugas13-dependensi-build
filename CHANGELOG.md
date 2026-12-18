# Changelog

Seluruh perubahan penting pada proyek **Tugas Pertemuan 13 (Standar Pengelolaan Dependensi dan Build)** dicatat dalam berkas ini.

## [1.0.0] - 2026-12-18

### Added
- Aplikasi Express.js minimal dengan endpoint `GET /` dan `GET /health` beserta unit test `node:test`.
- File `.nvmrc` (`20.11.1`) dan `package-lock.json` ter-commit untuk menjamin reproducible build.
- `Dockerfile` multi-stage (`node:20.11.1-alpine`) yang menggunakan `npm ci --omit=dev` dan user non-root `node`.
- Pipeline GitHub Actions (`.github/workflows/ci.yml`) berisi 4 job: `build`, `security-audit`, `reproducibility`, dan `docker-build` dengan konfigurasi `concurrency`.
- Konfigurasi `.github/dependabot.yml` untuk pembaruan otomatis dependensi `npm` dan `github-actions` secara mingguan.
- Dokumentasi lengkap Studi Kasus 1–3 pada folder `docs/`.

### Security
- Dependensi langsung `express` dikunci secara exact pada versi `5.1.0` (0 vulnerabilities pada `npm audit`).
- Pengujian simulasi kerentanan dengan `lodash@4.17.15` (High/Critical CVE) telah dijalankan, didokumentasikan, dan dibersihkan kembali.
