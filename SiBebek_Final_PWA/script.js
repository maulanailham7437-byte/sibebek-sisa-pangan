'use strict';

/* =====================================================
   SIBEBEK V4
   OPERATIONAL APPLICATION
   WARGA · PETUGAS · ADMIN
===================================================== */


/* =====================================================
   1. KONFIGURASI APLIKASI
===================================================== */

const APP_VERSION = '4.0';

const DATA_KEY = 'sibebek_data_v4';
const SESSION_KEY = 'sibebek_session_v4';
const VISITOR_KEY = 'sibebek_visitor_id';

const LEGACY_DATA_KEYS = [
  'sibebek_data_v2',
  'sibebek_circular_data_v3'
];

const DEFAULT_PETUGAS = 'Andi Saputra';

const MAX_REPORT_KG = 500;
const MAX_SORT_KG = 1000;


/* =====================================================
   2. AKUN DEMO
===================================================== */

const DEMO_ACCOUNTS = {

  petugas: [
    {
      username: 'petugas',
      password: 'petugasbebek',
      name: 'Andi Saputra',
      title: 'Petugas Jemput & Sortir'
    }
  ],

  admin: [
    {
      username: 'admin',
      password: 'adminbebek',
      name: 'Pengelola RW 01',
      title: 'Koordinator Pangan Sirkular'
    }
  ]

};


/* =====================================================
   3. KONFIGURASI PERAN
===================================================== */

const ROLE_CONFIG = {

  warga: {

    title: 'Mode Warga / Supplier',

    avatar: 'W',

    name: 'Warga SiBebek',

    description: 'Penyumbang sisa pangan',

    menus: [

      {
        id: 'lapor',
        icon: '📝',
        label: 'Lapor Sisa Pangan'
      },

      {
        id: 'riwayat',
        icon: '📋',
        label: 'Riwayat Laporan'
      },

      {
        id: 'panduan',
        icon: '📖',
        label: 'Panduan Pemilahan'
      }

    ]

  },


  petugas: {

    title: 'Mode Petugas Lapangan',

    avatar: 'P',

    name: 'Petugas SiBebek',

    description: 'Penjemputan & pemilahan pangan',

    menus: [

      {
        id: 'tugas',
        icon: '🛵',
        label: 'Tugas Penjemputan'
      },

      {
        id: 'riwayat_petugas',
        icon: '✅',
        label: 'Riwayat Sortir'
      }

    ]

  },


  admin: {

    title: 'Mode Admin / Pengelola',

    avatar: 'A',

    name: 'Pengelola RW 01',

    description: 'Koordinator Pangan Sirkular',

    menus: [

      {
        id: 'dashboard',
        icon: '📊',
        label: 'Dashboard & Validasi'
      },

      {
        id: 'pakan',
        icon: '🦆',
        label: 'Verifikasi Pakan'
      },

      {
        id: 'log',
        icon: '🔔',
        label: 'Log Aktivitas'
      }

    ]

  }

};


/* =====================================================
   4. STATUS LAPORAN
===================================================== */

const STATUS = {

  menunggu_validasi: {
    label: 'Menunggu Validasi',
    className: 'status-wait'
  },

  ditugaskan: {
    label: 'Ditugaskan ke Petugas',
    className: 'status-assigned'
  },

  siap_diterima: {
    label: 'Menunggu Verifikasi Kandang',
    className: 'status-ready'
  },

  selesai: {
    label: 'Selesai / Diterima Kandang',
    className: 'status-done'
  },

  ditolak: {
    label: 'Ditolak',
    className: 'status-rejected'
  }

};


/* =====================================================
   5. UTILITAS TANGGAL DAN WAKTU
===================================================== */

function makeDateLabel(value = new Date()) {

  const date = new Date(value);

  return date.toLocaleString('id-ID', {

    timeZone: 'Asia/Jakarta',

    day: '2-digit',
    month: 'short',
    year: 'numeric',

    hour: '2-digit',
    minute: '2-digit',

    hour12: false

  }).replace('.', ':') + ' WIB';

}


function currentTimeLabel() {
  return makeDateLabel(new Date());
}


function updateClock() {

  const now = new Date();

  const dateElement =
    document.getElementById('currentDate');

  const timeElement =
    document.getElementById('currentTime');


  if (dateElement) {

    dateElement.textContent =
      now.toLocaleDateString('id-ID', {

        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric',

        timeZone: 'Asia/Jakarta'

      });

  }


  if (timeElement) {

    timeElement.textContent =
      now.toLocaleTimeString('id-ID', {

        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',

        hour12: false,

        timeZone: 'Asia/Jakarta'

      }).replace(/:/g, '.') + ' WIB';

  }

}


/* =====================================================
   6. UTILITAS FORMAT DATA
===================================================== */

function escapeHTML(value) {

  return String(value ?? '').replace(/[&<>"']/g, char => ({

    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'

  })[char]);

}


function formatKg(value) {

  const number = Number(value);

  return (
    Number.isFinite(number) ? number : 0
  ).toLocaleString('id-ID', {

    minimumFractionDigits: 0,
    maximumFractionDigits: 2

  });

}


function sortNewest(records) {

  return [...records].sort((a, b) => {

    return (
      new Date(b.createdAt || 0) -
      new Date(a.createdAt || 0)
    );

  });

}


/* =====================================================
   7. IDENTITAS BROWSER WARGA
===================================================== */

function getVisitorId() {

  try {

    let id = localStorage.getItem(VISITOR_KEY);

    if (!id) {

      id = (
        typeof crypto !== 'undefined' &&
        typeof crypto.randomUUID === 'function'
      )

        ? crypto.randomUUID()

        : `visitor-${Date.now()}-${Math.random()
            .toString(36).slice(2, 10)}`;


      localStorage.setItem(VISITOR_KEY, id);

    }

    return id;

  } catch (error) {

    console.warn(
      'Identitas browser tidak dapat disimpan.',
      error
    );

    return `visitor-${Date.now()}`;

  }

}


/* =====================================================
   8. DATA CONTOH AWAL
===================================================== */

function makeSeedData() {

  const samples = [

    {
      id: 'SB-001',

      rt: 'RT 03',

      warga: 'Ibu Siti Aminah',

      jenis: 'Nasi dan sayur matang',

      alamat: 'Jl. Batu Nunggal RW 01 No. 12',

      estimasiKg: 2.5,

      layakKg: 0,

      residuKg: 0,

      waktu: '04 Des 2026 · 07.15 WIB',

      createdAt: '2026-12-04T00:15:00.000Z',

      petugas: DEFAULT_PETUGAS,

      status: 'ditugaskan',

      ownerId: 'data-contoh'

    },


    {
      id: 'SB-002',

      rt: 'RT 01',

      warga: 'Pak Hendra',

      jenis: 'Sisa potongan sayuran dan buah',

      alamat: 'Jl. Batu Nunggal RW 01 No. 05',

      estimasiKg: 3,

      layakKg: 2.7,

      residuKg: 0.3,

      waktu: '04 Des 2026 · 08.00 WIB',

      createdAt: '2026-12-04T01:00:00.000Z',

      petugas: DEFAULT_PETUGAS,

      status: 'siap_diterima',

      ownerId: 'data-contoh'

    },


    {
      id: 'SB-003',

      rt: 'RT 02',

      warga: 'Warung Makan Barokah',

      jenis: 'Nasi putih dan lauk non-pedas',

      alamat: 'Jl. Batu Nunggal RW 01 No. 19',

      estimasiKg: 4,

      layakKg: 3.6,

      residuKg: 0.4,

      waktu: '04 Des 2026 · 09.10 WIB',

      createdAt: '2026-12-04T02:10:00.000Z',

      petugas: 'Budi Santoso',

      status: 'selesai',

      ownerId: 'data-contoh'

    },


    {
      id: 'SB-004',

      rt: 'RT 04',

      warga: 'Warga SiBebek',

      jenis: 'Nasi sisa dan tahu tempe',

      alamat: 'Jl. Batu Nunggal RW 01 No. 22',

      estimasiKg: 1.5,

      layakKg: 0,

      residuKg: 0,

      waktu: '04 Des 2026 · 10.30 WIB',

      createdAt: '2026-12-04T03:30:00.000Z',

      petugas: '-',

      status: 'menunggu_validasi',

      ownerId: 'data-contoh'

    }

  ];


  return {

    version: APP_VERSION,

    laporan: samples,

    notifikasi: [

      {
        teks: 'Laporan SB-001 berhasil divalidasi dan ditugaskan kepada Andi Saputra.',
        waktu: '04 Des 2026 · 07.30 WIB',
        createdAt: '2026-12-04T00:30:00.000Z'
      },

      {
        teks: 'Petugas menyimpan hasil sortir SB-002: 2,7 kg layak pakan dan 0,3 kg residu.',
        waktu: '04 Des 2026 · 08.30 WIB',
        createdAt: '2026-12-04T01:30:00.000Z'
      },

      {
        teks: 'Admin mengonfirmasi penerimaan pakan SB-003.',
        waktu: '04 Des 2026 · 09.35 WIB',
        createdAt: '2026-12-04T02:35:00.000Z'
      }

    ]

  };

}


