// ===== 1. KONFIGURASI (WAJIB DIISI) =====
const LOGO_URL = "https://i.ibb.co.com/B7Z7k7F/Whats-App-Image-2026-12-03-at-03-52-18.jpg";   // bisa diganti dengan link luar, misal https://website-sekolah.sch.id/logo.png
const SUPABASE_URL = "https://nqvhxgourslvraudavvd.supabase.co";   // Project URL dari Supabase
const SUPABASE_ANON_KEY = "sb_publishable_zTjCtmbQby70LeGbJhj2fg_KcQ24wLE"; // anon public key, JANGAN pakai service_role

// Pakai nama "sb", bukan "supabase", supaya tidak bentrok dengan library global
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ===== 2. DATA MODUL =====
const MODULES = [
  {
    level: "Dasar",
    judul: "Apa itu Jaringan Komputer?",
    ringkas: "Kumpulan perangkat yang saling terhubung supaya bisa bertukar data dan berbagi sumber daya.",
    ilustrasi: `
      <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" font-family="Lora, serif">
        <circle cx="160" cy="90" r="84" fill="#D7CCC8"/>
        <circle cx="160" cy="90" r="56" fill="#A1887F"/>
        <circle cx="160" cy="90" r="28" fill="#6D4C41"/>
        <text x="160" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#3E2723">WAN</text>
        <text x="160" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#3E2723">MAN</text>
        <text x="160" y="95" text-anchor="middle" font-size="13" font-weight="700" fill="#FBF5EE">LAN</text>
      </svg>`,
    materi: [
      "Jaringan komputer terbentuk ketika dua atau lebih perangkat (komputer, printer, smartphone, server) dihubungkan sehingga bisa saling berkomunikasi. Contoh paling sederhana: dua laptop yang saling kirim file lewat kabel LAN.",
      "Berdasarkan jangkauannya, jaringan dibagi menjadi tiga jenis utama: <b>LAN</b> (Local Area Network) untuk area kecil seperti rumah, sekolah, atau satu gedung; <b>MAN</b> (Metropolitan Area Network) untuk skala satu kota; dan <b>WAN</b> (Wide Area Network) untuk skala antarkota hingga antarnegara. Internet sendiri adalah contoh WAN terbesar."
    ],
    poin: [
      "Tujuan utama jaringan: berbagi data, sumber daya, dan komunikasi.",
      "LAN itu kecil dan cepat, WAN itu luas dan biasanya lebih lambat.",
      "Internet adalah jaringan dari jaringan (network of networks)."
    ]
  },
  {
    level: "Dasar",
    judul: "Topologi Jaringan",
    ringkas: "Topologi adalah pola susunan perangkat dalam jaringan. Pilihannya memengaruhi biaya, kecepatan, dan keandalan.",
    ilustrasi: `
      <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" font-family="Lora, serif">
        <g stroke="#6D4C41" stroke-width="2.5">
          <line x1="160" y1="90" x2="70" y2="35"/>
          <line x1="160" y1="90" x2="250" y2="35"/>
          <line x1="160" y1="90" x2="70" y2="145"/>
          <line x1="160" y1="90" x2="250" y2="145"/>
        </g>
        <rect x="128" y="70" width="64" height="40" rx="8" fill="#3E2723"/>
        <text x="160" y="95" text-anchor="middle" font-size="12" fill="#FBF5EE">Switch</text>
        <g fill="#C49A6C" stroke="#3E2723" stroke-width="1.5">
          <rect x="45" y="18" width="50" height="34" rx="6"/>
          <rect x="225" y="18" width="50" height="34" rx="6"/>
          <rect x="45" y="128" width="50" height="34" rx="6"/>
          <rect x="225" y="128" width="50" height="34" rx="6"/>
        </g>
        <g font-size="12" text-anchor="middle" fill="#3E2723">
          <text x="70" y="40">PC 1</text>
          <text x="250" y="40">PC 2</text>
          <text x="70" y="150">PC 3</text>
          <text x="250" y="150">Printer</text>
        </g>
      </svg>`,
    materi: [
      "Topologi menentukan bagaimana perangkat dihubungkan satu sama lain. Ada empat topologi dasar yang wajib kamu kenal.",
      "<b>Bus</b>: semua perangkat terhubung ke satu kabel utama. Murah, tetapi kalau kabel utamanya putus, seluruh jaringan ikut mati.<br><b>Star</b>: semua perangkat terhubung ke satu pusat (switch atau hub). Ini topologi paling umum di rumah dan kantor.<br><b>Ring</b>: perangkat tersambung melingkar dan data berjalan searah.<br><b>Mesh</b>: setiap perangkat terhubung ke banyak perangkat lain. Sangat andal, tetapi mahal, sehingga dipakai di jaringan inti."
    ],
    poin: [
      "Topologi star paling populer karena mudah dikelola dan dikembangkan.",
      "Mesh paling tahan gangguan, karena selalu ada jalur alternatif.",
      "Titik pusat yang rusak dalam topologi star disebut single point of failure."
    ]
  },
  {
    level: "Dasar",
    judul: "Model OSI (7 Layer)",
    ringkas: "Kerangka 7 lapisan yang membagi proses komunikasi jaringan menjadi tahap-tahap yang lebih mudah dipahami.",
    ilustrasi: `
      <svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg" font-family="Lora, serif" font-size="12" font-weight="700" text-anchor="middle">
        <rect x="30" y="6" width="260" height="22" rx="4" fill="#3E2723"/>
        <text x="160" y="21" fill="#FBF5EE">7 · Application</text>
        <rect x="30" y="32" width="260" height="22" rx="4" fill="#4E342E"/>
        <text x="160" y="47" fill="#FBF5EE">6 · Presentation</text>
        <rect x="30" y="58" width="260" height="22" rx="4" fill="#5D4037"/>
        <text x="160" y="73" fill="#FBF5EE">5 · Session</text>
        <rect x="30" y="84" width="260" height="22" rx="4" fill="#6D4C41"/>
        <text x="160" y="99" fill="#FBF5EE">4 · Transport</text>
        <rect x="30" y="110" width="260" height="22" rx="4" fill="#795548"/>
        <text x="160" y="125" fill="#FBF5EE">3 · Network</text>
        <rect x="30" y="136" width="260" height="22" rx="4" fill="#8D6E63"/>
        <text x="160" y="151" fill="#FBF5EE">2 · Data Link</text>
        <rect x="30" y="162" width="260" height="22" rx="4" fill="#A1887F"/>
        <text x="160" y="177" fill="#FBF5EE">1 · Physical</text>
      </svg>`,
    materi: [
      "Model OSI (Open Systems Interconnection) membagi komunikasi jaringan menjadi 7 lapisan. Setiap lapisan punya tugas sendiri dan hanya berbicara dengan lapisan di atas atau di bawahnya. Model ini sangat membantu saat troubleshooting, karena kamu bisa mencari masalah layer demi layer.",
      "Untuk mengingat urutannya dari layer 7 ke layer 1, gunakan kalimat: <b>All People Seem To Need Data Processing</b>."
    ],
    poin: [
      "Layer 7 Application: aplikasi yang dipakai pengguna (HTTP, SMTP, DNS).",
      "Layer 6 Presentation: format dan enkripsi data (JPEG, SSL/TLS).",
      "Layer 5 Session: membuka, menjaga, dan menutup sesi komunikasi.",
      "Layer 4 Transport: pengiriman data lewat port (TCP dan UDP).",
      "Layer 3 Network: pengalamatan dan routing (IP).",
      "Layer 2 Data Link: pengiriman dalam satu jaringan lokal (MAC, switch).",
      "Layer 1 Physical: sinyal dan media (kabel, fiber, Wi-Fi)."
    ]
  },
  {
    level: "Menengah",
    judul: "Perangkat Jaringan",
    ringkas: "Mengenal switch, router, access point, dan perangkat lain yang membuat jaringan berjalan.",
    ilustrasi: `
      <svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg" font-family="Lora, serif">
        <g stroke="#3E2723" stroke-width="2">
          <line x1="72" y1="85" x2="88" y2="85"/>
          <line x1="152" y1="85" x2="168" y2="85"/>
          <line x1="232" y1="85" x2="248" y2="85"/>
        </g>
        <rect x="8" y="60" width="64" height="50" rx="8" fill="#6D4C41"/>
        <rect x="88" y="60" width="64" height="50" rx="8" fill="#6D4C41"/>
        <rect x="168" y="60" width="64" height="50" rx="8" fill="#C49A6C"/>
        <rect x="248" y="60" width="64" height="50" rx="8" fill="#3E2723"/>
        <g font-size="12" font-weight="700" text-anchor="middle">
          <text x="40" y="90" fill="#FBF5EE">PC</text>
          <text x="120" y="90" fill="#FBF5EE">Switch</text>
          <text x="200" y="90" fill="#3E2723">Router</text>
          <text x="280" y="90" fill="#FBF5EE">Internet</text>
        </g>
        <g font-size="11" text-anchor="middle" fill="#3E2723">
          <text x="40" y="130">Host</text>
          <text x="120" y="130">L2 · MAC</text>
          <text x="200" y="130">L3 · IP</text>
          <text x="280" y="130">WAN</text>
        </g>
      </svg>`,
    materi: [
      "Perangkat jaringan punya fungsi berbeda-beda. <b>Hub</b> adalah perangkat lama yang meneruskan data ke semua port, sehingga boros dan sering terjadi tabrakan data. <b>Switch</b> belajar alamat MAC dan hanya meneruskan data ke port tujuan, sehingga jauh lebih efisien.",
      "<b>Router</b> menghubungkan jaringan yang berbeda dan memilih jalur terbaik berdasarkan alamat IP. <b>Access Point</b> memancarkan sinyal Wi-Fi supaya perangkat nirkabel bisa tersambung. <b>Modem</b> mengubah sinyal dari penyedia internet (ISP) menjadi sinyal yang bisa dipakai perangkatmu."
    ],
    poin: [
      "Hub itu Layer 1, switch itu Layer 2, router itu Layer 3.",
      "Di rumah, satu perangkat sering menggabungkan router, switch, dan access point sekaligus.",
      "Switch yang dikelola (managed switch) bisa diatur VLAN dan prioritas trafiknya."
    ]
  },
  {
    level: "Menengah",
    judul: "Alamat IP & Subnetting",
    ringkas: "Cara membaca alamat IPv4 dan memecah satu jaringan besar menjadi beberapa jaringan kecil.",
    ilustrasi: `
      <svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg" font-family="Lora, serif">
        <text x="160" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#3E2723">192.168.1.0/26</text>
        <rect x="20" y="40" width="200" height="54" rx="8" fill="#6D4C41"/>
        <rect x="224" y="40" width="76" height="54" rx="8" fill="#C49A6C"/>
        <text x="120" y="63" text-anchor="middle" font-size="13" font-weight="700" fill="#FBF5EE">Network ID</text>
        <text x="120" y="82" text-anchor="middle" font-size="12" fill="#FBF5EE">26 bit</text>
        <text x="262" y="63" text-anchor="middle" font-size="13" font-weight="700" fill="#3E2723">Host</text>
        <text x="262" y="82" text-anchor="middle" font-size="12" fill="#3E2723">6 bit</text>
        <text x="160" y="124" text-anchor="middle" font-size="13" fill="#6D4C41">Mask 255.255.255.192 → 62 host</text>
      </svg>`,
    materi: [
      "IPv4 adalah alamat 32-bit yang ditulis dalam 4 oktet desimal, misalnya 192.168.1.10. Setiap alamat terdiri dari <b>Network ID</b> (alamat jaringan) dan <b>Host ID</b> (nomor perangkat). Pembagian ini ditentukan oleh subnet mask atau prefix, seperti /24.",
      "<b>Subnetting</b> adalah memecah satu jaringan besar menjadi jaringan kecil. Rumus jumlah host yang bisa dipakai adalah <b>2<sup>n</sup> − 2</b>, dengan n adalah jumlah bit host. Angka 2 dikurangi karena alamat pertama dipakai untuk jaringan dan alamat terakhir untuk broadcast.",
      "Contoh: <b>192.168.1.0/26</b> punya 32 − 26 = 6 bit host, sehingga 2<sup>6</sup> − 2 = 62 host. Rentang host-nya 192.168.1.1 sampai 192.168.1.62, dan alamat broadcast-nya 192.168.1.63."
    ],
    poin: [
      "/24 berarti 256 alamat dengan 254 host yang bisa dipakai.",
      "Alamat private: 10.0.0.0/8, 172.16.0.0/12, dan 192.168.0.0/16.",
      "127.0.0.1 adalah loopback, yaitu komputer untuk dirinya sendiri."
    ]
  },
  {
    level: "Menengah",
    judul: "TCP, UDP & Three-Way Handshake",
    ringkas: "Dua protokol transport utama dan bagaimana TCP membuka koneksi sebelum data dikirim.",
    ilustrasi: `
      <svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg" font-family="Lora, serif">
        <defs>
          <marker id="panah" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#3E2723"/>
          </marker>
        </defs>
        <g stroke="#A1887F" stroke-width="2" stroke-dasharray="5 4">
          <line x1="60" y1="30" x2="60" y2="180"/>
          <line x1="260" y1="30" x2="260" y2="180"/>
        </g>
        <text x="60" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#3E2723">Client</text>
        <text x="260" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#3E2723">Server</text>
        <g stroke="#3E2723" stroke-width="2.5" marker-end="url(#panah)">
          <line x1="60" y1="55" x2="256" y2="55"/>
          <line x1="264" y1="95" x2="64" y2="95"/>
          <line x1="60" y1="135" x2="256" y2="135"/>
        </g>
        <g font-size="12" font-weight="700" text-anchor="middle" fill="#6D4C41">
          <text x="160" y="48">SYN</text>
          <text x="160" y="88">SYN-ACK</text>
          <text x="160" y="128">ACK</text>
        </g>
      </svg>`,
    materi: [
      "<b>TCP</b> (Transmission Control Protocol) bersifat andal. Ada pengecekan, urutan data dijaga, dan paket yang hilang dikirim ulang. Cocok untuk web, email, dan transfer file.",
      "<b>UDP</b> (User Datagram Protocol) lebih ringan dan cepat, tetapi tidak menjamin data sampai. Cocok untuk streaming video, game online, dan VoIP.",
      "Sebelum mengirim data, TCP melakukan <b>three-way handshake</b>. Client mengirim SYN, server membalas dengan SYN-ACK, lalu client mengirim ACK. Setelah itu koneksi siap dipakai."
    ],
    poin: [
      "TCP andal tetapi sedikit lebih lambat, UDP cepat tetapi tanpa jaminan.",
      "Port 80 untuk HTTP, 443 untuk HTTPS, 53 untuk DNS, dan 22 untuk SSH.",
      "Kalau port tidak terbuka, firewall biasanya memblokirnya."
    ]
  },
  {
    level: "Lanjut",
    judul: "Routing Dinamis (OSPF & BGP)",
    ringkas: "Bagaimana router saling bertukar informasi dan menentukan jalur terbaik secara otomatis.",
    ilustrasi: `
      <svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg" font-family="Lora, serif">
        <g stroke="#6D4C41" stroke-width="2.5">
          <line x1="160" y1="35" x2="60" y2="150"/>
          <line x1="160" y1="35" x2="260" y2="150"/>
          <line x1="60" y1="150" x2="260" y2="150"/>
        </g>
        <g font-size="12" font-weight="700" fill="#3E2723">
          <text x="98" y="88">10</text>
          <text x="222" y="88">20</text>
          <text x="160" y="172" text-anchor="middle">5</text>
        </g>
        <circle cx="160" cy="35" r="22" fill="#3E2723"/>
        <text x="160" y="41" text-anchor="middle" font-size="14" font-weight="700" fill="#FBF5EE">R1</text>
        <circle cx="60" cy="150" r="22" fill="#C49A6C"/>
        <text x="60" y="156" text-anchor="middle" font-size="14" font-weight="700" fill="#3E2723">R2</text>
        <circle cx="260" cy="150" r="22" fill="#C49A6C"/>
        <text x="260" y="156" text-anchor="middle" font-size="14" font-weight="700" fill="#3E2723">R3</text>
      </svg>`,
    materi: [
      "Router menentukan jalur memakai tabel routing. Pada <b>routing statis</b>, admin menulis jalurnya secara manual. Pada <b>routing dinamis</b>, router saling bertukar informasi secara otomatis dan menyesuaikan diri ketika ada jalur yang putus.",
      "<b>OSPF</b> (Open Shortest Path First) adalah protokol link-state. Setiap router mengetahui peta jaringan secara lengkap, lalu menghitung jalur terpendek dengan algoritma Dijkstra. OSPF umum dipakai di dalam satu organisasi.",
      "<b>BGP</b> (Border Gateway Protocol) adalah protokol path-vector yang dipakai antarpenyedia layanan internet (Autonomous System). BGP-lah yang membuat jalur internet lintas dunia tetap berjalan."
    ],
    poin: [
      "Angka di garis (10, 20, 5) menggambarkan cost, yaitu nilai biaya setiap jalur.",
      "RIP adalah protokol distance-vector berbasis jumlah hop. Mudah, tetapi kurang efisien untuk jaringan besar.",
      "Administrative distance menentukan rute mana yang diprioritaskan ketika ada beberapa sumber rute."
    ]
  },
  {
    level: "Lanjut",
    judul: "Firewall, NAT, VLAN & VPN",
    ringkas: "Lapisan keamanan dan pemisahan jaringan yang dipakai di level enterprise.",
    ilustrasi: `
      <svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" font-family="Lora, serif">
        <ellipse cx="60" cy="85" rx="48" ry="32" fill="#D7CCC8"/>
        <text x="60" y="90" text-anchor="middle" font-size="13" font-weight="700" fill="#3E2723">Internet</text>
        <line x1="108" y1="85" x2="150" y2="85" stroke="#3E2723" stroke-width="3"/>
        <line x1="170" y1="85" x2="220" y2="85" stroke="#3E2723" stroke-width="3"/>
        <rect x="150" y="22" width="20" height="126" rx="4" fill="#3E2723"/>
        <text x="160" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="#3E2723">Firewall</text>
        <rect x="220" y="40" width="84" height="90" rx="10" fill="#6D4C41"/>
        <text x="262" y="90" text-anchor="middle" font-size="14" font-weight="700" fill="#FBF5EE">LAN</text>
      </svg>`,
    materi: [
      "<b>Firewall</b> menyaring lalu lintas berdasarkan aturan. Prinsip dasarnya adalah <i>default deny</i>, yaitu blokir semua, lalu izinkan hanya yang dibutuhkan, misalnya port 80 dan 443.",
      "<b>NAT</b> (Network Address Translation) memungkinkan banyak perangkat dengan IP private berbagi satu IP publik. Inilah alasan satu koneksi rumah bisa dipakai banyak perangkat sekaligus.",
      "<b>VLAN</b> (Virtual LAN) membagi satu switch fisik menjadi beberapa jaringan logis yang terpisah. Teknologinya memakai tag IEEE 802.1Q dengan ID 1 sampai 4094. <b>VPN</b> membuat terowongan terenkripsi di atas jaringan publik supaya data aman dari penyadapan."
    ],
    poin: [
      "DMZ adalah zona khusus untuk server publik yang dipisahkan dari jaringan internal.",
      "IPv6 memakai alamat 128-bit untuk mengatasi kehabisan alamat IPv4.",
      "Kombinasi firewall, VLAN, dan VPN adalah dasar keamanan jaringan modern."
    ]
  }
];

