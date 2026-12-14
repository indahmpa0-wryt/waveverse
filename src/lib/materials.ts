import type { PhysicsMaterial } from "./types";

const waveContent = String.raw`
Gelombang ada di mana-mana: suara yang kita dengar, cahaya yang masuk ke mata, hingga getaran yang merambat saat gempa bumi. Memahami gelombang berarti memahami salah satu cara paling dasar alam memindahkan energi.

## Pengertian Gelombang

**Gelombang** adalah gangguan atau usikan yang merambat melalui suatu medium (atau ruang) dan memindahkan **energi** tanpa memindahkan materi secara permanen.

Bayangkan sebuah tali yang digetarkan. Bagian tali naik dan turun, tetapi tali itu sendiri tidak ikut berpindah ke ujung. Yang merambat adalah pola getarannya. Inilah ciri penting gelombang: **energi berpindah, medium hanya bergetar di sekitar posisi setimbangnya**.

> Gelombang memindahkan energi, bukan memindahkan materi.

## Klasifikasi Gelombang

Gelombang dapat dikelompokkan dengan dua cara utama.

### Berdasarkan Medium Perantara

- **Gelombang mekanik** memerlukan medium untuk merambat. Contohnya gelombang bunyi di udara, gelombang pada tali, dan gelombang air laut.
- **Gelombang elektromagnetik** tidak memerlukan medium; ia dapat merambat dalam ruang hampa. Contohnya cahaya, gelombang radio, sinar-X, dan sinar ultraviolet.

### Berdasarkan Arah Getar terhadap Arah Rambat

- **Gelombang transversal**: arah getar partikel tegak lurus terhadap arah rambat gelombang. Gelombang pada tali dan gelombang cahaya termasuk jenis ini.
- **Gelombang longitudinal**: arah getar partikel sejajar dengan arah rambat. Gelombang bunyi adalah contoh paling akrab, membentuk daerah **rapatan** dan **renggangan**.

| Aspek | Gelombang Transversal | Gelombang Longitudinal |
| --- | --- | --- |
| Arah getar | Tegak lurus arah rambat | Sejajar arah rambat |
| Bentuk khas | Bukit dan lembah | Rapatan dan renggangan |
| Contoh | Gelombang tali, cahaya | Gelombang bunyi, pegas |

## Besaran-Besaran Gelombang

Beberapa besaran berikut menjadi “kosakata” dasar untuk mendeskripsikan gelombang.

- **Amplitudo $A$** — simpangan maksimum suatu titik dari posisi setimbang, bersatuan meter (m).
- **Panjang gelombang $\lambda$** — jarak satu siklus lengkap; untuk gelombang transversal, jarak dari puncak ke puncak berikutnya. Bersatuan meter (m).
- **Periode $T$** — waktu yang dibutuhkan untuk menempuh satu siklus penuh, bersatuan sekon (s).
- **Frekuensi $f$** — jumlah siklus per satuan waktu, bersatuan hertz (Hz).

Periode dan frekuensi saling berkebalikan:

$$T = \frac{1}{f} \qquad f = \frac{1}{T}$$

Cepat rambat gelombang adalah jarak yang ditempuh gelombang tiap satuan waktu. Karena satu panjang gelombang ditempuh dalam satu periode, berlaku:

$$v = \frac{\lambda}{T} = \lambda \, f$$

**Contoh:** Sebuah gelombang memiliki panjang gelombang $2\ \text{m}$ dan frekuensi $5\ \text{Hz}$. Cepat rambatnya adalah

$$v = \lambda f = (2)(5) = 10\ \text{m/s}.$$

## Persamaan Gelombang Berjalan

Untuk gelombang sinusoidal yang merambat ke arah sumbu $x$ positif, simpangan titik pada posisi $x$ dan waktu $t$ dinyatakan sebagai:

$$y(x,t) = A \sin(\omega t - kx + \phi_0)$$

dengan:

- $y$ = simpangan (m)
- $A$ = amplitudo (m)
- $\omega = 2\pi f = \frac{2\pi}{T}$ = frekuensi sudut (rad/s)
- $k = \frac{2\pi}{\lambda}$ = bilangan gelombang (rad/m)
- $\phi_0$ = sudut fase awal (rad)

Jika gelombang merambat ke arah $x$ negatif, tanda di depan $kx$ berubah menjadi positif:

$$y(x,t) = A \sin(\omega t + kx + \phi_0)$$

**Contoh:** Gelombang dengan amplitudo $0{,}1\ \text{m}$, frekuensi $5\ \text{Hz}$, dan panjang gelombang $2\ \text{m}$ merambat ke kanan tanpa fase awal. Maka

$$\omega = 2\pi(5) = 10\pi\ \text{rad/s}, \qquad k = \frac{2\pi}{2} = \pi\ \text{rad/m}$$

sehingga persamaan gelombangnya:

$$y(x,t) = 0{,}1 \sin(10\pi t - \pi x)\ \text{m}.$$

Cepat rambat gelombang tersebut adalah $v = \lambda f = 10\ \text{m/s}$.

> **Miskonsepsi yang sering muncul:** partikel medium tidak ikut berpindah sejauh gelombang merambat. Pada gelombang berjalan, setiap titik hanya berosilasi naik-turun (atau maju-mundur) di sekitar posisi setimbangnya.

## Gelombang Stasioner

**Gelombang stasioner** (gelombang berdiri) terbentuk ketika dua gelombang dengan amplitudo dan frekuensi sama merambat berlawanan arah dan saling berinterferensi. Pola gelombang ini tidak tampak merambat; ia memiliki titik-titik yang selalu diam dan titik-titik yang bergetar maksimum.

- **Simpul** adalah titik yang selalu memiliki simpangan nol.
- **Perut** adalah titik yang bergetar dengan amplitudo maksimum.

Untuk gelombang stasioner pada tali dengan ujung terikat, simpangan dapat dituliskan sebagai:

$$y(x,t) = 2A \sin(kx) \cos(\omega t)$$

Jarak antarsimpul yang berdekatan adalah $\frac{\lambda}{2}$, begitu pula jarak antarperut yang berdekatan. Pada ujung bebas, letak simpul dan perut bertukar dibandingkan ujung terikat.

Gelombang stasioner menjelaskan mengapa senar gitar menghasilkan nada tertentu: panjang senar menentukan panjang gelombang yang “diizinkan”, sehingga hanya frekuensi tertentu yang berbunyi paling kuat.

## Contoh dalam Kehidupan Sehari-hari

1. **Bunyi dan musik** — senar gitar, kolom udara pada seruling, serta pita suara manusia menghasilkan gelombang bunyi longitudinal.
2. **Gempa bumi** — gelombang seismik merambat melalui kerak bumi dan membawa energi yang dapat merusak bangunan.
3. **Komunikasi nirkabel** — gelombang radio dan mikro memindahkan informasi melalui ruang tanpa medium.
4. **Pemeriksaan medis** — USG memanfaatkan gelombang ultrasonik yang dipantulkan oleh jaringan tubuh.
5. **Gelombang air laut** — energi gelombang dapat dimanfaatkan sebagai sumber energi terbarukan.

## Rangkuman

- Gelombang adalah perambatan gangguan yang memindahkan energi tanpa memindahkan materi secara permanen.
- Gelombang dibedakan berdasarkan medium (mekanik/elektromagnetik) dan arah getar (transversal/longitudinal).
- Besaran utama gelombang: amplitudo $A$, panjang gelombang $\lambda$, periode $T$, dan frekuensi $f$.
- Hubungan penting: $T = \frac{1}{f}$ dan $v = \lambda f$.
- Persamaan gelombang berjalan: $y = A \sin(\omega t - kx + \phi_0)$.
- Gelombang stasioner terbentuk dari superposisi dua gelombang berlawanan arah dan memiliki simpul serta perut.

Cobalah mengubah nilai amplitudo, frekuensi, dan panjang gelombang pada simulasi di bawah. Perhatikan bagaimana bentuk gelombang dan nilai cepat rambatnya berubah secara langsung.
`;

