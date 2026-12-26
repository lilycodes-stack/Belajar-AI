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
  status.textContent = selesai ? 'Target hari ini tercapai!' : 'Belum selesai.';
  tombolSelesai.disabled = selesai;
}

pasangTarget(baca('targetSelesai') === hariIni);

tombolSelesai.addEventListener('click', function () {
  simpan('targetSelesai', hariIni);
  pasangTarget(true);
});