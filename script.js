const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

// ====== DATA ANGGOTA (31 profil) ======
// Isi nama anggota dan jabatan SESUAI urutan yang Anda inginkan.
// Tips: urutan kartu di UI = index 0..30.

const memberNames = [
  // 31 nama (ganti sesuai data asli Anda)
  'M. Nazwan Ilham Pratama',
  'Siti Aisyah Azura',
  'Jihan Dinda Alfani',
  'Fabian Aditama Manurung',
  'Muhammad Alriansyah',
  'Muhammad Fauzan',
  'Siti Patina Asila',
  'Zaky Ramadhan',
  'Fiqri Hamdi',
  'Ratu Nesa',
  'Nurkholija Ritonga',
  'Huwaydi',
  'Raju Kamouna',
  'T. Riyan',
  'Muazin',
  'Muhammad Ikhsan',
  'Farthan Arsyad',
  'MHD. Aulia Akbar',
  'Asy Shifa Ramdhani',
  'M.faiza Ramadhan',
  'Fadhil Amrullah',
  'Thaifur Riski',
  'Daffa Nur Wahid',
  'Aqila Farras Rafiqi',
  'Fildzah Rafifah Nabila',
  'Nuri Maulidar',
  'Thalita Sakira',
  'Ribtinnafis',
  'Muhammad Rajab',
  'M. Wali Alkhalidi',
  'Muhammad Qiran',
  'Fikri Pratama'
];

// Jabatan yang Anda minta:
const memberRoles = [
  'Wakil Ketua Osis',
  'Sekretaris ',
  'Bendahara ',
  'Komandan polisi ',
  'Polisi siswa ',
  'Polisi siswa',
  'Polisi siswa',
  'Polisi siswa',
  'Polisi siswa',
  'Polisi siswa',
  'Polisi siswa',
  'Komandan Kompi C',
  'Komandan Kompi B',
  'Komandan Kompi A',
  'Kesenian & Olahraga',
  'Kesejahteraan Rakyat',
  'KASI Pendidikan',
  'KASI PLH',
  'KASI Keputrian',
  'WAKASI Kesehatan ',
  'WAKASI Olahraga',
  'WAKASI PLH',
  'WAKASI Kerohanian',
  'WAKASI Keputrian',
  'WAKASI Kewiraan',
  'WAKASI Kesehatan',
  'WAKASI Kesenian',
  'WAKASI Pendidikan',
  'Komandan Pleton Tk. II',
  'Komandan Pleton Tk. I NKPI',
  'Komandan Pleton Tk. I APPL',
  'Komandan Pleton Tk. I APHP'
];

// ====== UPDATE: pindahkan Wakil Ketua OSIS ke kolom anggota ======
// Jika ingin menyesuaikan nama/foto/jabatan Wakil Ketua, ubah nilai di bawah.
const wakilKetuaToMember = {
  name: 'Fikri Pratama',
  role: 'Komandan Pleton Tk.I APHP',
  img: './foto.fikri.jpg.jpeg',
  badge: ''
};


// Agar total slot = 32, kita lakukan pengulangan jabatan sampai 32.
const roles32 = Array.from({ length: 32 }, (_, i) => memberRoles[i % memberRoles.length]);

// Foto anggota sesuai file yang ada di root project (foto.<nama>.jpg.jpeg)
const photoFiles = [
  './foto.nazwan.jpg.jpeg',
  './foto.siti.jpg.jpeg',
  './foto.jihan.jpg.jpeg',
  './foto.fabian.jpg.jpeg',
  './foto.alriansyah.jpg.jpeg',
  './foto..jpg.jpeg',
  './foto.sila.jpg.jpeg',
  './foto.zaky.jpg.jpeg',
  './foto.fiqri.jpg.jpeg',
  './foto.ratu.jpg.jpeg',
  './foto.nurkholija.jpg.jpeg',
  './foto..jpg.jpeg',
  './foto.raju.jpg.jpeg',
  './foto.riyan.jpg.jpeg',
  './foto.azin.jpg.jpeg',
  './foto.ikhsan.jpg.jpeg',
  './foto.fartan.jpg.jpeg',
  './foto.aulia.jpg.jpeg',
  './foto.sifa.jpg.jpeg',
  './foto.faizah.jpg.jpeg',
  './foto.am.jpg.jpeg',
  './foto.thaifur.jpg.jpeg',
  './foto..jpg.jpeg',
  './foto.aqila.jpg.jpeg',
  './foto.filza.jpg.jpeg',
  './foto.nuri.jpg.jpeg',
  './foto.thalita.jpg.jpeg',
  './foto.ribtin.jpg.jpeg',
  './foto.rajab.jpg.jpeg',
  './foto.wali.jpg.jpeg',
  './foto..jpg.jpeg',
];

