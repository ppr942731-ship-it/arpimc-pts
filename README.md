# ArpiMC-PTS

Generator avatar Minecraft PTS yang dibangun dengan React dan Vite.

## Cara pakai tanpa mengedit file frontend

Semua source tersimpan di folder `client/`, tetapi kamu tidak perlu membuat `index.html`, CSS, atau JS hasil jadi secara manual. Setiap push ke branch `main` menjalankan `.github/workflows/deploy-pages.yml`. GitHub Action akan memasang dependency, menjalankan `pnpm build:static`, menghasilkan website siap pakai di `dist/public`, lalu menerbitkannya ke GitHub Pages.

Setelah workflow pertama berhasil, buka **Settings → Pages** di repository dan pastikan **Source** menggunakan **GitHub Actions**. URL situsnya adalah:

`https://ppr942731-ship-it.github.io/arpimc-pts/`

Untuk memperbarui website, cukup ubah source atau tambahkan template lalu push ke `main`. Action akan membuat ulang file HTML, CSS, dan JavaScript secara otomatis. Tidak perlu mengedit file hasil build.

## Pengembangan lokal

```bash
pnpm install
pnpm dev:static
```

Build produksi lokal:

```bash
pnpm build:static
```

Hasil siap deploy berada di `dist/public`.