/* =====================================================
   9. NORMALISASI LAPORAN
===================================================== */

function normalizeReport(report, index) {

  const estimated = Number(report.estimasiKg ?? 0);

  const validEstimated =
    Number.isFinite(estimated) && estimated >= 0
      ? estimated
      : 0;


  return {

    id: String(
      report.id ||
      `SB-${String(index + 1).padStart(3, '0')}`
    ),

    rt: String(report.rt || 'RT 01'),

    warga: String(report.warga || 'Warga SiBebek'),

    jenis: String(report.jenis || 'Tidak disebutkan'),

    alamat: String(report.alamat || '-'),

    estimasiKg: validEstimated,

    layakKg: Math.max(0, Number(report.layakKg) || 0),

    residuKg: Math.max(0, Number(report.residuKg) || 0),

    waktu: String(report.waktu || currentTimeLabel()),

    createdAt: report.createdAt || new Date().toISOString(),

    petugas: String(report.petugas || '-'),

    status: STATUS[report.status]
      ? report.status
      : 'menunggu_validasi',

    ownerId: String(report.ownerId || 'data-lama')

  };

}


/* =====================================================
   10. NORMALISASI DATABASE LOKAL
===================================================== */

function normalizeData(value) {

  if (
    !value ||
    !Array.isArray(value.laporan) ||
    !Array.isArray(value.notifikasi)
  ) {

    throw new Error(
      'Struktur data SiBebek tidak sesuai.'
    );

  }


  return {

    version: APP_VERSION,

    laporan: value.laporan.map(normalizeReport),

    notifikasi: value.notifikasi
      .slice(0, 200)
      .map(entry => ({

        teks: String(entry?.teks || 'Aktivitas sistem'),

        waktu: String(entry?.waktu || currentTimeLabel()),

        createdAt:
          entry?.createdAt || new Date().toISOString()

      }))

  };

}


/* =====================================================
   11. LOAD DATA
===================================================== */

function loadData() {

  try {

    const current = localStorage.getItem(DATA_KEY);

    if (current) {

      return normalizeData(
        JSON.parse(current)
      );

    }


    // Migrasi data versi sebelumnya.
    for (const oldKey of LEGACY_DATA_KEYS) {

      const oldValue = localStorage.getItem(oldKey);

      if (oldValue) {

        const migrated = normalizeData(
          JSON.parse(oldValue)
        );

        saveDataObject(migrated);

        return migrated;

      }

    }

  } catch (error) {

    console.warn(
      'Data sebelumnya tidak dapat dibaca. Menggunakan data demo.',
      error
    );

  }


  const seed = makeSeedData();

  saveDataObject(seed);

  return seed;

}


/* =====================================================
   12. SAVE DATA
===================================================== */

function saveDataObject(value) {

  try {

    localStorage.setItem(
      DATA_KEY,
      JSON.stringify(value)
    );

    return true;

  } catch (error) {

    console.error(
      'Gagal menyimpan data:',
      error
    );

    return false;

  }

}


function saveData() {

  const success = saveDataObject(appState);

  if (!success) {

    showToast(
      'Data gagal disimpan. Periksa ruang penyimpanan browser.'
    );

  }

  return success;

}


/* =====================================================
   13. SESSION MANAGEMENT
===================================================== */

function readSession() {

  try {

    const stored = JSON.parse(
      sessionStorage.getItem(SESSION_KEY) || 'null'
    );

    if (
      !stored ||
      !['petugas', 'admin'].includes(stored.role)
    ) {

      return null;

    }


    const account = DEMO_ACCOUNTS[stored.role].find(
      item => item.username === stored.username
    );

    if (!account) return null;


    return {

      role: stored.role,

      username: account.username,

      name: account.name,

      title: account.title

    };

  } catch (error) {

    return null;

  }

}


function writeSession(account, role) {

  try {

    sessionStorage.setItem(

      SESSION_KEY,

      JSON.stringify({

        role: role,

        username: account.username

      })

    );

    return true;

  } catch (error) {

    showToast(
      'Sesi login tidak dapat disimpan.'
    );

    return false;

  }

}


function clearSession() {

  try {

    sessionStorage.removeItem(SESSION_KEY);

  } catch (error) {

    console.warn(
      'Sesi browser tidak dapat dihapus.',
      error
    );

  }

}


/* =====================================================
   14. NOMOR LAPORAN
===================================================== */

function nextReportId() {

  const highest = appState.laporan.reduce(
    (max, report) => {

      const match = String(report.id).match(/^SB-(\d+)$/);

      return match
        ? Math.max(max, Number(match[1]))
        : max;

    },
    0
  );


  return `SB-${String(highest + 1).padStart(3, '0')}`;

}


/* =====================================================
   15. LOG AKTIVITAS
===================================================== */

function addLog(message) {

  appState.notifikasi.unshift({

    teks: message,

    waktu: currentTimeLabel(),

    createdAt: new Date().toISOString()

  });

  appState.notifikasi =
    appState.notifikasi.slice(0, 200);

}


/* =====================================================
   16. TOAST
===================================================== */

let toastTimer = null;


function showToast(message) {

  const toast = document.getElementById('toast');

  if (!toast) return;

  toast.textContent = message;

  toast.classList.add('show');


  window.clearTimeout(toastTimer);


  toastTimer = window.setTimeout(() => {

    toast.classList.remove('show');

  }, 3300);

}


/* =====================================================
   17. IDENTITAS PERAN
===================================================== */

function hasRole(role) {

  if (role === 'warga') {

    return currentRole === 'warga';

  }

  return (
    currentRole === role &&
    Boolean(currentUser)
  );

}


/* =====================================================
   18. PERGANTIAN ROLE
===================================================== */

function switchRole(role) {

  if (!ROLE_CONFIG[role]) return;


  // Akses warga tidak membutuhkan login.
  if (role === 'warga') {

    clearSession();

    currentRole = 'warga';
    currentUser = null;

    currentTab = 'lapor';

    pendingRole = null;
    loginReturnToHome = false;

    closeDialog();

    renderApp();

    return;

  }


  // Jika sudah login dengan role yang sama.
  if (
    currentRole === role &&
    currentUser
  ) {

    return;

  }


  pendingRole = role;
  loginReturnToHome = false;

  openLoginDialog(role);

}


