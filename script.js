// ==================== STORAGE KEYS & DEFAULTS ====================
const STORAGE_CATEGORIES_KEY = 'undercover_id_v2_categories';
const STORAGE_PLAYERS_KEY = 'undercover_id_v2_players';
const STORAGE_THEME_KEY = 'undercover_id_v2_theme';

const DEFAULT_CATEGORIES = [
  {
    id: 'makanan',
    name: 'Makanan & Minuman',
    emoji: '🍜',
    custom: false,
    pairs: [
      ['Kopi', 'Teh'],
      ['Bakso', 'Mie Ayam'],
      ['Nasi Goreng', 'Mie Goreng'],
      ['Sate', 'Rendang'],
      ['Martabak Manis', 'Martabak Telur'],
      ['Es Jeruk', 'Es Teh'],
      ['Cokelat', 'Vanila'],
      ['Pizza', 'Burger'],
      ['Pisang Goreng', 'Tahu Isi'],
      ['Gado-Gado', 'Pecel'],
      ['Soto', 'Rawon'],
      ['Bubur Ayam', 'Lontong Sayur'],
      ['Sushi', 'Sashimi'],
      ['Donat', 'Croissant'],
      ['Susu', 'Yoghurt'],
      ['Sambal', 'Saus Tomat'],
      ['Kerupuk', 'Keripik'],
      ['Nasi Padang', 'Nasi Uduk']
    ]
  },
  {
    id: 'tempat',
    name: 'Tempat & Liburan',
    emoji: '✈️',
    custom: false,
    pairs: [
      ['Pantai', 'Kolam Renang'],
      ['Gunung', 'Hutan'],
      ['Hotel', 'Villa'],
      ['Bandara', 'Stasiun'],
      ['Bioskop', 'Konser'],
      ['Mall', 'Pasar'],
      ['Restoran', 'Kafe'],
      ['Bali', 'Lombok'],
      ['Perpustakaan', 'Toko Buku'],
      ['Rumah Sakit', 'Klinik'],
      ['Sekolah', 'Kampus'],
      ['Museum', 'Galeri Seni'],
      ['Kantor', 'Coworking Space'],
      ['Taman', 'Alun-Alun'],
      ['Pelabuhan', 'Terminal']
    ]
  },
  {
    id: 'teknologi',
    name: 'Teknologi & Gadget',
    emoji: '💻',
    custom: false,
    pairs: [
      ['WhatsApp', 'Telegram'],
      ['Instagram', 'TikTok'],
      ['Laptop', 'Tablet'],
      ['iPhone', 'Android'],
      ['Wi-Fi', 'Bluetooth'],
      ['Mouse', 'Touchpad'],
      ['Charger', 'Powerbank'],
      ['YouTube', 'Netflix'],
      ['Google Maps', 'Waze'],
      ['Shopee', 'Tokopedia'],
      ['Gojek', 'Grab'],
      ['Headset', 'Speaker'],
      ['Keyboard', 'Gamepad'],
      ['Kamera', 'Webcam']
    ]
  },
  {
    id: 'aktivitas',
    name: 'Aktivitas & Hobi',
    emoji: '🎯',
    custom: false,
    pairs: [
      ['Lari', 'Jogging'],
      ['Renang', 'Menyelam'],
      ['Bulu Tangkis', 'Tenis'],
      ['Membaca', 'Menulis'],
      ['Memasak', 'Memanggang'],
      ['Karaoke', 'Konser'],
      ['Camping', 'Hiking'],
      ['Fotografi', 'Videografi'],
      ['Sepak Bola', 'Futsal'],
      ['Catur', 'Ular Tangga'],
      ['Menyanyi', 'Menari'],
      ['Melukis', 'Menggambar'],
      ['Bersepeda', 'Skateboard'],
      ['Memancing', 'Berburu']
    ]
  },
  {
    id: 'benda',
    name: 'Benda Sehari-hari',
    emoji: '🎒',
    custom: false,
    pairs: [
      ['Sandal', 'Sepatu'],
      ['Payung', 'Jas Hujan'],
      ['Jam Tangan', 'Gelang'],
      ['Dompet', 'Tas Kecil'],
      ['Bantal', 'Guling'],
      ['Sendok', 'Garpu'],
      ['Cermin', 'Kaca'],
      ['Sapu', 'Pel'],
      ['Kunci', 'Gembok'],
      ['Handuk', 'Tisu'],
      ['Sabun', 'Sampo'],
      ['Kipas Angin', 'AC'],
      ['Pulpen', 'Pensil'],
      ['Sofa', 'Kursi']
    ]
  },
  {
    id: 'profesi',
    name: 'Profesi & Pekerjaan',
    emoji: '🧑‍💼',
    custom: false,
    pairs: [
      ['Dokter', 'Perawat'],
      ['Guru', 'Dosen'],
      ['Polisi', 'Satpam'],
      ['Pilot', 'Masinis'],
      ['Chef', 'Barista'],
      ['Aktor', 'Penyanyi'],
      ['Programmer', 'Desainer'],
      ['Wartawan', 'Penulis'],
      ['Arsitek', 'Kontraktor'],
      ['Pengacara', 'Hakim'],
      ['Petani', 'Nelayan'],
      ['Kurir', 'Sopir']
    ]
  },
  {
    id: 'hewan',
    name: 'Hewan & Alam',
    emoji: '🐾',
    custom: false,
    pairs: [
      ['Kucing', 'Anjing'],
      ['Singa', 'Harimau'],
      ['Gajah', 'Badak'],
      ['Hiu', 'Lumba-lumba'],
      ['Elang', 'Garuda'],
      ['Ular', 'Kadal'],
      ['Kelinci', 'Hamster'],
      ['Kuda', 'Zebra'],
      ['Katak', 'Kodok'],
      ['Lebah', 'Tawon'],
      ['Kupu-kupu', 'Ngengat'],
      ['Pinguin', 'Bebek']
    ]
  }
];

