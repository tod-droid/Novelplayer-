

const novel = [
{
    judul: "Kesatria dan Naga",
    
bab: [
    {
        part: [
            "Di sebuah kerajaan yang jauh, hiduplah seorang kesatria muda bernama Arkan. Ia dikenal sebagai pejuang pemberani yang melindungi rakyatnya. Suatu hari, seekor naga misterius muncul dari pegunungan. Kedatangannya membawa sebuah rahasia besar.",

            "Berita kemunculan naga menyebar ke seluruh kerajaan. Penduduk mulai ketakutan dan para prajurit diperintahkan untuk bersiap. Arkan merasa ada sesuatu yang aneh dari kemunculan naga tersebut.",

            "Malam itu, Arkan menerima sebuah surat misterius dari seorang penyihir tua. Surat tersebut berisi pesan tentang sebuah takdir yang akan mengubah kehidupan kerajaan."
        ]
    },
    {
        part: [
            "Arkan memutuskan pergi ke pegunungan untuk mencari tahu asal-usul naga tersebut. Ia membawa pedang peninggalan ayahnya dan beberapa perlengkapan perjalanan.",

            "Di tengah perjalanan, Arkan menemukan sebuah desa yang telah ditinggalkan. Ia melihat simbol naga pada dinding rumah yang sudah tua.",

            "Saat malam tiba, terdengar suara kepakan sayap dari kejauhan. Arkan mengangkat pedangnya dan bersiap menghadapi sesuatu yang mungkin datang."
        ]
    },
    {
        part: [
            "Arkan akhirnya memasuki hutan gelap di kaki pegunungan. Kabut tebal membuat perjalanan semakin sulit.",

            "Di tengah hutan, ia bertemu seorang gadis bernama Elara yang mengetahui legenda tentang naga tersebut.",

            "Elara memperingatkan Arkan bahwa naga itu bukanlah monster biasa. Ada kekuatan kuno yang tersembunyi di balik keberadaannya."
        ]
    },
    {
        part: [
            "Arkan dan Elara melanjutkan perjalanan menuju reruntuhan kerajaan kuno.",

            "Di sana mereka menemukan sebuah prasasti yang menceritakan persahabatan antara manusia dan naga pada masa lalu.",

            "Namun sebelum mereka selesai membaca, tanah mulai bergetar dan sebuah pintu rahasia terbuka."
        ]
    },
    {
        part: [
            "Di balik pintu tersebut terdapat ruangan penuh benda peninggalan kuno.",

            "Arkan menemukan sebuah lambang yang sama dengan lambang pada pedang ayahnya.",

            "Tiba-tiba bayangan besar muncul dari langit-langit ruangan. Naga misterius akhirnya menunjukkan dirinya."
        ]
    },
    {
        part: [
            "Naga itu memperkenalkan dirinya sebagai Dravon. Ia mengaku telah menunggu kedatangan seorang kesatria selama bertahun-tahun.",

            "Dravon menceritakan bahwa kerajaan sedang berada dalam bahaya besar akibat kekuatan kegelapan.",

            "Arkan mulai memahami bahwa perjalanan ini bukan sekadar mencari naga, melainkan menyelamatkan seluruh kerajaan."
        ]
    },
    {
        part: [
            "Arkan memutuskan bekerja sama dengan Dravon untuk mencari sumber kekuatan kegelapan.",

            "Mereka menemukan petunjuk menuju sebuah benteng yang tersembunyi di balik pegunungan.",

            "Namun perjalanan menuju benteng itu dipenuhi berbagai rintangan yang menguji keberanian mereka."
        ]
    },
    {
        part: [
            "Di perjalanan, Arkan menemukan sebuah desa yang penduduknya membutuhkan pertolongan.",

            "Ia memilih membantu penduduk desa meskipun harus mengorbankan waktu perjalanannya.",

            "Kebaikan Arkan membuat Dravon semakin percaya bahwa manusia masih memiliki hati yang baik."
        ]
    },
    {
        part: [
            "Setelah perjalanan panjang, mereka akhirnya tiba di benteng kegelapan.",

            "Di dalam benteng, Arkan menemukan seorang penyihir yang ternyata menjadi penyebab kekacauan kerajaan.",

            "Penyihir itu mengungkapkan bahwa ia memiliki hubungan dengan masa lalu keluarga Arkan."
        ]
    },
    {
        part: [
            "Arkan mengetahui rahasia besar tentang ayahnya yang dahulu merupakan penjaga kekuatan naga.",

            "Pedang peninggalan ayahnya ternyata memiliki kekuatan untuk mengalahkan sihir kegelapan.",

            "Namun kekuatan pedang itu hanya dapat digunakan oleh seseorang yang memiliki keberanian dan ketulusan."
        ]
    },
    {
        part: [
            "Arkan, Elara, dan Dravon bersiap menghadapi pertarungan terakhir.",

            "Pertempuran besar terjadi di dalam benteng. Kekuatan kegelapan mulai menguasai seluruh tempat.",

            "Arkan berhasil menemukan kelemahan penyihir tersebut dan mengangkat pedangnya untuk melakukan serangan terakhir."
        ]
    },
    {
        part: [
            "Dengan keberanian dan bantuan Dravon, Arkan berhasil mengalahkan kekuatan kegelapan.",

            "Kerajaan kembali damai. Penduduk menyambut kepulangan Arkan dan teman-temannya dengan penuh kebahagiaan.",

            "Arkan menyadari bahwa keberanian bukan hanya tentang memenangkan pertarungan, tetapi juga tentang melindungi orang lain. Sejak saat itu, manusia dan naga hidup berdampingan. TAMAT."
        ]
    }
]

},
{
    judul: "Cinta Pertama",
    bab: [
        "Hari pertama sekolah menjadi awal pertemuan Raka dan Alya. Mereka bertemu di perpustakaan ketika sedang mencari buku yang sama.\n\nSejak saat itu, mereka mulai mengenal satu sama lain.",
        "Hari demi hari berlalu. Persahabatan mereka semakin dekat dan banyak cerita baru mulai tercipta."
    ]
},
{
    judul: "Petualangan Dunia",
    bab: [
        "Dimas menemukan sebuah peta tua di dalam gudang rumah kakeknya. Peta tersebut menunjukkan lokasi sebuah pulau misterius.\n\nIa pun memulai petualangan untuk menemukan pulau tersebut.",
        "Dengan membawa bekal dan peta, Dimas memulai perjalanan yang penuh kejutan."
    ]
}
];


