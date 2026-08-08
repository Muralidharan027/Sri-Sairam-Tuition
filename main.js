/**
 * Sri Sairam Tuition Centre — main.js
 * Animation, Interaction & Logic Layer
 * Stack: GSAP + ScrollTrigger, Lenis, Lucide Icons
 */

/* ============================================================
   SECTION 1 — Lucide Icons Bootstrap
   ============================================================ */
lucide.createIcons();

/* ============================================================
   SECTION 2 — Lenis Smooth Scroll Initialization
   ============================================================ */
let lenis;

// Detect prefers-reduced-motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
    lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
    });

    // Tick Lenis on GSAP's RAF loop
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Connect GSAP ScrollTrigger with Lenis
    lenis.on('scroll', ScrollTrigger.update);
}

/* ============================================================
   SECTION 3 — GSAP ScrollTrigger Registration
   ============================================================ */
gsap.registerPlugin(ScrollTrigger);

/* ============================================================
   SECTION 4 — Sticky Navbar State (Transparent → Solid)
   ============================================================ */
const stickyNav = document.getElementById('sticky-nav');

function updateNavStyle() {
    const scrollY = window.scrollY;
    if (scrollY > 80) {
        stickyNav.classList.add('nav-scrolled');
    } else {
        stickyNav.classList.remove('nav-scrolled');
    }
}

window.addEventListener('scroll', updateNavStyle, { passive: true });
updateNavStyle(); // Run once on load

/* ============================================================
   SECTION 5 — Mobile Navigation Toggle
   ============================================================ */
const menuToggle = document.getElementById('menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
const menuClose = document.getElementById('menu-close');
const mobileNavItems = document.querySelectorAll('.mobile-nav-item, .mobile-nav-cta');

function openMobileMenu() {
    mobileNav.classList.add('menu-active');
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
}

function closeMobileMenu() {
    mobileNav.classList.remove('menu-active');
    document.body.style.overflow = '';
    if (lenis) lenis.start();
}

menuToggle.addEventListener('click', openMobileMenu);
menuClose.addEventListener('click', closeMobileMenu);

mobileNavItems.forEach(item => {
    item.addEventListener('click', closeMobileMenu);
});

// Close on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeMobileMenu();
        closeVideoModal();
        closeImageModal();
    }
});

/* ============================================================
   SECTION 6 — Hero Headline Word-by-Word Stagger Reveal
   ============================================================ */
function initHeroAnimations() {
    const heroRevealItems = document.querySelectorAll('.hero-reveal');

    if (prefersReducedMotion) {
        // Skip animation, just make them visible
        heroRevealItems.forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
        return;
    }

    // Hero headline words stagger
    const heroHeadlineWords = document.querySelectorAll('.hero-headline span');
    gsap.set(heroHeadlineWords, { opacity: 0, y: 30 });

    const heroTl = gsap.timeline({ delay: 0.3 });

    heroTl
        .to(heroHeadlineWords, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            stagger: 0.09,
        })
        .from('.badge-wrapper', {
            opacity: 0,
            scale: 0.8,
            duration: 0.5,
            ease: 'back.out(1.7)',
        }, 0)
        .from('.hero-subheadline', {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: 'power2.out',
        }, '-=0.3')
        .from('.hero-ctas .btn', {
            opacity: 0,
            y: 15,
            duration: 0.5,
            ease: 'power2.out',
            stagger: 0.1,
        }, '-=0.25')
        .from('.hero-quick-stats .stat-mini-card', {
            opacity: 0,
            y: 20,
            duration: 0.5,
            ease: 'power2.out',
            stagger: 0.1,
        }, '-=0.2');
}

initHeroAnimations();

/* ============================================================
   SECTION 7 — Stats Counter Animation (0 → target value)
   ============================================================ */
const statNumbers = document.querySelectorAll('.stat-number');

statNumbers.forEach(el => {
    const targetVal = parseInt(el.dataset.val, 10);

    ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        onEnter: () => {
            if (prefersReducedMotion) {
                el.textContent = targetVal;
                return;
            }
            gsap.fromTo(
                el,
                { textContent: 0 },
                {
                    textContent: targetVal,
                    duration: 1.6,
                    ease: 'power2.out',
                    snap: { textContent: 1 },
                    onUpdate: function () {
                        el.textContent = Math.round(this.targets()[0].textContent);
                    },
                }
            );
        },
        once: true,
    });
});

/* ============================================================
   SECTION 8 — Board Badges Fan-In Stagger on Scroll
   ============================================================ */
const boardBadges = document.querySelectorAll('.board-badge');

