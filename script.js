// ===== LANGUAGE SYSTEM =====
let currentLang = 'ar';
const typedStringsAr = ['مطور مواقع ويب', 'مطور تطبيقات أندرويد', 'مصمم واجهات UI/UX'];
const typedStringsEn = ['Web Developer', 'Android Developer', 'UI/UX Designer'];

function switchLanguage(lang) {
    currentLang = lang;
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-ar]').forEach(el => {
        el.textContent = el.getAttribute('data-' + lang);
    });

    document.getElementById('langToggle').textContent = lang === 'ar' ? 'EN' : 'عربي';
    startTyping(lang === 'ar' ? typedStringsAr : typedStringsEn);
}

document.getElementById('langToggle').addEventListener('click', function () {
    switchLanguage(currentLang === 'ar' ? 'en' : 'ar');
});

// ===== TYPING EFFECT =====
var typingTimeout;
function startTyping(strings) {
    clearTimeout(typingTimeout);
    var el = document.getElementById('typedText');
    var strIdx = 0, charIdx = 0, deleting = false;

    function type() {
        var current = strings[strIdx];
        if (!deleting) {
            el.textContent = current.substring(0, charIdx + 1);
            charIdx++;
            if (charIdx === current.length) {
                deleting = true;
                typingTimeout = setTimeout(type, 1800);
                return;
            }
            typingTimeout = setTimeout(type, 80);
        } else {
            el.textContent = current.substring(0, charIdx - 1);
            charIdx--;
            if (charIdx === 0) {
                deleting = false;
                strIdx = (strIdx + 1) % strings.length;
                typingTimeout = setTimeout(type, 400);
                return;
            }
            typingTimeout = setTimeout(type, 40);
        }
    }
    type();
}
startTyping(typedStringsAr);

// ===== NAVBAR SCROLL =====
var navbar = document.getElementById('navbar');
var lastScrollY = 0;

function onScroll() {
    var scrollY = window.scrollY;
    navbar.classList.toggle('scrolled', scrollY > 50);

    // Active link highlight
    var sections = document.querySelectorAll('section[id]');
    var offset = scrollY + 200;
    sections.forEach(function (sec) {
        var top = sec.offsetTop;
        var h = sec.offsetHeight;
        var id = sec.getAttribute('id');
        var link = document.querySelector('.nav-links a[href="#' + id + '"]');
        if (link) {
            link.classList.toggle('active', offset >= top && offset < top + h);
        }
    });

    lastScrollY = scrollY;
}
window.addEventListener('scroll', onScroll, { passive: true });

// ===== MOBILE MENU =====
var menuToggle = document.getElementById('menuToggle');
var navLinks = document.getElementById('navLinks');
var navOverlay = document.getElementById('navOverlay');

function closeMenu() {
    menuToggle.classList.remove('active');
    navLinks.classList.remove('open');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function openMenu() {
    menuToggle.classList.add('active');
    navLinks.classList.add('open');
    navOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

menuToggle.addEventListener('click', function () {
    if (navLinks.classList.contains('open')) {
        closeMenu();
    } else {
        openMenu();
    }
});

navOverlay.addEventListener('click', closeMenu);

navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
});

// ===== CURSOR GLOW (desktop only) =====
var glow = document.getElementById('cursorGlow');
if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', function (e) {
        requestAnimationFrame(function () {
            glow.style.left = e.clientX + 'px';
            glow.style.top = e.clientY + 'px';
        });
    });
} else {
    glow.style.display = 'none';
}

// ===== COUNTER ANIMATION =====
var counterAnimated = false;
function animateCounters() {
    if (counterAnimated) return;
    counterAnimated = true;
    document.querySelectorAll('.stat-number').forEach(function (counter) {
        var target = parseInt(counter.dataset.count, 10);
        var duration = 2000;
        var start = performance.now();
        function update(now) {
            var progress = Math.min((now - start) / duration, 1);
            var ease = 1 - Math.pow(1 - progress, 3);
            counter.textContent = Math.floor(ease * target);
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    });
}

// ===== SCROLL REVEAL =====
var revealElements = document.querySelectorAll(
    '.section-header, .about-image, .about-content, .service-card, .portfolio-card-main, .contact-info, .contact-form, .portfolio-note'
);
revealElements.forEach(function (el) { el.classList.add('reveal'); });

var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(function (el) { observer.observe(el); });

// Counter observer
var heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    var statsObserver = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
            animateCounters();
            statsObserver.disconnect();
        }
    }, { threshold: 0.3 });
    statsObserver.observe(heroStats);
}

// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = e.target.querySelector('button[type="submit"] span');
    var origText = btn.textContent;
    btn.textContent = currentLang === 'ar' ? 'تم الإرسال بنجاح' : 'Sent Successfully';
    e.target.querySelector('button[type="submit"]').style.background = '#00b894';
    setTimeout(function () {
        btn.textContent = origText;
        e.target.querySelector('button[type="submit"]').style.background = '';
    }, 2500);
    e.target.reset();
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        var target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