const newtonContent = String.raw`
Hukum Newton menjelaskan mengapa benda diam tetap diam, mengapa kita terdorong ke depan saat kendaraan mengerem, dan bagaimana roket dapat melaju di ruang hampa.

## Hukum I Newton — Inersia

Jika resultan gaya pada suatu benda sama dengan nol, benda akan tetap diam atau bergerak lurus dengan kecepatan konstan.

$$\sum F = 0 \quad \Rightarrow \quad v = \text{konstan}$$

Sifat benda yang cenderung mempertahankan keadaan geraknya disebut **inersia**. Itulah sebabnya penumpang terdorong ke depan ketika bus tiba-tiba berhenti.

## Hukum II Newton

Percepatan benda sebanding dengan resultan gaya yang bekerja dan berbanding terbalik dengan massanya.

$$\sum F = m a$$

Dengan $F$ dalam newton (N), $m$ dalam kilogram (kg), dan $a$ dalam $\text{m/s}^2$.

**Contoh:** Sebuah kotak bermassa $4\ \text{kg}$ didorong dengan gaya $12\ \text{N}$ pada permukaan tanpa gesekan. Percepatannya adalah $a = \frac{12}{4} = 3\ \text{m/s}^2$.

## Hukum III Newton

Setiap aksi menimbulkan reaksi yang sama besar dan berlawanan arah.

$$F_{\text{aksi}} = -F_{\text{reaksi}}$$

Gaya aksi dan reaksi bekerja pada **dua benda berbeda**, sehingga keduanya tidak saling meniadakan. Saat kaki mendorong bumi ke belakang, bumi mendorong kita ke depan — itulah cara kita berjalan.

## Rangkuman

- Resultan gaya nol berarti benda mempertahankan keadaan geraknya.
- $\sum F = ma$ menghubungkan gaya, massa, dan percepatan.
- Gaya selalu muncul berpasangan pada dua benda yang berbeda.
`;

