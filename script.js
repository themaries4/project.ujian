let supabaseUrl = 'https://nqvhxgourslvraudavvd.supabase.co';   // Contoh: 'https://abcdefgh.supabase.co'
let supabaseKey = 'sb_publishable_zTjCtmbQby70LeGbJhj2fg_KcQ24wLE';     // Contoh: 'eyJhbGciOiJIUzI1Ni...'

// --- Data Modul Pembelajaran Lengkap dengan Ilustrasi Diagram HTML ---
const modulesData = [
    {
        id: "jaringan-dasar",
        title: "Jaringan Dasar & Lapisan OSI",
        category: "Dasar TKJ",
        icon: "fa-network-wired",
        color: "blue",
        summary: "Memahami konsep dasar komunikasi data, protokol jaringan, dan 7 lapisan model OSI.",
        illustration: `
            <div class="bg-blue-50 dark:bg-blue-950/40 p-6 rounded-xl border border-blue-200 dark:border-blue-900 text-center space-y-4">
                <h4 class="font-bold text-blue-800 dark:text-blue-300">Ilustrasi 7 Model OSI Layer</h4>
                <div class="grid grid-cols-1 sm:grid-cols-7 gap-2 text-xs">
                    <div class="bg-blue-600 text-white p-2 rounded shadow">7. Application</div>
                    <div class="bg-blue-500 text-white p-2 rounded shadow">6. Presentation</div>
                    <div class="bg-blue-400 text-white p-2 rounded shadow">5. Session</div>
                    <div class="bg-indigo-600 text-white p-2 rounded shadow">4. Transport</div>
                    <div class="bg-indigo-500 text-white p-2 rounded shadow">3. Network</div>
                    <div class="bg-purple-600 text-white p-2 rounded shadow">2. Data Link</div>
                    <div class="bg-purple-500 text-white p-2 rounded shadow">1. Physical</div>
                </div>
                <p class="text-xs text-slate-600 dark:text-slate-400">Data dikirimkan dari Layer 7 turun ke Layer 1 melalui kabel/nirkabel, lalu diterima dan dibalikkan ke Layer 7 di komputer tujuan.</p>
            </div>
        `,
        content: `
            <h3>Pengantar Jaringan Komputer</h3>
            <p>Jaringan komputer adalah sekelompok komputer yang saling terhubung satu sama lain menggunakan media komunikasi sehingga dapat berbagi data, informasi, dan sumber daya.</p>
            
            <h3 class="mt-4">Model Referensi OSI (Open Systems Interconnection)</h3>
            <p>Model OSI membagi arsitektur komunikasi jaringan ke dalam 7 lapisan (layer). Setiap layer memiliki tugas spesifik mulai dari interaksi aplikasi hingga transmisi sinyal fisik.</p>
            <ul>
                <li><strong>Application Layer:</strong> Antarmuka aplikasi dengan jaringan (contoh: HTTP, FTP, SMTP).</li>
                <li><strong>Transport Layer:</strong> Mengatur aliran data dan keandalan pengiriman (TCP / UDP).</li>
                <li><strong>Network Layer:</strong> Menentukan jalur pengiriman paket data (IP Address, Router).</li>
                <li><strong>Physical Layer:</strong> Media transmisi fisik seperti kabel UTP dan gelombang radio.</li>
            </ul>
        `
    },
    {
        id: "perangkat-jaringan",
        title: "Perangkat Jaringan & Pengkabelan",
        category: "Hardware",
        icon: "fa-server",
        color: "emerald",
        summary: "Mengenal fungsi Switch, Router, Access Point, serta pengkabelan Straight dan Cross-Over.",
        illustration: `
            <div class="bg-emerald-50 dark:bg-emerald-950/40 p-6 rounded-xl border border-emerald-200 dark:border-emerald-900 text-center space-y-4">
                <h4 class="font-bold text-emerald-800 dark:text-emerald-300">Topologi Skema Perangkat Jaringan</h4>
                <div class="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold">
                    <span class="px-3 py-2 bg-emerald-600 text-white rounded-lg shadow">Internet (ISP)</span>
                    <i class="fa-solid fa-arrow-right text-emerald-600"></i>
                    <span class="px-3 py-2 bg-emerald-500 text-white rounded-lg shadow">Router (Gateway)</span>
                    <i class="fa-solid fa-arrow-right text-emerald-600"></i>
                    <span class="px-3 py-2 bg-emerald-500 text-white rounded-lg shadow">Switch (Hub)</span>
                    <i class="fa-solid fa-arrow-right text-emerald-600"></i>
                    <span class="px-3 py-2 bg-teal-600 text-white rounded-lg shadow">PC / Klien</span>
                </div>
            </div>
        `,
        content: `
            <h3>Perangkat Keras Jaringan</h3>
            <p>Untuk membangun jaringan yang handal, dibutuhkan perangkat keras yang sesuai dengan kebutuhan topologi:</p>
            <ul>
                <li><strong>Router:</strong> Menghubungkan dua atau lebih jaringan berbeda dan mengatur lalu lintas paket data (routing).</li>
                <li><strong>Switch:</strong> Menghubungkan beberapa perangkat dalam satu LAN (Local Area Network) berdasarkan alamat MAC.</li>
                <li><strong>Kabel UTP (Unshielded Twisted Pair):</strong> Menggunakan konektor RJ-45 dengan standar pengkabelan Straight (antar perangkat berbeda) dan Cross-over (antar perangkat sejenis).</li>
            </ul>
        `
    },
    {
        id: "administrasi-server",
        title: "Administrasi Server & Layanan Jaringan",
        category: "Server Linux",
        icon: "fa-terminal",
        color: "purple",
        summary: "Konfigurasi sistem operasi server Debian, layanan DHCP Server, DNS, dan Web Server.",
        illustration: `
            <div class="bg-purple-50 dark:bg-purple-950/40 p-6 rounded-xl border border-purple-200 dark:border-purple-900 text-center space-y-4">
                <h4 class="font-bold text-purple-800 dark:text-purple-300">Arsitektur Client - Server</h4>
                <div class="flex items-center justify-around text-xs font-semibold">
                    <div class="p-3 bg-purple-600 text-white rounded-xl shadow">Client (Browser)</div>
                    <div class="text-center text-purple-600">
                        <i class="fa-solid fa-right-left text-lg"></i>
                        <p>Request & Response</p>
                    </div>
                    <div class="p-3 bg-purple-700 text-white rounded-xl shadow">Debian Server (Apache/DNS/DHCP)</div>
                </div>
            </div>
        `,
        content: `
            <h3>Administrasi Server Debian</h3>
            <p>Sistem operasi jaringan berbasis teks (CLI) seperti Debian sering digunakan karena kestabilannya sebagai server.</p>
            <ul>
                <li><strong>DHCP Server (ISC-DHCP-Server):</strong> Memberikan alamat IP secara otomatis kepada klien yang terhubung ke jaringan.</li>
                <li><strong>DNS Server (BIND9):</strong> Menerjemahkan alamat IP numerik menjadi nama domain yang mudah diingat (contoh: smk-tkj.sch.id).</li>
                <li><strong>Web Server (Apache2 / Nginx):</strong> Menyajikan halaman web atau aplikasi kepada pengguna melalui protokol HTTP/HTTPS.</li>
            </ul>
        `
    },
    {
        id: "troubleshooting",
        title: "Troubleshooting & Keamanan Jaringan",
        category: "Maintenance",
        icon: "fa-shield-halved",
        color: "amber",
        summary: "Teknik mendiagnosis gangguan koneksi, perintah ping, traceroute, dan dasar firewall.",
        illustration: `
            <div class="bg-amber-50 dark:bg-amber-950/40 p-6 rounded-xl border border-amber-200 dark:border-amber-900 text-center space-y-4">
                <h4 class="font-bold text-amber-800 dark:text-amber-300">Alur Diagnostik Gangguan Jaringan</h4>
                <div class="flex flex-wrap items-center justify-center gap-2 text-xs">
                    <span class="px-3 py-2 bg-amber-600 text-white rounded shadow">1. Cek Fisik Kabel</span>
                    <i class="fa-solid fa-arrow-right text-amber-600"></i>
                    <span class="px-3 py-2 bg-amber-500 text-white rounded shadow">2. Cek IP Config</span>
                    <i class="fa-solid fa-arrow-right text-amber-600"></i>
                    <span class="px-3 py-2 bg-amber-600 text-white rounded shadow">3. Perintah Ping Gateway</span>
                    <i class="fa-solid fa-arrow-right text-amber-600"></i>
                    <span class="px-3 py-2 bg-yellow-600 text-white rounded shadow">4. Traceroute</span>
                </div>
            </div>
        `,
        content: `
            <h3>Langkah Troubleshooting Jaringan</h3>
            <p>Ketika terjadi gangguan koneksi internet atau antar komputer, lakukan langkah pemeriksaan sistematis:</p>
            <ul>
                <li><strong>Periksa Fisik & Indikator LED:</strong> Pastikan kabel LAN terpasang kencang dan lampu indikator pada switch/NIC menyala.</li>
                <li><strong>Perintah Ping:</strong> Menguji konektivitas antar host menggunakan ICMP (contoh: <code>ping 8.8.8.8</code>).</li>
                <li><strong>Traceroute (tracert):</strong> Melacak jalur hop atau rute yang dilewati paket data menuju tujuan.</li>
                <li><strong>Firewall & Konfigurasi IP:</strong> Memastikan subnet mask, gateway, dan aturan keamanan firewall tidak memblokir akses.</li>
            </ul>
        `
    }
];