/* =====================================================
   19. DIALOG ELEMENT
===================================================== */

function getDialog() {

  return document.getElementById('appDialog');

}

function getDialogContent() {

  return document.getElementById('dialogContent');

}


/* =====================================================
   20. MEMBUKA DIALOG LOGIN
===================================================== */

function openLoginDialog(role) {

  if (!['petugas', 'admin'].includes(role)) {
    return;
  }

  const config = ROLE_CONFIG[role];

  const dialog = getDialog();
  const content = getDialogContent();

  if (!dialog || !content) {
    showToast('Dialog login tidak tersedia.');
    return;
  }


  const roleName =
    role === 'admin' ? 'Admin' : 'Petugas';


  content.innerHTML = `

    <div class="dialog-inner">

      <div class="dialog-top">

        <div>

          <h2 id="dialogTitle">
            Masuk sebagai ${escapeHTML(roleName)}
          </h2>

          <p>
            ${escapeHTML(config.title)}
          </p>

        </div>

        <button
          type="button"
          class="icon-close"
          data-action="close-dialog"
          aria-label="Tutup dialog"
        >
          ×
        </button>

      </div>


      <form class="form-grid" data-form="login">


        <div class="field">

          <label for="loginUsername">
            Username
          </label>

          <input
            id="loginUsername"
            name="username"
            type="text"
            maxlength="40"
            autocomplete="username"
            placeholder="Masukkan username"
            required
          >

        </div>


        <div class="field">

          <label for="loginPassword">
            Password
          </label>

          <input
            id="loginPassword"
            name="password"
            type="password"
            autocomplete="current-password"
            placeholder="Masukkan password"
            required
          >

        </div>


        <div class="login-hint">

          Login ini masih berupa simulasi prototipe.
          Gunakan akun demo yang tersedia pada petunjuk
          pengujian. Jangan gunakan akun ini untuk operasional nyata.

        </div>


        <div class="dialog-actions">

          <button
            class="btn btn-secondary"
            type="button"
            data-action="close-dialog"
          >
            Batal
          </button>

          <button
            class="btn"
            type="submit"
          >
            Masuk ke Sistem
          </button>

        </div>


      </form>

    </div>

  `;


  if (!dialog.open) {

    dialog.showModal();

  }


  document.getElementById('loginUsername')?.focus();

}


/* =====================================================
   21. MENUTUP DIALOG
===================================================== */

function closeDialog() {

  const dialog = getDialog();

  if (dialog?.open) {

    dialog.close();

  }

}


/* =====================================================
   22. PEMBATALAN DIALOG
===================================================== */

function handleDialogClose() {

  const dialog = getDialog();

  const isLoginDialog = Boolean(

    dialog?.querySelector(
      '[data-form="login"]'
    )

  );


  closeDialog();


  // Jika login dibuka dari landing page,
  // tombol Batal mengembalikan ke homepage.
  if (isLoginDialog && loginReturnToHome) {

    pendingRole = null;

    loginReturnToHome = false;

    window.location.replace('./index.html');

    return;

  }


  // Jika login dibuka dari dalam aplikasi,
  // pertahankan role pengguna sebelumnya.
  pendingRole = null;

  loginReturnToHome = false;

  renderApp();

}


/* =====================================================
   23. LOGOUT
===================================================== */

function logout() {

  const confirmed = window.confirm(
    'Apakah kamu yakin ingin keluar dari akun SiBebek?'
  );

  if (!confirmed) return;


  clearSession();

  currentRole = 'warga';
  currentUser = null;

  currentTab = 'lapor';

  pendingRole = null;
  loginReturnToHome = false;

  closeDialog();

  window.location.replace('./index.html');

}


/* =====================================================
   24. REGISTRASI SERVICE WORKER
===================================================== */

function registerServiceWorker() {

  if (
    'serviceWorker' in navigator &&
    location.protocol !== 'file:'
  ) {

    navigator.serviceWorker
      .register('./sw.js')

      .then(() => {

        console.log(
          `SiBebek V${APP_VERSION} Service Worker aktif.`
        );

      })

      .catch(error => {

        console.warn(
          'Service Worker tidak dapat didaftarkan:',
          error
        );

      });

  }

}


/* =====================================================
   25. RENDER APLIKASI
===================================================== */

function renderApp() {

  updateRoleHeader();

  renderNav();

  renderPage();

}


/* =====================================================
   26. UPDATE HEADER ROLE
===================================================== */

function updateRoleHeader() {

  const config = ROLE_CONFIG[currentRole];

  const title =
    document.getElementById('roleTitle');

  const avatar =
    document.getElementById('sideAvatar');

  const name =
    document.getElementById('sideName');

  const description =
    document.getElementById('sideRole');

  const accountArea =
    document.getElementById('accountArea');


  if (title) {
    title.textContent = config.title;
  }


  if (avatar) {

    avatar.textContent =
      currentUser?.name?.charAt(0) || config.avatar;

  }


  if (name) {

    name.textContent =
      currentUser?.name || config.name;

  }


  if (description) {

    description.textContent =
      currentUser?.title || config.description;

  }


  if (accountArea) {

    accountArea.innerHTML = currentUser

      ? `

        <div class="account-label">

          <strong>${escapeHTML(currentUser.name)}</strong>

          ${escapeHTML(currentUser.title)}

        </div>


        <button
          class="btn-logout"
          type="button"
          data-action="logout"
        >
          Keluar
        </button>

      `

      : `

        <span class="account-label">

          <strong>Akses Publik</strong>

          Mode Warga

        </span>

      `;

  }


  document.querySelectorAll('.role-btn').forEach(button => {

    const active =
      button.dataset.role === currentRole;

    button.classList.toggle('active', active);

    button.setAttribute(
      'aria-pressed',
      String(active)
    );

  });

}


/* =====================================================
   27. RENDER NAVIGASI
===================================================== */

function renderNav() {

  const menus = ROLE_CONFIG[currentRole].menus;


  const markup = menus.map(menu => {

    const active = currentTab === menu.id;

    return `

      <button
        type="button"
        class="nav-item ${active ? 'active' : ''}"
        data-tab="${escapeHTML(menu.id)}"
        aria-current="${active ? 'page' : 'false'}"
      >

        <span class="nav-icon" aria-hidden="true">
          ${menu.icon}
        </span>

        <span>
          ${escapeHTML(menu.label)}
        </span>

      </button>

    `;

  }).join('');


  const sideNav =
    document.getElementById('sideNav');

  const mobileNav =
    document.getElementById('mobileNav');


  if (sideNav) {
    sideNav.innerHTML = markup;
  }

  if (mobileNav) {
    mobileNav.innerHTML = markup;
  }

}


/* =====================================================
   28. PERGANTIAN HALAMAN
===================================================== */

function switchTab(tabId) {

  const allowed = ROLE_CONFIG[currentRole].menus.some(
    menu => menu.id === tabId
  );


  if (!allowed) return;


  currentTab = tabId;

  renderNav();

  renderPage();

}


/* =====================================================
   29. PAGE HEADING
===================================================== */

function pageHeading(eyebrow, title, description) {

  return `

    <header class="page-heading">

      <div>

        <div class="eyebrow">
          ${escapeHTML(eyebrow)}
        </div>

        <h1>
          ${escapeHTML(title)}
        </h1>

        <p>
          ${escapeHTML(description)}
        </p>

      </div>

    </header>

  `;

}


/* =====================================================
   30. EMPTY STATE
===================================================== */

function emptyState(title, description) {

  return `

    <div class="empty-state">

      <strong>
        ${escapeHTML(title)}
      </strong>

      <span>
        ${escapeHTML(description)}
      </span>

    </div>

  `;

}