const opticsContent = String.raw`
Optika geometri mempelajari perjalanan cahaya sebagai berkas garis lurus, termasuk pemantulan dan pembiasan yang menjadi dasar cermin, lensa, serta serat optik.

## Pemantulan Cahaya

Pada cermin datar, sudut datang sama dengan sudut pantul.

$$\theta_i = \theta_r$$

Bayangan pada cermin datar bersifat maya, tegak, dan berukuran sama dengan benda.

## Pembiasan dan Hukum Snellius

Ketika cahaya melewati dua medium dengan indeks bias berbeda, arahnya berubah.

$$n_1 \sin\theta_1 = n_2 \sin\theta_2$$

Jika cahaya masuk dari medium lebih rapat ke medium kurang rapat dengan sudut melebihi sudut kritis, terjadi **pemantulan total**. Prinsip ini dimanfaatkan pada serat optik untuk mengirim data dengan kerugian rendah.

## Lensa Tipis

Hubungan jarak benda, jarak bayangan, dan jarak fokus dinyatakan oleh:

$$\frac{1}{f} = \frac{1}{s} + \frac{1}{s'}$$

Perbesaran bayangan:

$$M = \left| \frac{s'}{s} \right|$$

## Rangkuman

- Sudut datang sama dengan sudut pantul pada pemantulan.
- Hukum Snellius menjelaskan pembiasan: $n_1 \sin\theta_1 = n_2 \sin\theta_2$.
- Lensa tipis memenuhi $\frac{1}{f} = \frac{1}{s} + \frac{1}{s'}$.
`;

