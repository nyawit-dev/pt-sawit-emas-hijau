# PT Sawit Emas Hijau — Company Profile Satire (Fiktif)

> **⚠️ DISCLAIMER SATIRE:** Situs ini adalah karya satire fiktif dari Nyawit Dev.
> PT Sawit Emas Hijau **bukan perusahaan sungguhan**. Seluruh nama, angka, alamat,
> testimoni, dan klaim di situs ini adalah rekaan untuk tujuan kritik sosial dan
> edukasi tentang kerusakan hutan akibat ekspansi kelapa sawit.

Company profile satu halaman untuk perusahaan sawit fiksi yang hanya mementingkan
keuntungan dan merusak hutan. Dibangun dengan **SvelteKit + adapter-static**,
TypeScript, dan CSS kustom. Semua gambar di situs ini adalah **foto asli dari
Pexels** (lisensi gratis), disimpan lokal di `static/images/`.

## Isi situs

- **Hero** — tagline satire _"Untung dulu, hutan kemudian"_, foto asli perkebunan
  sawit dari udara, dan marquee berjalan.
- **Tentang Kami** — profil fiktif: visi, misi, dan nilai perusahaan.
- **Layanan** — CPO, perkebunan raksasa, ekspansi lahan, perizinan kilat, dan lainnya.
- **Statistik animasi** — counter yang berjalan saat di-scroll: 12.400 ha hutan dibuka,
  0 pohon ditanam kembali, 98% keuntungan untuk direksi.
- **"Keberlanjutan"** — parodi greenwashing: klaim resmi perusahaan vs fakta.
- **Galeri** — foto asli: buldoser, pabrik berasap, transformasi lahan, dan tandan
  buah segar.
- **Testimoni** — testimoni fiktif dari direksi, investor, dan mantan pemilik lahan.
- **Kontak** — kontak fiktif + formulir yang tidak mengirim data ke mana pun.
- **Footer** — disclaimer satire yang tegas.

## Animasi

- Animasi masuk saat scroll (`IntersectionObserver`, fade/slide-up) via action `reveal`.
- Counter angka beranimasi pada statistik.
- Marquee berjalan, parallax pelan di hero, dan transisi hover pada kartu.
- Semua animasi ringan; situs tetap berfungsi penuh sebagai HTML statis.

## Menjalankan lokal

```bash
npm install
npm run dev      # mode pengembangan di http://localhost:5173
npm run build    # build statis ke folder build/
npm run preview  # preview hasil build
```

## Deploy ke GitHub Pages

Workflow `.github/workflows/deploy.yml` otomatis build dan deploy ke GitHub Pages
di setiap push ke `main` (Node 20, `npm ci`, `npm run build`). Base path diatur
lewat env `PAGES_BASE=/pt-sawit-emas-hijau` di workflow, sehingga situs jalan
sebagai project site di `https://nyawit-dev.github.io/pt-sawit-emas-hijau/`.

Untuk deploy manual, atur env saat build:

```bash
PAGES_BASE=/pt-sawit-emas-hijau npm run build
```

## Kredit foto

Seluruh foto di situs ini adalah foto asli dari [Pexels](https://www.pexels.com/)
(lisensi Pexels: gratis untuk pemakaian komersial, tanpa atribusi wajib), disimpan
lokal di `static/images/`:

| File | Foto | Fotografer | Sumber |
| ---- | ---- | ---------- | ------ |
| `hero-perkebunan.jpg` | Perkebunan kelapa sawit dari udara | Pok Rie | https://www.pexels.com/photo/3246159/ |
| `hutan-vs-sawit.jpg` | Kebun sawit berbatasan dengan hutan | Pok Rie | https://www.pexels.com/photo/12699316/ |
| `buldoser.jpg` | Buldoser di lahan berdebu | Udaya Jayasiri Gunawardhana | https://www.pexels.com/photo/5731477/ |
| `pabrik-asap.jpg` | Pabrik dengan cerobong berasap | Paolo Rossa | https://www.pexels.com/photo/37125625/ |
| `transformasi-lahan.jpg` | Kebun sawit dan rumah desa dari udara | Dedy Eko | https://www.pexels.com/photo/32444117/ |
| `tandan-buah-segar.jpg` | Tandan buah sawit oranye | Alisa Skripina | https://www.pexels.com/photo/39399155/ |

## Teknologi

- Svelte 5 + SvelteKit 2
- `@sveltejs/adapter-static`
- TypeScript
- CSS kustom (tanpa framework CSS)

## Lisensi

Kode situs ini dirilis di bawah lisensi MIT. Konten satire di dalamnya adalah
karya fiktif Nyawit Dev.