let babSekarang = 0;
let partSekarang = 0;

// Ganti novelAktif dengan data novel yang sedang dibaca
let novelAktif;

function tampilkanCerita() {
    let data = novelAktif.bab[babSekarang];

    document.getElementById("judulBaca").innerText =
        novelAktif.judul;

    document.getElementById("babBaca").innerText =
        "Bab " + (babSekarang + 1);

    document.getElementById("infoPart").innerText =
        "Part " + (partSekarang + 1) + " / 3";

    document.getElementById("isiBaca").innerText =
        data.part[partSekarang];
}

function babSelanjutnya() {
    if (partSekarang < 2) {
        partSekarang++;
    } else if (babSekarang < 11) {
        babSekarang++;
        partSekarang = 0;
    } else {
        document.getElementById("babBaca").innerText =
            "🎉 TAMAT";

        document.getElementById("infoPart").innerText =
            "Kamu telah menyelesaikan novel!";

        document.getElementById("isiBaca").innerText =
            "Terima kasih telah membaca Kesatria dan Naga.";

        return;
    }

    tampilkanCerita();
}

function kembali() {
    document.getElementById("halamanBaca").style.display = "none";
    document.getElementById("daftarNovel").style.display = "grid";
}

function bacaNovel(index) {
    if (index !== 0) {
        alert("Novel ini belum ditambahkan ceritanya.");
        return;
    }

    novelAktif = {
        judul: "Kesatria dan Naga",
        bab: novel[0].bab
    };

    babSekarang = 0;
    partSekarang = 0;

    document.getElementById("daftarNovel").style.display = "none";
    document.getElementById("halamanBaca").style.display = "block";

    tampilkanCerita();
}
