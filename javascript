JavaScript
// Fungsi untuk mengatur pergantian halaman (View Router Sederhana)
function switchView(viewId) {
    // Ambil semua element ber-class 'view'
    const views = document.querySelectorAll('.view');
    
    // Nonaktifkan semua view terlebih dahulu
    views.forEach(view => {
        view.classList.remove('active');
    });

    // Aktifkan view yang dituju berdasarkan ID-nya
    const targetView = document.getElementById(viewId);
    if (targetView) {
        targetView.classList.add('active');
    }
}

// Fungsi interaktif untuk menyalakan/mematikan tombol Favorite (Ikon Hati)
function toggleFavorite(element) {
    element.classList.toggle('active');
    if(element.classList.contains('active')) {
        element.classList.remove('fa-regular');
        element.classList.add('fa-solid');
    } else {
        element.classList.remove('fa-solid');
        element.classList.add('fa-regular');
    }
}

// Tambahan interaktivitas untuk bottom bar menu (Tampilan Home)
document.querySelectorAll('.bottom-nav .nav-item').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('.bottom-nav .nav-item').forEach(i => i.classList.remove('active'));
        this.classList.add('active');
    });
});