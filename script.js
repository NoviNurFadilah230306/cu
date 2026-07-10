// js/script.js
document.addEventListener('DOMContentLoaded', () => {
    console.log("JavaScript berhasil tersambung!");
    
    const cartBadge = document.getElementById('cart-count');
    if (cartBadge) {
        cartBadge.innerText = "0"; 
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const menuButton = document.querySelector('button'); // Tombol bars
    const navMenu = document.querySelector('nav'); // Menu navigasi

    if (menuButton) {
        menuButton.addEventListener('click', () => {
            // Toggle class 'hidden' untuk menampilkan/menyembunyikan menu
            navMenu.classList.toggle('hidden');
            // Tambahkan logika tambahan jika ingin menu muncul sebagai modal/dropdown di HP
            navMenu.classList.toggle('flex');
            navMenu.classList.toggle('flex-col');
        });
    }
});

function searchProduct() {
    const input = document.getElementById('search-input').value.toLowerCase();
    console.log("Mencari: " + input); // Cek di console (F12) apakah input terbaca
    // Tambahkan logika filter produk Anda di sini
}

// js/script.js
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('hidden');
});