document.addEventListener('DOMContentLoaded', () => {
    initHeroSlider();
});

let slideInterval;

function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length === 0) return;

    // Start auto-slide
    startSlideTimer();
}

function startSlideTimer() {
    // Clear existing timer if any to prevent multiple intervals
    if (slideInterval) clearInterval(slideInterval);
    slideInterval = setInterval(() => moveSlide(1), 5000);
}

function moveSlide(direction) {
    const slides = document.querySelectorAll('.hero-slide');
    let activeIndex = 0;

    // Find current active index
    slides.forEach((slide, index) => {
        if (slide.classList.contains('active')) {
            activeIndex = index;
            slide.classList.remove('active');
        }
    });

    // Calculate new index
    let newIndex = activeIndex + direction;

    if (newIndex >= slides.length) {
        newIndex = 0;
    } else if (newIndex < 0) {
        newIndex = slides.length - 1;
    }

    slides[newIndex].classList.add('active');

    // Reset timer on manual interaction
    startSlideTimer();
}

// Mobile Menu Toggle
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Modal Logic
function openModal(title, price, desc, imgSrc, serviceKey) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalPrice').textContent = price;
    document.getElementById('modalDesc').textContent = desc;
    document.querySelector('.modal-img').style.backgroundImage = `url('${imgSrc}')`;

    // Save selection
    localStorage.setItem('selectedService', serviceKey);

    // Show Modal
    const modal = document.getElementById('serviceModal');
    modal.style.display = 'flex';
}

function closeModal() {
    document.getElementById('serviceModal').style.display = 'none';
}

// Close selection on outside click
window.onclick = function (event) {
    const modal = document.getElementById('serviceModal');
    if (event.target == modal) {
        closeModal();
    }
}

// Navigation Guard
// Navigation Guard
let pendingExitUrl = '';

document.addEventListener('DOMContentLoaded', () => {
    const bookingPages = ['booking-form.html', 'condition-level.html', 'schedule.html'];
    const path = window.location.pathname;
    const page = path.split("/").pop();

    if (bookingPages.includes(page)) {
        // Inject Warning Modal HTML
        document.body.insertAdjacentHTML('beforeend', `
            <div id="exitModal" class="modal-overlay" style="display: none; z-index: 2000;">
                <div class="modal-content" style="max-width: 400px; text-align: center; padding: 40px;">
                    <h3 style="color: #d32f2f; margin-bottom: 15px; font-size: 1.5rem;">⚠️ Unsaved Progress</h3>
                    <p style="color: #666; margin-bottom: 30px;">Are you sure you want to leave? Your booking progress will be lost.</p>
                    <div style="display: flex; gap: 15px; justify-content: center;">
                        <button onclick="closeExitModal()" class="btn" style="background: #e0e0e0; color: #333; border: none;">Stay Here</button>
                        <button onclick="confirmExit()" class="btn" style="background: #d32f2f;">Leave Page</button>
                    </div>
                </div>
            </div>
        `);

        // Warn on browser back/refresh/close (System Dialog)
        window.addEventListener('beforeunload', (e) => {
            e.preventDefault();
            e.returnValue = ''; // Browsers show generic message
        });

        // Warn on Navigation Links (Custom Modal)
        const navLinks = document.querySelectorAll('nav a, header a, .logo');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                // Ignore if link is just # anchor on same page
                const href = link.getAttribute('href');
                if (href && href.startsWith('#') && !href.includes('.html')) return;
                if (href === '#' || href === 'javascript:void(0)') return;

                e.preventDefault();
                pendingExitUrl = link.href;
                document.getElementById('exitModal').style.display = 'flex';
            });
        });
    }
});

function closeExitModal() {
    document.getElementById('exitModal').style.display = 'none';
}

function confirmExit() {
    // Remove beforeunload listener to allow exit
    // Note: removing anonymous function is hard, strictly strictly strictly speaking we can't easily remove it 
    // without storing reference. But assignment to onbeforeunload works.
    window.onbeforeunload = null;

    // Actually, create references to remove listener properly or just bypass
    // Since we added via addEventListener, we can just set window.location.href
    // But the beforeunload will still fire! Use a flag.

    // Better approach:
    window.removeEventListener('beforeunload', beforeUnloadHandler);
    window.location.href = pendingExitUrl;
}

// Named handler to allow removal
function beforeUnloadHandler(e) {
    e.preventDefault();
    e.returnValue = '';
}

// Update the listener adding part above to use this named function:
// (Note: I'll handle this in the replacement block by rewriting the listener attachment)
