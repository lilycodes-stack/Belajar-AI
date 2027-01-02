// Simpan dan baca data dari browser (aman kalau localStorage diblokir)
function baca(kunci) {
  try { return localStorage.getItem(kunci); } catch (e) { return null; }
}
function simpan(kunci, nilai) {
  try { localStorage.setItem(kunci, nilai); } catch (e) {}
}

// 1. Mode gelap
const tombolTema = document.querySelector('#tombol-tema');

function pasangTema(gelap) {
  document.body.classList.toggle('gelap', gelap);
  tombolTema.textContent = gelap ? 'Mode terang' : 'Mode gelap';
}

pasangTema(baca('tema') === 'gelap');

tombolTema.addEventListener('click', function () {
  const gelap = !document.body.classList.contains('gelap');
  pasangTema(gelap);
  simpan('tema', gelap ? 'gelap' : 'terang');
});

// 2. Target harian
const tombolSelesai = document.querySelector('#tombol-selesai');
const status = document.querySelector('#status-target');
const hariIni = new Date().toDateString();

function pasangTarget(selesai) {
  // Lily yang terkumpul (minimal 1 kalau hari ini sudah selesai)
  const lily = Math.max(Number(baca('jumlahLily')) || 0, selesai ? 1 : 0);
  const teks = selesai ? 'Target hari ini tercapai!' : 'Belum selesai.';
  status.textContent = lily ? teks + ' Lily kamu: ' + '🌸'.repeat(Math.min(lily, 10)) + ' (' + lily + ')' : teks;
  tombolSelesai.disabled = selesai;
}

// Hanya jalan di halaman yang punya tombolnya
if (tombolSelesai) {
  pasangTarget(baca('targetSelesai') === hariIni);

  tombolSelesai.addEventListener('click', function () {
    simpan('targetSelesai', hariIni);
    simpan('jumlahLily', (Number(baca('jumlahLily')) || 0) + 1);
    pasangTarget(true);
  });
}

// 3. Catatan
const catatan = document.querySelector('#catatan');

if (catatan) {
  catatan.value = baca('catatan-html') || '';

  catatan.addEventListener('input', function () {
    simpan('catatan-html', catatan.value);
  });
}

// 4. Bar progres: dihitung dari bab yang dicentang
// Di halaman Materi: tambahkan kotak centang di setiap bab
document.querySelectorAll('details').forEach(function (bab, i) {
  const label = document.createElement('label');
  const kotak = document.createElement('input');
  kotak.type = 'checkbox';
  kotak.checked = baca('bab' + i) === 'ya';
  kotak.addEventListener('change', function () {
    simpan('bab' + i, kotak.checked ? 'ya' : 'tidak');
  });
  label.append(kotak, ' Sudah paham');
  bab.append(label);
});

// Di Beranda: isi bar sesuai jumlah bab yang dicentang
const bar = document.querySelector('progress');

if (bar) {
  const selesai = [0, 1, 2].filter(function (i) { return baca('bab' + i) === 'ya'; }).length;
  bar.value = Math.round(selesai / 3 * 100);
  bar.after(selesai + ' dari 3 bab selesai');
}