# Studi Kasus 3 Dependensi Usang dan Rentan

## Rencana penanganan

1. Jalankan `npm audit` dan klasifikasikan temuan berdasarkan severity.
2. Prioritaskan critical dan high, lalu identifikasi apakah dependensi bersifat direct atau transitive.
3. Lakukan `npm audit fix` non-breaking pada branch terpisah dan jalankan test.
4. Untuk perubahan breaking, baca changelog, perbarui kode, dan uji secara menyeluruh.
5. Dokumentasikan hasil pada Pull Request dan aktifkan Dependabot atau Renovate agar pembaruan tidak menumpuk.

## Penerapan

Workflow memiliki job `security-audit` setelah job build. Job ini menjalankan `npm audit --audit-level=high`, sehingga vulnerability high atau critical menghentikan pipeline.
