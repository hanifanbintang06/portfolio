// Semua isi website diedit di sini.
// Bahasa: teks dengan { id: "...", en: "..." } tampil sesuai bahasa perangkat pengunjung
//   (Indonesia -> id, bahasa lain -> en). Teks biasa tampil sama di kedua bahasa.
//   Untuk mencoba: tambahkan ?lang=en atau ?lang=id di alamat website.
// Foto: taruh file di folder ini, lalu isi namanya, misalnya image: "poster.jpg".
// Foto proyek tampil 4:3 seperti thumbnail Dribbble (ideal 1600 x 1200 px); rasio lain dipotong di tengah.
// Kalau image kosong, dipakai gambar contoh.
window.CONTENT = {
  name: "Hanifan Bintang",
  handle: "@bintanghnfn",
  email: "hanifanbintang06@gmail.com",
  city: "Purwokerto, Indonesia",
  role: "UI/UX Designer",
  year: "2026",
  portrait: "foto.jpg",
  portrait2: "foto.jpg",
  bio: [
    {
      id: "Penggemar UI/UX yang berdedikasi, berfokus mengubah masalah pengguna yang rumit menjadi desain antarmuka yang elegan dan fungsional.",
      en: "A dedicated UI/UX enthusiast focused on transforming complex user challenges into elegant, functional interface designs."
    }
  ],
  // points: titik kedip di tampilan penuh. x dan y dalam persen dari kiri dan atas gambar. images: foto berderet kiri ke kanan
  // latest: true memunculkan label "Terbaru" di pojok foto
  // link: halaman Dribbble, site: alamat website jadinya (tombolnya muncul kalau diisi)
  // purpose dan approach: kalau masih kosong, bagiannya tidak muncul di pop up
  // image: foto sampul, full: gambar panjang di bagian bawah pop up (boleh dikosongkan)
  // Karya dari dribbble.com/HanifanBintang06. Tahun boleh ditambah, misalnya year: "2026"
  projects: [
    {
      title: "Coffee", latest: true, image: "karya/coffee.jpg", full: "karya/full/coffee.jpg",
      purpose: {
        id: "Membuat workshop kopi praktik langsung terasa ramah bagi pemula, lewat pengalaman 3D interaktif yang mengubah rasa penasaran menjadi reservasi.",
        en: "To make a hands-on coffee workshop feel approachable for beginners, using an interactive 3D experience that turns curiosity into a seat reservation."
      },
      approach: {
        id: "Memadukan warna espresso yang hangat dan tipografi editorial yang tegas dengan perjalanan 3D yang digerakkan scroll, untuk menghadirkan pengalaman menyeduh yang imersif, selangkah demi selangkah, dengan alur cerita yang mendorong konversi.",
        en: "Pairing warm espresso tones and bold editorial typography with a scroll-driven 3D journey to deliver an immersive, step-by-step brewing experience with a conversion-driven narrative flow."
      },
      link: "https://dribbble.com/shots/28009478-Coffee-Coffee-Workshop-Landing-Page",
      site: "https://hanifanbintang06.github.io/coffee-website/",
      points: [
        {
          x: 72.7, y: 26.5,
          title: { id: "Penjelasan Terbuka Saat Digulir", en: "Scroll Reveals the Explanation" },
          text: {
            id: "Penjelasan tidak disembunyikan di balik hover atau klik. Setiap label terbuka sendiri saat pengunjung menggulir halaman, berubah dari judul singkat menjadi penjelasan yang jelas. Penjelasan muncul satu per satu, jadi biji kopi tetap menjadi fokus dan halaman mengajar secepat pengunjung bergerak, di perangkat apa pun.",
            en: "Rather than hiding explanations behind hover or click, each label opens on its own as visitors scroll, turning from a short title into a clear explanation. One explanation appears at a time, so the bean stays in focus and the page teaches at the same pace the visitor moves, on any device."
          },
          images: ["karya/titik/coffee-beans-1.jpg", "karya/titik/coffee-beans-2.jpg", "karya/titik/coffee-beans-3.jpg"]
        },
        {
          x: 48, y: 37,
          title: { id: "Latar yang Ikut Tergiling Saat Digulir", en: "A Background That Grinds as You Scroll" },
          text: {
            id: "Di belakang mesin giling, siluet biji kopi berukuran besar bereaksi terhadap scroll. Mula-mula biji itu retak, lalu hancur dan mengendap menjadi gundukan lembut bubuk kopi. Latar ini bukan sekadar hiasan diam, tetapi mencerminkan apa yang sedang dilakukan mesin giling, sehingga pengunjung merasakan biji berubah menjadi bubuk tanpa perlu satu baris penjelasan tambahan.",
            en: "Behind the grinder, an oversized bean silhouette reacts to the scroll. It first cracks apart, then crumbles and settles into soft mounds of ground coffee. Instead of staying a static decoration, the background mirrors what the grinder is doing, so visitors feel the bean turn into grounds without needing a single extra line of explanation."
          },
          images: ["karya/titik/coffee-grind-1.jpg", "karya/titik/coffee-grind-2.jpg", "karya/titik/coffee-grind-3.jpg"]
        },
        {
          x: 39.5, y: 45.45,
          title: { id: "Satu Gulir, Satu Langkah", en: "One Scroll, One Step" },
          text: {
            id: "Di bagian tamping, setiap guliran memajukan proses persiapan satu langkah. Alat di atas portafilter berganti di setiap tahap, dari distributor ke leveler, tamper, dan terakhir puck screen, sementara garis progres di bawahnya terisi setiap kali satu langkah selesai. Pengunjung tidak hanya membaca tentang persiapan puck, tetapi melihatnya terjadi secara berurutan, dan selalu tahu sudah sampai di langkah mana.",
            en: "In the tamping section, every scroll advances the preparation by one step. The tool above the portafilter changes with each stage, from the distributor to the leveler, the tamper and finally the puck screen, while the progress line below fills in as each step is completed. Visitors don't just read about puck preparation, they watch it happen in order, and always know where they are in the process."
          },
          images: ["karya/titik/coffee-tamp-1.jpg", "karya/titik/coffee-tamp-2.jpg"]
        },
        {
          x: 47.65, y: 56.2,
          title: { id: "Shot yang Terisi Saat Digulir", en: "A Shot That Fills as You Scroll" },
          text: {
            id: "Saat pengunjung menggulir, latar cair di belakang mesin naik sampai memenuhi layar, tanda bahwa shot sudah selesai. Pada saat yang sama, kartu penjelasan terbalik satu per satu, membahas waktu, hasil, dan crema secara berurutan. Progres guliran dan progres ekstraksi menjadi satu hal yang sama, jadi halaman mengajar mengikuti tempo shot itu sendiri: makin penuh cangkirnya, makin banyak yang sudah dipelajari pengunjung.",
            en: "As visitors scroll, the fluid background rises behind the machine until it fills the screen, signaling that the shot is complete. At the same time, explanation cards turn over one after another, covering time, yield and crema in sequence. Scroll progress and extraction progress become the same thing, so the page teaches at the pace of the shot itself: the fuller the cup, the more the visitor has learned."
          },
          images: ["karya/titik/coffee-extract-1.jpg", "karya/titik/coffee-extract-2.jpg"]
        }
      ],
      type: { id: "Landing Page Workshop Kopi", en: "Coffee Workshop Landing Page" },
      text: {
        id: "Coffee adalah konsep landing page untuk workshop menyeduh kopi, dibangun dari satu gagasan: kopi enak butuh latihan. Pengunjung memulai dengan memainkan meja kopi 3D di bagian hero, lalu mengikuti perjalanan sebutir biji kopi melalui Beans, Grind, Tamp, dan Extract yang digerakkan oleh scroll, sebelum berkenalan dengan pemandu dan memesan tempat. Desainnya memakai palet hangat cokelat espreso, krem, dan aksen terakota, dipadukan dengan judul serif kapital berukuran besar yang memberi kesan editorial dan percaya diri. Dirancang di Figma untuk diterapkan sebagai website responsif, desain ini ingin membuat workshop untuk pemula terasa ramah dan berkesan, serta mengubah rasa penasaran menjadi reservasi.",
        en: "Coffee is a concept landing page for a hands-on coffee brewing workshop, built around one idea: good coffee takes practice. Visitors start by playing with a 3D coffee table in the hero, then follow a single coffee bean through Beans, Grind, Tamp and Extract, each step driven by scroll, before meeting the host and reserving a seat. The design uses a warm palette of espresso brown, cream and a terracotta accent, paired with oversized all-caps serif headlines that give the page an editorial, confident tone. Designed in Figma for implementation as a responsive website, it aims to make a beginner-friendly workshop feel approachable and memorable, and to turn curiosity into a reservation."
      }
    },
    {
      title: "STRATA", image: "karya/strata.jpg", full: "karya/full/strata.jpg",
      purpose: {
        id: "Membantu arsitek dan pembangun memilih bahan konstruksi dengan yakin, mengubah data karbon yang terukur menjadi perbandingan yang jelas dan jalur yang mudah untuk memulai brief proyek.",
        en: "To help architects and builders choose construction materials with confidence, turning measured carbon data into clear comparisons and an easy path to start a project brief."
      },
      approach: {
        id: "Menggabungkan judul kapital berukuran besar, grid yang lapang, dan foto bahan mentah dengan palet krem hangat dan merah bata untuk menciptakan antarmuka yang kredibel dan arsitektural, dengan alur cerita yang jelas dan berbasis data.",
        en: "Combining oversized uppercase headlines, a spacious grid and raw-material photography with a warm cream and brick-red palette to create a credible, architectural interface with a clear, data-led narrative flow."
      },
      link: "https://dribbble.com/shots/27958041-STRATA-Material-Advisory-Studio-Website",
      type: { id: "Website Studio Konsultan Material", en: "Material Advisory Studio Website" },
      text: {
        id: "Strata adalah landing page untuk studio konsultan material yang membantu arsitek dan pembangun memilih bahan konstruksi berdasarkan data karbon yang terukur, bukan kebiasaan. Desainnya editorial dan arsitektural, dengan judul kapital berukuran besar, tata letak grid yang lapang, serta foto bahan mentah seperti beton, kayu, dan baja berkarat. Detail kecil seperti bagian bernomor dan label ala lembar spesifikasi membuatnya terasa seperti kumpulan gambar arsitektur. Warna dasar krem hangat dengan aksen merah bata tua menjaga palet tetap membumi dan tenang, tanpa klise \"hijau ramah lingkungan\". Hasilnya terasa kredibel, teknis, dan modern: percaya diri dan minimalis, berkelanjutan tanpa menggurui.",
        en: "Strata is a landing page for a materials advisory studio that helps architects and builders choose construction materials based on measured carbon data rather than habit. The design is editorial and architectural, with oversized uppercase headlines, a spacious grid layout, and raw-material photography of concrete, timber, and rusted steel. Small details like numbered sections and spec-sheet labels give it the feel of an architectural drawing set. A warm cream base paired with a deep brick-red accent keeps the palette earthy and restrained, avoiding the usual \"eco green\" clichés. Overall, it feels credible, technical, and modern: confident and minimal, sustainable without being preachy."
      }
    },
    {
      title: "STRIDE", image: "karya/stride.jpg", full: "karya/full/stride.jpg",
      purpose: {
        id: "Memberi atlet pengalaman belanja kelas atas yang menyatukan pakaian olahraga premium, cerita latihan, dan rilisan pilihan, serta memandu pengunjung dari inspirasi sampai pembelian.",
        en: "To give athletes a high-end shopping experience that brings premium sportswear, training stories and curated releases together, guiding visitors from inspiration to purchase."
      },
      approach: {
        id: "Memadukan tipografi sans-serif berukuran besar dan tata letak grid yang dinamis dengan palet gelap dan aksen oranye hangat, untuk menciptakan antarmuka yang berani, berenergi, dan eksklusif dengan alur yang mendorong konversi.",
        en: "Pairing large sans-serif typography and a dynamic grid layout with a dark palette and warm orange accents to create a bold, energetic and exclusive interface with a conversion-driven flow."
      },
      link: "https://dribbble.com/shots/27792109-STRIDE-Sport-Apparel-E-Commerce",
      type: { id: "E-Commerce Pakaian Olahraga", en: "Sport Apparel E-Commerce" },
      text: {
        id: "Stride adalah landing page e-commerce pakaian olahraga modern dengan gaya minimalis yang berani dan estetika sportswear kelas atas. Halaman ini memadukan tipografi sans-serif berukuran besar, tata letak grid yang dinamis, serta palet gelap dengan aksen hangat, sehingga menimbulkan kesan tangguh, energik, dan eksklusif.",
        en: "Stride is a modern athletic sports apparel e-commerce landing page featuring a bold minimalist style and high-end sportswear aesthetic. The page combines large sans-serif typography, a dynamic grid layout, and a dark color palette with warm accents, creating a tough, energetic, and exclusive impression."
      }
    },
    {
      title: "NOCTURNE", image: "karya/nocturne.jpg", full: "karya/full/nocturne.jpg",
      purpose: {
        id: "Menampilkan studio desain dan fotografi sebagai arsip digital yang imersif, mengubah visual yang berani menjadi jalur yang jelas untuk menjelajahi seri karyanya dan memulai kolaborasi.",
        en: "To present a design and photography studio as an immersive digital archive, turning bold visuals into a clear path to explore its series and start a collaboration."
      },
      approach: {
        id: "Menggabungkan palet monokrom dengan aksen hijau limau neon, tipografi editorial yang ramping, dan fotografi berkontras tinggi untuk menghadirkan antarmuka yang sinematik dan eksperimental dengan alur cerita yang percaya diri.",
        en: "Combining a monochrome palette with neon lime accents, condensed editorial typography and high-contrast photography to deliver a cinematic, experimental interface with a confident narrative flow."
      },
      link: "https://dribbble.com/shots/27817748-NOCTURNE-DESIGN-PHOTOGRAPHY-STUDIO-PORTFOLIO",
      type: { id: "Portofolio Studio Desain & Fotografi", en: "Design & Photography Studio Portfolio" },
      text: {
        id: "Nocturne adalah website portofolio desain dan fotografi avant-garde yang memadukan estetika gelap sinematik dengan presisi modern yang tajam. Dengan identitas visual yang eksperimental dan tidak biasa, website ini memakai palet monokrom yang kontras dengan aksen neon berani, tipografi editorial asimetris, dan tenebrisme berkontras tinggi. Isinya kumpulan seri foto misterius, foto long exposure dengan motion blur yang mentah, dan struktur brutalis minimalis, menjadi arsip digital imersif yang mendefinisikan ulang batas seni visual kontemporer.",
        en: "Nocturne is an avant-garde design and photography portfolio website that merges cinematic dark aesthetics with sharp, modern precision. Embracing an experimental and unconventional visual identity, the platform utilizes a striking monochromatic palette contrasted with bold neon accents, asymmetrical editorial typography, and high-contrast tenebrism. It curates a collection of mysterious photographic series, raw motion-blur long exposures, and minimalist brutalist structures, serving as an immersive digital archive that redefines the boundaries of contemporary visual art."
      }
    },
    {
      title: "Planterra", image: "karya/planterra.jpg", full: "karya/full/planterra.jpg",
      purpose: {
        id: "Membantu pengelola pertanian lewat grafik yang intuitif dan tata letak yang terstruktur, dengan informasi yang jelas untuk pemantauan dan pelacakan perkebunan yang optimal.",
        en: "To engage agricultural managers with intuitive charts and structured layouts, providing clear insights for optimized plantation monitoring and tracking."
      },
      approach: {
        id: "Menerapkan warna pertanian yang segar dan komponen bersudut lembut untuk menghadirkan antarmuka yang sederhana dan minimalis, dengan alur cerita yang mendorong konversi.",
        en: "Applying fresh agricultural tones and soft-edged components to deliver a simple, minimalist interface with a conversion-driven narrative flow."
      },
      link: "https://dribbble.com/shots/27440404-Planterra-Agriculture-Technology-Web-Desain",
      type: { id: "Desain Website Teknologi Pertanian", en: "Agriculture Technology Website Design" },
      text: {
        id: "Planterra adalah platform teknologi pertanian inovatif yang ingin memodernkan praktik bertani melalui layanan web mutakhir dan solusi digital canggih. Dengan menggabungkan teknologi terkini dan website yang mudah digunakan, Planterra membantu petani dan pelaku usaha tani mengoptimalkan pengelolaan sumber daya, meningkatkan hasil panen, dan menyederhanakan operasional. Perpaduan pertanian dan inovasi digital ini mendorong masa depan industri pertanian global yang lebih berkelanjutan, efisien, dan berbasis data.",
        en: "Planterra is an innovative agricultural technology platform dedicated to modernizing farming practices through cutting-edge web services and advanced digital solutions. By integrating state-of-the-art technology with user-friendly website tools, Planterra empowers farmers and agricultural businesses to optimize resource management, enhance crop yields, and streamline operations. This seamless fusion of agriculture and digital innovation fosters a more sustainable, efficient, and data-driven future for the global farming industry."
      }
    },
    {
      title: "Quantix", image: "karya/quantix.jpg", full: "karya/full/quantix.jpg",
      purpose: {
        id: "Menghadirkan platform SaaS B2B berperforma tinggi yang memberi gambaran keuangan yang jelas, sekaligus memastikan pengelolaan data yang efisien bagi pengambil keputusan di perusahaan.",
        en: "To deliver a high-performance B2B SaaS platform that provides clear financial visibility, ensuring efficient data management for corporate decision-makers."
      },
      approach: {
        id: "Menggabungkan nuansa biru yang tenang dengan tata letak yang terstruktur untuk menghadirkan antarmuka keuangan yang bersih, dengan data yang mudah dibaca dan alur cerita yang optimal.",
        en: "Combining peaceful blue aesthetics with structural layouts to deliver a clean financial interface that optimizes data readability and narrative flow."
      },
      link: "https://dribbble.com/shots/27411855-Quantix-Fintech-SaaS-Landing-Page-Design",
      type: { id: "Desain Landing Page SaaS Fintech", en: "Fintech SaaS Landing Page Design" },
      text: {
        id: "Quantix adalah platform SaaS yang dirancang untuk menyederhanakan operasional fintech. Dengan menjembatani teknologi finansial yang canggih dan akses yang hemat biaya, Quantix memberi perusahaan alat yang dibutuhkan untuk berkembang cepat di tengah ekonomi digital yang terus berubah.",
        en: "Quantix is a SaaS platform engineered to streamline fintech operations. By bridging the gap between sophisticated financial technology and cost-effective accessibility, we provide companies with the tools necessary to scale rapidly in an ever-evolving digital economy."
      }
    },
    {
      title: "SpotNow", image: "karya/spotnow.jpg", full: "karya/full/spotnow.jpg",
      purpose: {
        id: "Proyek ini menghadirkan pengalaman reservasi yang mulus bagi pencinta olahraga, dengan tata letak yang sangat efisien supaya pesan lapangan tidak merepotkan.",
        en: "The project delivers a seamless reservation experience for sports enthusiasts, utilizing a highly efficient layout for hassle-free field bookings."
      },
      approach: {
        id: "Dengan visual sepak bola yang autentik dan aksen hijau yang strategis, antarmuka ini menciptakan suasana yang meyakinkan dan enak dilihat untuk navigasi yang cepat.",
        en: "Utilizing authentic football visuals and strategic green accents, this interface creates a reassuring, aesthetically pleasing atmosphere for quick navigation."
      },
      link: "https://dribbble.com/shots/26837511-SpotNow-Mini-Soccer-Booking-Website-Design",
      type: { id: "Desain Website Booking Mini Soccer", en: "Mini Soccer Booking Website Design" },
      text: {
        id: "Platform booking SpotNow mengutamakan konversi dan mengatasi kebingungan saat memesan lapangan mini soccer lewat tata letak yang bersih dan mobile-first. Visualisasi data, seperti tingkat kepuasan pengguna dan jumlah lapangan, langsung membangun kepercayaan di bagian hero. Palet hijau dan putih, seperti rumput dan kesan bersih, mencerminkan kualitas, sedangkan bagian \"The Ultimate Field Selection\" menunjukkan pemikiran strategis dengan format unik yang menyorot satu kartu. Secara keseluruhan, website ini menyajikan arsitektur informasi yang kuat dan mudah digunakan.",
        en: "The SpotNow booking platform prioritizes conversion and resolves mini soccer field booking confusion through a clean, mobile-first layout. Data visualizations, such as user satisfaction metrics and total field blocks, immediately build trust within the Hero Section. The choice of a green and white color palette (grass/clean) reflects quality, while the \"The Ultimate Field Selection\" section displays strategic thinking with its unique one-card spotlight format. Overall, this website successfully presents a strong and user-friendly information architecture."
      }
    },
    {
      title: "Keystone", image: "karya/keystone.jpg", full: "karya/full/keystone.jpg",
      purpose: {
        id: "Proyek ini menghadirkan pengalaman belanja berkualitas tinggi bagi gamer, dengan visual komponen yang detail untuk menyederhanakan kustomisasi keyboard tingkat lanjut.",
        en: "The project provides a high-fidelity shopping experience for gamers, showcasing detailed component visuals to simplify advanced keyboard customization."
      },
      approach: {
        id: "Tata letaknya memanfaatkan garis grid teknis yang bersih dan sorotan kontras yang ceria, sehingga produk tampil rapi, familier, dan menarik secara visual.",
        en: "The layout leverages clean technical gridlines and cheerful contrast highlights, ensuring a neat, familiar, and visually engaging product presentation."
      },
      link: "https://dribbble.com/shots/26885000-Keystone-Keyboard-Store-Website-Design",
      type: { id: "Desain Website Toko Keyboard", en: "Keyboard Store Website Design" },
      text: {
        id: "Tujuan utama desain website ini adalah membuat keyboard mekanis terlihat menarik dan sangat diinginkan pelanggan. Caranya dengan tata letak yang sangat kreatif dan dinamis: elemennya mungkin terlihat acak atau unik, tetapi semuanya tertata rapi. Pendekatan ini menjaga desain tetap bersih, memikat secara visual, dan mudah dijelajahi serta digunakan siapa saja.",
        en: "The primary goal of this website design is to make the mechanical keyboard look exciting and highly desirable to customers. We achieve this by using a very creative and dynamic layout—elements might look randomly placed or unique—but everything is organized neatly. This approach ensures the design remains clean, visually captivating, and simple for everyone to navigate and use."
      }
    }
  ],
  // Isi kertas di halaman kanan Profil. items: [peran, tempat, tahun, poin]
  // poin boleh dikosongkan; kalau diisi, nama tempatnya bergaris bawah dan membuka pop up
  details: [
    { head: { id: "Pengalaman", en: "Work Experience" }, items: [
      [{ id: "Magang UI/UX Designer", en: "UI/UX Designer Internship" }, "OnPoint Studio", "Jan – Apr 2026", [
        { id: "Merancang beberapa UI kit, masing-masing dengan tema visual yang berbeda, agar sesuai dengan kebutuhan proyek dan brand yang beragam.",
          en: "Designed multiple UI kits, each with a distinct visual theme, to fit different project and brand needs." },
        { id: "Menyesuaikan setiap UI kit untuk desktop, tablet, dan mobile, dengan komponen, jarak, dan gaya yang tetap konsisten di semua ukuran layar.",
          en: "Adapted every UI kit for desktop, tablet and mobile, keeping components, spacing and styles consistent across screen sizes." },
        { id: "Merancang antarmuka aplikasi mobile, mencakup layar utama, tata letak, dan alur pengguna.",
          en: "Designed a mobile app interface, covering key screens, layouts and user flows." },
        { id: "Membuat desain landing page desktop yang menjelaskan produk dengan jelas dan mengarahkan pengunjung ke call to action yang jelas.",
          en: "Created a desktop landing page design that communicates the product clearly and guides visitors toward a clear call to action." },
        { id: "Mengerjakan beberapa proyek dalam waktu singkat, dengan file desain yang bersih dan rapi untuk handoff.",
          en: "Worked across several projects in a short timeframe, delivering clean, organized design files for handoff." }
      ]]
    ] },
    { head: { id: "Pendidikan", en: "Education" }, items: [
      [{ id: "Mahasiswa Informatika", en: "Informatics Student" }, "Telkom University Purwokerto", { id: "2025 – sekarang", en: "2025 – now" }],
      [{ id: "Lulusan Rekayasa Perangkat Lunak", en: "Software Engineering Graduate" }, "SMK Telkom Purwokerto", "2022 – 2025"]
    ] },
    { head: { id: "Alat", en: "Tools" }, list: ["Figma", "Affinity", "Canva"] }
  ],
  // Kertas Kontak di Profil. Tombol Email memakai alamat email di atas. Hapus barisnya kalau tidak dipakai
  contact: {
    instagram: "https://www.instagram.com/bintanghnfn/",
    linkedin: "https://www.linkedin.com/in/hanifan-bintang-05b6322aa/",
    dribbble: "https://dribbble.com/HanifanBintang06"
  },
  // Tulisan tombol dan judul halaman
  ui: {
    home: { id: "Sampul", en: "Cover" },
    profile: { id: "Profil", en: "Profile" },
    portfolio: "Portfolio",
    about: { id: "TENTANG", en: "ABOUT" },
    me: { id: "SAYA", en: "ME" },
    works: { id: "KARYA", en: "WORKS" },
    badge: { id: "Halo!", en: "Hello!" }, // balon biru di Sampul, paling pas 4 sampai 6 huruf
    hello: { id: "Hai, namaku", en: "Hi, my name is" },
    contact: { id: "Kontak", en: "Contact" },
    hint: { id: "Tekan foto untuk membuka karyanya.", en: "Tap a photo to open the work." },
    purpose: { id: "Tujuan Desain", en: "Design Purpose" },
    approach: { id: "Pendekatan Desain", en: "Design Approach" },
    full: { id: "Tampilan penuh", en: "Full preview" },
    decision: { id: "Keputusan desain", en: "Design decision" },
    latest: { id: "Terbaru", en: "Latest" },
    site: { id: "Lihat Website", en: "View Website" },
    dribbble: { id: "Lihat di Dribbble", en: "View on Dribbble" },
    close: { id: "Tutup", en: "Close" },
    back: { id: "Kembali", en: "Back" }
  }
};
