# Studi Kasus 1 — "Dependency Hell"

## Skenario

Tim mengelola dua layanan pada satu server yang sama:
- **Service A** membutuhkan `libX@1.x`
- **Service B** membutuhkan `libX@2.x` (memiliki *breaking change* terhadap API `1.x`)

## 1. Identifikasi Konflik

Pada masing-masing direktori layanan, jalankan pemeriksaan pohon dependensi:

```bash
# Pada direktori Service A
npm ls libX
# service-a@1.0.0
# └── libX@1.4.2

# Pada direktori Service B
npm ls libX
# service-b@1.0.0
# └── libX@2.1.0
```

Apabila kedua layanan dipaksa berbagi satu runtime atau satu `node_modules` global di host, hanya satu versi `libX` yang aktif pada level root sehingga salah satu layanan akan mengalami *runtime error* akibat *breaking change*.

## 2. Arsitektur Strategi Terpilih: Isolasi Container (Rekomendasi)

```text
+-------------------------------------------------------------------+
|                        Host Server (Docker)                       |
|                                                                   |
|  +-----------------------------+   +---------------------------+  |
|  |   Container: service-a      |   |   Container: service-b    |  |
|  |   Base: node:20.11.1-alpine |   |   Base: node:20.11.1-alp. |  |
|  |   Port: 3001 -> 3000        |   |   Port: 3002 -> 3000      |  |
|  |   package-lock.json (A)     |   |   package-lock.json (B)   |  |
|  |   node_modules/libX@1.4.2   |   |   node_modules/libX@2.1.0 |  |
|  +--------------+--------------+   +-------------+-------------+  |
|                 |                                |                |
|                 +---------------+----------------+                |
|                                 v                                 |
|                   Reverse Proxy / Docker Network                  |
+-------------------------------------------------------------------+
```

## 3. Perbandingan Strategi & Alasan Trade-Off

| Strategi | Cara Kerja | Kelebihan | Kekurangan / Trade-Off |
| :--- | :--- | :--- | :--- |
| **Isolasi Container (Dipilih)** | Masing-masing service memiliki `package.json`, `package-lock.json`, dan `Dockerfile` multi-stage sendiri. | Isolasi penuh OS, runtime Node, dan `node_modules`; rilis dan rollback independen; tidak ada risiko bentrok versi. | Membutuhkan orkestrasi container (Docker Compose/Kubernetes), sedikit tambahan overhead memori dan konfigurasi jaringan. |
| **Monorepo dengan Workspaces** | `npm workspaces` menyimpan Service A dan Service B dalam satu repo dengan hoisting selektif. | Berbagi kode lokal lebih mudah, satu pipeline CI terpusat. | Risiko *hoisting* atau *phantom dependency* jika konfigurasi tidak ketat; coupling jadwal rilis antar service. |
| **Dependency Resolution / Overrides** | Memaksa satu versi melalui `overrides`/`resolutions` (npm/yarn) atau BOM (Maven). | Hanya perlu satu runtime tunggal. | Tidak layak untuk *major breaking change* (`1.x` vs `2.x`) tanpa menulis ulang salah satu service. |

## 4. Bukti Konfigurasi Container

Contoh `docker-compose.yml` untuk menjalankan Service A dan Service B pada satu host tanpa konflik:

```yaml
services:
  service-a:
    build:
      context: ./service-a
      dockerfile: Dockerfile
    ports:
      - "3001:3000"
    environment:
      - NODE_ENV=production

  service-b:
    build:
      context: ./service-b
      dockerfile: Dockerfile
    ports:
      - "3002:3000"
    environment:
      - NODE_ENV=production
```

Pada repository ini, pola isolasi multi-stage dibuktikan secara langsung melalui `Dockerfile` pada root repository yang menyalin `package*.json` terlebih dahulu lalu menjalankan `npm ci --omit=dev` di stage terpisah (`dependencies` -> `runtime`).
