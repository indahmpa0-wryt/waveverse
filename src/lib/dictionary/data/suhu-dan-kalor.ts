import type { DictionaryTermInput } from "../types";

export const suhuDanKalorTerms: DictionaryTermInput[] = [
  {
    term: "Kalor",
    slug: "kalor",
    definition:
      "Energi panas yang berpindah dari benda bersuhu lebih tinggi ke benda bersuhu lebih rendah.",
    explanation:
      "Kalor adalah energi yang berpindah, bukan sesuatu yang dimiliki benda. Perpindahan kalor berhenti ketika kedua benda mencapai suhu yang sama (kesetimbangan termal). Satuannya joule (J).",
    examples: [
      "Es batu mencair di dalam air teh karena menerima kalor dari air yang lebih hangat.",
      "Tangan terasa hangat saat memegang cangkir berisi teh panas karena kalor berpindah dari cangkir ke tangan.",
    ],
    keywords: ["energi panas", "perpindahan", "suhu", "joule"],
    art: "heat-flow",
  },
  {
    term: "Kalor jenis",
    slug: "kalor-jenis",
    definition:
      "Banyaknya kalor yang diperlukan untuk menaikkan suhu 1 kg suatu zat sebesar 1 °C.",
    explanation:
      "Setiap zat memiliki kalor jenis berbeda. Zat dengan kalor jenis besar membutuhkan lebih banyak kalor untuk naik suhunya, sehingga lebih lambat panas dan lebih lambat dingin.",
    examples: [
      "Air memiliki kalor jenis besar sehingga mudah menyerap panas dan sering dipakai sebagai pendingin mesin.",
      "Pasir di pantai lebih cepat panas daripada air laut pada siang hari karena kalor jenis pasir lebih kecil.",
    ],
    keywords: ["Q = mcΔT", "air", "suhu", "J/kg°C"],
    formula: "Q = m × c × ΔT",
    formulaNote:
      "Q = kalor (J), m = massa (kg), c = kalor jenis (J/kg°C), ΔT = perubahan suhu (°C)",
    art: "specific-heat",
  },
  {
    term: "Kalor lebur",
    slug: "kalor-lebur",
    definition:
      "Banyaknya kalor yang diperlukan untuk mengubah 1 kg zat padat menjadi zat cair pada titik leburnya.",
    explanation:
      "Selama proses melebur, suhu zat tidak berubah meskipun kalor terus diberikan karena energi digunakan untuk mengubah susunan partikel. Es memiliki kalor lebur sekitar 334.000 J/kg.",
    examples: [
      "Es batu yang sedang mencair suhunya tetap 0 °C sampai seluruhnya menjadi air.",
      "Untuk melelehkan es dalam jumlah banyak dibutuhkan kalor yang lebih banyak pula.",
    ],
    keywords: ["mencair", "wujud", "0 °C", "es"],
    formula: "Q = m × L",
    formulaNote:
      "Q = kalor (J), m = massa (kg), L = kalor lebur (J/kg)",
    art: "melting",
  },
  {
    term: "Kalor uap",
    slug: "kalor-uap",
    definition:
      "Banyaknya kalor yang diperlukan untuk mengubah 1 kg zat cair menjadi uap pada titik didihnya.",
    explanation:
      "Seperti kalor lebur, kalor uap tidak mengubah suhu zat. Kalor dipakai untuk mengubah wujud dari cair menjadi gas; air memiliki kalor uap sekitar 2.260.000 J/kg pada 100 °C.",
    examples: [
      "Air yang mendidih di panci tetap bersuhu 100 °C sampai seluruhnya menguap.",
      "Keringat yang menguap dari kulit menyerap kalor dari tubuh sehingga tubuh terasa sejuk.",
    ],
    keywords: ["menguap", "titik didih", "wujud", "uap air"],
    formula: "Q = m × U",
    formulaNote:
      "Q = kalor (J), m = massa (kg), U = kalor uap (J/kg)",
    art: "boiling",
  },
  {
    term: "Kesetimbangan termal",
    slug: "kesetimbangan-termal",
    definition:
      "Keadaan ketika dua benda yang bersentuhan memiliki suhu sama sehingga tidak ada lagi perpindahan kalor neto di antara keduanya.",
    explanation:
      "Kesetimbangan termal tercapai setelah kalor berpindah dari benda yang lebih panas ke benda yang lebih dingin sampai suhunya sama. Pada keadaan ini, laju kalor yang berpindah ke dua arah sama besar.",
    examples: [
      "Teh panas yang dibiarkan lama akan mencapai suhu ruangan karena tercapai kesetimbangan termal dengan udara sekitar.",
      "Air dingin dan air panas yang dicampur dalam satu wadah akhirnya memiliki suhu yang sama di seluruh bagian.",
    ],
    keywords: ["suhu sama", "termal", "kesetimbangan", "kalor"],
    art: "thermal-equilibrium",
  },
  {
    term: "Konduksi",
    slug: "konduksi",
    definition:
      "Perpindahan kalor melalui suatu zat tanpa disertai perpindahan partikel-partikel zat tersebut.",
    explanation:
      "Pada konduksi, partikel yang bergetar lebih cepat memindahkan energi ke partikel tetangganya. Konduksi terutama terjadi pada zat padat, terutama logam yang merupakan penghantar kalor yang baik.",
    examples: [
      "Sendok logam yang dicelupkan ke air panas membuat ujungnya ikut terasa panas.",
      "Pegangan panci dibuat dari plastik atau kayu karena kedua bahan tersebut penghantar kalor yang buruk.",
    ],
    keywords: ["hantaran", "logam", "tanpa perpindahan partikel", "isolator"],
    art: "conduction",
  },
  {
    term: "Konveksi",
    slug: "konveksi",
    definition:
      "Perpindahan kalor melalui zat cair atau gas yang disertai perpindahan partikel-partikel zat tersebut.",
    explanation:
      "Partikel yang dipanaskan memuai, massa jenisnya berkurang, lalu bergerak naik. Partikel yang lebih dingin bergerak turun menggantikannya sehingga terbentuk arus konveksi.",
    examples: [
      "Air di panci mendidih merata karena terjadi arus konveksi di dalam air.",
      "Asap dan udara hangat naik ke atas, sedangkan AC dipasang di bagian atas ruangan agar udara dingin turun.",
    ],
    keywords: ["arus", "fluida", "udara panas", "massa jenis"],
    art: "convection",
  },
  {
    term: "Pemuaian",
    slug: "pemuaian",
    definition:
      "Bertambahnya ukuran benda (panjang, luas, atau volume) ketika suhunya naik.",
    explanation:
      "Saat dipanaskan, partikel zat bergetar lebih cepat sehingga jarak antartikel bertambah. Pemuaian zat padat dihitung dengan ΔL = L₀ × α × ΔT, sedangkan zat cair dan gas mengalami pemuaian volume.",
    examples: [
      "Sambungan rel kereta dibuat bercelah agar rel tidak melengkung saat memuai di siang hari.",
      "Termometer zat cair memanfaatkan pemuaian raksa atau alkohol untuk menunjukkan suhu.",
    ],
    keywords: ["suhu naik", "muai panjang", "rel kereta", "bimetal"],
    formula: "ΔL = L₀ × α × ΔT",
    formulaNote:
      "ΔL = pertambahan panjang (m), L₀ = panjang awal (m), α = koefisien muai panjang (/°C), ΔT = perubahan suhu (°C)",
    art: "expansion",
  },
  {
    term: "Perpindahan kalor",
    slug: "perpindahan-kalor",
    definition:
      "Proses berpindahnya kalor dari benda bersuhu tinggi ke benda bersuhu rendah melalui konduksi, konveksi, atau radiasi.",
    explanation:
      "Ketiga cara perpindahan kalor dapat terjadi secara bersamaan. Arah perpindahan kalor selalu dari suhu tinggi ke suhu rendah hingga tercapai kesetimbangan termal.",
    examples: [
      "Sup di mangkuk mendingin karena kalornya berpindah ke udara dan meja melalui konveksi, radiasi, dan konduksi.",
      "Setrika menghantarkan panas ke pakaian melalui konduksi.",
    ],
    keywords: ["konduksi", "konveksi", "radiasi", "kesetimbangan"],
    art: "heat-transfer",
  },
  {
    term: "Radiasi",
    slug: "radiasi",
    definition:
      "Perpindahan kalor dalam bentuk gelombang elektromagnetik tanpa memerlukan medium.",
    explanation:
      "Radiasi dapat merambat melalui ruang hampa. Benda gelap dan kusam biasanya menyerap serta memancarkan radiasi lebih baik daripada benda terang dan mengilap.",
    examples: [
      "Api unggun terasa hangat meskipun kita tidak menyentuhnya karena kalor berpindah secara radiasi.",
      "Pakaian berwarna putih terasa lebih sejuk di bawah matahari karena memantulkan lebih banyak radiasi.",
    ],
    keywords: ["gelombang elektromagnetik", "tanpa medium", "inframerah"],
    art: "radiation",
  },
  {
    term: "Suhu",
    slug: "suhu",
    definition: "Derajat panas atau dinginnya suatu benda.",
    explanation:
      "Suhu menunjukkan energi kinetik rata-rata partikel suatu zat; makin tinggi suhu, makin cepat partikel bergerak. Suhu diukur dengan termometer dan memiliki satuan kelvin (K), celsius (°C), atau fahrenheit (°F).",
    examples: [
      "Termometer badan mengukur suhu tubuh; suhu normal sekitar 36–37 °C.",
      "Tubuh terasa demam saat suhunya naik di atas 37,5 °C.",
    ],
    keywords: ["panas dingin", "termometer", "kelvin", "celsius"],
    art: "thermometer",
  },
  {
    term: "Termometer",
    slug: "termometer",
    definition: "Alat untuk mengukur suhu suatu benda atau ruangan.",
    explanation:
      "Termometer bekerja berdasarkan perubahan sifat zat ketika suhunya berubah, misalnya pemuaian zat cair atau sinyal listrik. Ada termometer raksa, alkohol, digital, dan termometer inframerah.",
    examples: [
      "Termometer digital di ruang kelas menunjukkan suhu ruangan.",
      "Termometer inframerah di sekolah mengukur suhu tubuh dengan cepat tanpa menyentuh.",
    ],
    keywords: ["pengukuran", "suhu", "skala", "raksa"],
    art: "thermometer",
  },
  {
    term: "Titik didih",
    slug: "titik-didih",
    definition:
      "Suhu ketika tekanan uap suatu zat cair sama dengan tekanan udara di sekelilingnya sehingga zat cair mendidih.",
    explanation:
      "Pada tekanan udara normal, air mendidih pada 100 °C. Di daerah pegunungan yang tekanannya lebih rendah, air mendidih pada suhu lebih rendah dari 100 °C.",
    examples: [
      "Memasak air di pegunungan tinggi membutuhkan waktu lebih lama karena air mendidih di bawah 100 °C.",
      "Air yang dipanaskan terus pada tekanan 1 atm akan mendidih pada 100 °C.",
    ],
    keywords: ["100 °C", "mendidih", "tekanan udara", "didih"],
    art: "boiling",
  },
  {
    term: "Titik lebur",
    slug: "titik-lebur",
    definition: "Suhu ketika suatu zat padat mulai berubah menjadi zat cair.",
    explanation:
      "Pada tekanan udara normal, es melebur pada 0 °C. Selama proses melebur, suhu zat tetap pada titik leburnya sampai seluruh zat padat berubah menjadi cair.",
    examples: [
      "Es yang dikeluarkan dari freezer mulai mencair pada suhu 0 °C di tekanan normal.",
      "Lilin mulai melunak dan meleleh ketika dipanaskan di atas titik leburnya.",
    ],
    keywords: ["mencair", "0 °C", "es", "wujud"],
    art: "melting",
  },
  {
    term: "Zat",
    slug: "zat",
    definition: "Segala sesuatu yang memiliki massa dan menempati ruang.",
    explanation:
      "Zat dapat berwujud padat, cair, atau gas. Perubahan wujud zat seperti mencair, menguap, dan mengembun terjadi ketika zat menyerap atau melepaskan kalor.",
    examples: [
      "Air minum adalah zat cair; ketika dibekukan menjadi es, wujudnya berubah menjadi padat.",
      "Uap air dari air mendidih adalah zat berwujud gas yang menyebar ke udara.",
    ],
    keywords: ["materi", "wujud", "padat cair gas", "partikel"],
    art: "states",
  },
];