if (!prefersReducedMotion) {
    gsap.set(boardBadges, { opacity: 0, y: 30, scale: 0.85 });

    ScrollTrigger.batch(boardBadges, {
        onEnter: (elements) => {
            gsap.to(elements, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.6,
                ease: 'back.out(1.7)',
                stagger: 0.1,
            });
        },
        start: 'top 80%',
        once: true,
    });
}

/* ============================================================
   SECTION 9 — Subject Cards Icon Pop Stagger on Scroll
   ============================================================ */
const subjectCards = document.querySelectorAll('.subject-card');

if (!prefersReducedMotion) {
    gsap.set(subjectCards, { opacity: 0, y: 40 });

    ScrollTrigger.batch(subjectCards, {
        onEnter: (elements) => {
            gsap.to(elements, {
                opacity: 1,
                y: 0,
                duration: 0.65,
                ease: 'power3.out',
                stagger: 0.08,
            });
        },
        start: 'top 82%',
        once: true,
    });

    // Icon pop animation inside each card
    const subjectIcons = document.querySelectorAll('.subject-icon-box');
    gsap.set(subjectIcons, { scale: 0.6, opacity: 0 });

    ScrollTrigger.batch(subjectIcons, {
        onEnter: (elements) => {
            gsap.to(elements, {
                scale: 1,
                opacity: 1,
                duration: 0.5,
                ease: 'back.out(2)',
                stagger: 0.08,
            });
        },
        start: 'top 82%',
        once: true,
    });
}

/* ============================================================
   SECTION 10 — Benefits Cards Reveal on Scroll
   ============================================================ */
const benefitCards = document.querySelectorAll('.benefit-card');

if (!prefersReducedMotion) {
    gsap.set(benefitCards, { opacity: 0, y: 40 });

    ScrollTrigger.batch(benefitCards, {
        onEnter: (elements) => {
            gsap.to(elements, {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: 'power2.out',
                stagger: 0.07,
            });
        },
        start: 'top 82%',
        once: true,
    });
}

/* ============================================================
   SECTION 11 — Video Cards Reveal on Scroll
   ============================================================ */
const videoCards = document.querySelectorAll('.video-card');

if (!prefersReducedMotion) {
    gsap.set(videoCards, { opacity: 0, x: 30 });

    ScrollTrigger.batch(videoCards, {
        onEnter: (elements) => {
            gsap.to(elements, {
                opacity: 1,
                x: 0,
                duration: 0.6,
                ease: 'power2.out',
                stagger: 0.1,
            });
        },
        start: 'top 82%',
        once: true,
    });
}

/* ============================================================
   SECTION 12 — Gallery Items Fade + Scale In on Scroll
   ============================================================ */
const galleryItems = document.querySelectorAll('.gallery-item');

if (!prefersReducedMotion) {
    gsap.set(galleryItems, { opacity: 0, scale: 0.92 });

    ScrollTrigger.batch(galleryItems, {
        onEnter: (elements) => {
            gsap.to(elements, {
                opacity: 1,
                scale: 1,
                duration: 0.65,
                ease: 'power2.out',
                stagger: 0.1,
            });
        },
        start: 'top 85%',
        once: true,
    });
}

/* ============================================================
   SECTION 13 — About, Structure, Resources Section Reveals
   ============================================================ */
const revealSections = [
    '.about-content',
    '.about-visual',
    '.scheduler-card',
    '.resources-banner',
    '.admissions-card',
    '.location-text',
    '.location-map-container',
];

if (!prefersReducedMotion) {
    revealSections.forEach((selector) => {
        const el = document.querySelector(selector);
        if (!el) return;

        gsap.set(el, { opacity: 0, y: 40 });

        ScrollTrigger.create({
            trigger: el,
            start: 'top 80%',
            onEnter: () => {
                gsap.to(el, {
                    opacity: 1,
                    y: 0,
                    duration: 0.75,
                    ease: 'power2.out',
                });
            },
            once: true,
        });
    });
}

/* ============================================================
   SECTION 14 — Course Structure / Scheduler Tab Switching
   ============================================================ */
const schedulerTabs = document.querySelectorAll('.scheduler-tab');
const schedulerPanes = document.querySelectorAll('.scheduler-pane');

schedulerTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        const targetId = tab.dataset.target;

        // Remove active from all
        schedulerTabs.forEach(t => t.classList.remove('active'));
        schedulerPanes.forEach(p => p.classList.remove('active'));

        // Activate selected
        tab.classList.add('active');
        const targetPane = document.getElementById(targetId);
        if (targetPane) {
            targetPane.classList.add('active');
        }
    });
});

/* ============================================================
   SECTION 15 — Video Lectures Horizontal Carousel
   ============================================================ */
const carouselTrack = document.getElementById('carousel-track');
const carouselPrev = document.getElementById('carousel-prev');
const carouselNext = document.getElementById('carousel-next');