const thermoContent = String.raw`
Termodinamika membahas hubungan antara panas, kerja, dan energi. Ia menjelaskan mengapa kopi menjadi dingin, bagaimana mesin bekerja, dan mengapa energi tidak pernah benar-benar hilang.

## Suhu dan Kalor

**Suhu** menyatakan derajat panas suatu benda, sedangkan **kalor** adalah energi yang berpindah akibat perbedaan suhu.

$$Q = m c \Delta T$$

dengan $Q$ kalor (J), $m$ massa (kg), $c$ kalor jenis ($\text{J/kg}\cdot\text{K}$), dan $\Delta T$ perubahan suhu.

## Perubahan Wujud

Pada saat zat berubah wujud, suhunya tetap meskipun kalor terus diberikan. Kalor yang diperlukan dirumuskan:

$$Q = m L$$

dengan $L$ kalor laten ($\text{J/kg}$).

## Hukum I Termodinamika

Energi internal suatu sistem berubah karena kalor yang masuk dan kerja yang dilakukan sistem.

$$\Delta U = Q - W$$

Ini adalah bentuk hukum kekekalan energi untuk sistem termodinamika.

## Rangkuman

- Kalor yang mengubah suhu: $Q = mc\Delta T$.
- Kalor yang mengubah wujud: $Q = mL$.
- Hukum I Termodinamika: $\Delta U = Q - W$.
`;

const electricityContent = String.raw`
Listrik dan magnet adalah dua wajah dari fenomena yang sama. Muatan yang bergerak menghasilkan medan magnet, dan medan magnet yang berubah dapat menghasilkan arus listrik.

## Hukum Ohm

Hubungan tegangan, arus, dan hambatan pada konduktor:

$$V = I R$$

dengan $V$ volt, $I$ ampere, dan $R$ ohm.

## Rangkaian Seri dan Paralel

Pada rangkaian seri, hambatan total dijumlahkan langsung:

$$R_s = R_1 + R_2 + R_3$$

Pada rangkaian paralel:

$$\frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3}$$

## Gaya Lorentz

Muatan yang bergerak dalam medan magnet mengalami gaya:

$$\vec{F} = q(\vec{v} \times \vec{B})$$

Besarnya $F = qvB\sin\theta$. Prinsip ini menjadi dasar motor listrik dan pemercepat partikel.

## Induksi Elektromagnetik

Perubahan fluks magnetik menimbulkan gaya gerak listrik (GGL) induksi:

$$\varepsilon = -N \frac{\Delta \Phi}{\Delta t}$$

Tanda negatif menyatakan arah arus induksi yang menentang perubahan fluks (Hukum Lenz).

## Rangkuman

- Hukum Ohm: $V = IR$.
- Hambatan seri dijumlahkan; hambatan paralel dijumlahkan secara kebalikan.
- Perubahan fluks magnetik menghasilkan GGL induksi.
`;

const projectileContent = String.raw`
Gerak parabola adalah perpaduan dua gerak lurus: gerak lurus beraturan pada arah horizontal dan gerak lurus berubah beraturan pada arah vertikal.

## Prinsip Dasar

Tanpa hambatan udara, kecepatan horizontal tetap:

$$v_x = v_0 \cos\theta$$

Sedangkan arah vertikal dipengaruhi percepatan gravitasi:

$$v_y = v_0 \sin\theta - gt$$

## Posisi Setiap Saat

$$x = (v_0 \cos\theta)\, t$$

$$y = (v_0 \sin\theta)\, t - \frac{1}{2} g t^2$$

## Tinggi Maksimum dan Jarak Terjauh

Tinggi maksimum dicapai ketika $v_y = 0$:

$$h_{\max} = \frac{v_0^2 \sin^2\theta}{2g}$$

Jarak horizontal maksimum untuk lintasan di bidang datar:

$$x_{\max} = \frac{v_0^2 \sin 2\theta}{g}$$

Sudut $45^\circ$ memberikan jarak terjauh jika kecepatan awal sama dan hambatan udara diabaikan.

## Rangkuman

- Gerak parabola = GLB horizontal + GLBB vertikal.
- Komponen kecepatan awal: $v_0\cos\theta$ dan $v_0\sin\theta$.
- Jarak terjauh dipengaruhi oleh $v_0^2$ dan $\sin 2\theta$.
`;