// --- Data Kuis / Uji Kompetensi ---
const quizData = [
    {
        question: "Model OSI terdiri dari berapa lapisan (layer) utama?",
        options: ["5 Lapisan", "6 Lapisan", "7 Lapisan", "4 Lapisan"],
        answer: 2
    },
    {
        question: "Perangkat jaringan yang berfungsi untuk menghubungkan beberapa komputer dalam satu jaringan lokal (LAN) dan bekerja pada layer 2 disebut...",
        options: ["Router", "Switch", "Hub Repeater", "Modem ADSL"],
        answer: 1
    },
    {
        question: "Perintah pada command prompt atau terminal yang digunakan untuk menguji koneksi jaringan adalah...",
        options: ["ipconfig", "ping", "tracert", "netstat"],
        answer: 1
    },
    {
        question: "Layanan pada server yang bertugas menerjemahkan alamat IP menjadi nama domain (URL) adalah...",
        options: ["DHCP Server", "Web Server", "DNS Server", "FTP Server"],
        answer: 2
    }
];

// State Aplikasi
let currentTab = 'dashboard';
let completedModules = JSON.parse(localStorage.getItem('tkj_completed') || '[]');
let currentQuizIndex = 0;
let userScore = 0;
let quizAnswered = false;

// Inisialisasi Supabase Client jika URL & Key sudah diisi
let supabaseClient = null;
if (supabaseUrl && supabaseKey && supabaseUrl !== 'MASUKKAN_PROJECT_URL_DISINI' && window.supabase) {
    supabaseClient = window.supabase.createClient(supabaseUrl, supabaseKey);
}

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    // Cek Dark Mode preference
    if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
        document.getElementById('theme-icon').className = 'fa-solid fa-sun';
    }

    renderDashboard();
    renderModulesList();
    renderQuiz();
});