/* =====================================================
   31. STATUS BADGE
===================================================== */

function statusBadge(status) {

  const config = STATUS[status] || {

    label: 'Status tidak diketahui',

    className: 'status-done'

  };


  return `

    <span class="status ${config.className}">
      ${escapeHTML(config.label)}
    </span>

  `;

}


/* =====================================================
   32. RENDER RECORD LAPORAN
===================================================== */

function renderRecord(report, options = {}) {

  const detail = options.detail || '';

  const actions = options.actions || '';


  return `

    <article class="record">

      <div class="record-main">


        <div class="record-topline">

          <span class="record-title">

            ${escapeHTML(report.id)}
            ·
            ${escapeHTML(report.warga)}

          </span>


          ${statusBadge(report.status)}

        </div>


        <div class="record-type">

          ${escapeHTML(report.jenis)}

          ·

          Estimasi ${formatKg(report.estimasiKg)} kg

        </div>


        <div class="record-meta">

          <span>

            📍
            ${escapeHTML(report.rt)}
            ·
            ${escapeHTML(report.alamat)}

          </span>


          <span>

            🕒
            ${escapeHTML(report.waktu)}

          </span>


          <span>

            🛵
            ${escapeHTML(report.petugas || '-')}

          </span>

        </div>


        ${
          detail
            ? `<div class="record-detail">${detail}</div>`
            : ''
        }


      </div>


      ${
        actions
          ? `<div class="record-actions">${actions}</div>`
          : ''
      }


    </article>

  `;

}


/* =====================================================
   33. RENDER HALAMAN BERDASARKAN ROLE
===================================================== */

function renderPage() {

  const container =
    document.getElementById('pageContent');

  if (!container) return;


  if (currentRole === 'warga') {

    renderWarga(container);

    return;

  }


  if (
    currentRole === 'petugas' &&
    hasRole('petugas')
  ) {

    renderPetugas(container);

    return;

  }


  if (
    currentRole === 'admin' &&
    hasRole('admin')
  ) {

    renderAdmin(container);

    return;

  }


  // Pengaman jika sesi tidak valid.
  currentRole = 'warga';

  currentUser = null;

  currentTab = 'lapor';

  renderApp();

}


/* =====================================================
   34. HALAMAN WARGA
===================================================== */

function renderWarga(container) {


  /* ----- FORM LAPORAN ----- */

  if (currentTab === 'lapor') {

    container.innerHTML = `

      ${pageHeading(
        'LAYANAN WARGA',
        'Lapor Sisa Pangan',
        'Bantu mengurangi sisa pangan yang tidak termanfaatkan dengan melaporkan bahan yang tersedia untuk diperiksa.'
      )}


      <section class="panel">


        <div class="panel-head">

          <div>

            <h2>📝 Formulir Setoran Sisa Pangan</h2>

            <p class="panel-intro">
              Lengkapi data agar petugas mudah menemukan lokasi penjemputan.
            </p>

          </div>

        </div>


        <form class="form-grid" data-form="warga-report">


          <div class="field">

            <label for="inpWarga">
              Nama warga / warung
            </label>

            <input
              id="inpWarga"
              name="warga"
              type="text"
              maxlength="80"
              autocomplete="name"
              required
              placeholder="Contoh: Ibu Ratna"
            >

          </div>


          <div class="form-row">


            <div class="field">

              <label for="inpRT">
                Wilayah RT
              </label>

              <select
                id="inpRT"
                name="rt"
                required
              >

                <option value="RT 01">RT 01</option>
                <option value="RT 02">RT 02</option>
                <option value="RT 03">RT 03</option>
                <option value="RT 04">RT 04</option>

              </select>

            </div>


            <div class="field">

              <label for="inpBerat">
                Estimasi berat (kg)
              </label>

              <input
                id="inpBerat"
                name="berat"
                type="number"
                min="0.1"
                max="${MAX_REPORT_KG}"
                step="0.1"
                required
                placeholder="Contoh: 2.5"
              >

              <span class="field-help">
                Berat perkiraan maksimal ${MAX_REPORT_KG} kg.
              </span>

            </div>


          </div>


          <div class="field">

            <label for="inpJenis">
              Jenis sisa pangan
            </label>

            <input
              id="inpJenis"
              name="jenis"
              type="text"
              maxlength="160"
              required
              placeholder="Contoh: nasi, sayur, tahu, dan tempe"
            >

          </div>


          <div class="field">

            <label for="inpAlamat">
              Alamat penjemputan
            </label>

            <input
              id="inpAlamat"
              name="alamat"
              type="text"
              maxlength="180"
              required
              placeholder="Nama jalan, nomor rumah, atau patokan lokasi"
            >

          </div>


          <div class="notice">

            <span>💡</span>

            <div>

              <strong>Perhatian sebelum mengirim</strong>

              Jangan mencampurkan sisa pangan dengan plastik,
              kaca, logam, bahan kimia, atau benda berbahaya.
              Kelayakan akhir tetap ditentukan petugas.

            </div>

          </div>


          <div class="form-footer">

            <span class="form-note">

              Laporan akan masuk ke antrean validasi admin.
              Riwayat prototipe ini tersimpan berdasarkan browser
              yang digunakan.

            </span>


            <button
              class="btn"
              type="submit"
            >

              Kirim Laporan
              <span>→</span>

            </button>

          </div>


        </form>

      </section>

    `;

    return;

  }



  /* ----- RIWAYAT WARGA ----- */

  if (currentTab === 'riwayat') {

    const ownReports = sortNewest(

      appState.laporan.filter(
        report => report.ownerId === visitorId
      )

    );


    const content = ownReports.length

      ? `

        <div class="list">

          ${ownReports.map(report => renderRecord(report, {

            detail:
              report.status === 'ditolak'
                ? 'Laporan ditolak oleh pengelola.'
                : ''

          })).join('')}

        </div>

      `

      : emptyState(
          'Belum ada laporan dari perangkat ini',
          'Laporan yang kamu kirim melalui formulir akan muncul di halaman ini.'
        );


    container.innerHTML = `

      ${pageHeading(
        'AKTIVITAS WARGA',
        'Riwayat Laporan',
        'Pantau perkembangan laporan yang pernah dikirim melalui browser ini.'
      )}


      <section class="panel">

        <div class="panel-head">

          <div>

            <h2>📋 Daftar Laporan Saya</h2>

            <p class="panel-intro">
              Riwayat lokal berdasarkan identitas browser.
            </p>

          </div>

        </div>

        ${content}

      </section>

    `;

    return;

  }



  /* ----- PANDUAN PEMILAHAN ----- */

  container.innerHTML = `

    ${pageHeading(
      'INFORMASI',
      'Panduan Pemilahan',
      'Pelajari cara memisahkan sisa pangan sebelum penjemputan.'
    )}


    <section class="panel">


      <div class="guide-grid">


        <article class="guide-card good">

          <h3>✅ Bahan yang dapat diperiksa</h3>

          <ul>
            <li>Nasi dan makanan matang yang masih layak diperiksa.</li>
            <li>Sayuran dan potongan buah.</li>
            <li>Tahu, tempe, dan ampas kelapa.</li>
            <li>Lauk yang sesuai dengan ketentuan pemanfaatan.</li>
          </ul>

        </article>


        <article class="guide-card bad">

          <h3>⛔ Jangan dicampurkan</h3>

          <ul>
            <li>Plastik, tisu, kaca, logam, dan tusuk gigi.</li>
            <li>Benda tajam atau bahan yang berbahaya.</li>
            <li>Makanan berjamur, busuk, atau berbau menyengat.</li>
            <li>Bahan kimia dan limbah non-pangan.</li>
          </ul>

        </article>


      </div>


      <div class="notice" style="margin-top:14px">

        <span>ℹ️</span>

        <div>

          <strong>Pemeriksaan petugas</strong>

          Semua bahan tetap harus diperiksa sebelum ditetapkan
          untuk pemanfaatan sebagai pakan.

        </div>

      </div>


    </section>

  `;

}


