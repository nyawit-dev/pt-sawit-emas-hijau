# PT Sawit Emas Hijau — Company Profile Satire (Fiktif)

> **⚠️ DISCLAIMER SATIRE:** Situs ini adalah karya satire fiktif dari Nyawit Dev.
> PT Sawit Emas Hijau **bukan perusahaan sungguhan**. Seluruh nama, angka, alamat,
> testimoni, dan klaim di situs ini adalah rekaan untuk tujuan kritik sosial dan
> edukasi tentang kerusakan hutan akibat ekspansi kelapa sawit.

Company profile satu halaman untuk perusahaan sawit fiksi yang hanya mementingkan
keuntungan dan merusak hutan. Dibangun dengan **SvelteKit + adapter-static**,
TypeScript, dan CSS kustom — tanpa gambar eksternal, semua ilustrasi berupa inline
SVG buatan sendiri.

## Isi situs

- **Hero** — tagline satire _"Untung dulu, hutan kemudian"_, ilustrasi SVG perkebunan
  sawit + asap bergerak, dan marquee berjalan.
- **Tentang Kami** — profil fiktif: visi, misi, dan nilai perusahaan.
- **Layanan** — CPO, perkebunan raksasa, ekspansi lahan, perizinan kilat, dan lainnya.
- **Statistik animasi** — counter yang berjalan saat di-scroll: 12.400 ha hutan dibuka,
  0 pohon ditanam kembali, 98% keuntungan untuk direksi.
- **"Keberlanjutan"** — parodi greenwashing: klaim resmi perusahaan vs fakta.
- **Galeri** — ilustrasi SVG: buldoser, pabrik berasap, hutan vs sawit, pohon uang.
- **Testimoni** — testimoni fiktif dari direksi, investor, dan mantan pemilik lahan.
- **Kontak** — kontak fiktif + formulir yang tidak mengirim data ke mana pun.
- **Footer** — disclaimer satire yang tegas.

## Animasi

- Animasi masuk saat scroll (`IntersectionObserver`, fade/slide-up) via action `reveal`.
- Counter angka beranimasi pada statistik.
- Asap bergerak (CSS keyframes), daun sawit bergoyang, marquee berjalan, parallax
  sederhana di hero, dan transisi hover pada kartu.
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

## Teknologi

- Svelte 5 + SvelteKit 2
- `@sveltejs/adapter-static`
- TypeScript
- CSS kustom (tanpa framework CSS)

## Lisensi

Kode situs ini dirilis di bawah lisensi MIT. Konten satire di dalamnya adalah
karya fiktif Nyawit Dev.
