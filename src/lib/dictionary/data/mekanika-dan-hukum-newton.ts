import type { DictionaryTermInput } from "../types";

export const mekanikaTerms: DictionaryTermInput[] = [
  {
    term: "Berat",
    slug: "berat",
    definition: "Gaya gravitasi yang bekerja pada suatu benda.",
    explanation:
      "Berat adalah besaran vektor dengan satuan newton, berbeda dengan massa yang bersatuan kilogram. Berat bergantung pada percepatan gravitasi di tempat benda berada, sehingga berat benda di Bulan lebih kecil daripada di Bumi.",
    examples: [
      "Tas bermassa 2 kg memiliki berat sekitar 20 N di Bumi dengan g ≈ 10 m/s².",
      "Benda yang sama terasa lebih ringan di Bulan karena gravitasi Bulan sekitar seperenam gravitasi Bumi.",
    ],
    keywords: ["gaya gravitasi", "newton", "massa", "g"],
    formula: "w = m × g",
    formulaNote:
      "w = berat (N), m = massa (kg), g = percepatan gravitasi (m/s²)",
    art: "weight-scale",
  },
  {
    term: "Daya",
    slug: "daya",
    definition:
      "Banyaknya usaha atau energi yang dilakukan setiap satu detik.",
    explanation:
      "Daya mengukur seberapa cepat energi dipindahkan atau diubah. Satuannya watt (W); satu watt sama dengan satu joule per detik.",
    examples: [
      "Lampu 20 W mengubah energi listrik lebih cepat menjadi cahaya daripada lampu 10 W.",
      "Motor yang lebih bertenaga dapat menanjak lebih cepat karena melakukan usaha lebih besar dalam waktu lebih singkat.",
    ],
    keywords: ["watt", "usaha", "waktu", "laju energi"],
    formula: "P = W / t",
    formulaNote: "P = daya (W), W = usaha atau energi (J), t = waktu (s)",
    art: "power",
  },
  {
    term: "Energi",
    slug: "energi",
    definition: "Kemampuan melakukan usaha atau menyebabkan perubahan.",
    explanation:
      "Energi tidak dapat diciptakan atau dimusnahkan, hanya dapat diubah dari satu bentuk ke bentuk lain. Prinsip ini disebut Hukum Kekekalan Energi, dan energi diukur dalam joule (J).",
    examples: [
      "Makanan yang kita konsumsi memberi energi untuk berjalan dan belajar.",
      "Air di bendungan memiliki energi potensial yang diubah menjadi energi listrik di pembangkit.",
    ],
    keywords: ["usaha", "joule", "kekekalan energi", "bentuk energi"],
    art: "energy-forms",
  },
  {
    term: "Energi kinetik",
    slug: "energi-kinetik",
    definition: "Energi yang dimiliki benda karena gerakannya.",
    explanation:
      "Energi kinetik sebanding dengan massa dan kuadrat kecepatan benda. Artinya, benda yang kecepatannya dua kali lipat memiliki energi kinetik empat kali lebih besar.",
    examples: [
      "Mobil yang melaju cepat memiliki energi kinetik besar sehingga membutuhkan jarak pengereman lebih panjang.",
      "Bola yang ditendang keras dapat menjatuhkan botol karena membawa energi kinetik.",
    ],
    keywords: ["gerak", "kecepatan", "massa", "Ek"],
    formula: "Ek = ½ × m × v²",
    formulaNote: "Ek = energi kinetik (J), m = massa (kg), v = kecepatan (m/s)",
    art: "kinetic",
  },
  {
    term: "Energi potensial",
    slug: "energi-potensial",
    definition: "Energi yang dimiliki benda karena posisi atau kedudukannya.",
    explanation:
      "Energi potensial gravitasi bergantung pada massa, percepatan gravitasi, dan ketinggian. Benda yang lebih tinggi atau lebih berat memiliki energi potensial lebih besar.",
    examples: [
      "Buku di rak atas memiliki energi potensial lebih besar daripada buku yang sama di lantai; saat jatuh, energi itu berubah menjadi energi kinetik.",
      "Air di waduk yang tinggi disimpan agar energinya dapat memutar turbin pembangkit listrik.",
    ],
    keywords: ["kedudukan", "ketinggian", "gravitasi", "Ep"],
    formula: "Ep = m × g × h",
    formulaNote:
      "Ep = energi potensial (J), m = massa (kg), g = percepatan gravitasi (m/s²), h = ketinggian (m)",
    art: "potential",
  },
  {
    term: "Gaya",
    slug: "gaya",
    definition: "Dorongan atau tarikan yang bekerja pada suatu benda.",
    explanation:
      "Gaya dapat mengubah kecepatan, arah gerak, atau bentuk benda. Gaya adalah besaran vektor dengan satuan newton (N), dan resultan gaya menentukan percepatan benda.",
    examples: [
      "Mendorong pintu dan menarik gerobak sama-sama memberikan gaya.",
      "Magnet yang menarik paku dan kaki yang menendang bola juga bekerja dengan gaya.",
    ],
    keywords: ["dorongan", "tarikan", "newton", "vektor"],
    art: "force-box",
  },
  {
    term: "Gaya gesek",
    slug: "gaya-gesek",
    definition:
      "Gaya yang menentang gerak atau kecenderungan gerak benda ketika bersentuhan dengan permukaan lain.",
    explanation:
      "Gaya gesek bergantung pada kekasaran permukaan dan gaya normal. Gaya gesek dapat merugikan karena menimbulkan panas dan keausan, tetapi juga menguntungkan karena membuat kita dapat berjalan tanpa terpeleset.",
    examples: [
      "Sepatu dengan sol beralur memiliki gaya gesek besar sehingga tidak mudah slip di lantai basah.",
      "Rem sepeda memperlambat gerak dengan memanfaatkan gaya gesek antara bantalan rem dan roda.",
    ],
    keywords: ["gesekan", "permukaan", "ban", "rem"],
    formula: "f = μ × N",
    formulaNote:
      "f = gaya gesek (N), μ = koefisien gesek, N = gaya normal (N)",
    art: "friction",
  },
  {
    term: "Gravitasi",
    slug: "gravitasi",
    definition: "Gaya tarik antara dua benda yang memiliki massa.",
    explanation:
      "Menurut Hukum Gravitasi Newton, besar gaya tarik sebanding dengan hasil kali massa kedua benda dan berbanding terbalik dengan kuadrat jaraknya. Semakin besar massa dan semakin dekat jaraknya, semakin kuat gaya gravitasinya.",
    examples: [
      "Buah apel jatuh ke tanah karena ditarik oleh gravitasi Bumi.",
      "Bulan tetap mengelilingi Bumi dan planet-planet mengelilingi Matahari karena gaya gravitasi.",
    ],
    keywords: ["tarik-menarik", "massa", "newton", "orbit"],
    formula: "F = G (m₁ × m₂) / r²",
    formulaNote:
      "F = gaya gravitasi (N), G = konstanta gravitasi, m = massa benda (kg), r = jarak antar-pusat (m)",
    art: "gravity",
  },
  {
    term: "Hukum I Newton",
    slug: "hukum-i-newton",
    definition:
      "Jika resultan gaya yang bekerja pada benda sama dengan nol, benda akan tetap diam atau bergerak lurus dengan kecepatan tetap.",
    explanation:
      "Hukum I Newton disebut juga Hukum Kelembaman (inersia) karena benda cenderung mempertahankan keadaan geraknya. Benda yang sedang diam ingin tetap diam, dan benda yang bergerak ingin terus bergerak lurus beraturan.",
    examples: [
      "Penumpang terdorong ke depan saat bus mengerem mendadak karena tubuhnya masih ingin bergerak maju.",
      "Koin di atas kertas tetap di tempatnya saat kertas ditarik cepat secara mendatar.",
    ],
    keywords: ["inersia", "kelembaman", "resultan gaya nol"],
    formula: "ΣF = 0",
    formulaNote: "resultan gaya nol membuat benda diam atau bergerak lurus beraturan",
    art: "inertia",
  },
  {
    term: "Hukum II Newton",
    slug: "hukum-ii-newton",
    definition:
      "Percepatan benda sebanding dengan resultan gaya dan berbanding terbalik dengan massanya.",
    explanation:
      "Semakin besar gaya yang diberikan, semakin besar percepatan benda. Sebaliknya, semakin besar massa benda, semakin kecil percepatannya untuk gaya yang sama.",
    examples: [
      "Kereta belanja yang kosong lebih mudah dipercepat daripada kereta yang penuh barang.",
      "Mendorong sepeda dengan gaya lebih besar membuat sepeda bergerak lebih cepat.",
    ],
    keywords: ["percepatan", "resultan gaya", "massa", "F = m a"],
    formula: "ΣF = m × a",
    formulaNote:
      "ΣF = resultan gaya (N), m = massa (kg), a = percepatan (m/s²)",
    art: "fma",
  },
  {
    term: "Hukum III Newton",
    slug: "hukum-iii-newton",
    definition:
      "Setiap gaya aksi menimbulkan gaya reaksi yang sama besar dan berlawanan arah, tetapi bekerja pada benda yang berbeda.",
    explanation:
      "Gaya aksi dan reaksi tidak saling menghilangkan karena bekerja pada dua benda berbeda. Hukum ini menjelaskan bagaimana benda dapat bergerak maju, misalnya roket dan orang yang berjalan.",
    examples: [
      "Roket terdorong naik karena menyemburkan gas ke bawah; gas mendorong roket ke atas sebagai reaksi.",
      "Saat berjalan, kaki mendorong tanah ke belakang dan tanah mendorong kaki ke depan.",
    ],
    keywords: ["aksi", "reaksi", "berlawanan arah", "roket"],
    formula: "F aksi = −F reaksi",
    formulaNote: "gaya aksi dan reaksi sama besar serta bekerja pada benda berbeda",
    art: "action-reaction",
  },
  {
    term: "Impuls",
    slug: "impuls",
    definition:
      "Hasil kali gaya yang bekerja dengan selang waktu singkat saat gaya itu bekerja.",
    explanation:
      "Impuls sama dengan perubahan momentum benda. Gaya besar yang bekerja dalam waktu singkat dapat menghasilkan impuls yang sama dengan gaya kecil yang bekerja dalam waktu lebih lama.",
    examples: [
      "Menangkap bola dengan tangan yang mengikuti arah bola memperpanjang waktu kontak sehingga gaya yang terasa lebih kecil.",
      "Airbag mobil mengembang untuk memperpanjang waktu berhentinya tubuh penumpang saat tabrakan.",
    ],
    keywords: ["perubahan momentum", "gaya", "selang waktu", "airbag"],
    formula: "I = F × Δt = Δp",
    formulaNote:
      "I = impuls (N·s), F = gaya (N), Δt = selang waktu (s), Δp = perubahan momentum (kg·m/s)",
    art: "impulse",
  },
  {
    term: "Jarak",
    slug: "jarak",
    definition:
      "Panjang lintasan yang ditempuh benda dari posisi awal hingga posisi akhir.",
    explanation:
      "Jarak adalah besaran skalar sehingga hanya memiliki nilai dan tidak memperhatikan arah. Berbeda dengan perpindahan, jarak mengikuti panjang lintasan sebenarnya dan tidak pernah bernilai negatif.",
    examples: [
      "Berlari satu putaran penuh di lapangan menempuh jarak sepanjang keliling lapangan, meskipun perpindahannya nol.",
      "Jarak tempuh mobil dihitung dari putaran roda dan ditampilkan pada odometer.",
    ],
    keywords: ["lintasan", "skalar", "odometer", "panjang tempuh"],
    art: "displacement",
  },
  {
    term: "Kecepatan",
    slug: "kecepatan",
    definition:
      "Besaran vektor yang menyatakan perpindahan benda setiap satu satuan waktu.",
    explanation:
      "Kecepatan memiliki nilai dan arah dengan satuan m/s. Kecepatan berbeda dengan kelajuan yang hanya memiliki nilai; kecepatan dihitung dari perpindahan, bukan jarak tempuh.",
    examples: [
      "Pengendara yang berkata “60 km/jam ke utara” menyebut kecepatan karena ada nilai dan arahnya.",
      "Aplikasi peta di ponsel menampilkan kecepatan kendaraan beserta arah perjalanannya.",
    ],
    keywords: ["perpindahan", "vektor", "m/s", "arah"],
    formula: "v = Δs / Δt",
    formulaNote:
      "v = kecepatan (m/s), Δs = perpindahan (m), Δt = selang waktu (s)",
    art: "velocity",
  },
  {
    term: "Kelajuan",
    slug: "kelajuan",
    definition:
      "Besaran skalar yang menyatakan jarak yang ditempuh benda setiap satu satuan waktu.",
    explanation:
      "Kelajuan hanya menunjukkan seberapa cepat benda bergerak tanpa memperhatikan arah. Alat ukur kelajuan pada kendaraan disebut speedometer.",
    examples: [
      "Speedometer motor menunjukkan kelajuan 50 km/jam saat melaju di jalan lurus.",
      "Pelari yang menempuh 100 m dalam 10 detik memiliki kelajuan rata-rata 10 m/s.",
    ],
    keywords: ["jarak", "skalar", "speedometer", "m/s"],
    art: "velocity",
  },
  {
    term: "Massa",
    slug: "massa",
    definition:
      "Ukuran banyaknya materi yang terkandung dalam suatu benda.",
    explanation:
      "Massa adalah besaran pokok dengan satuan kilogram (kg). Massa tidak bergantung pada posisi benda, sehingga massa benda sama di Bumi maupun di Bulan.",
    examples: [
      "Kantong beras berlabel 5 kg memiliki massa 5 kg di mana pun ditimbang dengan neraca.",
      "Massa tubuh diukur dalam kilogram dan tidak berubah ketika kita pergi ke tempat dengan gravitasi berbeda.",
    ],
    keywords: ["materi", "kilogram", "besaran pokok", "tetap"],
    art: "mass-balance",
  },
  {
    term: "Massa jenis",
    slug: "massa-jenis",
    definition: "Massa suatu zat per satuan volumenya.",
    explanation:
      "Massa jenis menunjukkan seberapa rapat materi tersusun. Zat dengan massa jenis lebih kecil akan mengapung di atas zat cair yang massa jenisnya lebih besar.",
    examples: [
      "Minyak mengapung di atas air karena massa jenis minyak lebih kecil daripada massa jenis air.",
      "Kayu terapung di air, sedangkan batu tenggelam karena massa jenis batu lebih besar.",
    ],
    keywords: ["kerapatan", "volume", "terapung", "kg/m³"],
    formula: "ρ = m / V",
    formulaNote:
      "ρ = massa jenis (kg/m³), m = massa (kg), V = volume (m³)",
    art: "density",
  },
  {
    term: "Momentum",
    slug: "momentum",
    definition: "Hasil kali massa benda dengan kecepatannya.",
    explanation:
      "Momentum adalah besaran vektor yang menunjukkan kesulitan menghentikan benda yang bergerak. Truk yang berat dan cepat memiliki momentum jauh lebih besar daripada sepeda.",
    examples: [
      "Pemain sepak bola menahan bola yang melaju cepat dengan menarik tangan ke belakang untuk mengurangi momentum bola secara perlahan.",
      "Truk dengan massa besar membutuhkan jarak pengereman lebih panjang karena momentumnya besar.",
    ],
    keywords: ["massa", "kecepatan", "vektor", "kg·m/s"],
    formula: "p = m × v",
    formulaNote: "p = momentum (kg·m/s), m = massa (kg), v = kecepatan (m/s)",
    art: "momentum",
  },
  {
    term: "Percepatan",
    slug: "percepatan",
    definition: "Perubahan kecepatan benda setiap satu satuan waktu.",
    explanation:
      "Percepatan dapat berupa penambahan kecepatan maupun perlambatan, dan juga terjadi saat arah gerak berubah. Satuannya meter per sekon kuadrat (m/s²).",
    examples: [
      "Mobil yang semula diam lalu bergerak makin cepat dalam 10 detik mengalami percepatan.",
      "Motor yang mengerem menjelang lampu merah mengalami perlambatan sehingga percepatannya bernilai negatif.",
    ],
    keywords: ["perubahan kecepatan", "m/s²", "perlambatan", "a"],
    formula: "a = Δv / Δt",
    formulaNote:
      "a = percepatan (m/s²), Δv = perubahan kecepatan (m/s), Δt = selang waktu (s)",
    art: "acceleration",
  },
  {
    term: "Perpindahan",
    slug: "perpindahan",
    definition:
      "Perubahan posisi benda dari titik awal ke titik akhir, diukur sepanjang garis lurus beserta arahnya.",
    explanation:
      "Perpindahan adalah besaran vektor, sedangkan jarak adalah besaran skalar. Jika benda kembali ke titik awal, perpindahannya nol meskipun jarak tempuhnya tidak nol.",
    examples: [
      "Berlari satu putaran penuh di lapangan memiliki perpindahan nol karena kembali ke titik awal.",
      "Berjalan 3 m ke timur lalu 4 m ke utara menghasilkan perpindahan 5 m ke arah timur laut.",
    ],
    keywords: ["posisi", "vektor", "jarak", "titik akhir"],
    art: "displacement",
  },
  {
    term: "Usaha",
    slug: "usaha",
    definition:
      "Hasil kali gaya dengan perpindahan benda sepanjang arah gaya tersebut.",
    explanation:
      "Usaha terjadi ketika gaya menyebabkan benda berpindah. Jika benda tidak berpindah atau gaya tegak lurus terhadap perpindahan, usahanya nol. Satuannya joule (J).",
    examples: [
      "Mendorong meja hingga bergeser berarti melakukan usaha pada meja.",
      "Menahan tas berat sambil berdiri diam tidak melakukan usaha pada tas karena tidak ada perpindahan.",
    ],
    keywords: ["gaya", "perpindahan", "joule", "W"],
    formula: "W = F × s",
    formulaNote:
      "W = usaha (J), F = gaya searah perpindahan (N), s = perpindahan (m)",
    art: "work",
  },
  {
    term: "Vektor",
    slug: "vektor",
    definition: "Besaran yang memiliki nilai dan arah.",
    explanation:
      "Vektor digambarkan sebagai anak panah: panjang panah menunjukkan nilai dan ujung panah menunjukkan arah. Contoh besaran vektor adalah perpindahan, kecepatan, percepatan, dan gaya.",
    examples: [
      "Petunjuk arah “berjalan 200 m ke selatan” adalah contoh vektor perpindahan.",
      "Mendorong pintu dengan gaya 10 N ke kanan berbeda hasilnya dengan 10 N ke kiri karena arah gayanya berbeda.",
    ],
    keywords: ["besaran vektor", "arah", "anak panah", "skalar"],
    art: "vector",
  },
];
