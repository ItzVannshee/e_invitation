/* ==========================================================================
   WEDDING E-INVITATION - COVER SCRIPTS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initGuestName();
    initCountdown();
    initPetals();
    initAudioController();
});

// ==========================================================================
// 1. DYNAMIC GUEST NAME FROM STATIC guests.json BY GUEST ID
// ==========================================================================
const DEFAULT_GUEST_NAME = 'ភ្ញៀវកិត្តិយស';
const GUEST_SESSION_KEY = 'wedding_guest_id';

function isCleanUrlSupported() {
    return window.location.protocol !== 'file:'
        && window.location.hostname !== 'localhost'
        && window.location.hostname !== '127.0.0.1';
}

function saveGuestIdToSession(guestId) {
    try {
        if (guestId) {
            sessionStorage.setItem(GUEST_SESSION_KEY, guestId);
        } else {
            sessionStorage.removeItem(GUEST_SESSION_KEY);
        }
    } catch (e) {}
}

function setCleanGuestUrl(guestId) {
    if (!isCleanUrlSupported() || !window.history || !window.history.replaceState) return;
    const desiredPath = guestId ? `/${encodeURIComponent(guestId)}` : '/';
    if (window.location.pathname !== desiredPath || window.location.search) {
        window.history.replaceState(null, '', desiredPath);
    }
}

function getGuestIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    let guestId = urlParams.get('id');

    // Also support clean URLs like /<guestId>, /g/<guestId>, or /invite/<guestId>
    if (!guestId) {
        const subMatch = window.location.pathname.match(/^\/(?:g|invite)\/([^/?#]+)/i);
        if (subMatch && subMatch[1]) {
            try {
                guestId = decodeURIComponent(subMatch[1]);
            } catch (e) {
                guestId = subMatch[1];
            }
        } else {
            const rootMatch = window.location.pathname.match(/^\/([a-zA-Z0-9_-]+)\/?$/);
            if (rootMatch && rootMatch[1]) {
                const reservedPaths = new Set(['index', 'intro', 'welcome', 'detail', 'invitation', 'pages', 'assets', 'api']);
                if (!reservedPaths.has(rootMatch[1].toLowerCase())) {
                    guestId = rootMatch[1];
                }
            }
        }
    }

    return guestId ? guestId.trim() : '';
}

async function initGuestName() {
    const guestId = getGuestIdFromUrl();
    const guestEl = document.getElementById('guest-name');
    const openBtn = document.getElementById('open-btn');
    const cleanUrl = isCleanUrlSupported();
    const isRootFile = window.location.pathname === '/' || /\/index\.html$/i.test(window.location.pathname);
    const useAbsolutePaths = !isRootFile && window.location.protocol !== 'file:';
    const introBaseHref = cleanUrl ? '/pages/intro' : (useAbsolutePaths ? '/pages/intro.html' : 'pages/intro.html');
    const guestsJsonPath = useAbsolutePaths ? '/guests.json' : 'guests.json';

    // Keep clean URL without ?id= on Vercel; preserve ?id= only for local static servers
    if (openBtn) {
        openBtn.setAttribute('href', (!cleanUrl && guestId) ? `${introBaseHref}?id=${encodeURIComponent(guestId)}` : introBaseHref);
    }

    if (!guestId) {
        saveGuestIdToSession('');
        if (guestEl) guestEl.textContent = DEFAULT_GUEST_NAME;
        setCleanGuestUrl('');
        return;
    }

    // Store immediately so fast clicks before fetch completes keep the guest ID
    saveGuestIdToSession(guestId);

    try {
        const response = await fetch(guestsJsonPath, { cache: 'no-cache' });
        if (!response.ok) throw new Error(`Failed to load guests list (${response.status})`);
        const guests = await response.json();
        const matchedGuest = Array.isArray(guests)
            ? guests.find(item => item && String(item.value) === guestId)
            : null;

        const guestName = matchedGuest && matchedGuest.text ? String(matchedGuest.text).trim() : '';

        if (!guestName) {
            saveGuestIdToSession('');
            if (guestEl) guestEl.textContent = DEFAULT_GUEST_NAME;
            if (openBtn) openBtn.setAttribute('href', introBaseHref);
            setCleanGuestUrl('');
            return;
        }

        saveGuestIdToSession(matchedGuest.value);
        setCleanGuestUrl(matchedGuest.value);

        if (guestEl) {
            guestEl.textContent = guestName;
        }

        // Dynamically update document & meta titles
        const dynamicTitle = `✨ ពិធីមង្គលការ ស៊ុន វណ្ណស៊ី និង លុយ កាន្និកា ✨ - សូមគោរពអញ្ជើញ ${guestName}`;
        document.title = dynamicTitle;

        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute('content', dynamicTitle);

        const twTitle = document.querySelector('meta[name="twitter:title"]');
        if (twTitle) twTitle.setAttribute('content', dynamicTitle);

        // Dynamically update description meta tags
        const dynamicDesc = `សូមគោរពអញ្ជើញ ${guestName} ចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍ នៅថ្ងៃអាទិត្យ ទី១០ ខែមករា ឆ្នាំ ២០២៧`;

        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute('content', dynamicDesc);

        const ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) ogDesc.setAttribute('content', dynamicDesc);

        const twDesc = document.querySelector('meta[name="twitter:description"]');
        if (twDesc) twDesc.setAttribute('content', dynamicDesc);

        if (openBtn) {
            openBtn.setAttribute('href', cleanUrl ? introBaseHref : `${introBaseHref}?id=${encodeURIComponent(matchedGuest.value)}`);
        }
    } catch (err) {
        console.error('Could not resolve guest ID:', err);
    }
}

// ==========================================================================
// 2. LIVE COUNTDOWN TIMER (Target: January 10, 2027, 17:00:00 GMT+7)
// ==========================================================================
function initCountdown() {
    const targetDate = new Date("2027-01-10T17:00:00+07:00").getTime();
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    function update() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance <= 0) {
            if (daysEl) daysEl.textContent = "00";
            if (hoursEl) hoursEl.textContent = "00";
            if (minutesEl) minutesEl.textContent = "00";
            if (secondsEl) secondsEl.textContent = "00";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
}

// ==========================================================================
// 3. ROMANTIC FALLING PETALS CANVAS
// ==========================================================================
function initPetals() {
    const canvas = document.getElementById('petals-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const petalCount = window.innerWidth < 768 ? 22 : 36;
    const petals = [];

    const petalColors = [
        'rgba(245, 230, 185, 0.75)', // soft gold leaf
        'rgba(255, 248, 235, 0.85)', // warm ivory cream
        'rgba(195, 225, 205, 0.65)', // delicate sage/emerald petal
        'rgba(240, 215, 155, 0.7)',  // champagne gold
        'rgba(220, 240, 225, 0.6)'   // soft mint cream
    ];

    class Petal {
        constructor() {
            this.reset(true);
        }

        reset(initial = false) {
            this.x = Math.random() * width;
            this.y = initial ? Math.random() * height : -20;
            this.size = Math.random() * 8 + 7; // 7px - 15px
            this.speedY = Math.random() * 1.2 + 0.8;
            this.speedX = Math.random() * 0.8 - 0.4;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotationSpeed = (Math.random() - 0.5) * 0.02;
            this.oscillationSpeed = Math.random() * 0.02 + 0.01;
            this.oscillationDistance = Math.random() * 30 + 10;
            this.angle = Math.random() * Math.PI * 2;
            this.color = petalColors[Math.floor(Math.random() * petalColors.length)];
        }

        update() {
            this.angle += this.oscillationSpeed;
            this.y += this.speedY;
            this.x += Math.sin(this.angle) * 0.8 + this.speedX;
            this.rotation += this.rotationSpeed;

            if (this.y > height + 20 || this.x < -20 || this.x > width + 20) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.fillStyle = this.color;

            // Draw organic petal shape
            ctx.beginPath();
            ctx.moveTo(0, -this.size);
            ctx.bezierCurveTo(this.size * 0.8, -this.size * 0.5, this.size * 0.6, this.size * 0.6, 0, this.size);
            ctx.bezierCurveTo(-this.size * 0.6, this.size * 0.6, -this.size * 0.8, -this.size * 0.5, 0, -this.size);
            ctx.fill();

            ctx.restore();
        }
    }

    for (let i = 0; i < petalCount; i++) {
        petals.push(new Petal());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        petals.forEach(petal => {
            petal.update();
            petal.draw();
        });
        requestAnimationFrame(animate);
    }

    animate();
}

// ==========================================================================
// 4. AUDIO CONTROLLER & STATE SHARING
// ==========================================================================
let audio = null;
let musicToggle = null;

function initAudioController() {
    audio = document.getElementById('background-music');
    musicToggle = document.getElementById('music-toggle');
    if (!audio || !musicToggle) return;

    // Check if user previously muted/unmuted
    const savedState = localStorage.getItem('wedding_music_state');
    if (savedState === 'playing') {
        playMusic();
    }

    musicToggle.addEventListener('click', () => {
        if (audio.paused) {
            playMusic();
        } else {
            pauseMusic();
        }
    });

    audio.addEventListener('play', () => {
        musicToggle.classList.add('playing');
        localStorage.setItem('wedding_music_state', 'playing');
    });

    audio.addEventListener('pause', () => {
        musicToggle.classList.remove('playing');
        localStorage.setItem('wedding_music_state', 'paused');
    });

    // Try autoplay on first interaction anywhere on page if allowed
    const enableAudioOnFirstTouch = () => {
        if (audio && audio.paused && localStorage.getItem('wedding_music_state') !== 'paused') {
            playMusic();
        }
        document.removeEventListener('click', enableAudioOnFirstTouch);
        document.removeEventListener('touchstart', enableAudioOnFirstTouch);
    };

    document.addEventListener('click', enableAudioOnFirstTouch, { once: true });
    document.addEventListener('touchstart', enableAudioOnFirstTouch, { once: true });
}

function playMusic() {
    if (!audio) return;
    audio.play().then(() => {
        if (musicToggle) musicToggle.classList.add('playing');
        localStorage.setItem('wedding_music_state', 'playing');
    }).catch(err => {
        console.log("Audio autoplay prevented by browser:", err);
    });
}

function pauseMusic() {
    if (!audio) return;
    audio.pause();
    if (musicToggle) musicToggle.classList.remove('playing');
    localStorage.setItem('wedding_music_state', 'paused');
}

// ==========================================================================
// 5. OPEN INVITATION HANDLER & FIREWORKS
// ==========================================================================
function handleOpenInvitation(event) {
    event.preventDefault();
    const targetHref = event.currentTarget.getAttribute('href');

    // Reset music so it starts over again from 0:00 when directing to intro
    if (audio) {
        audio.currentTime = 0;
    }
    localStorage.setItem('wedding_music_time', '0');
    localStorage.setItem('wedding_music_state', 'playing');
    playMusic();

    // Trigger celebration spark effect
    playSparkles();

    // Navigate to next page after a short pleasant burst
    setTimeout(() => {
        localStorage.setItem('wedding_music_time', '0');
        window.location.href = targetHref;
    }, 450);
}

function playSparkles() {
    const container = document.getElementById('fireworks-container');
    if (!container) return;

    const colors = ['#156d3e', '#259b58', '#48c774', '#ffffff', '#e8f5e9'];
    const originX = window.innerWidth / 2;
    const originY = window.innerHeight * 0.78;

    for (let i = 0; i < 40; i++) {
        const particle = document.createElement('div');
        particle.className = 'firework-particle';
        particle.style.left = originX + 'px';
        particle.style.top = originY + 'px';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 120 + 40;
        const dx = Math.cos(angle) * velocity + 'px';
        const dy = Math.sin(angle) * velocity + 'px';

        particle.style.setProperty('--dx', dx);
        particle.style.setProperty('--dy', dy);

        container.appendChild(particle);
        setTimeout(() => particle.remove(), 1000);
    }
}