// Buat 32 profil
// Catatan: slot terakhir (index 31) diisi Wakil Ketua OSIS.
const members = Array.from({ length: 32 }, (_, i) => {
  const isWakilSlot = i === 31;
  const name = isWakilSlot ? wakilKetuaToMember.name : memberNames[i] ?? `Anggota ${i + 1}`;
  const role = isWakilSlot ? wakilKetuaToMember.role : roles32[i] ?? '';
  const img = isWakilSlot ? wakilKetuaToMember.img : photoFiles[i % photoFiles.length];

  return {
    name,
    role,
    img,
    badge: 'ANGGOTA'
  };
});


// ====== DATA GALLERY ======
const gallery = Array.from({ length: 8 }, (_, i) => ({
  title: `Kegiatan ${i + 1}`,
  img: `./assets/gallery-${String(i + 1).padStart(2, '0')}.jpg`
}));

// ====== MODAL ======
const modal = $('#modal');
const modalClose = $('#modalClose');
const modalImg = $('#modalImg');
const modalBadge = $('#modalBadge');
const modalTitle = $('#modalTitle');
const modalRole = $('#modalRole');

function openModal({ img, badge, title, role }) {
  modalImg.src = img;
  modalImg.alt = title || badge || 'Foto';
  modalBadge.textContent = badge || '';
  modalTitle.textContent = title || '';
  modalRole.textContent = role || '';
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ====== MODAL PENGURUS ======
const pengurus = {
  pembina: {
    img: './assets/pembina.jpg',
    badge: 'PEMBINA',
    title: 'Abdul Qadir Jailani, S.Pi., M.Tr.Pi',
    role: 'Pembina OSIS'
  },
  ketua: {
    img: './foto.diaz.pdub.jpg.jpeg',
    badge: 'KETUA OSIS',
    title: 'Diaz Aditya Manurung',
    role: 'Ketua OSIS'
  }
};


$$('[data-modal="pengurus"]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-key');
    openModal({
      img: pengurus[key]?.img,
      badge: pengurus[key]?.badge,
      title: pengurus[key]?.title,
      role: pengurus[key]?.role
    });
  });
});

// ====== KLIK ANGGOTA ======
$('#membersGrid').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-member-index]');
  if (!btn) return;
  const idx = Number(btn.getAttribute('data-member-index'));
  const m = members[idx];
  if (!m) return;
  openModal({ img: m.img, badge: m.badge, title: m.name, role: m.role });
});

// ====== KLIK GALLERY ======
$('#galleryGrid').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-gallery-index]');
  if (!btn) return;
  const idx = Number(btn.getAttribute('data-gallery-index'));
  const g = gallery[idx];
  if (!g) return;
  openModal({ img: g.img, badge: 'GALLERY', title: g.title, role: 'Kegiatan OSIS' });
});

// ====== RENDER MEMBERS & GALLERY ======
const membersGrid = $('#membersGrid');
membersGrid.innerHTML = members
  .map(
    (m, i) => `
  <div class="member-card">
    <button class="member-btn" type="button" data-member-index="${i}" aria-label="Lihat profil ${m.name}">
      <img class="member-photo tilt" src="${m.img}" alt="${m.name}" loading="lazy" />
    </button>
    <div class="member-name">${m.name}</div>
    <div class="member-role">${m.role}</div>
  </div>
`
  )
  .join('');

const galleryGrid = $('#galleryGrid');
galleryGrid.innerHTML = gallery
  .map(
    (g, i) => `
  <div class="gallery-item">
    <button class="gallery-btn" type="button" data-gallery-index="${i}" aria-label="Lihat ${g.title}">
      <img class="gallery-photo" src="${g.img}" alt="${g.title}" loading="lazy" />
    </button>
  </div>
`
  )
  .join('');

// ====== TILT EFFECT ======
function setupTilt(el) {
  let rect;
  el.addEventListener('mousemove', (e) => {
    rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotY = (x - 0.5) * 10;
    const rotX = (0.5 - y) * 10;
    el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-2px)`;
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = 'none';
  });
  el.addEventListener('mousedown', () => {
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale(0.985)';
  });
  el.addEventListener('mouseup', () => {
    el.style.transform = 'none';
  });
}
$$('.tilt').forEach(setupTilt);

// ====== REVEAL ON SCROLL ======
const revealEls = $$('.reveal');
const io = new IntersectionObserver(
  (entries) => {
    for (const ent of entries) {
      if (ent.isIntersecting) ent.target.classList.add('visible');
    }
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => io.observe(el));

// ====== MOBILE NAV ======
const toggle = $('.nav-toggle');
const bar = $('#topbar');
if (toggle && bar) {
  toggle.addEventListener('click', () => {
    const open = bar.getAttribute('data-menu-open') === 'true';
    bar.setAttribute('data-menu-open', String(!open));
    toggle.setAttribute('aria-expanded', String(!open));
  });
}