/* =====================================================
   35. HALAMAN PETUGAS
===================================================== */

function renderPetugas(container) {

  if (!hasRole('petugas')) return;


  const assignedToMe = appState.laporan.filter(
    report => report.petugas === currentUser.name
  );


  /* ----- TUGAS PENJEMPUTAN ----- */

  if (currentTab === 'tugas') {


    const tasks = sortNewest(

      assignedToMe.filter(
        report => report.status === 'ditugaskan'
      )

    );


    const content = tasks.length

      ? `

        <div class="list">

          ${tasks.map(report => renderRecord(report, {

            detail:
              'Periksa lokasi, lakukan penjemputan, kemudian masukkan berat hasil sortir aktual.',

            actions: `

              <button
                class="btn btn-blue btn-small"
                type="button"
                data-action="open-sort"
                data-id="${escapeHTML(report.id)}"
              >

                Input Hasil Sortir

              </button>

            `

          })).join('')}

        </div>

      `

      : emptyState(
          'Tidak ada tugas aktif',
          'Tugas baru akan muncul setelah admin menugaskan laporan kepada akun petugas ini.'
        );


    container.innerHTML = `

      ${pageHeading(
        'OPERASIONAL LAPANGAN',
        'Tugas Penjemputan',
        `Daftar laporan yang ditugaskan kepada ${currentUser.name}.`
      )}


      <section class="panel">


        <div class="panel-head">

          <div>

            <h2>🛵 Penjemputan Aktif</h2>

            <p class="panel-intro">
              Periksa informasi lokasi sebelum melakukan penjemputan.
            </p>

          </div>


          <span class="status status-assigned">
            ${tasks.length} Tugas Aktif
          </span>


        </div>


        ${content}


      </section>

    `;

    return;

  }



  /* ----- RIWAYAT SORTIR ----- */

  const history = sortNewest(

    assignedToMe.filter(
      report => [
        'siap_diterima',
        'selesai'
      ].includes(report.status)
    )

  );


  const content = history.length

    ? `

      <div class="list">

        ${history.map(report => renderRecord(report, {

          detail:
            `Layak pakan: ${formatKg(report.layakKg)} kg · Residu: ${formatKg(report.residuKg)} kg`

        })).join('')}

      </div>

    `

    : emptyState(
        'Belum ada hasil sortir',
        'Hasil penimbangan tugasmu akan muncul di halaman ini.'
      );


  container.innerHTML = `

    ${pageHeading(
      'REKAP PETUGAS',
      'Riwayat Hasil Sortir',
      'Lihat hasil penimbangan dan status verifikasi pekerjaan.'
    )}


    <section class="panel">

      <div class="panel-head">

        <div>

          <h2>✅ Riwayat Pekerjaan</h2>

          <p class="panel-intro">
            Menampilkan pekerjaan yang ditugaskan kepada akun petugas ini.
          </p>

        </div>

      </div>


      ${content}


    </section>

  `;

}


/* =====================================================
   36. ADMIN DASHBOARD
===================================================== */

function renderAdmin(container) {

  if (!hasRole('admin')) return;


  const totalEstimated = appState.laporan.reduce(

    (sum, report) => sum + report.estimasiKg,

    0

  );


  const totalUsable = appState.laporan.reduce(

    (sum, report) => sum + report.layakKg,

    0

  );


  const totalResidue = appState.laporan.reduce(

    (sum, report) => sum + report.residuKg,

    0

  );


  const pendingCount = appState.laporan.filter(

    report => report.status === 'menunggu_validasi'

  ).length;


  const finishedCount = appState.laporan.filter(

    report => report.status === 'selesai'

  ).length;



  /* =================================
     DASHBOARD DAN VALIDASI
  ================================== */

  if (currentTab === 'dashboard') {


    const reports = sortNewest(appState.laporan);


    const content = reports.length

      ? `

        <div class="list">

          ${reports.map(report => {

            let actions = '';


            if (report.status === 'menunggu_validasi') {

              actions = `

                <button
                  class="btn btn-small"
                  type="button"
                  data-action="assign"
                  data-id="${escapeHTML(report.id)}"
                >
                  Validasi &amp; Tugaskan
                </button>


                <button
                  class="btn btn-danger btn-small"
                  type="button"
                  data-action="reject"
                  data-id="${escapeHTML(report.id)}"
                >
                  Tolak
                </button>

              `;

            }


            let detail = '';


            if (report.status === 'ditugaskan') {

              detail =
                `Petugas: ${escapeHTML(report.petugas)}`;

            }

            else if (report.status === 'siap_diterima' ||
                     report.status === 'selesai') {

              detail =
                `Layak pakan: ${formatKg(report.layakKg)} kg · Residu: ${formatKg(report.residuKg)} kg`;

            }

            else if (report.status === 'ditolak') {

              detail = 'Laporan ditolak oleh admin.';

            }


            return renderRecord(report, {
              detail,
              actions
            });

          }).join('')}

        </div>

      `

      : emptyState(
          'Belum ada laporan masuk',
          'Laporan yang dikirim warga akan muncul di sini.'
        );


    container.innerHTML = `

      ${pageHeading(
        'PUSAT KENDALI',
        'Dashboard Pengelola',
        'Pantau laporan, penugasan, hasil pemilahan, dan aktivitas pengelolaan RW 01.'
      )}


      <section class="stats-grid">


        <article class="stat-card">

          <div class="stat-top">

            <span class="stat-label">
              Jumlah Laporan
            </span>

            <span class="stat-icon">📄</span>

          </div>

          <div class="stat-value">
            ${appState.laporan.length}
          </div>

          <div class="stat-foot">
            Seluruh laporan tercatat
          </div>

        </article>


        <article class="stat-card">

          <div class="stat-top">

            <span class="stat-label">
              Estimasi Setoran
            </span>

            <span class="stat-icon">⚖️</span>

          </div>

          <div class="stat-value">
            ${formatKg(totalEstimated)} kg
          </div>

          <div class="stat-foot">
            Berat perkiraan warga
          </div>

        </article>


        <article class="stat-card">

          <div class="stat-top">

            <span class="stat-label">
              Pakan Layak
            </span>

            <span class="stat-icon">🦆</span>

          </div>

          <div class="stat-value">
            ${formatKg(totalUsable)} kg
          </div>

          <div class="stat-foot">
            Hasil penimbangan
          </div>

        </article>


        <article class="stat-card">

          <div class="stat-top">

            <span class="stat-label">
              Total Residu
            </span>

            <span class="stat-icon">♻️</span>

          </div>

          <div class="stat-value">
            ${formatKg(totalResidue)} kg
          </div>

          <div class="stat-foot">
            Bagian non-pakan
          </div>

        </article>


      </section>


      <section class="panel">


        <div class="panel-head">

          <div>

            <h2>📋 Validasi &amp; Penugasan</h2>

            <p class="panel-intro">

              ${pendingCount} laporan menunggu validasi
              ·
              ${finishedCount} laporan selesai diverifikasi.

            </p>

          </div>


          <div class="panel-actions">

            <button
              class="btn btn-secondary btn-small"
              type="button"
              data-action="export-csv"
            >
              Unduh CSV
            </button>


            <button
              class="btn btn-secondary btn-small"
              type="button"
              data-action="export-json"
            >
              Backup JSON
            </button>

          </div>

        </div>


        ${content}


        <div class="admin-tools">

          <p>
            Simpan hasil ekspor dengan aman karena berisi informasi laporan.
          </p>

          <div class="panel-actions">

            <button
              class="btn btn-danger btn-small"
              type="button"
              data-action="reset-data"
            >
              Reset Data Demo
            </button>

          </div>

        </div>


      </section>

    `;

    return;

  }



  /* =================================
     VERIFIKASI PAKAN
  ================================== */

  if (currentTab === 'pakan') {


    const ready = sortNewest(

      appState.laporan.filter(

        report => [
          'siap_diterima',
          'selesai'
        ].includes(report.status)

      )

    );


    const content = ready.length

      ? `

        <div class="list">

          ${ready.map(report => renderRecord(report, {

            detail:
              `Layak pakan: ${formatKg(report.layakKg)} kg · Residu: ${formatKg(report.residuKg)} kg`,

            actions:
              report.status === 'siap_diterima'

                ? `

                  <button
                    class="btn btn-small"
                    type="button"
                    data-action="verify"
                    data-id="${escapeHTML(report.id)}"
                  >
                    Konfirmasi Diterima
                  </button>

                `

                : ''

          })).join('')}

        </div>

      `

      : emptyState(
          'Belum ada hasil sortir',
          'Hasil penimbangan yang tersimpan akan muncul di sini.'
        );


    container.innerHTML = `

      ${pageHeading(
        'KONTROL HASIL',
        'Verifikasi Pakan',
        'Periksa hasil sortir sebelum mencatat penerimaan hasil di kandang.'
      )}


      <section class="panel">


        <div class="panel-head">

          <div>

            <h2>🦆 Verifikasi Hasil Sortir</h2>

            <p class="panel-intro">
              Pastikan hasil timbang sudah diperiksa.
            </p>

          </div>

        </div>


        ${content}


      </section>

    `;

    return;

  }



  /* =================================
     LOG AKTIVITAS
  ================================== */

  const content = appState.notifikasi.length

    ? `

      <div class="log-list">

        ${appState.notifikasi.map(entry => `

          <article class="log-item">

            <span class="log-dot"></span>

            <div>

              <div class="log-text">
                ${escapeHTML(entry.teks)}
              </div>

              <div class="log-time">
                ${escapeHTML(entry.waktu)}
              </div>

            </div>

          </article>

        `).join('')}

      </div>

    `

    : emptyState(
        'Belum ada aktivitas',
        'Perubahan status laporan akan dicatat di sini.'
      );


  container.innerHTML = `

    ${pageHeading(
      'AUDIT OPERASIONAL',
      'Log Aktivitas',
      'Catatan aktivitas pelaporan, validasi, penugasan, sortir, dan verifikasi.'
    )}


    <section class="panel">

      <div class="panel-head">

        <div>

          <h2>🔔 Riwayat Perubahan</h2>

          <p class="panel-intro">
            Maksimal 200 aktivitas terbaru pada prototipe.
          </p>

        </div>

      </div>


      ${content}


    </section>

  `;

}


