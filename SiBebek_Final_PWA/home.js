'use strict';

/* ==========================================
   SIBEBEK V4.1
   HOMEPAGE INTERACTION
========================================== */


/* ==========================================
   1. DATABASE DETAIL POPUP
========================================== */

const detailData = {


  /* =====================================
     RINGKASAN SISTEM
  ====================================== */

  'summary-users': {

    category: 'RINGKASAN SISTEM',

    icon: '👥',

    title: '3 Peran Pengguna SiBebek',

    intro:
      'SiBebek menghubungkan tiga jenis pengguna. Masing-masing mempunyai tanggung jawab dan akses yang berbeda dalam pengelolaan sisa pangan.',

    points: [

      'Warga / Supplier: melaporkan ketersediaan sisa pangan serta melihat riwayat laporannya.',

      'Petugas Lapangan: menerima tugas penjemputan, memeriksa bahan, dan mencatat hasil penimbangan serta pemilahan.',

      'Admin / Pengelola: memvalidasi laporan, memberikan penugasan, memantau hasil sortir, dan melakukan verifikasi.'

    ],

    note:
      'Pembagian peran membantu memperjelas tanggung jawab setiap pengguna dalam alur operasional SiBebek.',

    actionLabel: 'Lihat pilihan akses pengguna',

    actionTarget: '#akses'

  },


  'summary-process': {

    category: 'RINGKASAN SISTEM',

    icon: '🔄',

    title: '4 Tahap Pengelolaan',

    intro:
      'Proses pengelolaan sisa pangan pada SiBebek disusun melalui empat tahapan yang saling berhubungan.',

    points: [

      'Tahap 01 — Pelaporan Warga: warga mengirim informasi jenis, estimasi berat, dan lokasi sisa pangan.',

      'Tahap 02 — Validasi Admin: admin memeriksa laporan dan menugaskan petugas.',

      'Tahap 03 — Penjemputan & Sortir: petugas melakukan pemeriksaan, penimbangan, dan pemilahan.',

      'Tahap 04 — Verifikasi Pakan: admin memeriksa hasil sortir dan mencatat konfirmasi penerimaan.'

    ],

    note:
      'Setiap tahap mempunyai status dan aktivitas pencatatan yang berbeda di dalam prototipe.',

    actionLabel: 'Lihat mekanisme sistem',

    actionTarget: '#alur'

  },


  'summary-purpose': {

    category: 'RINGKASAN SISTEM',

    icon: '🌱',

    title: '1 Tujuan Bersama',

    intro:
      'SiBebek dikembangkan untuk mendukung pengelolaan sisa pangan yang lebih tertata, terdokumentasi, dan mendorong pemanfaatan yang sesuai.',

    points: [

      'Menyediakan proses pelaporan yang lebih terstruktur.',

      'Memudahkan koordinasi antara warga, petugas, dan admin.',

      'Mendukung pencatatan hasil penimbangan serta pemilahan.',

      'Membantu dokumentasi dan pemantauan proses pengelolaan.',

      'Mendorong pemanfaatan sisa pangan yang lolos pemeriksaan sesuai peruntukannya.'

    ],

    note:
      'Tujuan ini merupakan sasaran pengembangan sistem, bukan klaim bahwa dampak lingkungan tertentu sudah tercapai.',

    actionLabel: 'Pelajari tujuan SiBebek',

    actionTarget: '#tentang'

  },


  /* =====================================
     MENGENAL SIBEBEK
  ====================================== */

  'about-system': {

    category: 'MENGENAL SIBEBEK',

    icon: '🦆',

    title: 'Sistem Pengelolaan Sisa Pangan',

    intro:
      'SiBebek merupakan prototipe aplikasi yang menghubungkan warga, petugas, dan admin dalam satu proses pengelolaan sisa pangan.',

    points: [

      'Warga mengirimkan laporan jenis, perkiraan berat, wilayah, dan lokasi sisa pangan.',

      'Admin memeriksa laporan dan menentukan penugasan.',

      'Petugas melakukan penjemputan, pemeriksaan, penimbangan, dan pemilahan.',

      'Admin memverifikasi hasil pemilahan dan mencatat penerimaan.',

      'Setiap perubahan proses dapat dicatat sebagai dokumentasi sistem.'

    ],

    note:
      'SiBebek mendukung pencatatan dan pemantauan proses. Kelayakan sisa pangan tetap harus diperiksa secara langsung.',

    actionLabel: 'Lihat fitur aplikasi',

    actionTarget: '#fitur'

  },


  'about-purpose': {

    category: 'MENGENAL SIBEBEK',

    icon: '🎯',

    title: 'Tujuan SiBebek',

    intro:
      'Tujuan utama prototipe ini adalah membantu proses pengelolaan sisa pangan agar lebih terstruktur, terdokumentasi, dan mudah dipantau.',

    points: [

      'Memudahkan warga menyampaikan informasi sisa pangan.',

      'Membantu admin mengelola validasi dan penugasan petugas.',

      'Membantu petugas mencatat hasil penimbangan dan pemilahan.',

      'Memudahkan pemantauan status laporan dari awal hingga selesai.',

      'Menyediakan dokumentasi aktivitas untuk evaluasi pengelolaan.'

    ],

    note:
      'Tujuan ini merupakan sasaran pengembangan sistem, bukan klaim bahwa dampak lingkungan tertentu sudah tercapai.'

  },


  'about-benefit': {

    category: 'MENGENAL SIBEBEK',

    icon: '🌍',

    title: 'Manfaat SiBebek',

    intro:
      'Melalui alur dan pencatatan yang lebih jelas, SiBebek diharapkan mendukung koordinasi serta pemanfaatan sisa pangan secara lebih bertanggung jawab.',

    points: [

      'Informasi laporan tersusun dan lebih mudah ditelusuri.',

      'Koordinasi warga, petugas, dan pengelola menjadi lebih jelas.',

      'Hasil pemilahan dapat dicatat berdasarkan berat aktual.',

      'Data hasil pengelolaan dapat digunakan untuk dokumentasi.',

      'Sisa pangan yang lolos pemeriksaan dapat diarahkan ke pemanfaatan yang sesuai.'

    ],

    note:
      'Tidak semua sisa pangan otomatis aman menjadi pakan. Pemeriksaan kondisi, jenis bahan, dan ketentuan pemberian pakan tetap diperlukan.'

  },


  /* =====================================
     FITUR APLIKASI
  ====================================== */

  'feature-report': {

    category: 'FITUR 01 · AKSES WARGA',

    icon: '📝',

    title: 'Pelaporan Sisa Pangan',

    intro:
      'Fitur pelaporan menjadi pintu awal pencatatan sisa pangan yang tersedia untuk diperiksa dan ditindaklanjuti.',

    points: [

      'Mengisi nama warga atau warung.',

      'Memilih wilayah RT.',

      'Memasukkan jenis sisa pangan yang tersedia.',

      'Mencantumkan estimasi berat dalam kilogram.',

      'Mengisi alamat atau patokan lokasi penjemputan.',

      'Melihat status laporan melalui riwayat pada browser yang sama.'

    ],

    note:
      'Berat yang dimasukkan warga merupakan estimasi. Berat aktual dicatat petugas setelah penimbangan.',

    actionLabel: 'Pilih akses warga',

    actionTarget: '#akses'

  },


  'feature-pickup': {

    category: 'FITUR 02 · AKSES PETUGAS',

    icon: '🛵',

    title: 'Penjemputan & Sortir',

    intro:
      'Halaman petugas menampilkan laporan yang telah ditugaskan admin dan menyediakan formulir untuk mencatat hasil penimbangan.',

    points: [

      'Melihat daftar tugas penjemputan yang ditugaskan.',

      'Memeriksa nama pelapor, jenis pangan, wilayah, dan alamat.',

      'Memasukkan berat bagian layak pakan.',

      'Memasukkan berat residu atau bagian non-pakan.',

      'Menyimpan hasil timbang untuk diperiksa admin.',

      'Melihat riwayat hasil penjemputan dan sortir.'

    ],

    note:
      'Hasil pencatatan harus mengikuti kondisi dan angka timbangan aktual di lapangan.',

    actionLabel: 'Pilih akses petugas',

    actionTarget: '#akses'

  },


  'feature-monitor': {

    category: 'FITUR 03 · AKSES ADMIN',

    icon: '📊',

    title: 'Monitoring & Validasi',

    intro:
      'Dashboard admin digunakan untuk mengelola antrean laporan, penugasan petugas, dan pemantauan hasil pengelolaan.',

    points: [

      'Melihat seluruh laporan yang masuk.',

      'Memvalidasi atau menolak laporan warga.',

      'Menugaskan laporan kepada petugas.',

      'Memantau estimasi setoran, hasil layak pakan, dan residu.',

      'Memeriksa hasil sortir petugas.',

      'Mengonfirmasi penerimaan hasil yang sudah diperiksa.'

    ],

    note:
      'Statistik pada prototipe dihitung dari data lokal pada browser yang sedang digunakan.',

    actionLabel: 'Pilih akses admin',

    actionTarget: '#akses'

  },


  'feature-history': {

    category: 'FITUR 04 · PENCATATAN',

    icon: '📋',

    title: 'Riwayat Aktivitas',

    intro:
      'Riwayat aktivitas membantu pengguna menelusuri data dan perubahan status sesuai perannya.',

    points: [

      'Warga melihat laporan yang dibuat dari browser yang sama.',

      'Petugas melihat riwayat hasil sortir tugasnya.',

      'Admin melihat log aktivitas pengelolaan laporan.',

      'Admin dapat mengekspor data menjadi CSV.',

      'Admin dapat membuat backup data dalam format JSON.'

    ],

    note:
      'Riwayat lokal ini belum merupakan audit trail server dan dapat hilang jika penyimpanan browser dihapus.'

  },


  /* =====================================
     MEKANISME SISTEM
  ====================================== */

  'step-report': {

    category: 'TAHAP 01 · PELAPORAN',

    icon: '🏡',

    title: 'Pelaporan Warga',

    intro:
      'Proses dimulai ketika warga menginformasikan ketersediaan sisa pangan melalui formulir SiBebek.',

    points: [

      'Warga mengisi nama dan wilayah RT.',

      'Warga menjelaskan jenis sisa pangan.',

      'Warga memasukkan estimasi berat.',

      'Warga mencantumkan alamat penjemputan.',

      'Sistem mencatat laporan dengan status menunggu validasi.'

    ],

    note:
      'Informasi jenis pangan dan lokasi perlu ditulis dengan jelas agar mudah ditindaklanjuti.'

  },


  'step-validation': {

    category: 'TAHAP 02 · VALIDASI',

    icon: '🛡️',

    title: 'Validasi Admin',

    intro:
      'Admin memeriksa laporan masuk sebelum menentukan apakah laporan dapat ditindaklanjuti.',

    points: [

      'Memeriksa kelengkapan informasi laporan.',

      'Menilai apakah laporan dapat diproses.',

      'Menentukan penugasan kepada petugas.',

      'Mengubah status laporan menjadi ditugaskan.',

      'Menolak laporan apabila tidak dapat diproses.'

    ],

    note:
      'Validasi dilakukan oleh pengelola berdasarkan informasi laporan dan ketentuan operasional.'

  },


  'step-pickup': {

    category: 'TAHAP 03 · OPERASIONAL',

    icon: '🛵',

    title: 'Penjemputan & Sortir',

    intro:
      'Petugas melaksanakan penugasan dan mencatat hasil pemeriksaan serta penimbangan.',

    points: [

      'Mendatangi lokasi berdasarkan informasi laporan.',

      'Memeriksa jenis dan kondisi sisa pangan.',

      'Memisahkan bagian yang layak dimanfaatkan.',

      'Memisahkan bagian residu atau non-pakan.',

      'Mencatat hasil penimbangan aktual pada sistem.'

    ],

    note:
      'Pemeriksaan langsung diperlukan untuk menghindari penggunaan bahan yang tidak sesuai atau berisiko.'

  },


  'step-verification': {

    category: 'TAHAP 04 · VERIFIKASI',

    icon: '🦆',

    title: 'Verifikasi Pakan',

    intro:
      'Admin memeriksa hasil sortir dan mencatat konfirmasi penerimaan bagian yang dinyatakan layak.',

    points: [

      'Memeriksa catatan penimbangan petugas.',

      'Memastikan berat layak pakan dan residu tercatat.',

      'Mengonfirmasi penerimaan hasil yang telah diperiksa.',

      'Mengubah status laporan menjadi selesai.',

      'Mencatat aktivitas verifikasi dalam log.'

    ],

    note:
      'Konfirmasi sistem merupakan catatan administrasi. Keamanan dan kesesuaian pakan tetap memerlukan pemeriksaan serta ketentuan yang berlaku.'

  }

};


