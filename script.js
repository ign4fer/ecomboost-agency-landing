// EcomBoost Agency - Interacciones frontend
// ----------------------------------------
// Incluye:
// - Menú móvil
// - Scroll suave
// - FAQ en acordeón con animación
// - Header dinámico al hacer scroll
// - Contadores animados en sección de resultados
// - Animaciones de aparición al hacer scroll
// - Pequeño "pulse" en el CTA final

document.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
    initSmoothScroll();
    initFaqAccordion();
    initHeaderScrollState();
    initResultsCounters();
    initScrollReveal();
    initCtaPulse();
});

// ----------------------
// Menú móvil
// ----------------------

function initMobileMenu() {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".site-nav");
    const body = document.body;

    if (!toggle || !nav) return;

    function openMenu() {
        nav.classList.add("nav-open");
        toggle.classList.add("is-active");
        body.classList.add("menu-open");
        toggle.setAttribute("aria-expanded", "true");
    }

    function closeMenu() {
        nav.classList.remove("nav-open");
        toggle.classList.remove("is-active");
        body.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", () => {
        const isOpen = nav.classList.contains("nav-open");
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Cerrar al hacer clic en un enlace del menú
    nav.addEventListener("click", (event) => {
        const target = event.target;
        if (
            target &&
            target.tagName === "A" &&
            target.getAttribute("href") &&
            target.getAttribute("href").startsWith("#")
        ) {
            closeMenu();
        }
    });

    // Cerrar si se redimensiona a escritorio
    window.addEventListener("resize", () => {
        if (window.innerWidth >= 992) {
            closeMenu();
        }
    });
}

// ----------------------
// Scroll suave
// ----------------------

function initSmoothScroll() {
    const header = document.querySelector(".site-header");
    const headerOffset = header ? header.offsetHeight : 0;
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach((link) => {
        link.addEventListener("click", (event) => {
            const href = link.getAttribute("href");
            if (!href || href === "#" || href === "#0") return;

            const targetId = href.substring(1);
            const target = document.getElementById(targetId);
            if (!target) return;

            event.preventDefault();

            const rect = target.getBoundingClientRect();
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const targetPosition = rect.top + scrollTop - headerOffset - 12;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });
        });
    });
}

// ----------------------
// FAQ acordeón (con animación suave)
// ----------------------

function initFaqAccordion() {
    const items = document.querySelectorAll(".faq-item");
    if (!items.length) return;

    items.forEach((item) => {
        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");
        if (!question || !answer) return;

        // Estado inicial
        item.classList.remove("is-open");
        question.setAttribute("aria-expanded", "false");

        question.addEventListener("click", () => {
            const isOpen = item.classList.contains("is-open");

            // Cerrar todos los demás
            items.forEach((other) => {
                if (other === item) return;
                other.classList.remove("is-open");
                const otherQuestion = other.querySelector(".faq-question");
                if (otherQuestion) {
                    otherQuestion.setAttribute("aria-expanded", "false");
                }
            });

            // Alternar el actual
            if (isOpen) {
                item.classList.remove("is-open");
                question.setAttribute("aria-expanded", "false");
            } else {
                item.classList.add("is-open");
                question.setAttribute("aria-expanded", "true");
            }
        });
    });
}

// ----------------------
// Header dinámico al hacer scroll
// ----------------------

function initHeaderScrollState() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const SCROLL_THRESHOLD = 56;

    function updateHeaderState() {
        if (window.scrollY > SCROLL_THRESHOLD) {
            header.classList.add("header-scrolled");
        } else {
            header.classList.remove("header-scrolled");
        }
    }

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState);
}

// ----------------------
// Contadores de resultados
// ----------------------

function initResultsCounters() {
    const section = document.querySelector("[data-results-section]");
    if (!section) return;

    const counters = section.querySelectorAll("[data-counter-target]");
    if (!counters.length) return;

    let hasAnimated = false;

    function animateCounters() {
        if (hasAnimated) return;
        hasAnimated = true;

        counters.forEach((counter) => {
            const targetAttr = counter.getAttribute("data-counter-target");
            if (!targetAttr) return;

            const targetValue = parseFloat(targetAttr);
            if (isNaN(targetValue)) return;

            const suffix = counter.getAttribute("data-counter-suffix") || "";
            const duration = 1000; // ms
            const startTime = performance.now();

            function update(now) {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const value = Math.floor(progress * targetValue);

                counter.textContent = value.toString() + suffix;

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    counter.textContent = targetValue.toString() + suffix;
                }
            }

            requestAnimationFrame(update);
        });
    }

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animateCounters();
                        obs.disconnect();
                    }
                });
            },
            {
                threshold: 0.4
            }
        );

        observer.observe(section);
    } else {
        // Fallback sin observer
        animateCounters();
    }
}

// ----------------------
// Animaciones de aparición al hacer scroll
// ----------------------

function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal-on-scroll");
    if (!elements.length) return;

    function revealElement(el) {
        el.classList.add("is-visible");
    }

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        revealElement(entry.target);
                        obs.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.15
            }
        );

        elements.forEach((el) => observer.observe(el));
    } else {
        // Fallback: todo visible desde el inicio
        elements.forEach(revealElement);
    }
}

// ----------------------
// Pulse del CTA final
// ----------------------

function initCtaPulse() {
    const ctaSection = document.querySelector("[data-cta-section]");
    const ctaButton = document.querySelector(".cta-main-btn");
    if (!ctaSection || !ctaButton) return;

    let intervalId = null;

    function startPulse() {
        if (intervalId !== null) return;

        intervalId = window.setInterval(() => {
            ctaButton.classList.add("is-pulsing");
            setTimeout(() => {
                ctaButton.classList.remove("is-pulsing");
            }, 600);
        }, 9000); // cada 9 segundos
    }

    function stopPulse() {
        if (intervalId !== null) {
            clearInterval(intervalId);
            intervalId = null;
        }
        ctaButton.classList.remove("is-pulsing");
    }

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        startPulse();
                    } else {
                        stopPulse();
                    }
                });
            },
            {
                threshold: 0.4
            }
        );

        observer.observe(ctaSection);
    } else {
        // Fallback: pulse constante
        startPulse();
    }
}
