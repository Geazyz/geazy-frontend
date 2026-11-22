import type { MenuRecipe } from "@/features/menu/types/type";

export const menuRecipes: MenuRecipe[] = [
  {
    id: "bubur-ayam-wortel",
    title: "Bubur Ayam Wortel",
    description:
      "Bubur lembut dengan ayam dan wortel sebagai variasi menu utama.",
    category: "main",
    artwork: "soup",
    minutes: 25,
    servings: 1,
    minAgeMonths: 6,
    ingredients: [
      { foodId: "rice", grams: 50 },
      { foodId: "chicken", grams: 30 },
      { foodId: "carrot", grams: 25 },
      { foodId: "oil", grams: 3 },
    ],
    steps: [
      "Siapkan nasi matang, ayam matang tanpa kulit atau tulang, serta wortel yang sudah dimasak sampai lunak.",
      "Potong atau suwir ayam menjadi bagian yang sangat kecil.",
      "Campurkan nasi, ayam, dan wortel. Tambahkan air matang secukupnya untuk mendapatkan tekstur yang diinginkan.",
      "Haluskan atau cincang sesuai kemampuan makan anak.",
      "Tambahkan minyak sayur yang sudah ditakar, aduk sampai merata, dan sajikan pada suhu aman.",
    ],
    texture: {
      sixToEight:
        "Haluskan hingga lumat dan mudah ditelan, sesuai kesiapan makan anak.",
      nineToEleven:
        "Buat tekstur lebih kental dan berbutir lunak jika sudah mampu mengelolanya.",
      twelvePlus:
        "Sajikan cincangan lembut atau potongan kecil yang aman sesuai kemampuan mengunyah.",
    },
    tips: [
      "Pastikan ayam matang sempurna.",
      "Gunakan wortel yang sudah lunak, bukan wortel mentah keras.",
      "Jangan menambahkan madu atau garam berlebihan.",
    ],
  },
  {
    id: "nasi-tim-telur-brokoli",
    title: "Nasi Tim Telur",
    description:
      "Nasi lembut, telur matang, dan brokoli sebagai variasi makanan utama.",
    category: "main",
    artwork: "egg",
    minutes: 20,
    servings: 1,
    minAgeMonths: 6,
    ingredients: [
      { foodId: "rice", grams: 55 },
      { foodId: "egg", grams: 40 },
      { foodId: "broccoli", grams: 25 },
      { foodId: "oil", grams: 3 },
    ],
    steps: [
      "Masak telur hingga bagian putih dan kuningnya matang.",
      "Kukus atau rebus brokoli sampai sangat lunak.",
      "Campurkan nasi matang, telur, dan brokoli.",
      "Tambahkan air matang secukupnya, lalu lumatkan sesuai tekstur yang diperlukan.",
      "Campurkan minyak yang sudah ditakar dan sajikan dalam keadaan hangat.",
    ],
    texture: {
      sixToEight:
        "Lumatkan telur, nasi, dan brokoli hingga teksturnya mudah ditelan.",
      nineToEleven:
        "Gunakan tekstur tim kental dengan butiran kecil yang lunak.",
      twelvePlus:
        "Bisa menggunakan nasi tim lembut dengan telur cincang dan brokoli lunak.",
    },
    tips: [
      "Telur adalah bahan yang dapat memicu alergi pada sebagian anak.",
      "Pastikan telur dimasak sempurna.",
      "Jika telur belum pernah diperkenalkan atau ada riwayat reaksi alergi, perhatikan panduan tenaga kesehatan.",
    ],
  },
  {
    id: "bubur-tahu-bayam",
    title: "Bubur Tahu Bayam",
    description:
      "Kombinasi nasi, tahu, dan bayam untuk menu dengan sumber pangan nabati.",
    category: "main",
    artwork: "leaf",
    minutes: 20,
    servings: 1,
    minAgeMonths: 6,
    ingredients: [
      { foodId: "rice", grams: 50 },
      { foodId: "tofu", grams: 40 },
      { foodId: "spinach", grams: 25 },
      { foodId: "oil", grams: 3 },
    ],
    steps: [
      "Masak tahu hingga matang dan siapkan nasi yang sudah matang.",
      "Rebus bayam hingga matang dan lunak.",
      "Campurkan nasi, tahu, dan bayam.",
      "Lumatkan atau cincang sesuai kemampuan makan anak.",
      "Tambahkan minyak yang sudah ditakar dan aduk sampai tercampur rata.",
    ],
    texture: {
      sixToEight: "Buat bubur lumat yang lembut tanpa bagian berserat panjang.",
      nineToEleven: "Gunakan tekstur cincang halus dengan butiran lunak.",
      twelvePlus: "Sajikan tahu dan sayuran cincang dengan nasi lembut.",
    },
    tips: [
      "Tahu berbahan kedelai dapat menjadi alergen.",
      "Masak semua bahan sampai matang.",
      "Variasikan sumber protein hewani dalam pola makan anak.",
    ],
  },
  {
    id: "sup-kentang-ayam-labu",
    title: "Sup Kentang Ayam Labu",
    description: "Sup lembut berbahan kentang, ayam, dan labu kuning.",
    category: "main",
    artwork: "potato",
    minutes: 30,
    servings: 1,
    minAgeMonths: 6,
    ingredients: [
      { foodId: "potato", grams: 60 },
      { foodId: "chicken", grams: 35 },
      { foodId: "pumpkin", grams: 30 },
      { foodId: "oil", grams: 3 },
    ],
    steps: [
      "Siapkan kentang dan labu kuning yang sudah dikupas serta dibersihkan.",
      "Rebus kentang, labu, dan ayam sampai matang serta lunak.",
      "Pastikan ayam tidak mengandung tulang atau bagian keras.",
      "Lumatkan semua bahan bersama sedikit kuah masak.",
      "Tambahkan minyak yang telah ditakar sebelum disajikan.",
    ],
    texture: {
      sixToEight:
        "Sajikan sebagai puree lembut dengan konsistensi sesuai kesiapan anak.",
      nineToEleven: "Lumatkan kasar dengan potongan ayam yang sangat kecil.",
      twelvePlus: "Sajikan sup kental dengan potongan lunak yang aman.",
    },
    tips: [
      "Jangan menyajikan potongan kentang atau ayam yang keras dan besar.",
      "Periksa suhu makanan sebelum diberikan.",
    ],
  },
  {
    id: "bubur-ikan-labu",
    title: "Bubur Ikan Labu",
    description:
      "Bubur berbahan ikan dan labu kuning sebagai variasi protein hewani.",
    category: "main",
    artwork: "fish",
    minutes: 25,
    servings: 1,
    minAgeMonths: 6,
    ingredients: [
      { foodId: "rice", grams: 50 },
      { foodId: "fish", grams: 35 },
      { foodId: "pumpkin", grams: 30 },
      { foodId: "oil", grams: 3 },
    ],
    steps: [
      "Masak ikan hingga matang sempurna.",
      "Periksa dan buang seluruh duri ikan dengan teliti.",
      "Masak labu sampai lunak.",
      "Campurkan ikan, nasi, dan labu yang sudah matang.",
      "Lumatkan sesuai tahap kemampuan makan anak, lalu campurkan minyak.",
    ],
    texture: {
      sixToEight:
        "Haluskan ikan tanpa duri bersama nasi dan labu sampai lembut.",
      nineToEleven:
        "Gunakan ikan yang disuwir sangat halus dengan bubur kental.",
      twelvePlus:
        "Sajikan ikan tanpa duri dalam potongan kecil bersama nasi lunak.",
    },
    tips: [
      "Ikan dapat memicu alergi pada sebagian anak.",
      "Pastikan tidak ada duri yang tertinggal.",
      "Pilih jenis ikan dengan memperhatikan anjuran keamanan pangan, termasuk kandungan merkuri.",
    ],
  },
  {
    id: "kentang-tahu-wortel",
    title: "Kentang Tahu Wortel",
    description: "Kentang dan tahu lembut dengan tambahan wortel matang.",
    category: "main",
    artwork: "potato",
    minutes: 20,
    servings: 1,
    minAgeMonths: 6,
    ingredients: [
      { foodId: "potato", grams: 50 },
      { foodId: "tofu", grams: 40 },
      { foodId: "carrot", grams: 30 },
      { foodId: "oil", grams: 3 },
    ],
    steps: [
      "Rebus kentang dan wortel sampai lunak.",
      "Masak tahu sampai matang.",
      "Campurkan semua bahan yang sudah matang.",
      "Haluskan atau cincang sesuai kemampuan makan anak.",
      "Tambahkan minyak yang telah ditakar dan sajikan pada suhu aman.",
    ],
    texture: {
      sixToEight: "Haluskan seluruh bahan hingga menjadi puree yang lembut.",
      nineToEleven: "Sajikan lumatan kasar dengan potongan kecil yang lunak.",
      twelvePlus:
        "Sajikan kentang, tahu, dan wortel dalam potongan lunak yang aman.",
    },
    tips: [
      "Tahu mengandung kedelai yang berpotensi menjadi alergen.",
      "Wortel harus dimasak sampai lunak.",
    ],
  },
  {
    id: "nasi-tim-ayam-bayam",
    title: "Nasi Tim Ayam Bayam",
    description: "Menu nasi tim dengan ayam dan sayuran hijau.",
    category: "main",
    artwork: "soup",
    minutes: 25,
    servings: 1,
    minAgeMonths: 6,
    ingredients: [
      { foodId: "rice", grams: 55 },
      { foodId: "chicken", grams: 35 },
      { foodId: "spinach", grams: 25 },
      { foodId: "oil", grams: 3 },
    ],
    steps: [
      "Siapkan nasi, ayam, dan bayam yang sudah dimasak.",
      "Suwir ayam hingga sangat halus.",
      "Cincang bayam matang dan campurkan bersama nasi.",
      "Tambahkan ayam serta sedikit air matang sesuai kebutuhan tekstur.",
      "Campurkan minyak yang sudah ditakar sebelum disajikan.",
    ],
    texture: {
      sixToEight: "Buat bubur lumat lembut dengan ayam tersuwir sangat halus.",
      nineToEleven: "Sajikan nasi tim kental dengan ayam dan bayam cincang.",
      twelvePlus:
        "Gunakan nasi lembut dengan potongan kecil yang mudah dikunyah.",
    },
    tips: [
      "Ayam harus matang sempurna dan tanpa tulang.",
      "Jangan menyajikan sayuran berserat panjang yang sulit dikelola anak.",
    ],
  },
  {
    id: "pisang-lumat",
    title: "Pisang Lumat",
    description: "Camilan sederhana menggunakan pisang matang yang dilumatkan.",
    category: "snack",
    artwork: "banana",
    minutes: 5,
    servings: 1,
    minAgeMonths: 6,
    ingredients: [{ foodId: "banana", grams: 75 }],
    steps: [
      "Pilih pisang yang matang dan memiliki tekstur lunak.",
      "Kupas dan ambil bagian yang dapat dimakan.",
      "Lumatkan menggunakan garpu hingga sesuai kemampuan makan anak.",
      "Sajikan langsung dan dampingi anak selama makan.",
    ],
    texture: {
      sixToEight: "Sajikan pisang yang dilumatkan lembut.",
      nineToEleven: "Lumatkan agak kasar bila anak sudah mampu mengelolanya.",
      twelvePlus:
        "Pisang dapat disajikan dalam potongan yang aman sesuai kemampuan makan.",
    },
    tips: [
      "Hindari potongan bulat atau besar yang meningkatkan risiko tersedak.",
      "Camilan ini bukan pengganti menu utama yang beragam.",
    ],
  },
];
