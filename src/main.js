import "./expertise.js";
import { mountHeroWarp } from "./hero-warp.js";
import { mountContactLiquid } from "./contact-liquid.js";

// 1. Initialize Lenis (Smooth Scroll) - Optimized Integration
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
});
// Connect Lenis to GSAP Ticker for perfect sync (Fixes Jitter/Lag)
gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
// Disable GSAP lag smoothing to prevent conflicts with Lenis
gsap.ticker.lagSmoothing(0);
// Sync GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger, TextPlugin);
mountHeroWarp();
mountContactLiquid();

// 2. Custom Cursor Logic (Magnetic)
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    // Dot follows instantly
    gsap.to(cursorDot, { x: mouseX, y: mouseY, duration: 0 });
});
// Smooth outline follow loop
function animateCursor() {
    let dt = 0.2; // ease factor
    cursorX += (mouseX - cursorX) * dt;
    cursorY += (mouseY - cursorY) * dt;
    cursorOutline.style.left = cursorX + "px";
    cursorOutline.style.top = cursorY + "px";
    requestAnimationFrame(animateCursor);
}
animateCursor();
// Magnetic Buttons
const magneticBtns = document.querySelectorAll('.magnetic-btn');
magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3 });
        gsap.to(cursorOutline, { scale: 1.5, opacity: 0.5, duration: 0.3 });
    });
    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.3 });
        gsap.to(cursorOutline, { scale: 1, opacity: 1, duration: 0.3 });
    });
});

// 3. Loader Sequence & Initialization
function startLoader() {
    // Make body visible (CSS hid it to prevent FOUC)
    gsap.set("body", { autoAlpha: 1 });
    // Explicitly set initial states for hero elements to avoid CSS conflicts
    gsap.set(".hero-reveal", { y: 100, autoAlpha: 0 });
    gsap.set(".hero-img-container", { scale: 0.9, autoAlpha: 0 });
    gsap.set("#navbar, #nav-badge", { autoAlpha: 0 });
    const tl = gsap.timeline({
        onComplete: () => {
            // Safety: Ensure loader is gone from DOM flow
            gsap.set("#loader", { display: "none" });
            gsap.set("#loader-curtain", { display: "none" });
            // Refresh ScrollTrigger to ensure pinned sections are correct after load
            ScrollTrigger.refresh();
        }
    });
    // Counter Animation
    let count = { val: 0 };
    tl.to(count, {
        val: 100,
        duration: 2,
        ease: "power2.inOut",
        onUpdate: () => {
            const el = document.getElementById('loader-num');
            if(el) el.innerText = Math.floor(count.val);
        }
    })
    // Curtain Up
    .to('#loader', { yPercent: -100, duration: 0.8, ease: "power4.inOut" })
    .to('#loader-curtain', { yPercent: -100, duration: 0.8, ease: "power4.inOut" }, "-=0.6")
    // Hero Entry
    .to('#navbar, #nav-badge', { autoAlpha: 1, duration: 0.5 })
    .to('.hero-reveal', {
        y: 0,
        autoAlpha: 1,
        scale: 1,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out"
    }, "-=0.5")
     .to('.hero-img-container', {
        autoAlpha: 1,
        scale: 1,
        duration: 1.2,
        ease: "power3.out"
    }, "-=1.0")
}
if (document.readyState === "complete") startLoader();
else window.addEventListener("load", startLoader);
// Backup timeout in case window.load fails (e.g., slow image)
setTimeout(() => {
    if (document.querySelector('.loader-overlay').style.display !== 'none') {
        gsap.set("body", { autoAlpha: 1 });
        gsap.to('#loader', { yPercent: -100, duration: 0.5 });
        gsap.set(".hero-reveal", { y: 0, autoAlpha: 1 });
        gsap.set("#navbar, #nav-badge", { autoAlpha: 1 });
    }
}, 5000);

// 4. Parallax Elements
gsap.utils.toArray('.parallax-element').forEach(el => {
    const speed = el.getAttribute('data-speed');
    gsap.to(el, {
        y: (i, target) => ScrollTrigger.maxScroll(window) * speed,
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 0
        }
    });
});

// 5. Save the CV from memory so IDM cannot cancel Chrome's download.
const cvLink = document.getElementById("download-cv");
if (cvLink) {
    cvLink.addEventListener("click", async (event) => {
        event.preventDefault();
        let handle = null;
        if (window.showSaveFilePicker) {
            try {
                handle = await window.showSaveFilePicker({
                    suggestedName: "Muhammad-Humza-CV.pdf",
                    types: [{ description: "PDF", accept: { "application/pdf": [".pdf"] } }],
                });
            } catch (error) {
                if (error && error.name === "AbortError") return;
            }
        }
        const response = await fetch(cvLink.getAttribute("href"), { cache: "no-store" });
        if (!response.ok) return;
        const data = await response.arrayBuffer();
        if (data.byteLength < 1000) return;
        const blob = new Blob([data], { type: "application/pdf" });
        if (handle) {
            const writable = await handle.createWritable();
            await writable.write(blob);
            await writable.close();
            return;
        }
        const url = URL.createObjectURL(blob);
        const save = document.createElement("a");
        save.href = url;
        save.download = "Muhammad-Humza-CV.pdf";
        document.body.appendChild(save);
        save.click();
        save.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
    });
}

