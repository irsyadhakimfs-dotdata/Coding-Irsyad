# Irsyad Hakim - Data Scientist Portfolio

Portfolio web pribadi dibangun dengan **Python Flask** dan **Pure CSS** — tanpa framework CSS eksternal.

---

## Tech Stack

| Layer | Teknologi |
|---|---|
| Backend | Python 3.11+, Flask 3.0 |
| Frontend | Pure CSS (desktop-first), Vanilla JS |
| Animasi | GSAP, AOS (Animate On Scroll) |
| UI JS | Particles.js, Typed.js, Swiper.js |
| Ikon | Font Awesome 6 |
| Font | Montserrat (Google Fonts) |

Semua library JS dimuat via **CDN** — tidak ada install tambahan selain Flask.

---

## Cara Menjalankan

```bash
# 1. Install dependency (hanya Flask)
pip install -r requirements.txt

# 2. Jalankan server
python app.py

# 3. Buka browser
#    http://localhost:5000
```

Server berjalan di port **5000** dengan **debug mode ON**.

---

## Struktur Folder

```
Portofolio/
├── app.py                        # Flask app + data project & sertifikasi
├── requirements.txt
├── README.md
├── templates/
│   ├── base.html                 # Layout dasar: nav sidebar + footer + CDN links
│   ├── home.html                 # Hero, About, Stats, CTA
│   ├── skills.html               # Zigzag skill categories
│   ├── projects.html             # Swiper carousel
│   └── certifications.html       # Grid sertifikasi
└── static/
    ├── css/
    │   ├── style_base.css        # CSS variables & komponen global
    │   ├── style_home.css
    │   ├── style_skills.css
    │   ├── style_projects.css
    │   └── style_certifications.css
    ├── js/
    │   └── script.js             # Dark mode, language switcher, hamburger, AOS
    └── images/
        ├── pfp.jpg               # Foto profil
        ├── sertif.jpg            # Foto sertifikat
        └── study_case1.jpg       # Cadangan aset
```

---

## Halaman

| Route | Halaman | Fitur Utama |
|---|---|---|
| `/` | Home | Hero + Particles.js + Typed.js + GSAP, About, Stats, CTA WhatsApp |
| `/skills` | Skills | Zigzag layout 3 kategori |
| `/projects` | Projects | Swiper carousel, data dari `app.py` |
| `/certifications` | Certifications | Grid card, gambar `object-fit: contain` |

---

## Fitur

- **Dark / Light mode** — toggle di sidebar, persisten di `localStorage`
- **Language switcher ID/EN** — persisten di `localStorage`
- **Glassmorphism sidebar** — navigasi fixed kiri, active page highlight
- **Responsive** — hamburger menu di layar < 768px
- **AOS** — animasi fade-in setiap section saat di-scroll
- **Particles.js** — background interaktif di hero home
- **Typed.js** — animasi ketik tagline di hero
- **GSAP** — animasi entrance elemen hero
- **Swiper.js** — carousel drag-able di halaman Projects

---

## Menambah Project Baru

Edit list `projects` di **`app.py`** — tidak perlu sentuh HTML:

```python
projects = [
    {
        "name": "Nama Proyek",
        "description": "Deskripsi singkat proyek.",
        "technologies": ["Python", "Pandas"],
        "demo_link": "https://...",
        "github_link": "https://github.com/...",
        "image": "https://placehold.co/600x400/124170/AAFFC7?text=Nama+Proyek",
        "status": "Completed"   # "Completed" | "In Progress" | "WIP"
    },
    # ... tambah di sini
]
```

**Nilai `status` yang didukung:** `Completed` (hijau) · `In Progress` (kuning) · `WIP` (abu)

---

## Menambah Sertifikasi Baru

Edit list `certifications` di **`app.py`**:

```python
certifications = [
    {
        "name": "Nama Sertifikasi",
        "issuer": "Nama Lembaga",
        "date": "January 1, 2025",
        "credential_id": "XXXX-XXXX-XXXX",
        "image": "images/nama_file.jpg",   # letakkan file di static/images/
        "verify_link": "https://..."
    },
    # ... tambah di sini
]
```

Untuk gambar **lokal**: simpan file di `static/images/` dan isi `image` dengan path relatif dari `static/` (contoh: `"images/sertif2.jpg"`).

Untuk gambar **eksternal**: isi `image` dengan URL lengkap (`https://...`).

---

## Kustomisasi Warna

Semua warna didefinisikan di satu tempat: **`static/css/style_base.css`** bagian `:root`:

```css
:root {
    --color-primary:    #124170;   /* warna primer */
    --color-secondary:  #215B63;   /* warna sekunder */
    --color-accent:     #67C090;   /* button, highlight */
    --color-highlight:  #AAFFC7;   /* hover */
    --color-bg-dark:    #0A1929;   /* background utama */
    --color-bg-card:    #1A2B42;   /* background card */
}
```

---

## Kontak

| Platform | Link |
|---|---|
| Email | irsyadhakimfs@gmail.com |
| LinkedIn | [irsyad-hakim-aa1968322](https://www.linkedin.com/in/irsyad-hakim-aa1968322) |
| GitHub | [irsyadhakimfs-dotdata](https://github.com/irsyadhakimfs-dotdata) |
| WhatsApp | [+62 851-5686-8529](https://wa.me/6285156868529) |
