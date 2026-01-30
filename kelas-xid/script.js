// ===== DATA SISWA (40 SISWA) =====
const siswaData = [
    { nomor: 1, nama: "Aditiya Bintang Pradana", avatar: "👨" },
    { nomor: 2, nama: "Amanda Elysia Putri Arianti", avatar: "👩" },
    { nomor: 3, nama: "Ardika Wiratama", avatar: "👨" },
    { nomor: 4, nama: "Arga Surya Pradita Wisnu", avatar: "👨" },
    { nomor: 5, nama: "Arika Meilina", avatar: "👩" },
    { nomor: 6, nama: "Aulya Fahira", avatar: "👩" },
    { nomor: 7, nama: "Bagas Dwi Nugroho", avatar: "👨" },
    { nomor: 8, nama: "Chelsea Yunenie Winata Riyani", avatar: "👩" },
    { nomor: 9, nama: "Danar Izz Za'im R H", avatar: "👨" },
    { nomor: 10, nama: "Deshinta Dewi Sistia Rani", avatar: "👩" },
    { nomor: 11, nama: "Desta Meliora", avatar: "👩" },
    { nomor: 12, nama: "Ervan Mahendra Asmoro", avatar: "👨" },
    { nomor: 13, nama: "Farel Arga Pratama", avatar: "👨" },
    { nomor: 14, nama: "Galuh Styaningrum", avatar: "👩" },
    { nomor: 15, nama: "Ghanesa Putri Sunanti", avatar: "👩" },
    { nomor: 16, nama: "Heradil Wahyu Putra", avatar: "👨" },
    { nomor: 17, nama: "Ica Adelia Putri", avatar: "👩" },
    { nomor: 18, nama: "James Julio Christian", avatar: "👨" },
    { nomor: 19, nama: "Keyzya Purie Maharanie", avatar: "👩" },
    { nomor: 20, nama: "M. Nurhan Fadil A", avatar: "👨" },
    { nomor: 21, nama: "Mesyia Ayu Sekar Putriana Hadi", avatar: "👩" },
    { nomor: 22, nama: "Moh Zaim Febrianto", avatar: "👨" },
    { nomor: 23, nama: "Mohamad Hazmi Aufar Sadewa", avatar: "👨" },
    { nomor: 24, nama: "Nadia Nikentya", avatar: "👩" },
    { nomor: 25, nama: "Naely Ayu Arzeti", avatar: "👩" },
    { nomor: 26, nama: "Naila Nur Azizah", avatar: "👩" },
    { nomor: 27, nama: "Novita Kurnia Putri", avatar: "👩" },
    { nomor: 28, nama: "Quenna Faradilla Ayudhiya Pramesti", avatar: "👩" },
    { nomor: 29, nama: "Reivan Arga Fathlillah", avatar: "👨" },
    { nomor: 30, nama: "Rendra Dwi Oktavian", avatar: "👨" },
    { nomor: 31, nama: "Revan Ananda A", avatar: "👨" },
    { nomor: 32, nama: "Riyana Karisa Putri", avatar: "👩" },
    { nomor: 33, nama: "Rizal Maulana A", avatar: "👨" },
    { nomor: 34, nama: "Sally Fardiana Azzahrofa", avatar: "👩" },
    { nomor: 35, nama: "Siti Fatimah", avatar: "👩" },
    { nomor: 36, nama: "Susana Dwi Anjani", avatar: "👩" },
    { nomor: 37, nama: "Syerly Prscillia W", avatar: "👩" },
    { nomor: 38, nama: "Yulia Agil Risqi", avatar: "👩" },
    { nomor: 39, nama: "Zelvi Yunikasari", avatar: "👩" },
    { nomor: 40, nama: "Zhara Zulkamanda Nugroho", avatar: "👩" }
];

// ===== DATA GALERI =====
const galeriData = [
    { emoji: "📚", label: "Belajar Bersama" },
    { emoji: "🎓", label: "Wisuda" },
    { emoji: "🎉", label: "Perayaan Ulang Tahun Kelas" },
    { emoji: "⚽", label: "Olahraga" },
    { emoji: "🎨", label: "Seni & Budaya" },
    { emoji: "🏆", label: "Penghargaan" },
    { emoji: "📸", label: "Foto Kelas" },
    { emoji: "🎪", label: "Acara Sekolah" },
    { emoji: "🌟", label: "Prestasi" },
    { emoji: "💪", label: "Kerja Tim" },
    { emoji: "🎭", label: "Ekstrakurikuler" },
    { emoji: "🏅", label: "Kompetisi" }
];

