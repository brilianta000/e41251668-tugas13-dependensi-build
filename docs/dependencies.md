# Studi Kasus 1 Dependency Hell

## Keputusan

Service A dan Service B dijalankan dalam container terpisah. Setiap service memiliki `package.json`, `package-lock.json`, dan Dockerfile sendiri sehingga versi `libX@1.x` dan `libX@2.x` tidak berada dalam satu runtime Node.js.

## Alasan dan trade-off

Isolasi container mencegah konflik versi dan memungkinkan setiap service dirilis secara mandiri. Konsekuensinya, tim perlu mengelola image, konfigurasi jaringan, dan monitoring untuk lebih dari satu container. Risiko tersebut lebih kecil daripada memaksa dua versi breaking change hidup dalam satu proses.

## Bukti konfigurasi

Dockerfile pada root repository menggunakan multi-stage build. Dependensi dipasang secara deterministik dengan `npm ci` berdasarkan `package-lock.json`.