let carouselScrollStep = 0;

function getCarouselScrollAmount() {
    const firstCard = carouselTrack.querySelector('.video-card');
    if (!firstCard) return 300;
    return firstCard.offsetWidth + 30; // card width + gap
}

carouselNext && carouselNext.addEventListener('click', () => {
    const scrollAmt = getCarouselScrollAmount();
    carouselTrack.scrollBy({ left: scrollAmt, behavior: 'smooth' });
});

carouselPrev && carouselPrev.addEventListener('click', () => {
    const scrollAmt = getCarouselScrollAmount();
    carouselTrack.scrollBy({ left: -scrollAmt, behavior: 'smooth' });
});

// Touch/Drag support on carousel
let isDragging = false;
let dragStartX = 0;
let scrollLeftAtDragStart = 0;

carouselTrack.addEventListener('mousedown', (e) => {
    isDragging = true;
    dragStartX = e.pageX - carouselTrack.offsetLeft;
    scrollLeftAtDragStart = carouselTrack.scrollLeft;
    carouselTrack.style.cursor = 'grabbing';
});

carouselTrack.addEventListener('mouseleave', () => {
    isDragging = false;
    carouselTrack.style.cursor = '';
});

carouselTrack.addEventListener('mouseup', () => {
    isDragging = false;
    carouselTrack.style.cursor = '';
});

carouselTrack.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - carouselTrack.offsetLeft;
    const walk = (x - dragStartX) * 1.5;
    carouselTrack.scrollLeft = scrollLeftAtDragStart - walk;
});

/* ============================================================
   SECTION 16 — Video Card Click → Open Modal Lightbox
   ============================================================ */
const videoModal = document.getElementById('video-modal');
const modalYTPlayer = document.getElementById('modal-youtube-player');
const videoModalClose = document.getElementById('video-modal-close');

function openVideoModal(videoId) {
    modalYTPlayer.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    videoModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();

    if (!prefersReducedMotion) {
        gsap.from('.modal-content-wrapper', {
            scale: 0.85,
            opacity: 0,
            duration: 0.4,
            ease: 'back.out(1.2)',
        });
    }
}

function closeVideoModal() {
    videoModal.style.display = 'none';
    modalYTPlayer.src = ''; // Stop video
    document.body.style.overflow = '';
    if (lenis) lenis.start();
}

document.querySelectorAll('.video-card').forEach(card => {
    card.addEventListener('click', () => {
        const videoId = card.dataset.videoId;
        if (videoId) openVideoModal(videoId);
    });
});

videoModalClose && videoModalClose.addEventListener('click', closeVideoModal);

videoModal && videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) closeVideoModal();
});

/* ============================================================
   SECTION 17 — Gallery Item Click → Open Image Lightbox
   ============================================================ */
const imageModal = document.getElementById('image-modal');
const modalGalleryImg = document.getElementById('modal-gallery-img');
const modalGalleryCaption = document.getElementById('modal-gallery-caption');
const imageModalClose = document.getElementById('image-modal-close');

function openImageModal(src, alt) {
    modalGalleryImg.src = src;
    modalGalleryImg.alt = alt;
    modalGalleryCaption.textContent = alt;
    imageModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();

    if (!prefersReducedMotion) {
        gsap.from('.image-content-wrapper', {
            scale: 0.88,
            opacity: 0,
            duration: 0.4,
            ease: 'back.out(1.2)',
        });
    }
}

function closeImageModal() {
    imageModal.style.display = 'none';
    document.body.style.overflow = '';
    if (lenis) lenis.start();
}

document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('.gallery-img');
        const caption = item.querySelector('.gallery-hover-overlay span');
        if (img) {
            openImageModal(img.src, caption ? caption.textContent : img.alt);
        }
    });
});

imageModalClose && imageModalClose.addEventListener('click', closeImageModal);

imageModal && imageModal.addEventListener('click', (e) => {
    if (e.target === imageModal) closeImageModal();
});

/* ============================================================
   SECTION 18 — Enquiry Form Handler (WhatsApp + Email)
   ============================================================ */
const enquiryForm = document.getElementById('enquiry-form');
const whatsappNumber = '919677265859'; // without +
const emailAddress = 'sairamvelachery@gmail.com';

function collectFormData() {
    const name = document.getElementById('student-name').value.trim();
    const classVal = document.getElementById('student-class').value;
    const board = document.getElementById('student-board').value;
    const phone = document.getElementById('parent-phone').value.trim();
    const message = document.getElementById('message').value.trim();
    return { name, classVal, board, phone, message };
}

