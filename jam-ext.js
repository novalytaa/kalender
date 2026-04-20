function tampilkanJam() {
  let sekarang = new Date();

  // JAM
  let jam = sekarang.getHours();
  let menit = sekarang.getMinutes();
  let detik = sekarang.getSeconds();

  if (jam < 10) jam = "0" + jam;
  if (menit < 10) menit = "0" + menit;
  if (detik < 10) detik = "0" + detik;

  // HARI
  let hariList = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
  let hari = hariList[sekarang.getDay()];

  // BULAN
  let bulanList = [
    "Januari","Februari","Maret","April","Mei","Juni",
    "Juli","Agustus","September","Oktober","November","Desember"
  ];
  let bulan = bulanList[sekarang.getMonth()];

  let tanggal = sekarang.getDate();
  let tahun = sekarang.getFullYear();

  // PASARAN JAWA
  let pasaranList = ["Wage","Kliwon","Legi","Pahing","Pon"];

  let epoch = new Date(1970, 0, 1);
  let selisihHari = Math.floor((sekarang - epoch) / (1000 * 60 * 60 * 24));
  let pasaran = pasaranList[selisihHari % 5];

  // OUTPUT
  document.getElementById("tanggal").innerHTML =
    `${hari} ${pasaran}, ${tanggal} ${bulan} ${tahun}`;

  document.getElementById("jam").innerHTML =
    `${jam}<span class='kedip'>:</span>${menit}<span class='kedip'>:</span>${detik}`;
}

setInterval(tampilkanJam, 1000);
tampilkanJam();