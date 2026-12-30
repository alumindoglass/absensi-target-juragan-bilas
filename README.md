# Absensi & Target Juragan Bilas (frontend)

Tampilan aplikasi, dibuka lewat GitHub Pages.

| Bagian | Tempat |
| --- | --- |
| Frontend | Repo ini: `index.html`, `style.css`, `app.js`, `config.js` |
| Backend | Google Apps Script (`doPost`) |
| Database | Google Sheet, hanya diakses oleh backend |

- Alamat backend ada di `config.js`.
- Setelah mengubah `style.css`, `app.js`, atau `config.js`, naikkan angka `?v=` di `index.html` supaya HP karyawan memuat versi baru.
- Jangan simpan PIN, ID Google Sheet, atau data karyawan di repo ini.
- `trial/` adalah versi latihan. Kodenya sama, datanya di Google Sheet terpisah. Kalau `index.html` berubah, ubah juga `trial/index.html`.