/* =====================================================
   37. WARGA: KIRIM LAPORAN
===================================================== */

function submitWargaReport(form) {

  if (!hasRole('warga')) {

    showToast(
      'Fitur ini hanya tersedia pada mode warga.'
    );

    return;

  }


  const formData = new FormData(form);


  const warga = String(
    formData.get('warga') || ''
  ).trim();


  const rt = String(
    formData.get('rt') || ''
  ).trim();


  const jenis = String(
    formData.get('jenis') || ''
  ).trim();


  const alamat = String(
    formData.get('alamat') || ''
  ).trim();


  const berat = Number(
    formData.get('berat')
  );


  const allowedRT = [
    'RT 01',
    'RT 02',
    'RT 03',
    'RT 04'
  ];


  if (
    !warga ||
    !jenis ||
    !alamat ||
    !allowedRT.includes(rt) ||
    !Number.isFinite(berat) ||
    berat < 0.1 ||
    berat > MAX_REPORT_KG
  ) {

    showToast(
      `Periksa kembali isian. Berat harus antara 0,1 sampai ${MAX_REPORT_KG} kg.`
    );

    return;

  }


  const report = {

    id: nextReportId(),

    rt,

    warga,

    jenis,

    alamat,

    estimasiKg:
      Math.round(berat * 100) / 100,

    layakKg: 0,

    residuKg: 0,

    waktu: currentTimeLabel(),

    createdAt: new Date().toISOString(),

    petugas: '-',

    status: 'menunggu_validasi',

    ownerId: visitorId

  };


  appState.laporan.unshift(report);


  addLog(
    `Laporan ${report.id} dari ${warga} (${formatKg(berat)} kg) berhasil dikirim dan menunggu validasi.`
  );


  if (!saveData()) {

    appState.laporan =
      appState.laporan.filter(
        item => item.id !== report.id
      );

    return;

  }


  currentTab = 'riwayat';

  renderApp();


  showToast(
    `Laporan ${report.id} berhasil dicatat.`
  );

}


/* =====================================================
   38. ADMIN: VALIDASI & PENUGASAN
===================================================== */

function assignReport(id) {

  if (!hasRole('admin')) {

    showToast(
      'Hanya admin yang dapat menugaskan laporan.'
    );

    return;

  }


  const report = appState.laporan.find(
    item => item.id === id
  );


  if (
    !report ||
    report.status !== 'menunggu_validasi'
  ) {

    showToast(
      'Laporan tidak tersedia atau telah diproses.'
    );

    return;

  }


  report.status = 'ditugaskan';

  report.petugas = DEFAULT_PETUGAS;


  addLog(
    `Admin memvalidasi ${id} dan menugaskan ${DEFAULT_PETUGAS}.`
  );


  saveData();

  renderPage();


  showToast(
    `${id} ditugaskan kepada ${DEFAULT_PETUGAS}.`
  );

}


/* =====================================================
   39. ADMIN: TOLAK LAPORAN
===================================================== */

function rejectReport(id) {

  if (!hasRole('admin')) {

    showToast(
      'Hanya admin yang dapat menolak laporan.'
    );

    return;

  }


  const report = appState.laporan.find(
    item => item.id === id
  );


  if (
    !report ||
    report.status !== 'menunggu_validasi'
  ) {

    showToast(
      'Laporan tidak tersedia atau sudah diproses.'
    );

    return;

  }


  if (!window.confirm(`Tolak laporan ${id}?`)) {
    return;
  }


  report.status = 'ditolak';


  addLog(
    `Admin menolak laporan ${id} dari ${report.warga}.`
  );


  saveData();

  renderPage();


  showToast(
    `Laporan ${id} ditandai ditolak.`
  );

}


/* =====================================================
   40. PETUGAS: DIALOG INPUT SORTIR
===================================================== */