export const materials: PhysicsMaterial[] = [
  {
    id: "mat-wave-01",
    title: "Getaran dan Gelombang",
    slug: "getaran-dan-gelombang",
    category: "Gelombang & Optik",
    summary:
      "Dari getaran sederhana hingga gelombang stasioner. Pahami besaran, persamaan, dan perilaku gelombang lewat simulasi virtual yang bisa kamu kendalikan sendiri.",
    content: waveContent,
    coverVariant: "wave",
    hasSimulation: true,
    simulationType: "wave_simulator",
    isPublished: true,
    level: "Dasar",
    createdAt: "2026-10-02T08:00:00.000Z",
    updatedAt: "2026-11-12T09:30:00.000Z",
  },
  {
    id: "mat-newton-02",
    title: "Hukum Newton dan Dinamika Gerak",
    slug: "hukum-newton",
    category: "Mekanika",
    summary:
      "Mengapa benda bergerak atau tetap diam? Bedah tiga hukum Newton beserta penerapannya dalam kehidupan sehari-hari.",
    content: newtonContent,
    coverVariant: "mechanics",
    hasSimulation: false,
    simulationType: "none",
    isPublished: true,
    level: "Dasar",
    createdAt: "2026-09-18T08:00:00.000Z",
    updatedAt: "2026-10-30T10:00:00.000Z",
  },
  {
    id: "mat-optics-03",
    title: "Optika Geometri: Cermin dan Lensa",
    slug: "optika-geometri",
    category: "Optika",
    summary:
      "Menelusuri perjalanan cahaya melalui cermin dan lensa, dari hukum pemantulan hingga prinsip kerja serat optik.",
    content: opticsContent,
    coverVariant: "optics",
    hasSimulation: false,
    simulationType: "none",
    isPublished: true,
    level: "Menengah",
    createdAt: "2026-09-05T08:00:00.000Z",
    updatedAt: "2026-10-21T13:15:00.000Z",
  },
  {
    id: "mat-thermo-04",
    title: "Suhu, Kalor, dan Hukum Termodinamika",
    slug: "suhu-dan-kalor",
    category: "Termodinamika",
    summary:
      "Dari secangkir kopi yang mendingin hingga mesin kalor: pahami bagaimana energi panas berpindah dan berubah bentuk.",
    content: thermoContent,
    coverVariant: "thermo",
    hasSimulation: false,
    simulationType: "none",
    isPublished: true,
    level: "Menengah",
    createdAt: "2026-08-22T08:00:00.000Z",
    updatedAt: "2026-10-08T09:45:00.000Z",
  },
  {
    id: "mat-em-05",
    title: "Dasar Listrik dan Magnet",
    slug: "listrik-magnet-dasar",
    category: "Listrik & Magnet",
    summary:
      "Hukum Ohm, rangkaian listrik, gaya Lorentz, dan induksi elektromagnetik dalam satu alur yang mudah diikuti.",
    content: electricityContent,
    coverVariant: "electromagnet",
    hasSimulation: false,
    simulationType: "none",
    isPublished: true,
    level: "Dasar",
    createdAt: "2026-08-10T08:00:00.000Z",
    updatedAt: "2026-09-26T11:20:00.000Z",
  },
  {
    id: "mat-projectile-06",
    title: "Gerak Parabola di Sekitar Kita",
    slug: "gerak-parabola",
    category: "Mekanika",
    summary:
      "Lemparan bola, semburan air, dan lintasan proyektil: memahami gerak parabola melalui komponen kecepatan dan persamaannya.",
    content: projectileContent,
    coverVariant: "mechanics",
    hasSimulation: false,
    simulationType: "none",
    isPublished: true,
    level: "Menengah",
    createdAt: "2026-07-28T08:00:00.000Z",
    updatedAt: "2026-09-12T15:00:00.000Z",
  },
];

export const featuredMaterials = materials.slice(0, 3);

export function getMaterialBySlug(slug: string) {
  return materials.find((material) => material.slug === slug);
}

export function getPublishedMaterials() {
  return materials.filter((material) => material.isPublished);
}