// 6. Anchor links follow Lenis so START A PROJECT lands on Get in Touch
document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const target = document.querySelector(link.getAttribute("href"));
        if (!target) return;
        event.preventDefault();
        lenis.scrollTo(target, { offset: -20 });
    });
});

// 6. Map Pin Drop (Bi-directional)
const mapTl = gsap.timeline({
    scrollTrigger: {
        trigger: "#map-container",
        start: "top 75%",
        end: "bottom top",
        toggleActions: "play reverse play reverse"
    }
});
mapTl.from("#map-container", { scale: 0.8, opacity: 0, duration: 0.8, ease: "back.out(1.7)" });

// 7. General Reveal Animations (Bi-directional)
gsap.utils.toArray('[data-gsap="fade"]').forEach(el => {
    gsap.from(el, {
        scrollTrigger: {
            trigger: el,
            start: "top 90%",
            end: "bottom top",
            toggleActions: "play reverse play reverse"
        },
        opacity: 0, y: 20, duration: 0.8
    });
});
gsap.utils.toArray('[data-gsap="slide-up"]').forEach(el => {
    gsap.from(el, {
        scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "bottom top",
            toggleActions: "play reverse play reverse"
        },
        y: 100, opacity: 0, duration: 1, ease: "power3.out"
    });
});

function cubicBezierEase(x1, y1, x2, y2) {
    const cx = 3 * x1;
    const bx = 3 * (x2 - x1) - cx;
    const ax = 1 - cx - bx;
    const cy = 3 * y1;
    const by = 3 * (y2 - y1) - cy;
    const ay = 1 - cy - by;
    const sampleX = (t) => ((ax * t + bx) * t + cx) * t;
    const sampleY = (t) => ((ay * t + by) * t + cy) * t;
    const slopeX = (t) => (3 * ax * t + 2 * bx) * t + cx;
    return (progress) => {
        let t = progress;
        for (let i = 0; i < 6; i += 1) {
            const diff = sampleX(t) - progress;
            const slope = slopeX(t);
            if (Math.abs(diff) < 1e-5 || Math.abs(slope) < 1e-5) break;
            t -= diff / slope;
        }
        return sampleY(Math.max(0, Math.min(1, t)));
    };
}

// 8. Experience timeline. GSAP is the animation library already on the page.
const roleLine = document.querySelector(".xp-role-line");
const roleRows = gsap.utils.toArray("#experience .xp-role-row");
const lockEase = cubicBezierEase(0.22, 1, 0.36, 1);
if (roleLine && roleRows.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const lineProgress = { value: 0 };
    gsap.set(roleLine, { scaleY: 0, transformOrigin: "top center" });
    ScrollTrigger.create({
        trigger: ".xp-roles",
        start: "top 70%",
        end: "bottom 65%",
        onRefresh: (self) => gsap.set(roleLine, { scaleY: self.progress }),
        onUpdate: (self) => {
            gsap.to(lineProgress, {
                value: self.progress,
                duration: 0.55,
                ease: "power3.out",
                overwrite: true,
                onUpdate: () => gsap.set(roleLine, { scaleY: lineProgress.value }),
            });
        },
    });
    roleRows.forEach((row) => {
        const node = row.querySelector(".xp-role-node");
        const card = row.querySelector(".xp-role");
        gsap.set(node, { scale: 0, transformOrigin: "center center" });
        gsap.set(card, { x: 20, autoAlpha: 0 });
        const enter = () => ({
            trigger: row,
            start: "top 72%",
            once: true,
        });
        gsap.to(node, {
            scale: 1,
            duration: 0.42,
            ease: "back.out(1.5)",
            scrollTrigger: enter(),
        });
        gsap.to(card, {
            x: 0,
            autoAlpha: 1,
            duration: 0.45,
            delay: 0.08,
            ease: lockEase,
            scrollTrigger: enter(),
            onComplete: () => gsap.set(card, { clearProps: "transform" }),
        });
    });
}

// 9. Each stack card flies in from beyond the screen edge while that card enters.
const bento = document.querySelector("#expertise .xp-bento");
const bentoCards = gsap.utils.toArray("#expertise .xp-card");
const bentoPhone = window.matchMedia("(max-width: 700px)");
if (bento && bentoCards.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let bentoFlights = bentoCards.map((card, index) => bentoFlight(card, bento, index));
    ScrollTrigger.addEventListener("refreshInit", () => {
        bentoFlights = bentoCards.map((card, index) => bentoFlight(card, bento, index));
    });
    bentoCards.forEach((card, index) => {
        gsap.set(card, { force3D: true });
        gsap.fromTo(card, {
            x: () => bentoFlights[index].x,
            y: () => bentoFlights[index].y,
            rotation: () => bentoFlights[index].rotation,
            scale: () => (bentoPhone.matches ? 0.94 : 0.9),
        }, {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: bentoPhone.matches ? "center 55%" : "center 38%",
                scrub: bentoPhone.matches ? 1.15 : 1.05,
                invalidateOnRefresh: true,
            },
        });
    });
}