function openSortDialog(id) {

  if (!hasRole('petugas')) {

    showToast(
      'Silakan masuk sebagai petugas.'
    );

    return;

  }


  const report = appState.laporan.find(
    item => item.id === id
  );


  if (
    !report ||
    report.status !== 'ditugaskan' ||
    report.petugas !== currentUser.name
  ) {

    showToast(
      'Tugas ini tidak tersedia untuk akun petugas ini.'
    );

    return;

  }


  const dialog = getDialog();

  const content = getDialogContent();


  if (!dialog || !content) {
    showToast('Dialog sortir tidak tersedia.');
    return;
  }


  content.innerHTML = `

    <div class="dialog-inner">


      <div class="dialog-top">

        <div>

          <h2 id="dialogTitle">
            ⚖️ Input Hasil Sortir ${escapeHTML(report.id)}
          </h2>

          <p>
            Masukkan hasil penimbangan aktual.
          </p>

        </div>


        <button
          type="button"
          class="icon-close"
          data-action="close-dialog"
          aria-label="Tutup dialog"
        >
          ×
        </button>

      </div>


      <div class="weight-summary">

        <span>Estimasi dari warga</span>

        <strong>
          ${formatKg(report.estimasiKg)} kg
        </strong>

      </div>


      <form
        class="form-grid"
        data-form="sort-report"
        data-id="${escapeHTML(report.id)}"
        style="margin-top:14px"
      >


        <div class="field">

          <label for="sortLayak">
            Berat layak pakan (kg)
          </label>

          <input
            id="sortLayak"
            name="layak"
            type="number"
            min="0"
            max="${MAX_SORT_KG}"
            step="0.01"
            value="${report.estimasiKg}"
            required
          >

        </div>


        <div class="field">

          <label for="sortResidu">
            Berat residu / non-pakan (kg)
          </label>

          <input
            id="sortResidu"
            name="residu"
            type="number"
            min="0"
            max="${MAX_SORT_KG}"
            step="0.01"
            value="0"
            required
          >

        </div>


        <div class="weight-summary">

          <span>Total hasil timbang</span>

          <strong id="sortTotalPreview">
            ${formatKg(report.estimasiKg)} kg
          </strong>

        </div>


        <div class="login-hint">

          Masukkan berat berdasarkan penimbangan aktual.
          Hasil timbang dapat berbeda dari estimasi warga.

        </div>


        <div class="dialog-actions">

          <button
            type="button"
            class="btn btn-secondary"
            data-action="close-dialog"
          >
            Batal
          </button>


          <button
            type="submit"
            class="btn"
          >
            Simpan Hasil Sortir
          </button>

        </div>


      </form>

    </div>

  `;


  if (!dialog.open) {
    dialog.showModal();
  }


  document.getElementById('sortLayak')?.focus();

}


/* =====================================================
   41. PREVIEW BERAT SORTIR
===================================================== */

function updateSortPreview() {

  const layak = Number(
    document.getElementById('sortLayak')?.value || 0
  );


  const residu = Number(
    document.getElementById('sortResidu')?.value || 0
  );


  const preview =
    document.getElementById('sortTotalPreview');


  if (preview) {

    preview.textContent =
      `${formatKg(layak + residu)} kg`;

  }

}


/* =====================================================
   42. PETUGAS: SIMPAN HASIL SORTIR
===================================================== */

function submitSortReport(form) {

  if (!hasRole('petugas')) {

    showToast(
      'Hanya petugas yang dapat menginput hasil sortir.'
    );

    return;

  }


  const id = form.dataset.id;


  const report = appState.laporan.find(
    item => item.id === id
  );


  if (
    !report ||
    report.status !== 'ditugaskan' ||
    report.petugas !== currentUser.name
  ) {

    closeDialog();

    showToast(
      'Tugas sudah berubah atau bukan milik akun ini.'
    );

    return;

  }


  const formData = new FormData(form);


  const layak = Number(
    formData.get('layak')
  );


  const residu = Number(
    formData.get('residu')
  );


  const total = layak + residu;


  if (
    !Number.isFinite(layak) ||
    !Number.isFinite(residu) ||
    layak < 0 ||
    residu < 0 ||
    layak > MAX_SORT_KG ||
    residu > MAX_SORT_KG ||
    total <= 0 ||
    total > MAX_SORT_KG
  ) {

    showToast(
      `Total hasil timbang harus lebih dari 0 dan maksimal ${MAX_SORT_KG} kg.`
    );

    return;

  }


  report.layakKg =
    Math.round(layak * 100) / 100;


  report.residuKg =
    Math.round(residu * 100) / 100;


  report.status = 'siap_diterima';


  addLog(
    `Petugas ${currentUser.name} menyelesaikan sortir ${id}: ${formatKg(report.layakKg)} kg layak pakan dan ${formatKg(report.residuKg)} kg residu.`
  );


  saveData();

  closeDialog();


  currentTab = 'riwayat_petugas';

  renderApp();


  showToast(
    `Hasil sortir ${id} berhasil disimpan.`
  );

}


/* =====================================================
   43. ADMIN: VERIFIKASI PAKAN
===================================================== */

function verifyFeed(id) {

  if (!hasRole('admin')) {

    showToast(
      'Hanya admin yang dapat melakukan verifikasi.'
    );

    return;

  }


  const report = appState.laporan.find(
    item => item.id === id
  );


  if (
    !report ||
    report.status !== 'siap_diterima'
  ) {

    showToast(
      'Hasil sortir belum siap diverifikasi.'
    );

    return;

  }


  if (!window.confirm(
    `Konfirmasi penerimaan ${report.id} dengan berat layak pakan ${formatKg(report.layakKg)} kg?`
  )) {

    return;

  }


  report.status = 'selesai';


  addLog(
    `Admin memverifikasi ${id}: ${formatKg(report.layakKg)} kg pakan layak dicatat diterima di kandang.`
  );


  saveData();

  renderPage();


  showToast(
    `Penerimaan ${id} berhasil dikonfirmasi.`
  );

}


/* =====================================================
   44. RESET DATA DEMO
===================================================== */

function resetDemoData() {

  if (!hasRole('admin')) {

    showToast(
      'Reset data hanya tersedia untuk admin.'
    );

    return;

  }


  const confirmed = window.confirm(

    'Reset seluruh data prototipe ke kondisi demo awal? Laporan tambahan yang tersimpan pada browser ini akan dihapus.'

  );


  if (!confirmed) return;


  const previousData = appState;

  appState = makeSeedData();


  addLog(
    'Admin mengembalikan data SiBebek ke kondisi demo awal.'
  );


  if (!saveData()) {

    appState = previousData;

    return;

  }


  currentTab = 'dashboard';

  renderApp();


  showToast(
    'Data demo berhasil dikembalikan ke kondisi awal.'
  );

}


/* =====================================================
   45. EXPORT CSV
===================================================== */

function csvSafe(value) {

  let text = String(value ?? '');

  if (/^[\s]*[=+\-@]/.test(text)) {

    text = "'" + text;

  }

  return `"${text.replace(/"/g, '""')}"`;

}


function downloadFile(filename, content, mimeType) {

  const blob = new Blob(
    [content],
    { type: mimeType }
  );


  const url = URL.createObjectURL(blob);

  const anchor = document.createElement('a');


  anchor.href = url;

  anchor.download = filename;


  document.body.appendChild(anchor);

  anchor.click();

  anchor.remove();


  window.setTimeout(() => {

    URL.revokeObjectURL(url);

  }, 1000);

}


function exportCSV() {

  if (!hasRole('admin')) {

    showToast(
      'Ekspor data hanya tersedia untuk admin.'
    );

    return;

  }


  const headers = [

    'ID Laporan',
    'Tanggal',
    'Nama Warga',
    'RT',
    'Jenis Sisa Pangan',
    'Alamat',
    'Estimasi (kg)',
    'Layak Pakan (kg)',
    'Residu (kg)',
    'Petugas',
    'Status'

  ];


  const rows = sortNewest(appState.laporan).map(report => [

    report.id,
    report.waktu,
    report.warga,
    report.rt,
    report.jenis,
    report.alamat,
    report.estimasiKg,
    report.layakKg,
    report.residuKg,
    report.petugas,
    STATUS[report.status]?.label || report.status

  ]);


  const csv = '\uFEFF' +

    [headers, ...rows]

      .map(row => row.map(csvSafe).join(','))

      .join('\r\n');


  downloadFile(

    `sibebek-laporan-${new Date().toISOString().slice(0, 10)}.csv`,

    csv,

    'text/csv;charset=utf-8'

  );


  showToast(
    'File CSV berhasil disiapkan.'
  );

}


