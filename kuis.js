// Tambah soal di sini. "benar" = urutan jawaban, mulai dari 0
const daftarSoal = [
  { tanya: 'Tag untuk judul paling besar?', pilihan: ['<p>', '<h1>', '<h6>'], benar: 1,
    alasan: 'h1 adalah tingkat judul tertinggi.' },
  { tanya: 'Tag untuk membuat link?', pilihan: ['<a>', '<link>', '<href>'], benar: 0,
    alasan: '<a> membuat link, href adalah atributnya.' },
  { tanya: 'Tag untuk menampilkan gambar?', pilihan: ['<pic>', '<image>', '<img>'], benar: 2,
    alasan: '<img> memakai atribut src dan alt.' }
      ,
  { tanya: 'Properti CSS untuk warna tulisan?', pilihan: ['font-color', 'color', 'text-color'], benar: 1,
    alasan: 'color dipakai untuk warna tulisan.' }
];

const formKuis = document.querySelector('#form-kuis');
const hasil = document.querySelector('#hasil');

function buat(tag, teks) {
  const el = document.createElement(tag);
  el.textContent = teks;
  return el;
}

daftarSoal.forEach(function (soal, i) {
  const kotak = document.createElement('fieldset');
  kotak.append(buat('legend', soal.tanya));

  soal.pilihan.forEach(function (teks, j) {
    const label = document.createElement('label');
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'soal' + i;
    radio.value = j;
    radio.required = true;
    label.append(radio, ' ' + teks);
    kotak.append(label);
  });

  formKuis.append(kotak);
});

const tombolCek = buat('button', 'Cek jawaban');
tombolCek.className = 'tombol';
formKuis.append(tombolCek);

formKuis.addEventListener('submit', function (e) {
  e.preventDefault();
  hasil.textContent = '';
  let skor = 0;

  daftarSoal.forEach(function (soal, i) {
    const dipilih = Number(formKuis.elements['soal' + i].value);
    const betul = dipilih === soal.benar;
    if (betul) skor++;
    hasil.append(buat('p', 'Soal ' + (i + 1) + ': ' + (betul ? 'Benar. ' : 'Salah. ') + soal.alasan));
  });

  hasil.prepend(buat('h2', 'Skor: ' + skor + ' dari ' + daftarSoal.length));
});