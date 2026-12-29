import type { DictionaryTermInput } from "../types";

export const listrikDanMagnetTerms: DictionaryTermInput[] = [
  {
    term: "Arus listrik",
    slug: "arus-listrik",
    definition:
      "Aliran muatan listrik, biasanya elektron, melalui suatu penghantar setiap satuan waktu.",
    explanation:
      "Arus listrik diukur dengan amperemeter dan bersatuan ampere (A). Arah arus konvensional berlawanan dengan arah aliran elektron.",
    examples: [
      "Lampu menyala saat sakelar ditutup karena arus listrik mengalir dari sumber ke lampu.",
      "Pengisi daya ponsel menarik arus listrik dari stopkontak untuk mengisi baterai.",
    ],
    keywords: ["muatan", "ampere", "elektron", "aliran"],
    formula: "I = Q / t",
    formulaNote: "I = kuat arus (A), Q = muatan listrik (C), t = waktu (s)",
    art: "current",
  },
  {
    term: "Daya listrik",
    slug: "daya-listrik",
    definition:
      "Laju penggunaan energi listrik oleh suatu alat setiap detik.",
    explanation:
      "Daya listrik menunjukkan seberapa banyak energi listrik yang diubah alat menjadi bentuk lain, misalnya cahaya atau panas. Satuannya watt (W).",
    examples: [
      "Lampu 10 W menggunakan energi lebih sedikit daripada lampu 20 W selama menyala sama lama.",
      "Setrika listrik berdaya besar cepat panas karena mengubah energi listrik menjadi kalor dengan cepat.",
    ],
    keywords: ["watt", "energi listrik", "tegangan", "arus"],
    formula: "P = V × I",
    formulaNote: "P = daya listrik (W), V = tegangan (V), I = kuat arus (A)",
    art: "power-electric",
  },
  {
    term: "Elektromagnet",
    slug: "elektromagnet",
    definition:
      "Magnet yang medan magnetnya dihasilkan oleh arus listrik yang mengalir pada kumparan.",
    explanation:
      "Elektromagnet biasanya dibuat dengan melilitkan kawat berarus pada inti besi lunak. Kekuatan magnetnya dapat diatur dengan mengubah besar arus atau jumlah lilitan, dan sifat kemagnetannya hilang saat arus diputus.",
    examples: [
      "Derek besi memakai elektromagnet besar untuk mengangkat potongan besi lalu melepaskannya dengan memutus arus.",
      "Bel listrik berbunyi karena elektromagnet menarik pemukul untuk memukul lonceng.",
    ],
    keywords: ["kumparan", "inti besi", "arus listrik", "solenoida"],
    art: "electromagnet",
  },
  {
    term: "Gaya Lorentz",
    slug: "gaya-lorentz",
    definition:
      "Gaya yang bekerja pada kawat berarus listrik yang berada di dalam medan magnet.",
    explanation:
      "Besar gaya Lorentz sebanding dengan kuat medan magnet, kuat arus, dan panjang kawat. Arahnya tegak lurus terhadap arah arus dan arah medan magnet.",
    examples: [
      "Motor listrik berputar karena gaya Lorentz menggerakkan kumparan berarus di dalam medan magnet.",
      "Pengeras suara mengeluarkan bunyi karena kumparannya bergerak akibat gaya Lorentz.",
    ],
    keywords: ["kawat berarus", "magnet", "motor listrik", "F = BIL"],
    formula: "F = B × I × L",
    formulaNote:
      "F = gaya Lorentz (N), B = kuat medan magnet (T), I = kuat arus (A), L = panjang kawat (m)",
    art: "lorentz",
  },
  {
    term: "Hambatan listrik",
    slug: "hambatan-listrik",
    definition:
      "Besaran yang menunjukkan seberapa besar suatu penghantar menghambat aliran arus listrik.",
    explanation:
      "Hambatan disimbolkan R dan bersatuan ohm (Ω). Semakin besar hambatan, semakin kecil arus yang mengalir untuk tegangan yang sama sesuai Hukum Ohm.",
    examples: [
      "Resistor pada rangkaian pembagi tegangan menghambat arus agar lampu tidak terlalu terang.",
      "Kawat penghubung dibuat tebal agar hambatannya kecil sehingga tidak panas saat dialiri arus.",
    ],
    keywords: ["ohm", "resistor", "hukum Ohm", "Ω"],
    formula: "R = V / I",
    formulaNote: "R = hambatan (Ω), V = tegangan (V), I = kuat arus (A)",
    art: "resistor",
  },
  {
    term: "Hukum Kirchhoff",
    slug: "hukum-kirchhoff",
    definition:
      "Hukum tentang kekekalan muatan dan energi pada rangkaian listrik bercabang.",
    explanation:
      "Hukum I Kirchhoff menyatakan jumlah arus yang masuk ke suatu titik cabang sama dengan jumlah arus yang keluar. Hukum II Kirchhoff menyatakan jumlah aljabar tegangan dalam satu loop tertutup sama dengan nol.",
    examples: [
      "Arus 2 A yang masuk ke titik cabang terbagi menjadi 1,5 A dan 0,5 A pada dua cabang.",
      "Rangkaian lampu di rumah dirancang bercabang agar tiap lampu mendapat arus sesuai kebutuhannya.",
    ],
    keywords: ["titik cabang", "loop", "kekekalan muatan", "ΣI"],
    formula: "ΣI masuk = ΣI keluar",
    formulaNote: "jumlah arus masuk sama dengan jumlah arus keluar pada titik cabang",
    art: "kirchhoff",
  },
  {
    term: "Hukum Ohm",
    slug: "hukum-ohm",
    definition:
      "Besar kuat arus listrik yang mengalir pada suatu penghantar sebanding dengan tegangan dan berbanding terbalik dengan hambatannya.",
    explanation:
      "Hukum Ohm menyatakan V = I × R untuk penghantar pada suhu tetap. Jika tegangan dinaikkan dua kali, arus juga naik dua kali; jika hambatan dinaikkan dua kali, arus menjadi setengahnya.",
    examples: [
      "Baterai 9 V yang dihubungkan ke hambatan 3 Ω menghasilkan arus 3 A.",
      "Pengatur terang lampu mengubah tegangan sehingga besar arus dan terang lampu ikut berubah.",
    ],
    keywords: ["tegangan", "arus", "hambatan", "V = IR"],
    formula: "V = I × R",
    formulaNote:
      "V = tegangan (V), I = kuat arus (A), R = hambatan (Ω)",
    art: "ohms-law",
  },
  {
    term: "Induksi elektromagnetik",
    slug: "induksi-elektromagnetik",
    definition:
      "Timbulnya gaya gerak listrik (GGL) pada kumparan ketika terjadi perubahan medan magnet atau fluks magnetik yang melewatinya.",
    explanation:
      "Menurut Hukum Faraday, besar GGL induksi sebanding dengan laju perubahan fluks magnetik dan jumlah lilitan. Arah arus induksi dijelaskan oleh Hukum Lenz.",
    examples: [
      "Generator pembangkit listrik menghasilkan listrik dengan memutar magnet di dalam kumparan atau sebaliknya.",
      "Pengisi daya nirkabel mengisi baterai ponsel melalui induksi elektromagnetik antar-kumparan.",
    ],
    keywords: ["GGL induksi", "Faraday", "fluks magnet", "kumparan"],
    formula: "ε = −N × (ΔΦ / Δt)",
    formulaNote:
      "ε = GGL induksi (V), N = jumlah lilitan, ΔΦ = perubahan fluks magnetik (Wb), Δt = selang waktu (s)",
    art: "induction",
  },
  {
    term: "Kapasitor",
    slug: "kapasitor",
    definition:
      "Komponen elektronika yang dapat menyimpan muatan listrik untuk sementara waktu.",
    explanation:
      "Kapasitor terdiri atas dua pelat konduktor yang dipisahkan bahan isolator (dielektrik). Kemampuannya menyimpan muatan disebut kapasitansi dengan satuan farad (F).",
    examples: [
      "Kapasitor dipakai pada lampu kilat kamera untuk menyimpan energi listrik lalu melepaskannya dengan cepat.",
      "Komponen kapasitor pada papan rangkaian menyaring tegangan agar arus lebih stabil.",
    ],
    keywords: ["muatan", "farad", "energi listrik", "dielektrik"],
    formula: "C = Q / V",
    formulaNote:
      "C = kapasitansi (F), Q = muatan listrik (C), V = tegangan (V)",
    art: "capacitor",
  },
  {
    term: "Listrik statis",
    slug: "listrik-statis",
    definition:
      "Gejala kelistrikan yang berkaitan dengan muatan listrik yang diam atau tidak mengalir.",
    explanation:
      "Listrik statis muncul ketika benda menjadi bermuatan karena perpindahan elektron, misalnya melalui gesekan. Muatan yang terkumpul dapat menarik benda ringan atau tiba-tiba terlepas sebagai percikan.",
    examples: [
      "Rambut berdiri saat balon digosokkan ke kepala karena balon bermuatan listrik statis.",
      "Percikan kecil terasa saat tangan menyentuh pegangan pintu mobil setelah menggosok pakaian.",
    ],
    keywords: ["muatan diam", "gesekan", "percikan", "atraksi"],
    art: "static",
  },
  {
    term: "Magnet",
    slug: "magnet",
    definition:
      "Benda yang dapat menarik benda lain yang terbuat dari bahan magnetik seperti besi dan baja.",
    explanation:
      "Setiap magnet memiliki dua kutub, yaitu utara dan selatan. Kutub sejenis tolak-menolak dan kutub tidak sejenis tarik-menarik; magnet yang digantung bebas akan menunjuk arah utara-selatan.",
    examples: [
      "Magnet kulkas menempel di pintu lemari es untuk menahan catatan.",
      "Kompas menggunakan jarum magnet untuk menunjukkan arah mata angin.",
    ],
    keywords: ["kutub", "tarik-menarik", "ferromagnetik", "kompas"],
    art: "magnet",
  },
  {
    term: "Medan listrik",
    slug: "medan-listrik",
    definition:
      "Daerah di sekitar muatan listrik yang masih dapat memengaruhi muatan lain dengan gaya listrik.",
    explanation:
      "Medan listrik digambarkan sebagai garis-garis yang keluar dari muatan positif dan masuk ke muatan negatif. Makin rapat garis-garisnya, makin kuat medan listriknya.",
    examples: [
      "Potongan kertas kecil tertarik ke penggaris yang digosokkan ke rambut karena pengaruh medan listrik.",
      "Petir terjadi karena medan listrik yang sangat kuat antara awan dan Bumi memicu lompatan muatan.",
    ],
    keywords: ["muatan", "gaya listrik", "garis gaya", "N/C"],
    formula: "E = F / q",
    formulaNote:
      "E = kuat medan listrik (N/C), F = gaya listrik (N), q = muatan uji (C)",
    art: "electric-field",
  },
  {
    term: "Medan magnet",
    slug: "medan-magnet",
    definition:
      "Daerah di sekitar magnet atau arus listrik yang dapat memengaruhi benda magnetik atau muatan yang bergerak.",
    explanation:
      "Medan magnet digambarkan dengan garis gaya magnet yang keluar dari kutub utara dan masuk ke kutub selatan. Medan magnet dihasilkan oleh magnet permanen maupun arus listrik.",
    examples: [
      "Serbuk besi yang ditaburkan di sekitar magnet tersusun mengikuti pola garis medan magnet.",
      "Kompas menunjuk ke utara karena jarumnya menyesuaikan diri dengan medan magnet Bumi.",
    ],
    keywords: ["magnet", "garis gaya", "kutub", "kompas"],
    art: "magnetic-field",
  },
  {
    term: "Muatan listrik",
    slug: "muatan-listrik",
    definition:
      "Sifat dasar partikel penyusun materi yang menimbulkan gaya listrik.",
    explanation:
      "Ada dua jenis muatan, yaitu positif (proton) dan negatif (elektron). Muatan sejenis tolak-menolak dan muatan berbeda jenis tarik-menarik; satuan muatan adalah coulomb (C).",
    examples: [
      "Penggaris plastik yang digosok ke rambut dapat menarik potongan kertas kecil karena bermuatan listrik.",
      "Petir adalah pelepasan muatan listrik yang sangat besar antara awan dan Bumi.",
    ],
    keywords: ["proton", "elektron", "coulomb", "positif negatif"],
    art: "charge",
  },
  {
    term: "Rangkaian paralel",
    slug: "rangkaian-paralel",
    definition:
      "Susunan rangkaian listrik yang komponen-komponennya dipasang bercabang pada dua titik yang sama.",
    explanation:
      "Pada rangkaian paralel, tegangan setiap cabang sama besar dengan tegangan sumber, sedangkan arus total terbagi ke cabang-cabang. Jika satu cabang putus, cabang lain tetap dialiri arus.",
    examples: [
      "Instalasi listrik di rumah disusun paralel sehingga satu lampu mati tidak mematikan lampu lain.",
      "Stopkontak di kamar dan ruang tamu terhubung paralel ke sumber listrik PLN.",
    ],
    keywords: ["bercabang", "tegangan sama", "instalasi rumah", "arus terbagi"],
    art: "parallel",
  },
  {
    term: "Rangkaian seri",
    slug: "rangkaian-seri",
    definition:
      "Susunan rangkaian listrik yang komponen-komponennya disambungkan berurutan dalam satu jalur.",
    explanation:
      "Pada rangkaian seri, arus yang melalui setiap komponen sama besar, sedangkan tegangan sumber terbagi ke seluruh komponen. Jika satu komponen putus, arus di seluruh rangkaian berhenti.",
    examples: [
      "Lampu hias model lama yang disusun seri akan semuanya mati jika satu bohlam putus.",
      "Baterai pada senter yang disusun seri menghasilkan tegangan total yang lebih besar.",
    ],
    keywords: ["satu jalur", "arus sama", "tegangan terbagi", "baterai"],
    art: "series",
  },
  {
    term: "Tegangan listrik",
    slug: "tegangan-listrik",
    definition:
      "Beda potensial listrik antara dua titik, yaitu energi yang dibutuhkan untuk memindahkan satu satuan muatan di antara kedua titik tersebut.",
    explanation:
      "Tegangan sering disebut voltase dan diukur dengan voltmeter yang dipasang paralel. Listrik PLN di Indonesia bertegangan sekitar 220 V, sedangkan baterai kecil bertegangan 1,5 V.",
    examples: [
      "Baterai AA bertegangan 1,5 V, sedangkan stopkontak rumah bertegangan sekitar 220 V.",
      "Voltmeter dipasang paralel untuk mengukur tegangan antara dua titik pada rangkaian.",
    ],
    keywords: ["beda potensial", "volt", "voltmeter", "220 V"],
    formula: "V = W / Q",
    formulaNote:
      "V = tegangan (V), W = energi (J), Q = muatan listrik (C)",
    art: "voltage",
  },
];