// Tab Switcher
function switchTab(tabId, moduleId = null) {
    currentTab = tabId;
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.nav-btn').forEach(el => {
        el.classList.remove('text-indigo-600', 'dark:text-indigo-400', 'font-bold');
        el.classList.add('text-slate-600', 'dark:text-slate-300');
    });

    if (tabId === 'modules' && moduleId) {
        showModuleDetail(moduleId);
        return;
    }

    const targetEl = document.getElementById(`tab-${tabId}`);
    if (targetEl) targetEl.classList.remove('hidden');

    const navEl = document.getElementById(`nav-${tabId}`);
    if (navEl) {
        navEl.classList.add('text-indigo-600', 'dark:text-indigo-400', 'font-bold');
        navEl.classList.remove('text-slate-600', 'dark:text-slate-300');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Render Dashboard
function renderDashboard() {
    const total = modulesData.length;
    const completedCount = completedModules.length;
    const progressPercent = Math.round((completedCount / total) * 100);

    document.getElementById('stat-total-modules').innerText = total;
    document.getElementById('stat-completed').innerText = completedCount;
    document.getElementById('stat-progress').innerText = `${progressPercent}%`;

    const grid = document.getElementById('dashboard-modules-grid');
    grid.innerHTML = modulesData.slice(0, 4).map(mod => {
        const isDone = completedModules.includes(mod.id);
        return `
            <div onclick="switchTab('modules', '${mod.id}')" class="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition cursor-pointer flex flex-col justify-between space-y-4">
                <div class="space-y-3">
                    <div class="flex justify-between items-start">
                        <div class="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-lg">
                            <i class="fa-solid ${mod.icon}"></i>
                        </div>
                        ${isDone ? '<span class="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 text-xs font-semibold rounded-full">Selesai</span>' : ''}
                    </div>
                    <h3 class="font-bold text-base leading-snug">${mod.title}</h3>
                    <p class="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">${mod.summary}</p>
                </div>
                <span class="text-xs font-semibold text-indigo-600 dark:text-indigo-400">Pelajari Modul →</span>
            </div>
        `;
    }).join('');
}

// Render Modules List
function renderModulesList() {
    const grid = document.getElementById('modules-list-grid');
    const query = document.getElementById('search-module').value.toLowerCase();
    
    const filtered = modulesData.filter(m => m.title.toLowerCase().includes(query) || m.category.toLowerCase().includes(query));

    grid.innerHTML = filtered.map(mod => {
        const isDone = completedModules.includes(mod.id);
        return `
            <div onclick="switchTab('modules', '${mod.id}')" class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition cursor-pointer flex flex-col justify-between space-y-4">
                <div class="space-y-3">
                    <div class="flex justify-between items-start">
                        <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-semibold rounded-full">${mod.category}</span>
                        ${isDone ? '<span class="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 text-xs font-semibold rounded-full"><i class="fa-solid fa-check mr-1"></i>Selesai</span>' : ''}
                    </div>
                    <h3 class="font-bold text-lg">${mod.title}</h3>
                    <p class="text-sm text-slate-500 dark:text-slate-400">${mod.summary}</p>
                </div>
                <div class="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                    <span>Baca Materi</span>
                    <i class="fa-solid fa-arrow-right"></i>
                </div>
            </div>
        `;
    }).join('');
}

function filterModules() {
    renderModulesList();
}

// Show Module Detail
function showModuleDetail(moduleId) {
    const mod = modulesData.find(m => m.id === moduleId);
    if (!mod) return;

    currentTab = 'module-detail';
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    document.getElementById('tab-module-detail').classList.remove('hidden');

    const isDone = completedModules.includes(mod.id);
    const container = document.getElementById('module-detail-container');
    
    container.innerHTML = `
        <div class="space-y-4">
            <span class="px-3 py-1 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 text-xs font-semibold rounded-full">${mod.category}</span>
            <h1 class="text-2xl sm:text-3xl font-extrabold">${mod.title}</h1>
            <p class="text-slate-600 dark:text-slate-300 text-base">${mod.summary}</p>
        </div>

        <!-- Ilustrasi / Diagram Modul -->
        <div class="py-2">
            ${mod.illustration}
        </div>

        <!-- Isi Materi -->
        <div class="prose dark:prose-invert max-w-none space-y-4 text-slate-700 dark:text-slate-300">
            ${mod.content}
        </div>

        <!-- Tombol Tandai Selesai -->
        <div class="pt-6 border-t border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4">
            <button onclick="toggleModuleComplete('${mod.id}')" class="px-6 py-3 rounded-xl font-semibold text-sm transition ${isDone ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-200' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}">
                <i class="fa-solid ${isDone ? 'fa-check-circle' : 'fa-circle'} mr-2"></i>
                ${isDone ? 'Modul Selesai (Klik untuk Batal)' : 'Tandai Modul Selesai'}
            </button>
            <button onclick="switchTab('modules')" class="text-sm font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">Kembali ke Daftar</button>
        </div>
    `;

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Toggle Complete Module
function toggleModuleComplete(moduleId) {
    if (completedModules.includes(moduleId)) {
        completedModules = completedModules.filter(id => id !== moduleId);
    } else {
        completedModules.push(moduleId);
    }
    localStorage.setItem('tkj_completed', JSON.stringify(completedModules));
    renderDashboard();
    showModuleDetail(moduleId);
}

// Render Quiz
function renderQuiz() {
    const body = document.getElementById('quiz-body');
    if (currentQuizIndex >= quizData.length) {
        body.innerHTML = `
            <div class="text-center space-y-4 py-8">
                <div class="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center text-3xl mx-auto">
                    <i class="fa-solid fa-trophy"></i>
                </div>
                <h3 class="text-xl font-bold">Kuis Selesai!</h3>
                <p class="text-slate-500 dark:text-slate-400 text-sm">Skor akhir kamu: <span class="font-bold text-indigo-600 dark:text-indigo-400">${userScore}</span> dari ${quizData.length * 25} poin.</p>
                <button onclick="resetQuiz()" class="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-sm transition">Ulangi Kuis</button>
            </div>
        `;
        return;
    }

    const q = quizData[currentQuizIndex];
    body.innerHTML = `
        <div class="space-y-6">
            <div class="flex justify-between items-center text-xs font-semibold text-slate-400">
                <span>Pertanyaan ${currentQuizIndex + 1} dari ${quizData.length}</span>
                <span>Skor: ${userScore}</span>
            </div>
            <h3 class="font-bold text-lg text-slate-800 dark:text-slate-100">${q.question}</h3>
            <div class="space-y-3" id="quiz-options">
                ${q.options.map((opt, idx) => `
                    <button onclick="selectQuizAnswer(${idx})" class="w-full text-left p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition text-sm font-medium quiz-option-btn" data-index="${idx}">
                        ${opt}
                    </button>
                `).join('')}
            </div>
            <div id="quiz-action" class="pt-4 flex justify-end">
                <button onclick="nextQuizQuestion()" id="next-quiz-btn" class="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-xl text-sm hidden">Selanjutnya →</button>
            </div>
        </div>
    `;
    quizAnswered = false;
}

function selectQuizAnswer(selectedIndex) {
    if (quizAnswered) return;
    quizAnswered = true;

    const q = quizData[currentQuizIndex];
    const buttons = document.querySelectorAll('.quiz-option-btn');

    buttons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === q.answer) {
            btn.classList.add('bg-emerald-100', 'border-emerald-500', 'text-emerald-800', 'dark:bg-emerald-950/60', 'dark:text-emerald-300');
        } else if (idx === selectedIndex) {
            btn.classList.add('bg-rose-100', 'border-rose-500', 'text-rose-800', 'dark:bg-rose-950/60', 'dark:text-rose-300');
        }
    });

    if (selectedIndex === q.answer) {
        userScore += 25;
    }

    document.getElementById('next-quiz-btn').classList.remove('hidden');
}

