/* ==========================================================================
   GREEN BUTTERFLY ANIMATION OVERLAY
   Delicate 3D-winged emerald, jade & sage butterflies with organic flight
   ========================================================================== */

(function () {
    'use strict';

    const PALETTES = [
        {
            // Royal Emerald (matches --green-primary / --green-gradient)
            name: 'emerald',
            upperStart: '#0f4d2c',
            upperMid: '#1f8a52',
            upperEnd: '#67df98',
            lowerStart: '#135e36',
            lowerEnd: '#46c47d',
            vein: 'rgba(9, 44, 24, 0.52)',
            rim: '#0b3d22',
            spot: '#f8eab8',
            glow: 'rgba(37, 155, 88, 0.35)',
            sparkle: '#6ee7a0'
        },
        {
            // Jade & Luminous Mint
            name: 'jade',
            upperStart: '#125945',
            upperMid: '#249973',
            upperEnd: '#8ef0c2',
            lowerStart: '#166e54',
            lowerEnd: '#57d49c',
            vein: 'rgba(11, 56, 42, 0.48)',
            rim: '#0e4736',
            spot: '#fff5d6',
            glow: 'rgba(56, 189, 136, 0.32)',
            sparkle: '#a2f5ce'
        },
        {
            // Olive & Sage Leaf (matches Dress Code Olive/Sage Green)
            name: 'sage',
            upperStart: '#3a572c',
            upperMid: '#739151',
            upperEnd: '#c2df96',
            lowerStart: '#4c6d3a',
            lowerEnd: '#98bc6e',
            vein: 'rgba(38, 59, 27, 0.45)',
            rim: '#2d4521',
            spot: '#f6e7bc',
            glow: 'rgba(124, 140, 86, 0.32)',
            sparkle: '#d4ebaa'
        },
        {
            // Spring Forest Green
            name: 'spring',
            upperStart: '#166335',
            upperMid: '#2eb35f',
            upperEnd: '#9ef29e',
            lowerStart: '#1d7d43',
            lowerEnd: '#63d97c',
            vein: 'rgba(13, 54, 29, 0.46)',
            rim: '#104a27',
            spot: '#fbf0c9',
            glow: 'rgba(72, 199, 116, 0.35)',
            sparkle: '#b8f7b8'
        }
    ];

    function injectStyles() {
        if (document.getElementById('green-butterflies-styles')) return;

        const style = document.createElement('style');
        style.id = 'green-butterflies-styles';
        style.textContent = `
            #butterfly-layer {
                position: fixed;
                inset: 0;
                width: 100vw;
                height: 100vh;
                height: 100dvh;
                overflow: hidden;
                pointer-events: none;
                z-index: 35;
                contain: layout style;
            }

            .green-butterfly {
                position: absolute;
                top: 0;
                left: 0;
                will-change: transform, opacity;
                pointer-events: none;
                perspective: 240px;
            }

            .bf-stage {
                position: relative;
                width: 100%;
                height: 100%;
                transform-style: preserve-3d;
                transform: rotateX(18deg);
            }

            .bf-wing {
                position: absolute;
                top: 0;
                width: 50%;
                height: 100%;
                will-change: transform;
                backface-visibility: visible;
                transform-style: preserve-3d;
            }

            .bf-wing svg {
                width: 100%;
                height: 100%;
                display: block;
                overflow: visible;
                filter: drop-shadow(0 3px 5px var(--bf-glow, rgba(21, 109, 62, 0.32)));
            }

            .bf-wing-left {
                left: 0;
                transform-origin: 100% 48%;
            }

            .bf-wing-right {
                right: 0;
                transform-origin: 0% 48%;
            }

            .bf-body {
                position: absolute;
                left: 50%;
                top: 50%;
                width: 18%;
                height: 62%;
                transform: translate(-50%, -48%) translateZ(1.5px);
                pointer-events: none;
            }

            .bf-body svg {
                width: 100%;
                height: 100%;
                display: block;
                overflow: visible;
            }

            .bf-sparkle {
                position: absolute;
                top: 0;
                left: 0;
                border-radius: 50%;
                pointer-events: none;
                will-change: transform, opacity;
                animation: bfSparkleFade 1.15s ease-out forwards;
            }

            @keyframes bfSparkleFade {
                0% {
                    opacity: 0.85;
                    transform: translate3d(var(--sx), var(--sy), 0) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translate3d(calc(var(--sx) + var(--dx)), calc(var(--sy) + var(--dy)), 0) scale(0.15);
                }
            }

            @media (prefers-reduced-motion: reduce) {
                #butterfly-layer {
                    display: none !important;
                }
            }
        `;
        document.head.appendChild(style);
    }

    function createLeftWingSvg(palette, uid) {
        const upGrad = `bf-up-${uid}`;
        const lowGrad = `bf-low-${uid}`;
        return `
            <svg viewBox="0 0 50 100" aria-hidden="true">
                <defs>
                    <linearGradient id="${upGrad}" x1="100%" y1="60%" x2="8%" y2="10%">
                        <stop offset="0%" stop-color="${palette.upperStart}" stop-opacity="0.96"/>
                        <stop offset="52%" stop-color="${palette.upperMid}" stop-opacity="0.92"/>
                        <stop offset="100%" stop-color="${palette.upperEnd}" stop-opacity="0.88"/>
                    </linearGradient>
                    <linearGradient id="${lowGrad}" x1="100%" y1="15%" x2="18%" y2="92%">
                        <stop offset="0%" stop-color="${palette.lowerStart}" stop-opacity="0.94"/>
                        <stop offset="100%" stop-color="${palette.lowerEnd}" stop-opacity="0.86"/>
                    </linearGradient>
                </defs>
                <!-- Forewing -->
                <path d="M 49 47
                         C 45 25, 31 6, 13 8
                         C 2 10, 1 25, 7 37
                         C 12 46, 22 52, 48 53 Z"
                      fill="url(#${upGrad})"
                      stroke="${palette.rim}"
                      stroke-width="1.35"
                      stroke-linejoin="round"/>
                <!-- Hindwing with delicate swallowtail curve -->
                <path d="M 48 53
                         C 31 53, 15 58, 12 70
                         C 10 79, 17 87, 25 89
                         C 29 90, 31 94, 34 93
                         C 37 92, 37 86, 41 81
                         C 46 74, 49 63, 49 53 Z"
                      fill="url(#${lowGrad})"
                      stroke="${palette.rim}"
                      stroke-width="1.25"
                      stroke-linejoin="round"/>
                <!-- Delicate wing veins -->
                <path d="M 47 48 C 34 38, 22 25, 11 16
                         M 46 49 C 33 44, 19 38, 9 32
                         M 46 51 C 34 50, 23 48, 15 45
                         M 46 55 C 35 61, 25 69, 18 78
                         M 47 57 C 40 67, 34 77, 31 87"
                      fill="none"
                      stroke="${palette.vein}"
                      stroke-width="1.05"
                      stroke-linecap="round"/>
                <!-- Shimmering champagne-gold & mint marginal spots -->
                <circle cx="13" cy="18" r="2.2" fill="${palette.spot}" opacity="0.88"/>
                <circle cx="9.5" cy="27" r="1.65" fill="${palette.spot}" opacity="0.82"/>
                <circle cx="13.5" cy="36" r="1.4" fill="${palette.spot}" opacity="0.72"/>
                <circle cx="21" cy="75" r="1.9" fill="${palette.spot}" opacity="0.8"/>
                <circle cx="29" cy="83" r="1.45" fill="${palette.spot}" opacity="0.72"/>
                <!-- Subtle translucent wing highlight -->
                <ellipse cx="26" cy="29" rx="8" ry="4.5" transform="rotate(-24 26 29)" fill="#ffffff" opacity="0.16"/>
            </svg>
        `;
    }

    function createRightWingSvg(palette, uid) {
        const upGrad = `bf-up-r-${uid}`;
        const lowGrad = `bf-low-r-${uid}`;
        return `
            <svg viewBox="0 0 50 100" aria-hidden="true">
                <defs>
                    <linearGradient id="${upGrad}" x1="0%" y1="60%" x2="92%" y2="10%">
                        <stop offset="0%" stop-color="${palette.upperStart}" stop-opacity="0.96"/>
                        <stop offset="52%" stop-color="${palette.upperMid}" stop-opacity="0.92"/>
                        <stop offset="100%" stop-color="${palette.upperEnd}" stop-opacity="0.88"/>
                    </linearGradient>
                    <linearGradient id="${lowGrad}" x1="0%" y1="15%" x2="82%" y2="92%">
                        <stop offset="0%" stop-color="${palette.lowerStart}" stop-opacity="0.94"/>
                        <stop offset="100%" stop-color="${palette.lowerEnd}" stop-opacity="0.86"/>
                    </linearGradient>
                </defs>
                <!-- Forewing -->
                <path d="M 1 47
                         C 5 25, 19 6, 37 8
                         C 48 10, 49 25, 43 37
                         C 38 46, 28 52, 2 53 Z"
                      fill="url(#${upGrad})"
                      stroke="${palette.rim}"
                      stroke-width="1.35"
                      stroke-linejoin="round"/>
                <!-- Hindwing with delicate swallowtail curve -->
                <path d="M 2 53
                         C 19 53, 35 58, 38 70
                         C 40 79, 33 87, 25 89
                         C 21 90, 19 94, 16 93
                         C 13 92, 13 86, 9 81
                         C 4 74, 1 63, 1 53 Z"
                      fill="url(#${lowGrad})"
                      stroke="${palette.rim}"
                      stroke-width="1.25"
                      stroke-linejoin="round"/>
                <!-- Delicate wing veins -->
                <path d="M 3 48 C 16 38, 28 25, 39 16
                         M 4 49 C 17 44, 31 38, 41 32
                         M 4 51 C 16 50, 27 48, 35 45
                         M 4 55 C 15 61, 25 69, 32 78
                         M 3 57 C 10 67, 16 77, 19 87"
                      fill="none"
                      stroke="${palette.vein}"
                      stroke-width="1.05"
                      stroke-linecap="round"/>
                <!-- Shimmering champagne-gold & mint marginal spots -->
                <circle cx="37" cy="18" r="2.2" fill="${palette.spot}" opacity="0.88"/>
                <circle cx="40.5" cy="27" r="1.65" fill="${palette.spot}" opacity="0.82"/>
                <circle cx="36.5" cy="36" r="1.4" fill="${palette.spot}" opacity="0.72"/>
                <circle cx="29" cy="75" r="1.9" fill="${palette.spot}" opacity="0.8"/>
                <circle cx="21" cy="83" r="1.45" fill="${palette.spot}" opacity="0.72"/>
                <!-- Subtle translucent wing highlight -->
                <ellipse cx="24" cy="29" rx="8" ry="4.5" transform="rotate(24 24 29)" fill="#ffffff" opacity="0.16"/>
            </svg>
        `;
    }

    function createBodySvg() {
        return `
            <svg viewBox="0 0 24 72" aria-hidden="true">
                <!-- Curved Antennae -->
                <path d="M 10.5 18 C 7 11, 4 6, 1.5 3.5" fill="none" stroke="#0d3820" stroke-width="1.35" stroke-linecap="round"/>
                <path d="M 13.5 18 C 17 11, 20 6, 22.5 3.5" fill="none" stroke="#0d3820" stroke-width="1.35" stroke-linecap="round"/>
                <circle cx="1.5" cy="3.5" r="1.35" fill="#185934"/>
                <circle cx="22.5" cy="3.5" r="1.35" fill="#185934"/>
                <!-- Head -->
                <circle cx="12" cy="20" r="3.4" fill="#0d3820"/>
                <!-- Thorax -->
                <ellipse cx="12" cy="31" rx="4.2" ry="8.5" fill="#124729"/>
                <!-- Tapered Abdomen -->
                <path d="M 8.6 37 C 8.2 48, 9.5 60, 12 68 C 14.5 60, 15.8 48, 15.4 37 Z" fill="#165431"/>
                <!-- Subtle body highlight -->
                <ellipse cx="11.2" cy="30" rx="1.2" ry="5" fill="#67df98" opacity="0.28"/>
            </svg>
        `;
    }

    function normalizeAngleDiff(target, current) {
        let diff = target - current;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        return diff;
    }

    class GreenButterfly {
        constructor(layer, index, width, height) {
            this.layer = layer;
            this.index = index;
            this.palette = PALETTES[index % PALETTES.length];
            this.uid = `${index}-${Math.floor(Math.random() * 100000)}`;

            // Depth tier for natural parallax feel (0.65 far -> 1.15 near)
            this.depth = 0.68 + Math.random() * 0.48;
            this.size = Math.round((28 + Math.random() * 16) * this.depth);
            this.maxOpacity = 0.72 + (this.depth - 0.68) * 0.45;
            if (this.maxOpacity > 0.96) this.maxOpacity = 0.96;

            this.el = document.createElement('div');
            this.el.className = 'green-butterfly';
            this.el.style.width = `${this.size}px`;
            this.el.style.height = `${this.size}px`;
            this.el.style.setProperty('--bf-glow', this.palette.glow);

            const stage = document.createElement('div');
            stage.className = 'bf-stage';

            this.leftWing = document.createElement('div');
            this.leftWing.className = 'bf-wing bf-wing-left';
            this.leftWing.innerHTML = createLeftWingSvg(this.palette, this.uid);

            this.rightWing = document.createElement('div');
            this.rightWing.className = 'bf-wing bf-wing-right';
            this.rightWing.innerHTML = createRightWingSvg(this.palette, this.uid);

            const body = document.createElement('div');
            body.className = 'bf-body';
            body.innerHTML = createBodySvg();

            stage.appendChild(this.leftWing);
            stage.appendChild(this.rightWing);
            stage.appendChild(body);
            this.el.appendChild(stage);
            this.layer.appendChild(this.el);

            this.reset(width, height, true);
        }

        pickNewWaypoint(width, height) {
            const marginX = Math.min(width * 0.14, 70);
            const marginY = Math.min(height * 0.14, 80);
            this.targetX = marginX + Math.random() * Math.max(40, width - marginX * 2);
            this.targetY = marginY + Math.random() * Math.max(40, height - marginY * 2);
            this.waypointTimer = 2.6 + Math.random() * 3.8;
        }

        reset(width, height, initial) {
            if (initial) {
                // Start gracefully near screen edges / upper & side areas so they enter smoothly
                const edge = this.index % 4;
                if (edge === 0) {
                    this.x = Math.random() * width * 0.25;
                    this.y = height * (0.12 + Math.random() * 0.55);
                } else if (edge === 1) {
                    this.x = width * (0.75 + Math.random() * 0.25);
                    this.y = height * (0.12 + Math.random() * 0.55);
                } else if (edge === 2) {
                    this.x = width * (0.15 + Math.random() * 0.7);
                    this.y = Math.random() * height * 0.28;
                } else {
                    this.x = width * (0.15 + Math.random() * 0.7);
                    this.y = height * (0.68 + Math.random() * 0.24);
                }
                this.opacity = 0;
            } else {
                const side = Math.floor(Math.random() * 4);
                const pad = this.size + 24;
                if (side === 0) {
                    this.x = -pad;
                    this.y = Math.random() * height;
                } else if (side === 1) {
                    this.x = width + pad;
                    this.y = Math.random() * height;
                } else if (side === 2) {
                    this.x = Math.random() * width;
                    this.y = -pad;
                } else {
                    this.x = Math.random() * width;
                    this.y = height + pad;
                }
                this.opacity = 0;
            }

            this.pickNewWaypoint(width, height);

            const initAngle = Math.atan2(this.targetY - this.y, this.targetX - this.x);
            this.baseSpeed = (34 + Math.random() * 24) * this.depth;
            this.vx = Math.cos(initAngle) * this.baseSpeed;
            this.vy = Math.sin(initAngle) * this.baseSpeed;
            this.heading = initAngle;

            // Wing flap state
            this.flapPhase = Math.random() * Math.PI * 2;
            this.flapRate = 10.5 + Math.random() * 4.5; // rad/s
            this.glideTimer = 0;
            this.nextGlideIn = 2.0 + Math.random() * 3.5;

            // Gentle wandering oscillation
            this.wanderPhase = Math.random() * Math.PI * 2;
            this.wanderFreq = 1.1 + Math.random() * 0.9;
            this.boost = 0;
            this.sparkleCooldown = 0.25 + Math.random() * 0.4;
        }

        triggerFlutterBoost(originX, originY) {
            const dx = this.x - originX;
            const dy = this.y - originY;
            const dist = Math.hypot(dx, dy);
            if (dist < 190) {
                const strength = 1 - dist / 190;
                this.boost = Math.max(this.boost, 0.8 + strength * 1.1);
                this.glideTimer = 0;
                const pushAngle = Math.atan2(dy - 45, dx || (Math.random() - 0.5));
                this.vx += Math.cos(pushAngle) * (65 * strength);
                this.vy += Math.sin(pushAngle) * (65 * strength);
            }
        }

        spawnSparkle() {
            const dot = document.createElement('span');
            dot.className = 'bf-sparkle';
            const size = 2.5 + Math.random() * 2.5;
            dot.style.width = `${size}px`;
            dot.style.height = `${size}px`;
            dot.style.background = Math.random() > 0.35 ? this.palette.sparkle : this.palette.spot;
            dot.style.boxShadow = `0 0 6px ${this.palette.sparkle}`;
            dot.style.setProperty('--sx', `${(this.x + (Math.random() - 0.5) * 8).toFixed(1)}px`);
            dot.style.setProperty('--sy', `${(this.y + (Math.random() - 0.5) * 8).toFixed(1)}px`);
            dot.style.setProperty('--dx', `${((Math.random() - 0.5) * 20).toFixed(1)}px`);
            dot.style.setProperty('--dy', `${(10 + Math.random() * 18).toFixed(1)}px`);

            this.layer.appendChild(dot);
            setTimeout(() => dot.remove(), 1200);
        }

        update(dt, width, height) {
            // Smooth fade-in
            if (this.opacity < this.maxOpacity) {
                this.opacity = Math.min(this.maxOpacity, this.opacity + dt * 0.75);
            }

            // Decay interactive flutter boost
            if (this.boost > 0) {
                this.boost = Math.max(0, this.boost - dt * 1.4);
            }

            // Waypoint navigation with soft organic wander
            this.waypointTimer -= dt;
            const toTargetX = this.targetX - this.x;
            const toTargetY = this.targetY - this.y;
            const distToTarget = Math.hypot(toTargetX, toTargetY);

            if (distToTarget < 65 || this.waypointTimer <= 0) {
                this.pickNewWaypoint(width, height);
            }

            this.wanderPhase += dt * this.wanderFreq;
            const desiredAngle = Math.atan2(toTargetY, toTargetX) + Math.sin(this.wanderPhase) * 0.52;
            const speedTarget = this.baseSpeed * (1 + this.boost * 0.75);

            const steer = 2.1 * dt;
            this.vx += (Math.cos(desiredAngle) * speedTarget - this.vx) * steer;
            this.vy += (Math.sin(desiredAngle) * speedTarget - this.vy) * steer;

            // Glide / flutter rhythm
            let wingAngleDeg;
            if (this.glideTimer > 0) {
                this.glideTimer -= dt;
                // Gentle open V-glide
                wingAngleDeg = 22 + Math.sin(this.wanderPhase * 2) * 5;
            } else {
                this.nextGlideIn -= dt;
                const activeFlapRate = this.flapRate * (1 + this.boost * 0.85);
                this.flapPhase += dt * activeFlapRate;

                // Asymmetric natural downstroke / upstroke curve
                const wave = Math.sin(this.flapPhase);
                // Range: roughly -14deg (open flat/down) to +74deg (folded up together)
                wingAngleDeg = 30 + wave * 44;

                if (this.nextGlideIn <= 0 && this.boost < 0.1 && Math.abs(wave) < 0.2) {
                    this.glideTimer = 0.35 + Math.random() * 0.55;
                    this.nextGlideIn = 2.4 + Math.random() * 4.2;
                }
            }

            // Subtle vertical lift synchronized with wingbeat
            const beatLift = Math.cos(this.flapPhase) * (this.glideTimer > 0 ? 0.15 : 0.45);
            this.x += this.vx * dt;
            this.y += (this.vy * dt) - beatLift;

            // Softly guide back if far out of bounds
            const outPad = this.size + 90;
            if (this.x < -outPad || this.x > width + outPad || this.y < -outPad || this.y > height + outPad) {
                this.reset(width, height, false);
                return;
            }

            // Smooth heading rotation (butterfly SVG head points upward = -90deg offset)
            const velAngle = Math.atan2(this.vy, this.vx);
            this.heading += normalizeAngleDiff(velAngle, this.heading) * Math.min(1, dt * 5.5);
            const rotateDeg = (this.heading * 180) / Math.PI + 90;

            // Subtle scale pulse as butterfly banks
            const halfSize = this.size * 0.5;
            this.el.style.opacity = this.opacity.toFixed(3);
            this.el.style.transform = `translate3d(${(this.x - halfSize).toFixed(1)}px, ${(this.y - halfSize).toFixed(1)}px, 0) rotate(${rotateDeg.toFixed(1)}deg)`;

            // 3D wing flapping around the thorax axis
            this.leftWing.style.transform = `rotateY(${wingAngleDeg.toFixed(1)}deg)`;
            this.rightWing.style.transform = `rotateY(${(-wingAngleDeg).toFixed(1)}deg)`;

            // Occasional subtle green/gold fairy shimmer trail
            this.sparkleCooldown -= dt;
            if (this.sparkleCooldown <= 0 && this.opacity > 0.55) {
                this.sparkleCooldown = 0.55 + Math.random() * 0.95;
                if (this.depth > 0.82 && Math.random() < 0.65) {
                    this.spawnSparkle();
                }
            }
        }
    }

    function initGreenButterflies() {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }
        if (document.getElementById('butterfly-layer')) return;

        injectStyles();

        const layer = document.createElement('div');
        layer.id = 'butterfly-layer';
        layer.setAttribute('aria-hidden', 'true');
        document.body.appendChild(layer);

        let width = window.innerWidth;
        let height = window.innerHeight;

        const isIntro = Boolean(document.querySelector('.intro-card'));
        const isDetail = Boolean(document.querySelector('.main-wrapper'));
        const isMobile = width < 768;
        const count = isIntro
            ? (isMobile ? 4 : 6)
            : isDetail
                ? (isMobile ? 8 : 12)
                : (isMobile ? 5 : 8);

        const butterflies = [];
        for (let i = 0; i < count; i++) {
            butterflies.push(new GreenButterfly(layer, i, width, height));
        }

        window.addEventListener('resize', () => {
            width = window.innerWidth;
            height = window.innerHeight;
        }, { passive: true });

        // Gentle interactive flutter when user taps or clicks
        const onPointer = (e) => {
            const pt = e.touches && e.touches[0] ? e.touches[0] : e;
            if (!pt || typeof pt.clientX !== 'number') return;
            for (let i = 0; i < butterflies.length; i++) {
                butterflies[i].triggerFlutterBoost(pt.clientX, pt.clientY);
            }
        };
        document.addEventListener('click', onPointer, { passive: true });
        document.addEventListener('touchstart', onPointer, { passive: true });

        let lastTime = performance.now();
        let rafId = null;

        function frame(now) {
            if (document.hidden) {
                rafId = null;
                return;
            }
            // Clamp dt to avoid jumps after tab switch or lag spikes
            const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
            lastTime = now;

            for (let i = 0; i < butterflies.length; i++) {
                butterflies[i].update(dt, width, height);
            }

            rafId = requestAnimationFrame(frame);
        }

        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && !rafId) {
                lastTime = performance.now();
                rafId = requestAnimationFrame(frame);
            }
        });

        rafId = requestAnimationFrame(frame);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initGreenButterflies);
    } else {
        initGreenButterflies();
    }
})();