/* =====================================================
   46. BACKUP JSON
===================================================== */

function exportJSON() {

  if (!hasRole('admin')) {

    showToast(
      'Backup data hanya tersedia untuk admin.'
    );

    return;

  }


  const backup = {

    application: 'SiBebek',

    version: APP_VERSION,

    exportedAt: new Date().toISOString(),

    data: appState

  };


  downloadFile(

    `sibebek-backup-${new Date().toISOString().slice(0, 10)}.json`,

    JSON.stringify(backup, null, 2),

    'application/json'

  );


  showToast(
    'Backup JSON berhasil disiapkan.'
  );

}


/* =====================================================
   47. EVENT CLICK
===================================================== */

function handleClick(event) {

  const target = event.target;

  if (!(target instanceof Element)) return;


  // PILIH ROLE
  const roleButton = target.closest('[data-role]');

  if (roleButton) {

    switchRole(roleButton.dataset.role);

    return;

  }


  // PINDAH TAB
  const tabButton = target.closest('[data-tab]');

  if (tabButton) {

    switchTab(tabButton.dataset.tab);

    return;

  }


  // ACTION
  const actionButton = target.closest('[data-action]');

  if (!actionButton) return;


  const action = actionButton.dataset.action;

  const id = actionButton.dataset.id;


  switch (action) {

    case 'logout':
      logout();
      break;

    case 'close-dialog':
      handleDialogClose();
      break;

    case 'assign':
      assignReport(id);
      break;

    case 'reject':
      rejectReport(id);
      break;

    case 'open-sort':
      openSortDialog(id);
      break;

    case 'verify':
      verifyFeed(id);
      break;

    case 'reset-data':
      resetDemoData();
      break;

    case 'export-csv':
      exportCSV();
      break;

    case 'export-json':
      exportJSON();
      break;

    default:
      break;

  }

}


/* =====================================================
   48. EVENT SUBMIT
===================================================== */

function handleSubmit(event) {

  const form = event.target;

  if (!(form instanceof HTMLFormElement)) return;


  const formType = form.dataset.form;

  if (!formType) return;


  event.preventDefault();


  /* LOGIN ADMIN / PETUGAS */

  if (formType === 'login') {

    const role = pendingRole;


    if (!['admin', 'petugas'].includes(role)) {

      showToast(
        'Peran login tidak valid.'
      );

      return;

    }


    const formData = new FormData(form);


    const username = String(
      formData.get('username') || ''
    ).trim();


    const password = String(
      formData.get('password') || ''
    );


    const account = DEMO_ACCOUNTS[role].find(

      item =>

        item.username === username &&

        item.password === password

    );


    if (!account) {

      showToast(
        'Username atau password tidak sesuai.'
      );

      form.querySelector(
        '[name="password"]'
      )?.select();

      return;

    }


    // PERBARUI IDENTITAS
    currentRole = role;


    currentUser = {

      username: account.username,

      name: account.name,

      title: account.title

    };


    currentTab =
      ROLE_CONFIG[role].menus[0].id;


    // SIMPAN SESI
    if (!writeSession(account, role)) {

      currentRole = 'warga';
      currentUser = null;
      currentTab = 'lapor';

      pendingRole = null;

      renderApp();

      closeDialog();

      return;

    }


    pendingRole = null;
    loginReturnToHome = false;


    closeDialog();

    renderApp();


    showToast(
      `Berhasil masuk sebagai ${account.name}.`
    );


    return;

  }


  /* FORM WARGA */

  if (formType === 'warga-report') {

    submitWargaReport(form);

    return;

  }


  /* FORM SORTIR */

  if (formType === 'sort-report') {

    submitSortReport(form);

  }

}


/* =====================================================
   49. PREVIEW INPUT SORTIR
===================================================== */

function handleInput(event) {

  const target = event.target;

  if (!(target instanceof HTMLElement)) return;


  if (
    target.id === 'sortLayak' ||
    target.id === 'sortResidu'
  ) {

    updateSortPreview();

  }

}


/* =====================================================
   50. GLOBAL STATE
===================================================== */

let appState = loadData();

const visitorId = getVisitorId();

const initialSession = readSession();


let currentRole =
  initialSession?.role || 'warga';


let currentUser = initialSession

  ? {

      username: initialSession.username,

      name: initialSession.name,

      title: initialSession.title

    }

  : null;


let currentTab =
  ROLE_CONFIG[currentRole].menus[0].id;


let pendingRole = null;


// Menandakan login dimulai dari homepage.
let loginReturnToHome = false;


/* =====================================================
   51. EVENT STORAGE
===================================================== */

window.addEventListener('storage', event => {

  if (
    event.key !== DATA_KEY ||
    !event.newValue
  ) {

    return;

  }


  try {

    appState = normalizeData(
      JSON.parse(event.newValue)
    );

    renderPage();

  } catch (error) {

    console.warn(
      'Perubahan data dari tab lain tidak dapat dibaca.',
      error
    );

  }

});


/* =====================================================
   52. EVENT LISTENER
===================================================== */

document.addEventListener('click', handleClick);

document.addEventListener('submit', handleSubmit);

document.addEventListener('input', handleInput);


/* =====================================================
   53. INISIALISASI APLIKASI
===================================================== */

function initializeSiBebek() {

  const params = new URLSearchParams(
    window.location.search
  );

  const requestedRole = params.get('role');


  /* =================================
     AKSES DARI HOMEPAGE
  ================================== */

  if (
    ['warga', 'petugas', 'admin'].includes(requestedRole)
  ) {


    // Hilangkan parameter role setelah dibaca.
    window.history.replaceState(

      {},

      document.title,

      window.location.pathname + window.location.hash

    );


    // AKSES WARGA
    if (requestedRole === 'warga') {

      clearSession();

      currentRole = 'warga';

      currentUser = null;

      currentTab = 'lapor';

      pendingRole = null;

      loginReturnToHome = false;

    }


    // AKSES PETUGAS / ADMIN
    else {

      clearSession();

      currentRole = 'warga';

      currentUser = null;

      currentTab = 'lapor';

      pendingRole = requestedRole;

      loginReturnToHome = true;

    }

  }


  /* =================================
     PEMBUKAAN LANGSUNG APP.HTML
  ================================== */

  else {

    const savedSession = readSession();


    if (savedSession) {

      currentRole = savedSession.role;

      currentUser = {

        username: savedSession.username,

        name: savedSession.name,

        title: savedSession.title

      };

      currentTab =
        ROLE_CONFIG[currentRole].menus[0].id;

    } else {

      currentRole = 'warga';

      currentUser = null;

      currentTab = 'lapor';

    }

  }


  /* =================================
     UPDATE JAM
  ================================== */

  updateClock();

  window.setInterval(updateClock, 1000);


  /* =================================
     RENDER APLIKASI
  ================================== */

  renderApp();


  /* =================================
     LOGIN OTOMATIS
  ================================== */

  if (pendingRole) {

    openLoginDialog(pendingRole);

  }


  /* =================================
     SERVICE WORKER
  ================================== */

  registerServiceWorker();

}


/* =====================================================
   54. DIALOG CANCEL DAN BACKDROP
===================================================== */

const appDialogElement = getDialog();


if (appDialogElement) {


  // Tombol Escape.
  appDialogElement.addEventListener('cancel', event => {

    event.preventDefault();

    handleDialogClose();

  });


  // Klik luar modal.
  appDialogElement.addEventListener('click', event => {

    if (event.target === appDialogElement) {

      handleDialogClose();

    }

  });

}


/* =====================================================
   55. MULAI APLIKASI
===================================================== */

document.addEventListener(
  'DOMContentLoaded',
  initializeSiBebek,
  { once: true }
);