/* ==========================================
   2. ELEMENT POPUP
========================================== */

const detailDialog =
  document.getElementById('detailDialog');

const detailBody =
  document.getElementById('detailBody');


let lastTrigger = null;


/* ==========================================
   3. ESCAPE HTML
========================================== */

function escapeHTML(value) {

  return String(value ?? '').replace(/[&<>"']/g, char => ({

    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'

  })[char]);

}


/* ==========================================
   4. MEMBUKA POPUP DETAIL
========================================== */

function openDetail(key, trigger = null) {

  const item = detailData[key];


  if (!item || !detailDialog || !detailBody) {

    console.warn(
      'Detail SiBebek tidak ditemukan:',
      key
    );

    return;

  }


  lastTrigger = trigger;


  const points = item.points

    .map(point => `
      <li>${escapeHTML(point)}</li>
    `)

    .join('');


  const actionButton = item.actionLabel && item.actionTarget

    ? `

      <button
        type="button"
        class="dialog-jump"
        data-dialog-jump="${escapeHTML(item.actionTarget)}"
      >

        ${escapeHTML(item.actionLabel)}

        <span>→</span>

      </button>

    `

    : '';


  detailBody.innerHTML = `

    <div class="dialog-kicker">
      ${escapeHTML(item.category)}
    </div>


    <div class="dialog-icon" aria-hidden="true">
      ${escapeHTML(item.icon)}
    </div>


    <h2 id="detailTitle">
      ${escapeHTML(item.title)}
    </h2>


    <p class="dialog-description">
      ${escapeHTML(item.intro)}
    </p>


    <div class="dialog-points-heading">
      Rincian Informasi
    </div>


    <ol class="dialog-points">
      ${points}
    </ol>


    <div class="dialog-note">

      <strong>Catatan Penting</strong>

      <p>
        ${escapeHTML(item.note)}
      </p>

    </div>


    ${actionButton}

  `;


  if (!detailDialog.open) {

    detailDialog.showModal();

  }


  detailDialog
    .querySelector('[data-dialog-close]')
    ?.focus();

}