function bentoFromLeft(card, bento, index) {
    if (window.matchMedia("(max-width: 700px)").matches) return index % 2 === 0;
    const full = card.offsetWidth > bento.clientWidth * 0.9;
    if (!full) return card.offsetLeft + card.offsetWidth / 2 < bento.clientWidth / 2;
    const fullCards = gsap.utils.toArray(bento.querySelectorAll(".xp-card")).filter((item) => item.offsetWidth > bento.clientWidth * 0.9);
    return fullCards.indexOf(card) % 2 === 0;
}

function bentoFlight(card, bento, index) {
    const fromLeft = bentoFromLeft(card, bento, index);
    const rowTops = [];
    gsap.utils.toArray(bento.querySelectorAll(".xp-card")).forEach((item) => {
        if (!rowTops.some((top) => Math.abs(top - item.offsetTop) < 12)) rowTops.push(item.offsetTop);
    });
    rowTops.sort((a, b) => a - b);
    const row = Math.max(0, rowTops.findIndex((top) => Math.abs(top - card.offsetTop) < 12));
    const along = row / Math.max(1, rowTops.length - 1);
    const phone = window.matchMedia("(max-width: 700px)").matches;
    const layoutLeft = bento.getBoundingClientRect().left + card.offsetLeft;
    const pastEdge = phone
        ? Math.max(window.innerWidth * 0.7, 280)
        : Math.max(window.innerWidth * 0.42, 360);
    const x = fromLeft
        ? -(layoutLeft + card.offsetWidth + pastEdge)
        : window.innerWidth - layoutLeft + pastEdge;
    const y = (card.offsetTop + card.offsetHeight / 2 < bento.clientHeight / 2 ? -1 : 1) * (phone ? 16 : 30 + along * 16);
    return { x, y, rotation: fromLeft ? (phone ? -2 : -4) : (phone ? 2 : 4) };
}

// 10. Age & Stats Calculator
function updateTimeBasedStats() {
    const birthDate = new Date('2002-06-26T00:00:00+05:00');
    const now = new Date();
    let years = now.getFullYear() - birthDate.getFullYear();
    let months = now.getMonth() - birthDate.getMonth();
    let days = now.getDate() - birthDate.getDate();
    let hours = now.getHours() - birthDate.getHours();
    let minutes = now.getMinutes() - birthDate.getMinutes();
    let seconds = now.getSeconds() - birthDate.getSeconds();
    if(seconds < 0) { seconds += 60; minutes--; }
    if(minutes < 0) { minutes += 60; hours--; }
    if(hours < 0) { hours += 24; days--; }
    if(days < 0) {
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
    }
    if(months < 0) { months += 12; years--; }
    const els = {
        years: document.getElementById('years'),
        months: document.getElementById('months'),
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds'),
        secBar: document.getElementById('sec-bar')
    };
    if(els.years) els.years.innerText = String(years).padStart(2, '0');
    if(els.months) els.months.innerText = String(months).padStart(2, '0');
    if(els.days) els.days.innerText = String(days).padStart(2, '0');
    if(els.hours) els.hours.innerText = String(hours).padStart(2, '0');
    if(els.minutes) els.minutes.innerText = String(minutes).padStart(2, '0');
    if(els.seconds) els.seconds.innerText = String(seconds).padStart(2, '0');
    if(els.secBar) {
        const secPercent = (seconds / 60) * 100;
        els.secBar.style.width = `${secPercent}%`;
    }
}
setInterval(updateTimeBasedStats, 1000);
updateTimeBasedStats();

// 9. Horizontal Scroll (Advanced - Bug Fixes)
const worksWrapper = document.querySelector("#works-wrapper");
const worksLayout = window.matchMedia("(min-width: 768px)");
let worksTween = null;
function getScrollAmount() {
    let worksWidth = worksWrapper.scrollWidth;
    return -Math.max(0, worksWidth - window.innerWidth);
}
function setupWorksScroll() {
    if (worksTween) {
        worksTween.scrollTrigger && worksTween.scrollTrigger.kill();
        worksTween.kill();
        worksTween = null;
    }
    gsap.set(worksWrapper, { clearProps: "transform" });
    if (!worksLayout.matches) return;
    worksTween = gsap.to(worksWrapper, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
            trigger: "#works-container",
            start: "top top",
            end: () => "+=" + Math.max(0, worksWrapper.scrollWidth - window.innerWidth),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1
        }
    });
}
setupWorksScroll();
worksLayout.addEventListener("change", () => {
    setupWorksScroll();
    ScrollTrigger.refresh();
});
window.addEventListener("load", () => {
    ScrollTrigger.refresh();
});
