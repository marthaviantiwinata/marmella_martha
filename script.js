// Menunggu hingga seluruh dokumen HTML selesai dimuat sebelum menjalankan script
document.addEventListener("DOMContentLoaded", function() {

    // ======== FUNGSI MENU MOBILE (HAMBURGER) ========
    
    // 1. Pilih elemen tombol hamburger dan menu navigasi
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    // 2. Tambahkan 'click' event listener pada tombol hamburger
    menuToggle.addEventListener('click', () => {
        // Toggle (tambah/hapus) class 'active' pada .nav-links untuk memunculkan/menyembunyikan
        navLinks.classList.toggle('active');
        
        // Toggle class 'active' pada tombol (untuk mengubah ikon bars menjadi X via CSS)
        menuToggle.classList.toggle('active');
    });

    // 3. Menutup menu secara otomatis jika user mengklik salah satu link
    // Ini penting agar menu tidak tetap terbuka setelah user pindah bagian
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active'); // Selalu tutup menu
            menuToggle.classList.remove('active'); // Selalu reset ikon tombol
        });
    });


    // ======== FUNGSI NAVBAR STICKY (BERUBAH TAMPILAN SAAT SCROLL) ========
    
    // 1. Pilih elemen header
    const header = document.getElementById('header');
    
    // 2. Tambahkan 'scroll' event listener pada window (jendela browser)
    window.addEventListener('scroll', () => {
        // Cek posisi scroll vertikal (window.scrollY)
        if (window.scrollY > 50) { // Jika user scroll lebih dari 50px ke bawah
            header.classList.add('scrolled'); // Tambahkan class 'scrolled' ke header
        } else {
            header.classList.remove('scrolled'); // Hapus class jika kembali ke atas
        }
    });


    // ======== FUNGSI ANIMASI SAAT SCROLL (INTERSECTION OBSERVER) ========
    // (Membuat elemen muncul "fade in" saat masuk ke layar)
    
    // 1. Pilih semua elemen yang punya class '.animate-on-scroll'
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    // 2. Buat 'Observer' baru
    // Observer ini akan mengamati elemen dan menjalankan fungsi saat elemen 'intersecting' (terlihat)
    const observer = new IntersectionObserver((entries) => {
        // Loop setiap 'entry' (elemen yang diamati)
        entries.forEach(entry => {
            // Jika elemennya terlihat di layar (isIntersecting)
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible'); // Tambahkan class 'is-visible'
                
                // (Opsional) Berhenti mengamati elemen ini setelah animasinya berjalan
                // Hapus komentar di bawah jika Anda ingin animasi hanya berjalan sekali
                // observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.1 // Trigger animasi saat 10% dari elemen terlihat
    });

    // 3. Terapkan observer untuk mengamati setiap elemen yang dipilih
    animatedElements.forEach(el => {
        observer.observe(el);
    });

});