function validateForm(data) {
    if (!data.name) { alert('Please enter the student name.'); return false; }
    if (!data.classVal) { alert('Please select the student\'s class.'); return false; }
    if (!data.board) { alert('Please select the syllabus board.'); return false; }
    if (!data.phone || data.phone.length < 10) { alert('Please enter a valid 10-digit mobile number.'); return false; }
    return true;
}

function formatWhatsAppMessage(data) {
    return `Hello Sri Sairam Tuition Centre,\n\nI am interested in enrolling my child. Details below:\n\n📌 *Student Name:* ${data.name}\n📚 *Class:* ${data.classVal}\n🎓 *Board:* ${data.board}\n📞 *Parent Phone:* ${data.phone}${data.message ? '\n💬 *Message:* ' + data.message : ''}\n\nPlease let me know about batch availability and timings. Thank you!`;
}

function formatEmailBody(data) {
    return `Student Name: ${data.name}
Class: ${data.classVal}
Board: ${data.board}
Parent Phone: ${data.phone}
${data.message ? 'Message: ' + data.message : ''}

Sent from Sri Sairam Tuition Centre Enquiry Form (srisairamtuition.com)`;
}

// Intercept submit buttons individually
document.querySelectorAll('.submit-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const type = btn.dataset.type;
        const data = collectFormData();
        if (!validateForm(data)) return;

        if (type === 'whatsapp') {
            const msg = encodeURIComponent(formatWhatsAppMessage(data));
            window.open(`https://wa.me/${whatsappNumber}?text=${msg}`, '_blank', 'noopener,noreferrer');
        } else if (type === 'email') {
            const subject = encodeURIComponent(`Tuition Enquiry - ${data.name} | ${data.classVal} | ${data.board}`);
            const body = encodeURIComponent(formatEmailBody(data));
            window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
        }
    });
});

/* ============================================================
   SECTION 19 — Magnetic Hover Effect on Primary CTA
   ============================================================ */
const magneticBtns = document.querySelectorAll('.magnetic-btn');

if (!prefersReducedMotion) {
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(btn, {
                x: x * 0.25,
                y: y * 0.25,
                duration: 0.3,
                ease: 'power2.out',
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.5)',
            });
        });
    });
}

/* ============================================================
   SECTION 20 — Smooth Active Nav Highlighting on Scroll
   ============================================================ */
const navItems = document.querySelectorAll('.nav-item');
const sectionIds = ['home', 'about', 'courses', 'benefits', 'structure', 'video-lectures', 'gallery', 'contact'];

function updateActiveNav() {
    const scrollPos = window.scrollY + 120;

    sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (!section) return;

        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;

        if (scrollPos >= top && scrollPos < bottom) {
            navItems.forEach(item => item.classList.remove('active-nav'));
            const matchingNavItem = document.querySelector(`.nav-item[href="#${id}"]`);
            if (matchingNavItem) matchingNavItem.classList.add('active-nav');
        }
    });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

/* ============================================================
   SECTION 21 — Prefers-Reduced-Motion: Disable Marquee Track
   ============================================================ */
if (prefersReducedMotion) {
    const marqueeTrack = document.querySelector('.marquee-track');
    if (marqueeTrack) {
        marqueeTrack.style.animation = 'none';
        marqueeTrack.style.transform = 'none';
    }
}

/* ============================================================
   SECTION 22 — Section Clip-Path Wipe Reveal on Scroll
   ============================================================ */
if (!prefersReducedMotion) {
    const wipeElements = document.querySelectorAll('.clip-path-wipe');

    wipeElements.forEach(el => {
        gsap.set(el, { clipPath: 'polygon(0 100%, 0 100%, 0 100%)' });

        ScrollTrigger.create({
            trigger: el,
            start: 'top 90%',
            onEnter: () => {
                gsap.to(el, {
                    clipPath: 'polygon(0 100%, 100% 0, 100% 100%)',
                    duration: 0.8,
                    ease: 'power2.inOut',
                });
            },
            once: true,
        });
    });
}

/* ============================================================
   SECTION 23 — Footer Content Reveal on Scroll
   ============================================================ */
if (!prefersReducedMotion) {
    gsap.from('.footer-grid > *', {
        opacity: 0,
        y: 30,
        duration: 0.6,
        ease: 'power2.out',
        stagger: 0.1,
        scrollTrigger: {
            trigger: '.footer-grid',
            start: 'top 85%',
        },
    });
}

/* ============================================================
   SECTION 24 — Update ScrollTrigger on Window Resize
   ============================================================ */
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
}, { passive: true });

/* ============================================================
   SECTION 25 — Accent Bold Replacement (** → <strong>) 
   Manual replacement for body copy text with ** markers
   ============================================================ */
document.querySelectorAll('.body-text').forEach(el => {
    el.innerHTML = el.innerHTML.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
});