/* ==========================================
   5. MENUTUP POPUP
========================================== */

function closeDetail() {

  if (detailDialog?.open) {

    detailDialog.close();

  }

}


/* ==========================================
   6. MENUTUP POPUP DAN KEMBALI KE BAGIAN
========================================== */

function jumpFromDialog(targetSelector) {

  const target = document.querySelector(targetSelector);

  closeDetail();


  if (!target) {

    console.warn(
      'Bagian tujuan tidak ditemukan:',
      targetSelector
    );

    return;

  }


  // Tunggu modal ditutup, kemudian gulir ke bagian tujuan.
  window.setTimeout(() => {

    target.scrollIntoView({

      behavior: 'smooth',

      block: 'start'

    });

  }, 100);

}


/* ==========================================
   7. EVENT CLICK UTAMA
========================================== */

document.addEventListener('click', event => {

  const target = event.target;


  if (!(target instanceof Element)) {

    return;

  }


  /* BUKA DETAIL KARTU */

  const detailButton = target.closest('[data-detail]');


  if (detailButton) {

    openDetail(

      detailButton.dataset.detail,

      detailButton

    );

    return;

  }


  /* TUTUP POPUP */

  const closeButton =
    target.closest('[data-dialog-close]');


  if (closeButton) {

    closeDetail();

    return;

  }


  /* NAVIGASI DARI DALAM POPUP */

  const jumpButton =
    target.closest('[data-dialog-jump]');


  if (jumpButton) {

    jumpFromDialog(
      jumpButton.dataset.dialogJump
    );

    return;

  }


  /* FOOTER: KEMBALI KE ATAS */

  const topButton =
    target.closest('.footer-top');


  if (topButton) {

    event.preventDefault();

    window.scrollTo({

      top: 0,

      behavior: 'smooth'

    });

  }

});