function nextQuizQuestion() {
    currentQuizIndex++;
    renderQuiz();
}

function resetQuiz() {
    currentQuizIndex = 0;
    userScore = 0;
    renderQuiz();
}

// Theme Toggle
function toggleTheme() {
    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
        document.getElementById('theme-icon').className = 'fa-solid fa-moon';
    } else {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
        document.getElementById('theme-icon').className = 'fa-solid fa-sun';
    }
}

// Modal Config Supabase & Auth
function openConfigModal() {
    document.getElementById('supabase-url-input').value = supabaseUrl !== 'MASUKKAN_PROJECT_URL_DISINI' ? supabaseUrl : '';
    document.getElementById('supabase-key-input').value = supabaseKey !== 'MASUKKAN_ANON_KEY_DISINI' ? supabaseKey : '';
    document.getElementById('config-modal').classList.remove('hidden');
}
function closeConfigModal() {
    document.getElementById('config-modal').classList.add('hidden');
}
function saveSupabaseConfig() {
    supabaseUrl = document.getElementById('supabase-url-input').value.trim();
    supabaseKey = document.getElementById('supabase-key-input').value.trim();

    if (supabaseUrl && supabaseKey && window.supabase) {
        supabaseClient = window.supabase.createClient(supabaseUrl, supabaseKey);
        alert('Konfigurasi Supabase berhasil disimpan!');
    }
    closeConfigModal();
}

