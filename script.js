// ===== 1. KONFIGURASI (WAJIB DIISI) =====
const LOGO_URL = "assets/logo.png";
const SUPABASE_URL = "https://nqvhxgourslvraudavvd.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_zTjCtmbQby70LeGbJhj2fg_KcQ24wLE";

// Pakai nama "sb", bukan "supabase", supaya tidak bentrok dengan library global
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ===== 2. RENDER MODUL =====
function renderModul(level = "all") {
  const list = level === "all" ? MODULES : MODULES.filter(m => m.level === level);

  document.getElementById("modul").innerHTML = list.map(m => `
    <article class="card">
      <span class="badge badge-${m.level.toLowerCase()}">${m.level}</span>
      <h3>${m.judul}</h3>
      <p class="ringkas">${m.ringkas}</p>
      <div class="ilustrasi">${m.ilustrasi}</div>
      <a class="btn-materi" href="materi.html?id=${MODULES.indexOf(m)}" target="_blank" rel="noopener">
        Baca materi lengkap ↗
      </a>
    </article>
  `).join("");
}

// ===== 3. FILTER TAB =====
document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderModul(btn.dataset.level);
  });
});

// ===== 4. LOGO =====
const logo = document.getElementById("logo");
logo.src = LOGO_URL;
logo.onerror = () => { logo.style.display = "none"; };

// ===== 5. KOTAK SARAN (SUPABASE) =====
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

// ===== 6. INIT =====
document.getElementById("tahun").textContent = new Date().getFullYear();
renderModul();