/* ==========================================
   8. KLIK BACKDROP POPUP
========================================== */

detailDialog?.addEventListener('click', event => {

  if (event.target === detailDialog) {

    closeDetail();

  }

});


/* ==========================================
   9. RESTORE FOCUS SETELAH POPUP DITUTUP
========================================== */

detailDialog?.addEventListener('close', () => {

  if (
    lastTrigger &&
    document.contains(lastTrigger)
  ) {

    lastTrigger.focus();

  }

  lastTrigger = null;

});


/* ==========================================
   10. ACTIVE NAVIGATION
========================================== */

const navButtons = [
  ...document.querySelectorAll('.nav-button')
];


function setActiveNavigation(sectionId) {

  navButtons.forEach(button => {

    const targetId =
      button.getAttribute('href')?.slice(1);

    const active =
      targetId === sectionId;


    button.classList.toggle('active', active);


    if (active) {

      button.setAttribute(
        'aria-current',
        'location'
      );

    } else {

      button.removeAttribute('aria-current');

    }

  });

}


/* ==========================================
   11. NAVIGATION CLICK
========================================== */

navButtons.forEach(button => {

  button.addEventListener('click', () => {

    const sectionId =
      button.getAttribute('href')?.slice(1);

    if (sectionId) {

      setActiveNavigation(sectionId);

    }

  });

});