// ==================== GAME STATE ====================
let categories = [];
let selectedCategoryId = 'all';
let gameFlowMode = 'direct'; // 'direct' | 'discussion'
let playerCount = 5;
let undercoverCount = 1;
let mrWhiteCount = 1;
let dewiKeadilanEnabled = false;
let gamePlayers = []; // { role, word, name, picked, alive }
let activeCardIndex = null;
let pickedCount = 0;
let activePair = { civilian: '', undercover: '', categoryName: '' };
let roundNumber = 1;
let firstSpeakerName = '-';
let pendingElimIndex = null;
let editingWordIndex = null;

// Timer state
let timerDuration = 120;
let timerRemaining = 120;
let timerRunning = false;
let timerInterval = null;

// ==================== UTILITIES ====================
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(el._hideTimer);
  el._hideTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('hidden');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('hidden');
}

function showScreen(screenId) {
  ['screen-setup', 'screen-pick', 'screen-discussion', 'screen-voting', 'screen-gameover'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('hidden', id !== screenId);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goHomeConfirm() {
  stopTimer();
  showScreen('screen-setup');
}

function goToSetup() {
  stopTimer();
  renderCategories();
  updateRoleCounts();
  showScreen('screen-setup');
}

// ==================== CATEGORIES STORAGE ====================
function loadCategories() {
  try {
    const raw = localStorage.getItem(STORAGE_CATEGORIES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        categories = parsed;
        return;
      }
    }
  } catch (e) {
    // Fallback to defaults if storage is unavailable or corrupted
  }
  categories = JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
}

function saveCategories() {
  try {
    localStorage.setItem(STORAGE_CATEGORIES_KEY, JSON.stringify(categories));
  } catch (e) {
    // Ignore quota / privacy mode errors
  }
}

function resetDefaultData() {
  categories = JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
  selectedCategoryId = 'all';
  saveCategories();
  populateManagerSelect();
  renderManagerWords();
  renderCategories();
  showToast('Data bawaan berhasil dipulihkan.');
}

// ==================== SETUP CONTROLS ====================
function setGameFlowMode(mode) {
  gameFlowMode = mode === 'discussion' ? 'discussion' : 'direct';
  const directBtn = document.getElementById('mode-btn-direct');
  const discBtn = document.getElementById('mode-btn-discussion');
  if (!directBtn || !discBtn) return;

  const activeClass = 'min-h-[58px] p-3.5 rounded-lg border border-sky-500 bg-sky-500/10 text-left transition flex items-start gap-3';
  const inactiveClass = 'min-h-[58px] p-3.5 rounded-lg border border-line bg-bg hover:bg-elevated text-left transition flex items-start gap-3';

  directBtn.className = gameFlowMode === 'direct' ? activeClass : inactiveClass;
  discBtn.className = gameFlowMode === 'discussion' ? activeClass : inactiveClass;

  directBtn.querySelector('.mode-icon').className = `w-8 h-8 rounded-md flex items-center justify-center shrink-0 mt-0.5 mode-icon ${gameFlowMode === 'direct' ? 'bg-sky-500 text-slate-950' : 'bg-elevated text-slate-400'}`;
  discBtn.querySelector('.mode-icon').className = `w-8 h-8 rounded-md flex items-center justify-center shrink-0 mt-0.5 mode-icon ${gameFlowMode === 'discussion' ? 'bg-sky-500 text-slate-950' : 'bg-elevated text-slate-400'}`;
}

function renderCategories() {
  const grid = document.getElementById('category-grid');
  if (!grid) return;
  const totalPairs = categories.reduce((sum, c) => sum + c.pairs.length, 0);

  const allCard = `
    <button onclick="selectCategory('all')" class="min-h-[60px] p-3.5 rounded-xl border text-left transition flex items-center justify-between gap-2 ${selectedCategoryId === 'all' ? 'border-sky-500 bg-sky-500/10' : 'border-line bg-bg hover:bg-elevated'}">
      <div class="flex items-center gap-2.5 min-w-0">
        <span class="text-xl shrink-0">🎲</span>
        <div class="min-w-0">
          <div class="font-bold text-sm text-white truncate">Campur Semua</div>
          <div class="text-[11px] text-slate-400">${totalPairs} pasang kata</div>
        </div>
      </div>
      ${selectedCategoryId === 'all' ? '<span class="w-2.5 h-2.5 rounded-full bg-sky-400 shrink-0"></span>' : ''}
    </button>
  `;

  const catCards = categories.map(c => {
    const isActive = selectedCategoryId === c.id;
    return `
      <button onclick="selectCategory('${escapeHtml(c.id)}')" class="min-h-[60px] p-3.5 rounded-xl border text-left transition flex items-center justify-between gap-2 ${isActive ? 'border-sky-500 bg-sky-500/10' : 'border-line bg-bg hover:bg-elevated'}">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="text-xl shrink-0">${escapeHtml(c.emoji || '🏷️')}</span>
          <div class="min-w-0">
            <div class="font-bold text-sm text-white truncate">${escapeHtml(c.name)}</div>
            <div class="text-[11px] text-slate-400">${c.pairs.length} pasang kata</div>
          </div>
        </div>
        ${isActive ? '<span class="w-2.5 h-2.5 rounded-full bg-sky-400 shrink-0"></span>' : ''}
      </button>
    `;
  }).join('');

  grid.innerHTML = allCard + catCards;
}

function selectCategory(id) {
  selectedCategoryId = id;
  renderCategories();
}

function changePlayerCount(delta) {
  playerCount = Math.min(15, Math.max(3, playerCount + delta));
  while (undercoverCount + mrWhiteCount + (dewiKeadilanEnabled ? 1 : 0) >= playerCount) {
    if (mrWhiteCount > 0) mrWhiteCount--;
    else if (undercoverCount > 1) undercoverCount--;
    else if (dewiKeadilanEnabled) {
      dewiKeadilanEnabled = false;
      const t = document.getElementById('toggle-dewi-keadilan');
      if (t) t.checked = false;
    } else break;
  }
  updateRoleCounts();
}

function changeUndercoverCount(delta) {
  const next = undercoverCount + delta;
  if (next < 0) return;
  if (next + mrWhiteCount === 0) return;
  if (next + mrWhiteCount + (dewiKeadilanEnabled ? 1 : 0) >= playerCount) return;
  undercoverCount = next;
  updateRoleCounts();
}

function changeMrWhiteCount(delta) {
  const next = mrWhiteCount + delta;
  if (next < 0) return;
  if (undercoverCount + next === 0) return;
  if (undercoverCount + next + (dewiKeadilanEnabled ? 1 : 0) >= playerCount) return;
  mrWhiteCount = next;
  updateRoleCounts();
}

function toggleDewiKeadilan(enabled) {
  if (enabled && undercoverCount + mrWhiteCount + 1 >= playerCount) {
    const t = document.getElementById('toggle-dewi-keadilan');
    if (t) t.checked = false;
    return showToast('Tambah jumlah pemain untuk mengaktifkan Dewi Keadilan.');
  }
  dewiKeadilanEnabled = !!enabled;
  updateRoleCounts();
}

function updateRoleCounts() {
  const civCount = Math.max(1, playerCount - undercoverCount - mrWhiteCount - (dewiKeadilanEnabled ? 1 : 0));
  document.getElementById('player-count-label').textContent = playerCount;
  document.getElementById('player-count-display').textContent = playerCount;
  document.getElementById('role-civilian-count').textContent = civCount;
  document.getElementById('role-undercover-count').textContent = undercoverCount;
  document.getElementById('role-mrwhite-count').textContent = mrWhiteCount;
}

function setTimerDuration(sec) {
  timerDuration = sec;
  stopTimer();
  timerRemaining = sec;
  document.querySelectorAll('.timer-preset').forEach(btn => {
    const val = Number(btn.getAttribute('data-timer'));
    const active = val === sec;
    btn.className = `timer-preset min-h-[28px] px-2 rounded text-[11px] font-bold border transition ${active ? 'bg-sky-500 text-slate-950 border-sky-500' : 'bg-bg text-slate-300 border-line hover:bg-elevated'}`;
  });
  updateTimerDisplay();
}

// ==================== GAME START & CARD PICKING ====================
function pickRandomPair() {
  let pool = [];
  if (selectedCategoryId === 'all') {
    categories.forEach(c => {
      c.pairs.forEach(pair => {
        if (pair[0] && pair[1]) pool.push({ civilian: pair[0], undercover: pair[1], categoryName: c.name });
      });
    });
  } else {
    const cat = categories.find(c => c.id === selectedCategoryId);
    if (cat) {
      cat.pairs.forEach(pair => {
        if (pair[0] && pair[1]) pool.push({ civilian: pair[0], undercover: pair[1], categoryName: cat.name });
      });
    }
  }
  if (pool.length === 0) return null;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  return Math.random() < 0.5
    ? chosen
    : { civilian: chosen.undercover, undercover: chosen.civilian, categoryName: chosen.categoryName };
}

function startGame() {
  const pair = pickRandomPair();
  if (!pair) {
    return showToast('Kategori ini belum punya pasangan kata.');
  }
  activePair = pair;
  roundNumber = 1;
  pickedCount = 0;

  const roles = [];
  const dewiCount = dewiKeadilanEnabled ? 1 : 0;
  const civCount = playerCount - undercoverCount - mrWhiteCount - dewiCount;
  for (let i = 0; i < civCount; i++) roles.push('civilian');
  for (let i = 0; i < undercoverCount; i++) roles.push('undercover');
  for (let i = 0; i < mrWhiteCount; i++) roles.push('mrwhite');
  if (dewiKeadilanEnabled) roles.push('dewi');

  const shuffledRoles = shuffle(roles);
  gamePlayers = shuffledRoles.map(role => ({
    role,
    word: (role === 'civilian' || role === 'dewi') ? activePair.civilian : role === 'undercover' ? activePair.undercover : '',
    name: '',
    picked: false,
    alive: true
  }));

  renderPickGrid();
  showScreen('screen-pick');
}

function playAgainSameCategory() {
  startGame();
}

function renderPickGrid() {
  const turnNum = pickedCount + 1;
  const turnLabel = document.getElementById('active-turn-label');
  if (turnLabel) {
    turnLabel.textContent = pickedCount < playerCount ? `Player ${turnNum}` : 'Semua Siap!';
  }
  const progress = Math.round((pickedCount / playerCount) * 100);
  document.getElementById('pick-progress-bar').style.width = `${progress}%`;

  const grid = document.getElementById('pick-cards-grid');
  grid.innerHTML = gamePlayers.map((p, idx) => {
    if (p.picked) {
      return `
        <div class="uc-card-locked p-2.5 flex flex-col items-center justify-center text-center gap-1.5 select-none">
          <div class="w-8 h-8 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
          </div>
          <div class="text-xs font-extrabold text-white truncate max-w-full px-1">${escapeHtml(p.name)}</div>
          <div class="text-[10px] font-semibold text-slate-400">Terkunci</div>
        </div>
      `;
    }

    const isSpiky = idx % 2 === 0;
    const silhouetteSvg = isSpiky
      ? `<svg class="w-16 h-16 sm:w-20 sm:h-20" viewBox="0 0 64 64" fill="none">
           <path d="M22 52v-6c-6-2-9-8-9-14 0-5 2-8 4-10l-5-3 7-3c1-4 4-8 9-10l-2-4 7 3c5-1 10 1 13 5 3 4 4 9 4 14 0 7-4 13-10 16v6H22z" fill="#ffffff"/>
           <text x="32" y="38" text-anchor="middle" fill="#ffb800" font-size="22" font-weight="900" font-family="Inter, sans-serif">?</text>
         </svg>`
      : `<svg class="w-16 h-16 sm:w-20 sm:h-20" viewBox="0 0 64 64" fill="none">
           <path d="M22 52v-6c-6-3-9-9-8-16 1-8 7-15 17-16 6 0 11 2 14 6 2 3 3 7 3 12 0 7-3 13-10 15v5H22z" fill="#ffffff"/>
           <text x="32" y="39" text-anchor="middle" fill="#ffb800" font-size="22" font-weight="900" font-family="Inter, sans-serif">?</text>
         </svg>`;

    return `
      <button onclick="openCardModal(${idx})" aria-label="Pilih kartu ${idx + 1}" class="uc-card-yellow flex items-center justify-center p-2 cursor-pointer focus:outline-none">
        ${silhouetteSvg}
      </button>
    `;
  }).join('');
}

function openCardModal(idx) {
  if (gamePlayers[idx].picked) return;
  activeCardIndex = idx;
  const turnNum = pickedCount + 1;
  document.getElementById('modal-card-turn-badge').textContent = `Player ${turnNum}`;
  document.getElementById('modal-card-title').textContent = 'Masukkan Nama Anda';
  document.getElementById('modal-card-step-hidden').classList.remove('hidden');
  document.getElementById('modal-card-step-shown').classList.add('hidden');

  const input = document.getElementById('modal-player-name-input');
  input.value = '';
  input.placeholder = `Player ${turnNum}`;
  openModal('cardRevealModal');
  setTimeout(() => input.focus(), 120);
}

function revealActiveCardWord() {
  if (activeCardIndex === null) return;
  const input = document.getElementById('modal-player-name-input');
  const turnNum = pickedCount + 1;
  const name = input.value.trim() || `Player ${turnNum}`;
  const p = gamePlayers[activeCardIndex];
  p.name = name;

  const showRole = document.getElementById('toggle-show-role').checked;
  document.getElementById('modal-card-title').textContent = `Kartu Milik ${name}`;
  document.getElementById('modal-card-step-hidden').classList.add('hidden');
  document.getElementById('modal-card-step-shown').classList.remove('hidden');

  const roleBadge = document.getElementById('modal-role-badge');
  const wordEl = document.getElementById('modal-secret-word');
  const subEl = document.getElementById('modal-secret-sub');

  if (showRole) {
    roleBadge.classList.remove('hidden');
    if (p.role === 'civilian') {
      roleBadge.className = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border bg-sky-500/15 text-civ border-sky-500/30';
      roleBadge.textContent = 'Civilian';
    } else if (p.role === 'dewi') {
      roleBadge.className = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border bg-purple-500/15 text-purple-300 border-purple-500/30';
      roleBadge.textContent = 'Dewi Keadilan';
    } else if (p.role === 'undercover') {
      roleBadge.className = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border bg-rose-500/15 text-uc border-rose-500/30';
      roleBadge.textContent = 'Undercover';
    } else {
      roleBadge.className = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border bg-amber-500/15 text-mw border-amber-500/30';
      roleBadge.textContent = 'Mr. White';
    }
  } else {
    roleBadge.classList.add('hidden');
  }

  if (p.role === 'mrwhite') {
    wordEl.textContent = 'MR. WHITE';
    wordEl.className = 'text-3xl font-black tracking-tight text-mw break-words';
    subEl.textContent = 'Kamu tidak mendapat kata. Dengarkan petunjuk pemain lain dan berbaurlah!';
  } else if (p.role === 'dewi') {
    wordEl.textContent = p.word;
    wordEl.className = 'text-3xl font-black tracking-tight text-purple-300 break-words';
    subEl.textContent = 'Kamu adalah Dewi Keadilan! Saat voting seri (draw), kamu menentukan siapa yang tereliminasi — tetap aktif walau sudah tereliminasi.';
  } else {
    wordEl.textContent = p.word;
    wordEl.className = 'text-3xl font-black tracking-tight text-white break-words';
    subEl.textContent = 'Ingat kata ini baik-baik, lalu berikan HP ke pemain berikutnya.';
  }

  const nextBtn = document.getElementById('modal-card-next-btn');
  nextBtn.textContent = pickedCount + 1 >= playerCount
    ? (gameFlowMode === 'direct' ? 'Tutup & Mulai Vote!' : 'Tutup & Mulai Diskusi!')
    : 'Tutup & Lanjut ke Pemain Berikutnya';
}

function lockAndCloseCard() {
  if (activeCardIndex === null) return;
  gamePlayers[activeCardIndex].picked = true;
  pickedCount++;
  activeCardIndex = null;
  closeModal('cardRevealModal');

  if (pickedCount >= playerCount) {
    const order = shuffle(gamePlayers.filter(p => p.alive));
    firstSpeakerName = order[0] ? order[0].name : '-';
    if (gameFlowMode === 'direct') {
      goToVoting();
    } else {
      startDiscussionPhase();
    }
  } else {
    renderPickGrid();
  }
}

function startDiscussionPhase() {
  const alive = shuffle(gamePlayers.filter(p => p.alive));
  firstSpeakerName = alive[0] ? alive[0].name : '-';
  document.getElementById('disc-round-number').textContent = roundNumber;
  document.getElementById('disc-category-label').textContent = activePair.categoryName;
  document.getElementById('disc-first-speaker').textContent = firstSpeakerName;

  document.getElementById('disc-turn-order').innerHTML = alive.map((p, i) => `
    <div class="flex items-center gap-3 p-3 rounded-lg bg-bg border border-line">
      <span class="w-7 h-7 rounded-md bg-sky-500/15 border border-sky-500/30 text-sky-400 text-xs font-black flex items-center justify-center shrink-0">${i + 1}</span>
      <span class="font-bold text-sm text-white truncate">${escapeHtml(p.name)}</span>
    </div>
  `).join('');

  resetTimer();
  showScreen('screen-discussion');
}

// ==================== TOPIC MANAGER ====================
function openTopicManager() {
  populateManagerSelect();
  renderManagerWords();
  openModal('topicManagerModal');
}

function populateManagerSelect() {
  const sel = document.getElementById('manager-category-select');
  if (!sel) return;
  const prev = sel.value;
  sel.innerHTML = categories.map(c => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.emoji || '🏷️')} ${escapeHtml(c.name)}</option>`).join('');
  if (categories.some(c => c.id === prev)) sel.value = prev;
}

function createNewCategory() {
  const input = document.getElementById('new-category-name');
  const name = input.value.trim();
  if (!name) return showToast('Masukkan nama topik terlebih dahulu.');
  const id = 'custom_' + Date.now();
  categories.push({ id, name, emoji: '✨', custom: true, pairs: [] });
  saveCategories();
  input.value = '';
  populateManagerSelect();
  document.getElementById('manager-category-select').value = id;
  renderManagerWords();
  renderCategories();
  showToast(`Topik "${name}" dibuat!`);
}

function deleteSelectedCategory() {
  const sel = document.getElementById('manager-category-select');
  const cat = categories.find(c => c.id === sel.value);
  if (!cat || !cat.custom) return;
  categories = categories.filter(c => c.id !== cat.id);
  if (selectedCategoryId === cat.id) selectedCategoryId = 'all';
  saveCategories();
  populateManagerSelect();
  renderManagerWords();
  renderCategories();
  showToast(`Topik "${cat.name}" dihapus.`);
}

function renderManagerWords() {
  const sel = document.getElementById('manager-category-select');
  const cat = categories.find(c => c.id === sel.value);
  const delBtn = document.getElementById('delete-category-btn');
  const list = document.getElementById('manager-words-list');
  const countEl = document.getElementById('manager-word-count');
  if (!cat) return;

  delBtn.classList.toggle('hidden', !cat.custom);
  countEl.textContent = cat.pairs.length;

  if (cat.pairs.length === 0) {
    list.innerHTML = `<div class="p-4 text-center text-xs text-slate-400 bg-bg border border-line rounded-lg">Belum ada pasangan kata. Tambahkan di atas!</div>`;
    return;
  }

  list.innerHTML = cat.pairs.map((pair, idx) => `
    <div class="flex items-center justify-between gap-2 p-3 rounded-lg bg-bg border border-line">
      <div class="flex items-center gap-2 min-w-0 text-sm">
        <span class="font-bold text-civ truncate">${escapeHtml(pair[0])}</span>
        <span class="text-slate-500 text-xs">vs</span>
        <span class="font-bold text-uc truncate">${escapeHtml(pair[1])}</span>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button onclick="editWordPair(${idx})" class="px-2.5 py-1.5 rounded-md text-[11px] font-bold bg-elevated hover:bg-slate-600 text-slate-200 border border-line transition">Edit</button>
        <button onclick="deleteWordPair(${idx})" class="px-2.5 py-1.5 rounded-md text-[11px] font-bold bg-rose-500/15 hover:bg-rose-500/25 text-uc border border-rose-500/30 transition">Hapus</button>
      </div>
    </div>
  `).join('');
}

function saveWordPair() {
  const sel = document.getElementById('manager-category-select');
  const cat = categories.find(c => c.id === sel.value);
  if (!cat) return;
  const civ = document.getElementById('input-civ-word').value.trim();
  const uc = document.getElementById('input-uc-word').value.trim();
  if (!civ || !uc) return showToast('Isi kedua kata (Civilian dan Undercover).');

  if (editingWordIndex !== null) {
    cat.pairs[editingWordIndex] = [civ, uc];
    editingWordIndex = null;
    document.getElementById('word-form-title').textContent = 'Tambah Pasangan Kata';
    document.getElementById('cancel-edit-word-btn').classList.add('hidden');
    showToast('Pasangan kata diperbarui.');
  } else {
    cat.pairs.push([civ, uc]);
    showToast('Pasangan kata ditambahkan.');
  }

  document.getElementById('input-civ-word').value = '';
  document.getElementById('input-uc-word').value = '';
  saveCategories();
  renderManagerWords();
  renderCategories();
}

function editWordPair(idx) {
  const sel = document.getElementById('manager-category-select');
  const cat = categories.find(c => c.id === sel.value);
  if (!cat || !cat.pairs[idx]) return;
  editingWordIndex = idx;
  document.getElementById('input-civ-word').value = cat.pairs[idx][0];
  document.getElementById('input-uc-word').value = cat.pairs[idx][1];
  document.getElementById('word-form-title').textContent = 'Edit Pasangan Kata';
  document.getElementById('cancel-edit-word-btn').classList.remove('hidden');
}

function cancelEditWord() {
  editingWordIndex = null;
  document.getElementById('input-civ-word').value = '';
  document.getElementById('input-uc-word').value = '';
  document.getElementById('word-form-title').textContent = 'Tambah Pasangan Kata';
  document.getElementById('cancel-edit-word-btn').classList.add('hidden');
}

function deleteWordPair(idx) {
  const sel = document.getElementById('manager-category-select');
  const cat = categories.find(c => c.id === sel.value);
  if (!cat) return;
  cat.pairs.splice(idx, 1);
  saveCategories();
  renderManagerWords();
  renderCategories();
  showToast('Pasangan kata dihapus.');
}

// ==================== THEME (LIGHT / DARK) ====================
function applyTheme(theme) {
  const valid = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', valid);
  document.documentElement.classList.toggle('dark', valid === 'dark');

  const sunIcon = document.getElementById('theme-icon-sun');
  const moonIcon = document.getElementById('theme-icon-moon');
  if (sunIcon && moonIcon) {
    sunIcon.classList.toggle('hidden', valid === 'light');
    moonIcon.classList.toggle('hidden', valid === 'dark');
  }

  const menuEmoji = document.getElementById('quick-menu-theme-emoji');
  const menuLabel = document.getElementById('quick-menu-theme-label');
  if (menuEmoji && menuLabel) {
    menuEmoji.textContent = valid === 'dark' ? '☀️' : '🌙';
    menuLabel.textContent = valid === 'dark' ? 'Gelap' : 'Terang';
  }

  try {
    localStorage.setItem(STORAGE_THEME_KEY, valid);
  } catch (e) {
    // Ignore storage quota / privacy mode errors
  }
}

function loadTheme() {
  let saved = 'dark';
  try {
    saved = localStorage.getItem(STORAGE_THEME_KEY) || 'dark';
  } catch (e) {
    saved = 'dark';
  }
  applyTheme(saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(current === 'dark' ? 'light' : 'dark');
}

// ==================== TIMER ====================
function updateTimerDisplay() {
  const display = document.getElementById('timer-display');
  const toggleBtn = document.getElementById('timer-toggle-btn');
  if (timerDuration === 0) {
    display.textContent = 'OFF';
    display.className = 'text-2xl font-black font-mono text-slate-500';
    toggleBtn.disabled = true;
    toggleBtn.classList.add('opacity-40');
    return;
  }
  toggleBtn.disabled = false;
  toggleBtn.classList.remove('opacity-40');
  const m = Math.floor(timerRemaining / 60).toString().padStart(2, '0');
  const s = (timerRemaining % 60).toString().padStart(2, '0');
  display.textContent = `${m}:${s}`;
  display.className = timerRemaining <= 10 ? 'text-2xl font-black font-mono text-uc' : 'text-2xl font-black font-mono text-white';
}

function toggleTimer() {
  if (timerDuration === 0) return;
  if (timerRunning) return stopTimer();
  if (timerRemaining <= 0) timerRemaining = timerDuration;
  timerRunning = true;
  document.getElementById('timer-toggle-btn').textContent = 'Pause';
  timerInterval = setInterval(() => {
    timerRemaining--;
    updateTimerDisplay();
    if (timerRemaining <= 0) {
      stopTimer();
      showToast('Waktu diskusi habis! Saatnya vote.');
    }
  }, 1000);
}

function stopTimer() {
  timerRunning = false;
  clearInterval(timerInterval);
  const btn = document.getElementById('timer-toggle-btn');
  if (btn) btn.textContent = 'Mulai';
}

function resetTimer() {
  stopTimer();
  timerRemaining = timerDuration;
  updateTimerDisplay();
}

// ==================== VOTE & ELIMINASI ====================
function goToVoting() {
  stopTimer();
  renderVotingScreen();
  showScreen('screen-voting');
}

function renderVotingScreen() {
  document.getElementById('vote-round-number').textContent = roundNumber;
  document.getElementById('vote-category-label').textContent = activePair.categoryName;
  document.getElementById('vote-first-speaker').textContent = firstSpeakerName;
  document.getElementById('vote-mode-pill').textContent = gameFlowMode === 'direct' ? 'Mode Cepat (1 Device)' : 'Mode Diskusi + Timer';
  document.getElementById('back-to-disc-wrapper').classList.toggle('hidden', gameFlowMode === 'direct');
  const hasDewi = gamePlayers.some(p => p.role === 'dewi');
  document.getElementById('dewi-draw-wrapper').classList.toggle('hidden', !hasDewi);

  const aliveCiv = gamePlayers.filter(p => p.alive && (p.role === 'civilian' || p.role === 'dewi')).length;
  const aliveUc = gamePlayers.filter(p => p.alive && p.role === 'undercover').length;
  const aliveMw = gamePlayers.filter(p => p.alive && p.role === 'mrwhite').length;
  document.getElementById('alive-civ-count').textContent = aliveCiv;
  document.getElementById('alive-uc-count').textContent = aliveUc;
  document.getElementById('alive-mw-count').textContent = aliveMw;

  document.getElementById('voting-grid').innerHTML = gamePlayers.map((p, idx) => {
    if (!p.alive) {
      return `
        <div class="uc-card-locked p-2.5 flex flex-col items-center justify-center text-center gap-1.5 select-none opacity-75">
          <div class="w-8 h-8 rounded-full bg-rose-500/15 border border-rose-500/30 text-uc flex items-center justify-center">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
          </div>
          <div class="text-xs font-extrabold text-slate-400 line-through truncate max-w-full px-1">${escapeHtml(p.name)}</div>
          <div class="text-[10px] font-semibold text-slate-500">Tereliminasi</div>
        </div>
      `;
    }

    const isSpiky = idx % 2 === 0;
    const silhouetteSvg = isSpiky
      ? `<svg class="w-12 h-12 sm:w-16 sm:h-16" viewBox="0 0 64 64" fill="none">
           <path d="M22 52v-6c-6-2-9-8-9-14 0-5 2-8 4-10l-5-3 7-3c1-4 4-8 9-10l-2-4 7 3c5-1 10 1 13 5 3 4 4 9 4 14 0 7-4 13-10 16v6H22z" fill="#ffffff"/>
         </svg>`
      : `<svg class="w-12 h-12 sm:w-16 sm:h-16" viewBox="0 0 64 64" fill="none">
           <path d="M22 52v-6c-6-3-9-9-8-16 1-8 7-15 17-16 6 0 11 2 14 6 2 3 3 7 3 12 0 7-3 13-10 15v5H22z" fill="#ffffff"/>
         </svg>`;

    return `
      <button onclick="confirmElimination(${idx})" aria-label="Eliminasi ${escapeHtml(p.name)}" class="uc-card-yellow p-2.5 flex flex-col items-center justify-center text-center gap-1.5 cursor-pointer focus:outline-none">
        ${silhouetteSvg}
        <div class="text-xs sm:text-sm font-black text-white drop-shadow-sm truncate max-w-full px-1">${escapeHtml(p.name)}</div>
        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/20 text-white backdrop-blur-sm">Eliminasi</span>
      </button>
    `;
  }).join('');
}

function confirmElimination(idx) {
  pendingElimIndex = idx;
  document.getElementById('confirm-elim-name').textContent = gamePlayers[idx].name;
  openModal('confirmElimModal');
}

function openDewiDrawModal() {
  const dewi = gamePlayers.find(p => p.role === 'dewi');
  if (!dewi) return;
  const sub = document.getElementById('dewi-draw-subtitle');
  sub.textContent = dewi.alive
    ? 'Voting seri! Dewi Keadilan berhak menentukan siapa yang harus dieliminasi sekarang.'
    : 'Voting seri! Walaupun sudah tereliminasi, Dewi Keadilan tetap berhak menentukan siapa yang tereliminasi.';

  const list = document.getElementById('dewi-draw-list');
  list.innerHTML = gamePlayers
    .map((p, idx) => ({ p, idx }))
    .filter(item => item.p.alive)
    .map(({ p, idx }) => `
      <button onclick="selectDewiTarget(${idx})" class="min-h-[46px] px-4 rounded-xl bg-bg hover:bg-purple-500/20 border border-line hover:border-purple-400 text-white font-bold text-sm text-left flex items-center justify-between gap-2 transition">
        <span class="truncate">${escapeHtml(p.name)}</span>
        <span class="text-[11px] font-bold text-purple-300 shrink-0">Pilih</span>
      </button>
    `).join('');

  openModal('dewiDrawModal');
}

function selectDewiTarget(idx) {
  closeModal('dewiDrawModal');
  pendingElimIndex = idx;
  document.getElementById('confirm-elim-name').textContent = gamePlayers[idx].name;
  openModal('confirmElimModal');
}

function executeElimination() {
  if (pendingElimIndex === null) return;
  const p = gamePlayers[pendingElimIndex];
  p.alive = false;
  pendingElimIndex = null;
  closeModal('confirmElimModal');

  if (p.role === 'mrwhite') {
    document.getElementById('mw-guess-name').textContent = p.name;
    document.getElementById('mw-guess-input').value = '';
    openModal('mrWhiteGuessModal');
    setTimeout(() => document.getElementById('mw-guess-input').focus(), 120);
    return;
  }

  document.getElementById('reveal-elim-name').textContent = p.name;
  const box = document.getElementById('reveal-elim-role-box');
  const text = document.getElementById('reveal-elim-role');
  box.className = 'py-5 px-4 rounded-xl border bg-bg border-line space-y-1.5';
  text.className = 'text-2xl font-black text-slate-200 tracking-wide';
  text.textContent = 'TERELIMINASI';
  openModal('revealElimModal');
}

function submitMrWhiteGuess() {
  const guess = document.getElementById('mw-guess-input').value.trim().toLowerCase();
  const target = activePair.civilian.trim().toLowerCase();
  closeModal('mrWhiteGuessModal');
  if (guess && (guess === target || (target.includes(guess) && guess.length >= 3))) {
    showGameOver('mrwhite', 'Mr. White Menang!', `Tebakan "${activePair.civilian}" tepat! Mr. White berhasil mencuri kemenangan.`);
  } else {
    showToast('Tebakan salah! Permainan berlanjut.');
    checkWinConditionOrContinue();
  }
}

function skipMrWhiteGuess() {
  closeModal('mrWhiteGuessModal');
  checkWinConditionOrContinue();
}

function afterEliminationReveal() {
  closeModal('revealElimModal');
  checkWinConditionOrContinue();
}

function checkWinConditionOrContinue() {
  const aliveCiv = gamePlayers.filter(p => p.alive && (p.role === 'civilian' || p.role === 'dewi')).length;
  const aliveImpostors = gamePlayers.filter(p => p.alive && (p.role === 'undercover' || p.role === 'mrwhite')).length;

  if (aliveImpostors === 0) {
    return showGameOver('civilian', 'Civilian Menang!', 'Semua Undercover dan Mr. White berhasil ditemukan.');
  }
  if (aliveImpostors >= aliveCiv) {
    return showGameOver('undercover', 'Undercover Menang!', 'Jumlah penyusup sudah menyamai atau melebihi Civilian.');
  }

  roundNumber++;
  if (gameFlowMode === 'direct') {
    renderVotingScreen();
    showScreen('screen-voting');
  } else {
    startDiscussionPhase();
  }
}

// ==================== GAME OVER ====================
function showGameOver(winnerType, title, subtitle) {
  const banner = document.getElementById('winner-banner');
  const badge = document.getElementById('winner-badge');
  document.getElementById('winner-title').textContent = title;
  document.getElementById('winner-subtitle').textContent = subtitle;

  if (winnerType === 'civilian') {
    banner.className = 'rounded-xl p-6 sm:p-8 text-center border bg-surface border-sky-500/40 space-y-2';
    badge.className = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border bg-sky-500/15 text-civ border-sky-500/30';
  } else if (winnerType === 'mrwhite') {
    banner.className = 'rounded-xl p-6 sm:p-8 text-center border bg-surface border-amber-500/40 space-y-2';
    badge.className = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border bg-amber-500/15 text-mw border-amber-500/30';
  } else {
    banner.className = 'rounded-xl p-6 sm:p-8 text-center border bg-surface border-rose-500/40 space-y-2';
    badge.className = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border bg-rose-500/15 text-uc border-rose-500/30';
  }

  document.getElementById('end-civilian-word').textContent = activePair.civilian;
  document.getElementById('end-undercover-word').textContent = activePair.undercover;
  document.getElementById('end-category-name').textContent = activePair.categoryName;

  document.getElementById('end-players-list').innerHTML = gamePlayers.map(p => {
    const badgeStyle = p.role === 'civilian'
      ? 'bg-sky-500/15 text-civ border-sky-500/30'
      : p.role === 'dewi'
      ? 'bg-purple-500/15 text-purple-300 border-purple-500/30'
      : p.role === 'undercover'
      ? 'bg-rose-500/15 text-uc border-rose-500/30'
      : 'bg-amber-500/15 text-mw border-amber-500/30';
    const roleLabel = p.role === 'civilian' ? 'Civilian' : p.role === 'dewi' ? 'Dewi Keadilan' : p.role === 'undercover' ? 'Undercover' : 'Mr. White';
    const wordText = p.role === 'mrwhite' ? 'Tanpa Kata' : p.word;
    return `
      <div class="flex items-center justify-between gap-2 p-3 rounded-lg bg-bg border border-line">
        <div class="min-w-0">
          <div class="font-bold text-sm text-white truncate">${escapeHtml(p.name)}</div>
          <div class="text-[11px] text-slate-400 truncate">${escapeHtml(wordText)} • ${p.alive ? 'Bertahan' : 'Tereliminasi'}</div>
        </div>
        <span class="px-2.5 py-1 rounded-md text-[11px] font-bold border ${badgeStyle} shrink-0">${roleLabel}</span>
      </div>
    `;
  }).join('');

  showScreen('screen-gameover');
}

// ==================== INIT ====================
function setupKeyboardSafeModals() {
  const scrollActiveModalToTop = () => {
    ['cardRevealModal', 'mrWhiteGuessModal'].forEach(id => {
      const modal = document.getElementById(id);
      if (modal && !modal.classList.contains('hidden')) {
        modal.scrollTop = 0;
      }
    });
  };

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', scrollActiveModalToTop);
  }

  ['modal-player-name-input', 'mw-guess-input'].forEach(id => {
    const input = document.getElementById(id);
    if (input) {
      input.addEventListener('focus', () => {
        setTimeout(() => {
          scrollActiveModalToTop();
          input.scrollIntoView({ block: 'center', behavior: 'smooth' });
        }, 150);
      });
    }
  });
}

function init() {
  loadTheme();
  loadCategories();
  setGameFlowMode('direct');
  renderCategories();
  updateRoleCounts();
  setTimerDuration(120);
  setupKeyboardSafeModals();
}

window.addEventListener('DOMContentLoaded', init);