// ===== RENDER SISWA =====
function renderSiswa() {
    const siswaGrid = document.getElementById('siswaGrid');
    siswaGrid.innerHTML = '';

    siswaData.forEach((siswa, index) => {
        const card = document.createElement('div');
        card.classList.add('siswa-card');
        card.innerHTML = `
            <div class="siswa-avatar">${siswa.avatar}</div>
            <div class="siswa-nama">${siswa.nama}</div>
            <div class="siswa-nomor">No. Absen: ${siswa.nomor}</div>
            <div class="siswa-kelas">XI-D</div>
        `;
        siswaGrid.appendChild(card);

        // Animasi dengan delay
        setTimeout(() => {
            card.style.animation = `scaleIn 0.5s ease-out`;
        }, index * 30);
    });
}

// ===== RENDER GALERI =====
function renderGaleri() {
    const galeriGrid = document.getElementById('galeriGrid');
    galeriGrid.innerHTML = '';

    galeriData.forEach((item, index) => {
        const galeriItem = document.createElement('div');
        galeriItem.classList.add('galeri-item');
        galeriItem.innerHTML = `
            <div class="galeri-image">${item.emoji}</div>
            <div class="galeri-overlay">👁️</div>
        `;
        galeriGrid.appendChild(galeriItem);

        // Tambah click event untuk lightbox effect
        galeriItem.addEventListener('click', () => {
            showLightbox(item.emoji, item.label);
        });
    });
}

// ===== LIGHTBOX =====
function showLightbox(emoji, label) {
    const lightbox = document.createElement('div');
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        animation: fadeInUp 0.3s ease-out;
    `;

    lightbox.innerHTML = `
        <div style="
            background: white;
            padding: 3rem;
            border-radius: 15px;
            text-align: center;
            max-width: 400px;
            animation: zoomIn 0.3s ease-out;
        ">
            <div style="font-size: 4rem; margin-bottom: 1rem;">${emoji}</div>
            <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: #1e293b;">${label}</h3>
            <button onclick="this.closest('div').parentElement.remove()" style="
                background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
                color: white;
                border: none;
                padding: 10px 30px;
                border-radius: 20px;
                cursor: pointer;
                font-weight: 600;
                font-family: 'Poppins', sans-serif;
                transition: transform 0.3s ease;
            " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                Tutup
            </button>
        </div>
    `;

    document.body.appendChild(lightbox);

    // Close lightbox dengan click di luar
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.remove();
        }
    });
}

// ===== SEARCH SISWA =====
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const siswaGrid = document.getElementById('siswaGrid');

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const cards = siswaGrid.querySelectorAll('.siswa-card');

        cards.forEach((card) => {
            const nama = card.querySelector('.siswa-nama').textContent.toLowerCase();
            const nomor = card.querySelector('.siswa-nomor').textContent.toLowerCase();

            if (nama.includes(searchTerm) || nomor.includes(searchTerm)) {
                card.style.display = 'block';
                card.style.animation = 'scaleIn 0.3s ease-out';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// ===== HAMBURGER MENU =====
function setupHamburger() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when link clicked
    document.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ===== INTERSECTION OBSERVER UNTUK ANIMASI SCROLL =====
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe semua elemen dengan data-aos attribute
    document.querySelectorAll('[data-aos]').forEach((element) => {
        observer.observe(element);
    });
}

// ===== SMOOTH SCROLL UNTUK NAVBAR LINKS =====
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 70; // Account for navbar height
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== ACTIVE NAV LINK INDICATOR =====
function setupActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.style.color = 'var(--primary)';
            } else {
                link.style.color = 'var(--dark-text)';
            }
        });
    });
}

// ===== COUNTER ANIMASI =====
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    counters.forEach((counter) => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 10);
            } else {
                counter.innerText = target;
            }
        };

        updateCount();
    });
}

// ===== INITIALIZE SEMUA FUNGSI =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎓 Website Kelas XI-D berhasil dimuat!');

    // Render content
    renderSiswa();
    renderGaleri();

    // Setup interaktif
    setupSearch();
    setupHamburger();
    setupSmoothScroll();
    setupScrollAnimations();
    setupActiveNavLink();

    // Animasi hero
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.style.animation = 'fadeInUp 0.8s ease-out';
    }
});

// ===== SCROLL TO TOP BUTTON =====
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '⬆️';
    button.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: none;
        background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
        z-index: 999;
    `;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.display = 'flex';
        } else {
            button.style.display = 'none';
        }
    });

    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    button.addEventListener('mouseover', function() {
        this.style.transform = 'scale(1.2) translateY(-5px)';
    });

    button.addEventListener('mouseout', function() {
        this.style.transform = 'scale(1) translateY(0)';
    });

    document.body.appendChild(button);
}

// Inisialisasi scroll to top button setelah DOM loaded
document.addEventListener('DOMContentLoaded', createScrollToTopButton);

// ===== LAZY LOADING IMAGES (JIKA ADA) =====
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach((img) => imageObserver.observe(img));
}

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open modals/lightbox
        const modals = document.querySelectorAll('[role="dialog"], .lightbox');
        modals.forEach((modal) => modal.remove());
    }
});

console.log('✨ Semua fitur JavaScript berhasil diinisialisasi!');
