console.log('JavaScript frontend (app.js) berhasil dimuat.');

const weatherForm = document.querySelector('#weather-form');
const searchInput = document.querySelector('#weather-form input');

// Ambil referensi ke elemen kotak hasil
const resultBoxLocation = document.querySelector('#result-box-location');
const messageOne = document.querySelector('#message-1'); // p di dalam result-box-location

const resultBoxForecast = document.querySelector('#result-box-forecast');
const messageTwo = document.querySelector('#message-2'); // p di dalam result-box-forecast

// Fungsi untuk menyembunyikan kedua kotak hasil
const hideResultBoxes = () => {
    resultBoxLocation.style.display = 'none';
    resultBoxForecast.style.display = 'none';
};

// Panggil sekali saat pertama kali dimuat
hideResultBoxes();

weatherForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const location = searchInput.value.trim();

    // Sembunyikan kotak hasil sebelum pencarian baru atau jika kosong
    hideResultBoxes();
    messageOne.textContent = '';
    messageTwo.textContent = '';

    if (!location) {
        messageOne.textContent = 'Silakan masukkan nama lokasi.';
        resultBoxLocation.style.display = 'block'; // Tampilkan hanya kotak pesan kesalahan
        return;
    }

    // Tampilkan status loading di kotak lokasi
    messageOne.textContent = `Mencari "${location}"...`;
    resultBoxLocation.style.display = 'block'; // Tampilkan kotak lokasi untuk loading

    // Reset input agar bisa cari lagi
    // searchInput.value = ''; // Opsional: kosongkan input setelah submit

    fetch('/infoCuaca?address=' + encodeURIComponent(location))
        .then((response) => {
            if (!response.ok) {
                throw new Error('Gagal terhubung ke server.');
            }
            return response.json();
        })
        .then((data) => {
            if (data.error) {
                // Error dari backend (misal: lokasi tidak ketemu)
                messageOne.textContent = 'Gagal mendapatkan lokasi';
                messageTwo.textContent = data.error;
                resultBoxLocation.style.display = 'block';
                resultBoxForecast.style.display = 'block'; // Tampilkan kotak forecast untuk error
            } else {
                // Tampilkan hasil sukses
                messageOne.textContent = `Lokasi: ${data.lokasi}`;
                resultBoxLocation.style.display = 'block'; // Pastikan kotak lokasi muncul

                // Gunakan innerHTML untuk menampilkan format teks dari backend
                messageTwo.innerHTML = `
                    <p><strong>Deskripsi:</strong> ${data.detail.deskripsi.charAt(0).toUpperCase() + data.detail.deskripsi.slice(1)}.</p>
                    <p>Suhu: ${data.detail.suhu}°C (Terasa seperti ${data.detail.feelsLike}°C)</p>
                    <p>Kelembapan: ${data.detail.kelembapan}%</p>
                    <p>Curah Hujan: ${data.detail.hujan} mm</p>
                `;
                resultBoxForecast.style.display = 'block'; // Tampilkan kotak prediksi
            }
        })
        .catch((error) => {
            // Tampilkan error jaringan (misal: offline)
            messageOne.textContent = 'Error Jaringan';
            messageTwo.textContent = error.message;
            resultBoxLocation.style.display = 'block';
            resultBoxForecast.style.display = 'block'; // Tampilkan kotak forecast untuk error
        });
});