let isSignUpMode = false;
function openAuthModal() {
    document.getElementById('auth-modal').classList.remove('hidden');
}
function closeAuthModal() {
    document.getElementById('auth-modal').classList.add('hidden');
}
function toggleAuthMode() {
    isSignUpMode = !isSignUpMode;
    document.getElementById('auth-title').innerText = isSignUpMode ? 'Daftar Akun EduTKJ' : 'Masuk ke EduTKJ';
    document.getElementById('auth-submit-btn').innerText = isSignUpMode ? 'Daftar' : 'Masuk';
    document.getElementById('auth-switch-btn').innerText = isSignUpMode ? 'Sudah punya akun? Masuk' : 'Belum punya akun? Daftar';
}
async function handleAuthSubmit() {
    if (!supabaseClient) {
        alert('Mohon atur konfigurasi Supabase URL & Anon Key terlebih dahulu.');
        return;
    }
    const email = document.getElementById('auth-email').value;
    const password = document.getElementById('auth-password').value;

    if (isSignUpMode) {
        const { data, error } = await supabaseClient.auth.signUp({ email, password });
        if (error) alert(error.message);
        else {
            alert('Pendaftaran berhasil! Silakan cek email Anda untuk verifikasi.');
            closeAuthModal();
        }
    } else {
        const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) alert(error.message);
        else {
            alert('Berhasil masuk!');
            closeAuthModal();
            document.getElementById('auth-container').innerHTML = `<span class="text-xs font-semibold text-indigo-600 dark:text-indigo-400">${email}</span>`;
        }
    }
}