/* ==========================================
   12. ACTIVE NAVIGATION SAAT SCROLL
========================================== */

const trackedSections = [

  'tentang',
  'fitur',
  'alur',
  'akses'

].map(id => document.getElementById(id))
 .filter(Boolean);


if ('IntersectionObserver' in window) {

  const sectionObserver = new IntersectionObserver(

    entries => {

      const visibleSections = entries

        .filter(entry => entry.isIntersecting)

        .sort(
          (a, b) =>
            b.intersectionRatio - a.intersectionRatio
        );


      if (visibleSections.length > 0) {

        setActiveNavigation(
          visibleSections[0].target.id
        );

      }

    },

    {

      root: null,

      rootMargin: '-125px 0px -55% 0px',

      threshold: [0, .1, .25, .5]

    }

  );


  trackedSections.forEach(section => {

    sectionObserver.observe(section);

  });

}


/* ==========================================
   13. SERVICE WORKER
========================================== */

if (

  'serviceWorker' in navigator &&

  location.protocol !== 'file:'

) {

  window.addEventListener('load', () => {

    navigator.serviceWorker

      .register('./sw.js')

      .then(() => {

        console.log(
          'SiBebek Homepage V4.1 siap digunakan.'
        );

      })

      .catch(error => {

        console.warn(
          'Service Worker gagal didaftarkan:',
          error
        );

      });

  }, { once: true });

}