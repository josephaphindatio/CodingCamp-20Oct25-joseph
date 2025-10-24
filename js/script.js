// Menyapa user
let userName = "";
while (true) {
  userName = prompt("Masukkan nama singkat (maksimal 7 huruf, tanpa angka/simbol):");
  if (userName && /^[A-Za-z]{1,7}$/.test(userName)) {
    document.querySelector(".hero-body h1").textContent = `Hi ${userName}, Welcome to my website`;
    break;
  } else {
    alert("Nama tidak valid! Gunakan huruf saja (maksimal 7 karakter).");
  }
}

// input validation
const form = document.querySelector(".msg-form");
const resultBox = document.getElementById("result");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = form.name.value.trim();
  const birth = form.tanggallahir.value.trim();
  const gender = form.kelamin.value;
  const message = form.msg.value.trim();

  if (!name || !birth || !gender || !message) {
    alert("Semua field harus diisi!");
    return;
  }

  if (!/^[A-Za-z\s]+$/.test(name)) {
    alert("Nama hanya boleh huruf!");
    return;
  }

  // Tampilkan pesan
  resultBox.innerHTML = `
    <h2>Hasil Pesan</h2>
    <p><strong>Nama:</strong> ${name}</p>
    <p><strong>Tanggal Lahir:</strong> ${birth}</p>
    <p><strong>Jenis Kelamin:</strong> ${gender}</p>
    <p><strong>Pesan:</strong> ${message}</p>
  `;

  // Reset
  form.reset();
});