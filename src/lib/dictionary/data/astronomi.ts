import type { DictionaryTermInput } from "../types";

export const astronomiTerms: DictionaryTermInput[] = [
  {
    term: "Asteroid",
    slug: "asteroid",
    definition:
      "Benda langit berbatu berukuran lebih kecil daripada planet yang mengorbit Matahari.",
    explanation:
      "Sebagian besar asteroid berada di sabuk asteroid antara Mars dan Jupiter. Asteroid tidak memiliki atmosfer dan bentuknya tidak beraturan.",
    examples: [
      "Sabuk asteroid terletak di antara orbit Mars dan Jupiter.",
      "Ilmuwan memantau asteroid yang lintasannya berpotensi mendekati Bumi.",
    ],
    keywords: ["sabuk asteroid", "batu langit", "orbit", "Mars-Jupiter"],
    art: "asteroid",
  },
  {
    term: "Atmosfer",
    slug: "atmosfer",
    definition:
      "Lapisan gas yang menyelimuti Bumi atau benda langit lain.",
    explanation:
      "Atmosfer Bumi tersusun terutama dari nitrogen dan oksigen, serta melindungi permukaan dari radiasi ultraviolet dan meteor. Tekanan atmosfer rata-rata di permukaan laut sekitar 101.325 Pa.",
    examples: [
      "Langit tampak biru karena hamburan cahaya Matahari oleh molekul atmosfer.",
      "Lapisan ozon di atmosfer melindungi kulit dari sinar ultraviolet berlebih.",
    ],
    keywords: ["lapisan gas", "Bumi", "ozon", "tekanan udara"],
    art: "atmosphere",
  },
  {
    term: "Bintang",
    slug: "bintang",
    definition:
      "Bola gas raksasa yang memancarkan cahaya dan panas karena reaksi fusi nuklir di intinya.",
    explanation:
      "Matahari adalah bintang terdekat ke Bumi. Bintang tampak berkelap-kelip karena cahayanya dibiaskan oleh lapisan atmosfer Bumi.",
    examples: [
      "Matahari memberi energi bagi kehidupan di Bumi melalui radiasi cahayanya.",
      "Pada malam cerah kita dapat melihat bintang-bintang di langit tanpa alat bantu.",
    ],
    keywords: ["Matahari", "fusi nuklir", "cahaya", "gas"],
    art: "star",
  },
  {
    term: "Bulan",
    slug: "bulan",
    definition:
      "Satelit alami Bumi yang bergerak mengelilingi Bumi dan tidak memancarkan cahaya sendiri.",
    explanation:
      "Cahaya Bulan adalah pantulan cahaya Matahari. Gravitasi Bulan bersama Matahari menyebabkan pasang surut air laut. Bulan selalu menunjukkan sisi yang sama ke Bumi karena periode rotasi dan revolusinya hampir sama.",
    examples: [
      "Fase Bulan dari bulan baru hingga purnama terjadi karena posisi Bulan terhadap Matahari dan Bumi berubah.",
      "Nelayan memanfaatkan pasang surut air laut yang dipengaruhi gravitasi Bulan.",
    ],
    keywords: ["satelit alami", "fase bulan", "pasang surut", "pantulan"],
    art: "moon",
  },
  {
    term: "Fase Bulan",
    slug: "fase-bulan",
    definition:
      "Bentuk penampakan bagian Bulan yang terkena cahaya Matahari ketika dilihat dari Bumi.",
    explanation:
      "Fase Bulan berubah secara teratur selama sekitar 29,5 hari karena posisi relatif Matahari, Bumi, dan Bulan terus berubah. Urutannya meliputi bulan baru, sabit, setengah, cembung, dan purnama.",
    examples: [
      "Kalender Hijriah didasarkan pada siklus fase Bulan dari bulan baru ke bulan baru berikutnya.",
      "Saat bulan baru, Bulan berada di antara Matahari dan Bumi sehingga sisi yang menghadap Bumi gelap.",
    ],
    keywords: ["bulan baru", "purnama", "sabit", "siklus"],
    art: "moon-phase",
  },
  {
    term: "Galaksi",
    slug: "galaksi",
    definition:
      "Kumpulan miliaran bintang, gas, debu, dan materi gelap yang terikat oleh gravitasi.",
    explanation:
      "Galaksi memiliki berbagai bentuk, seperti spiral, elips, dan tidak beraturan. Tata surya kita berada di dalam Galaksi Bimasakti yang berbentuk spiral.",
    examples: [
      "Bimasakti tampak sebagai pita cahaya samar di langit malam yang cerah.",
      "Teleskop luar angkasa memotret galaksi-galaksi jauh untuk mempelajari asal-usul alam semesta.",
    ],
    keywords: ["Bimasakti", "bintang", "spiral", "ruang angkasa"],
    art: "galaxy",
  },
  {
    term: "Gerhana",
    slug: "gerhana",
    definition:
      "Peristiwa tertutupnya sebagian atau seluruh cahaya Matahari atau Bulan karena bayangan benda langit lain.",
    explanation:
      "Gerhana Matahari terjadi saat Bulan berada di antara Matahari dan Bumi. Gerhana Bulan terjadi saat Bumi berada di antara Matahari dan Bulan. Gerhana hanya terjadi ketika ketiga benda berada dalam satu garis lurus.",
    examples: [
      "Saat gerhana Matahari total, siang sempat menjadi gelap dan korona Matahari terlihat.",
      "Gerhana Bulan membuat Bulan tampak kemerahan karena cahaya Matahari dibiaskan oleh atmosfer Bumi.",
    ],
    keywords: ["gerhana Matahari", "gerhana Bulan", "umbra", "penumbra"],
    art: "eclipse",
  },
  {
    term: "Komet",
    slug: "komet",
    definition:
      "Benda langit dari es, debu, dan batuan yang mengorbit Matahari dan memiliki ekor ketika mendekati Matahari.",
    explanation:
      "Ketika mendekati Matahari, es pada komet menyublim membentuk gas dan debu. Gas dan debu itu terdorong angin matahari menjadi ekor yang selalu mengarah menjauhi Matahari.",
    examples: [
      "Komet Halley muncul di langit Bumi setiap sekitar 76 tahun.",
      "Ekor komet selalu mengarah menjauhi Matahari karena terdorong angin dan radiasi Matahari.",
    ],
    keywords: ["es", "debu", "ekor", "orbit"],
    art: "comet",
  },
  {
    term: "Lubang hitam",
    slug: "lubang-hitam",
    definition:
      "Wilayah ruang-waktu dengan gravitasi sangat kuat sehingga cahaya pun tidak dapat lepas darinya.",
    explanation:
      "Lubang hitam terbentuk ketika bintang bermassa sangat besar runtuh di akhir hidupnya. Batas di sekitar lubang hitam yang tidak dapat dilewati cahaya disebut horizon peristiwa.",
    examples: [
      "Pusat Galaksi Bimasakti diduga ditempati lubang hitam supermasif bernama Sagittarius A*.",
      "Pada 2019, teleskop Event Horizon berhasil memotret bayangan lubang hitam di galaksi M87.",
    ],
    keywords: ["gravitasi ekstrem", "horizon peristiwa", "supermasif", "ruang-waktu"],
    art: "blackhole",
  },
  {
    term: "Meteor",
    slug: "meteor",
    definition:
      "Jejak cahaya yang terlihat ketika benda langit (meteoroid) memasuki atmosfer Bumi dan terbakar.",
    explanation:
      "Meteoroid adalah potongan batuan atau logam dari luar angkasa. Jika habis terbakar di atmosfer disebut meteor, sedangkan jika sampai ke permukaan Bumi disebut meteorit.",
    examples: [
      "Meteor sering tampak sebagai bintang jatuh yang melesat cepat di langit malam.",
      "Hujan meteor Perseid terjadi setiap tahun ketika Bumi melewati sisa debu komet.",
    ],
    keywords: ["meteoroid", "meteorit", "bintang jatuh", "atmosfer"],
    art: "meteor",
  },
  {
    term: "Nebula",
    slug: "nebula",
    definition:
      "Awan raksasa berisi gas dan debu di ruang antar-bintang.",
    explanation:
      "Nebula sering menjadi tempat kelahiran bintang baru. Gas dan debu di dalamnya dapat memancarkan atau menghamburkan cahaya bintang di sekitarnya.",
    examples: [
      "Teleskop menunjukkan nebula Orion sebagai awan gas berwarna-warni.",
      "Nebula menjadi bahan baku pembentukan bintang dan planet.",
    ],
    keywords: ["gas", "debu", "bintang baru", "ruang antar-bintang"],
    art: "nebula",
  },
  {
    term: "Orbit",
    slug: "orbit",
    definition:
      "Jalur lengkung yang dilalui benda langit ketika bergerak mengelilingi benda langit lain karena gaya gravitasi.",
    explanation:
      "Orbit planet mengelilingi Matahari berbentuk elips. Satelit buatan juga ditempatkan pada orbit tertentu agar dapat mengelilingi Bumi.",
    examples: [
      "Bumi mengelilingi Matahari dalam orbit berbentuk elips selama sekitar 365,25 hari.",
      "Satelit cuaca ditempatkan di orbit Bumi agar dapat memantau awan secara terus-menerus.",
    ],
    keywords: ["elips", "gravitasi", "satelit", "revolusi"],
    art: "orbit",
  },
  {
    term: "Planet",
    slug: "planet",
    definition:
      "Benda langit bermassa cukup besar yang mengorbit bintang, berbentuk hampir bulat, dan telah membersihkan lintasannya.",
    explanation:
      "Tata surya memiliki delapan planet: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, dan Neptunus. Planet tidak memancarkan cahaya sendiri; kita melihatnya karena memantulkan cahaya Matahari.",
    examples: [
      "Venus dan Jupiter dapat terlihat di langit malam sebagai titik terang karena memantulkan cahaya Matahari.",
      "Mars tampak kemerahan karena permukaannya banyak mengandung oksida besi.",
    ],
    keywords: ["tata surya", "Matahari", "mengorbit", "delapan planet"],
    art: "planets",
  },
  {
    term: "Roket",
    slug: "roket",
    definition:
      "Kendaraan yang bergerak dengan menyemburkan gas hasil pembakaran ke belakang sebagai gaya reaksi.",
    explanation:
      "Roket dapat bekerja di ruang hampa karena tidak memerlukan udara untuk mendorong. Prinsip kerjanya sesuai Hukum III Newton, dan roket digunakan untuk meluncurkan satelit serta pesawat antariksa.",
    examples: [
      "Roket peluncur membawa satelit hingga melewati atmosfer Bumi.",
      "Roket air yang dibuat dari botol bekas bekerja dengan prinsip aksi-reaksi yang sama.",
    ],
    keywords: ["aksi-reaksi", "ruang angkasa", "satelit", "bahan bakar"],
    art: "rocket",
  },
  {
    term: "Satelit",
    slug: "satelit",
    definition:
      "Benda yang mengorbit benda langit lain; satelit alami seperti Bulan, sedangkan satelit buatan dibuat manusia.",
    explanation:
      "Satelit buatan diluncurkan dengan roket dan ditempatkan pada orbit tertentu. Satelit komunikasi, cuaca, dan navigasi sangat penting bagi kehidupan modern.",
    examples: [
      "Sinyal TV, telepon, dan internet di daerah terpencil sering dikirim melalui satelit.",
      "Satelit GPS membantu ponsel dan kendaraan mengetahui posisinya di Bumi.",
    ],
    keywords: ["orbit", "buatan", "komunikasi", "GPS"],
    art: "satellite",
  },
  {
    term: "Supernova",
    slug: "supernova",
    definition:
      "Ledakan raksasa yang menandai berakhirnya hidup bintang bermassa besar.",
    explanation:
      "Supernova terjadi ketika inti bintang yang kehabisan bahan bakar tidak mampu lagi menahan gravitasi, lalu meledak dengan sangat terang. Ledakan ini menyebarkan unsur-unsur berat ke ruang angkasa.",
    examples: [
      "Sisa ledakan supernova membentuk nebula dan menyebarkan unsur berat yang kemudian menjadi bahan bintang dan planet baru.",
      "Ledakan supernova dapat bersinar lebih terang daripada seluruh galaksi untuk sementara waktu.",
    ],
    keywords: ["ledakan bintang", "nebula", "unsur berat", "bintang masif"],
    art: "supernova",
  },
  {
    term: "Tahun cahaya",
    slug: "tahun-cahaya",
    definition:
      "Satuan jarak yang setara dengan jarak yang ditempuh cahaya selama satu tahun, yaitu sekitar 9,46 × 10¹² kilometer.",
    explanation:
      "Tahun cahaya adalah satuan jarak, bukan satuan waktu. Karena jarak antarbintang sangat besar, astronom lebih sering memakai tahun cahaya daripada kilometer.",
    examples: [
      "Bintang terdekat setelah Matahari, Proxima Centauri, berjarak sekitar 4,2 tahun cahaya.",
      "Kita melihat bintang berjarak 100 tahun cahaya sebagaimana keadaannya 100 tahun lalu karena cahayanya butuh waktu lama untuk sampai ke Bumi.",
    ],
    keywords: ["jarak", "cahaya", "tahun", "bintang"],
    art: "lightyear",
  },
  {
    term: "Tata surya",
    slug: "tata-surya",
    definition:
      "Sistem benda langit yang terdiri atas Matahari sebagai pusat dan planet, satelit, asteroid, komet, serta benda kecil lain yang mengelilinginya.",
    explanation:
      "Tata surya terbentuk sekitar 4,6 miliar tahun lalu dari awan gas dan debu yang mengerut akibat gravitasi. Matahari mengandung lebih dari 99% massa tata surya.",
    examples: [
      "Delapan planet di tata surya mengelilingi Matahari dengan periode revolusi yang berbeda-beda.",
      "Bumi adalah satu-satunya planet sejauh ini yang diketahui memiliki kehidupan.",
    ],
    keywords: ["Matahari", "planet", "sistem", "Bimasakti"],
    art: "solar-system",
  },
];