// ===== 3. RENDER MODUL =====
function renderModul(level = "all") {
  const list = level === "all" ? MODULES : MODULES.filter(m => m.level === level);

  document.getElementById("modul").innerHTML = list.map(m => `
    <article class="card">
      <span class="badge badge-${m.level.toLowerCase()}">${m.level}</span>
      <h3>${m.judul}</h3>
      <p class="ringkas">${m.ringkas}</p>
      <div class="ilustrasi">${m.ilustrasi}</div>
      <details>
        <summary>Baca materi lengkap</summary>
        ${m.materi.map(p => `<p>${p}</p>`).join("")}
        <h4>Poin penting</h4>
        <ul>${m.poin.map(p => `<li>${p}</li>`).join("")}</ul>
      </details>
    </article>
  `).join("");
}

// ===== 4. FILTER TAB =====
document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderModul(btn.dataset.level);
  });
});

// ===== 5. LOGO =====
const logo = document.getElementById("logo");
logo.src = LOGO_URL;
logo.onerror = () => { logo.style.display = "none"; };

// ===== 6. KOTAK SARAN (SUPABASE) =====
const form = document.getElementById("form-saran");
const status = document.getElementById("status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Honeypot: kalau terisi, berarti bot. Diabaikan diam-diam.
  if (document.getElementById("website").value) return;

  const nama = document.getElementById("nama").value.trim();
  const pesan = document.getElementById("pesan").value.trim();

  if (pesan.length < 5) {
    status.textContent = "Saran minimal 5 karakter ya.";
    status.className = "error";
    return;
  }

  const btn = form.querySelector("button");
  btn.disabled = true;
  btn.textContent = "Mengirim...";

  const { error } = await sb.from("saran").insert({
    nama: nama || null,
    pesan: pesan
  });

  btn.disabled = false;
  btn.textContent = "Kirim Saran";

  if (error) {
    status.textContent = "Gagal mengirim: " + error.message;
    status.className = "error";
  } else {
    status.textContent = "Terima kasih! Saranmu sudah terkirim 💛";
    status.className = "success";
    form.reset();
  }
});

// ===== 7. INIT =====
document.getElementById("tahun").textContent = new Date().getFullYear();
renderModul();
