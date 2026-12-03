# ArpiMC-PTS Avatar Maker

## Implementation

ArpiMC-PTS adalah generator avatar Minecraft untuk mobile dan desktop. Halaman utama memakai React/Vite dari starter web-db-user. Template PTS disimpan sebagai array data di frontend supaya katalog dapat diperbanyak tanpa mengubah komponen. Upload skin PNG hanya dipakai untuk memberi status skin pengguna dan menjadi input bagi preview avatar; ekspor PNG dilakukan dengan Canvas API agar tidak membutuhkan library tambahan. Fitur editor yang tersedia meliputi pose, bagian tubuh, rotasi, zoom, bayangan, intensitas cahaya, lantai, latar, unduh, dan salin konfigurasi.

## Project structure

- `client/src/pages/Home.tsx`: halaman generator, katalog template, editor, preview, dan aksi ekspor.
- `client/src/index.css`: sistem warna, layout responsif, panel editor, serta motif pixel/Minecraft.
- `public/manus-routes.json`: manifest rute untuk halaman utama.
- `server/`: tetap memakai server starter untuk health check dan pengembangan lanjutan.

## Design

- **Design Movement**: editorial game-tool dengan nuansa pixel arcade modern.
- **Core Principles**: jelas saat disentuh di ponsel, kontras tinggi, terasa kreatif, dan memberi umpan balik langsung.
- **Color Philosophy**: hijau lumut dan krem hangat menghubungkan dunia blok dengan kertas poster PTS; ungu elektrik menjadi signature action color agar CTA mudah ditemukan.
- **Layout Paradigm**: split workspace; katalog berada di rail kiri, canvas preview menjadi panggung utama, dan kontrol berada di rail kanan.
- **Signature Elements**: garis grid halus seperti tekstur blok, label `PTS / 01`, dan tombol berbentuk tag dengan sudut tajam.
- **Interaction Philosophy**: setiap pilihan terasa langsung terlihat; template aktif diberi outline ungu dan kontrol memakai slider/segmented controls yang mudah dipindai.
- **Animation**: hover mengangkat kartu 2px, preview diberi shimmer ringan, dan panel masuk dengan fade-up singkat tanpa animasi berlebihan.
- **Typography System**: Space Grotesk untuk judul dan UI; monospace system untuk metadata dan label kecil.
- **Brand Essence**: studio kecil untuk membuat identitas Minecraft PTS yang bisa dibagikan; berani, rapi, playful.
- **Brand Voice**: singkat, percaya diri, dan mengajak. Contoh: “Pilih pose. Bikin jadi milikmu.” dan “Export avatar PTS kamu.”
- **Wordmark & Logo**: monogram `A` berbentuk blok dengan notch kecil, diikuti wordmark `ArpiMC-PTS`.
- **Signature Brand Color**: `#9b72ff` ungu pixel.
