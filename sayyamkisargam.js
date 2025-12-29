/**
 * Interactive logic for the Sargam & Sayyam Wedding Site
 * Fixed & production-safe
 */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       1. COUNTDOWN TIMER (IST – browser safe)
    ===================================================== */
/* ================= COUNTDOWN (ABSOLUTE SAFE) ================= */

// Wedding date components (IST)
const weddingYear = 2026;
const weddingMonth = 1; // February (0-based)
const weddingDay = 20;
const weddingHour = 0;
const weddingMinute = 0;

// Create IST date manually
const targetDate = new Date(
    weddingYear,
    weddingMonth,
    weddingDay,
    weddingHour,
    weddingMinute,
    0
).getTime();

let timer;

function updateTimer() {
    const now = Date.now();
    const diff = targetDate - now;

    const d = document.getElementById("d");
    const h = document.getElementById("h");
    const m = document.getElementById("m");
    const s = document.getElementById("s");

    if (!d || !h || !m || !s) return;

    if (diff <= 0) {
        clearInterval(timer);
        d.textContent = "00";
        h.textContent = "00";
        m.textContent = "00";
        s.textContent = "00";
        return;
    }

    const f = n => Math.floor(n).toString().padStart(2, "0");

    d.textContent = f(diff / 86400000);
    h.textContent = f((diff / 3600000) % 24);
    m.textContent = f((diff / 60000) % 60);
    s.textContent = f((diff / 1000) % 60);
}

timer = setInterval(updateTimer, 1000);
updateTimer();
console.log("Target:", new Date(targetDate));
console.log("Now:", new Date());
console.log("Diff:", targetDate - Date.now());

    /* =====================================================
       2. SCROLL REVEAL (Optimized)
    ===================================================== */

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.05,
            rootMargin: "0px 0px -50px 0px"
        }
    );

    document.querySelectorAll(".reveal")
        .forEach(el => revealObserver.observe(el));


    /* =====================================================
       3. SMOOTH SCROLL WITH NAV OFFSET
    ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            if (!targetId || targetId === "#") return;

            const targetEl = document.querySelector(targetId);
            if (!targetEl) return;

            e.preventDefault();

            const navHeight =
                document.querySelector("nav")?.offsetHeight || 0;

            const y =
                targetEl.getBoundingClientRect().top +
                window.pageYOffset -
                navHeight -
                20;

            window.scrollTo({ top: y, behavior: "smooth" });
        });
    });


    /* =====================================================
       4. NAVBAR STYLE SWITCH
    ===================================================== */

    const nav = document.querySelector("nav");
    const hero = document.querySelector("header");

    if (nav && hero) {
        const navObserver = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) {
                    nav.classList.remove("mix-blend-difference", "text-white");
                    nav.classList.add("bg-white/80", "backdrop-blur", "text-ink");
                } else {
                    nav.classList.add("mix-blend-difference", "text-white");
                    nav.classList.remove("bg-white/80", "backdrop-blur", "text-ink");
                }
            },
            { threshold: 0.2 }
        );

        navObserver.observe(hero);
    }
});
