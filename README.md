# Geazy Frontend

Geazy adalah aplikasi web berbahasa Indonesia yang membantu orang tua dan pengasuh memantau pertumbuhan serta asupan makanan anak. Pengguna dapat mengelola beberapa profil anak dan melihat catatan berdasarkan profil yang dipilih. Repositori ini berisi frontend Geazy yang terhubung ke layanan REST API Geazy.

## Fitur utama

- **Dashboard** menampilkan ringkasan pertumbuhan, asupan harian, dan rekomendasi menu untuk anak yang dipilih.
- **G-Growth** menyediakan pencatatan pengukuran dan visualisasi riwayat pertumbuhan anak.
- **G-NutriLog** menyediakan pencatatan konsumsi makanan, pencarian bahan dari Tabel Komposisi Pangan Indonesia (TKPI), serta ringkasan dan tren asupan.
- **G-Menu** menampilkan rekomendasi menu MPASI berdasarkan profil anak dan bahan yang tersedia. Porsi resep yang dikonsumsi dapat dicatat langsung ke G-NutriLog.
- **Akun dan profil anak** mencakup pendaftaran, verifikasi email, login dengan Google, pemulihan kata sandi, dan pengelolaan profil anak.

## Teknologi

| Kebutuhan | Teknologi |
| --- | --- |
| Framework dan bahasa | Next.js 16 dengan App Router, React 19, dan TypeScript 5 |
| Antarmuka | Tailwind CSS 4, komponen shadcn/ui berbasis Base UI, dan ikon Lucide |
| Integrasi API | Axios untuk permintaan HTTP dan TanStack Query untuk cache, pemuatan ulang data, serta mutasi |
| State lokal | Zustand |
| Formulir dan validasi | React Hook Form dan Zod |
| Grafik dan animasi | Recharts dan GSAP |
| Pemeriksaan kode | ESLint dan Prettier |

## Menjalankan aplikasi secara lokal

Siapkan Node.js 20.9 atau lebih baru serta npm. Jalankan perintah berikut dari direktori repositori.

```bash
npm ci
```

Buat file `.env.local` di direktori utama dan isi URL dasar API beserta prefiks versinya.

```dotenv
NEXT_PUBLIC_API_URL=https://geazy-api.bccdev.id/api/v1
```

`.env.example` juga mencantumkan `BETTER_AUTH_SECRET`. Integrasi sesi Geazy saat ini menggunakan API backend, sehingga variabel tersebut tidak diperlukan untuk menjalankan frontend.

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Gunakan `npm run lint` untuk memeriksa kode, `npm run build` untuk membuat build produksi, dan `npm start` untuk menjalankan hasil build.

## Penggunaan API

Axios membaca `NEXT_PUBLIC_API_URL` dari [`src/shared/lib/axios.ts`](src/shared/lib/axios.ts). Path seperti `/children` ditambahkan ke URL dasar, sehingga permintaan dikirim ke `/api/v1/children` pada backend.

### Autentikasi

Login dengan email dan kata sandi menggunakan `POST /auth/login`. Respons sesi berisi `data.access_token`, yang dikirim sebagai header `Authorization: Bearer <access_token>` pada endpoint yang memerlukan autentikasi.

Frontend menyimpan access token di memori dan menggunakan cookie refresh untuk memperbarui sesi melalui `POST /auth/refresh`. Ketika browser tidak dapat menggunakan cookie backend secara langsung, frontend meneruskan login, verifikasi email, refresh, dan logout melalui Route Handler Next.js pada `/api/v1/auth/[operation]`.

### Endpoint yang digunakan

Path berikut relatif terhadap `NEXT_PUBLIC_API_URL`. Ganti `{childId}` dan `{recipeId}` dengan ID berdasarkan data API.

| Fitur | Metode dan path | Kegunaan |
| --- | --- | --- |
| Akun | `GET /auth/me` | Mengambil informasi pengguna yang sedang masuk |
| Profil anak | `GET /children` | Mengambil daftar profil anak milik pengguna |
| G-Growth | `GET /children/{childId}/growth` | Mengambil riwayat pengukuran anak |
| G-NutriLog | `GET /children/{childId}/nutrilog/summary?date=YYYY-MM-DD` | Mengambil ringkasan asupan pada tanggal tertentu |
| G-NutriLog | `POST /children/{childId}/nutrilog` | Menyimpan catatan makanan |
| Pencarian TKPI | `GET /foods/search?q=pisang` | Mencari bahan makanan berdasarkan kata kunci |
| G-Menu | `POST /children/{childId}/menu/recommend` | Meminta rekomendasi menu untuk anak |
| G-Menu | `GET /menu/recipes/{recipeId}` | Mengambil detail resep |
| G-Menu | `POST /children/{childId}/recipes/{recipeId}/log` | Mencatat porsi resep yang dikonsumsi ke G-NutriLog |

Contoh permintaan daftar profil anak dengan access token dari sesi yang aktif.

```bash
curl --fail-with-body \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <access_token>" \
  "https://geazy-api.bccdev.id/api/v1/children"
```

Pada respons JSON standar Geazy, `success` menunjukkan hasil permintaan, `data` memuat hasil ketika berhasil, dan `error` memuat informasi kegagalan jika tersedia. Skema request dan response dapat dilihat di [spesifikasi Swagger Geazy](https://geazy-api.bccdev.id/swagger/doc.json).

## Struktur repositori

- [`src/app`](src/app) berisi halaman, layout, dan Route Handler Next.js.
- [`src/features`](src/features) berisi komponen dan logika yang dikelompokkan berdasarkan fitur.
- [`src/shared/repository`](src/shared/repository) berisi lapisan integrasi API per fitur. File `action.ts` mendefinisikan permintaan HTTP, `dto.ts` mendefinisikan tipe data, dan `query.ts` menghubungkan data API dengan TanStack Query.
- [`src/shared/lib`](src/shared/lib) berisi klien Axios dan pengelolaan sesi yang digunakan lintas fitur.
