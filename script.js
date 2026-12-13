
/* =========================================
   GAYATRI HERBAL BEAUTY PARLOUR
   CINEMATIC INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const body = document.body;
    const header = document.querySelector(".site-header");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =====================================
       PRELOADER
    ===================================== */

    const preloader = document.querySelector(".preloader");
    let preloaderHidden = false;

    function hidePreloader() {
        if (!preloader || preloaderHidden) return;

        preloaderHidden = true;
        preloader.classList.add("loaded");
        body.classList.remove("is-loading");
    }

    if (preloader) {
        if (document.readyState === "complete") {
            setTimeout(hidePreloader, 700);
        } else {
            window.addEventListener("load", () => {
                setTimeout(hidePreloader, 700);
            }, { once: true });
        }

        setTimeout(hidePreloader, 3500);
    }


    /* =====================================
       MOBILE NAVIGATION
    ===================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const navItems = document.querySelectorAll(".nav-links a");

    function closeMenu() {
        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = !navLinks.classList.contains("active");

            navLinks.classList.toggle("active", isOpen);
            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );
        });

        navItems.forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", event => {

            const clickedInside =
                navLinks.contains(event.target) ||
                menuToggle.contains(event.target);

            if (!clickedInside) closeMenu();
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeMenu();
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 700) closeMenu();
        });
    }


    /* =====================================
       HEADER + SCROLL PROGRESS
    ===================================== */

    let scrollTicking = false;

    function updateScrollEffects() {

        const scrollTop = window.scrollY;

        if (header) {
            header.classList.toggle("scrolled", scrollTop > 50);
        }

        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = documentHeight > 0
            ? (scrollTop / documentHeight) * 100
            : 0;

        body.style.setProperty(
            "--scroll-progress",
            `${progress}%`
        );

        scrollTicking = false;
    }

    window.addEventListener("scroll", () => {

        if (!scrollTicking) {
            window.requestAnimationFrame(updateScrollEffects);
            scrollTicking = true;
        }

    }, { passive: true });

    updateScrollEffects();


    /* =====================================
       CINEMATIC SCROLL REVEAL
    ===================================== */

    const revealElements = document.querySelectorAll(
        ".section-label, " +
        ".section-heading, " +
        ".about-content, " +
        ".experience-inner > div, " +
        ".service-card, " +
        ".why-grid article, " +
        ".gallery-placeholder, " +
        ".visit-copy, " +
        ".map-frame, " +
        ".bridal-content, " +
        ".bridal-image-placeholder, " +
        ".final-cta > .container"
    );

    if (prefersReducedMotion ||
        !("IntersectionObserver" in window)) {

        revealElements.forEach(element => {
            element.classList.add("revealed");
        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("reveal");

        });

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    }


    /* =====================================
       STAGGERED ANIMATIONS
    ===================================== */

    const staggerGroups = [
        ".service-card",
        ".why-grid article",
        ".experience-inner > div"
    ];

    staggerGroups.forEach(selector => {

        const elements = document.querySelectorAll(selector);

        elements.forEach((element, index) => {

            element.style.setProperty(
                "--reveal-delay",
                `${index * 110}ms`
            );

        });

    });


    /* =====================================
       SMOOTH HERO PHOTO ENTRANCE
    ===================================== */

    const heroPhoto = document.querySelector(".hero-photo");

    if (heroPhoto) {

        heroPhoto.addEventListener("error", () => {
            console.warn("Hero photo could not be loaded.");
        });

    }


    /* =====================================
       FOOTER YEAR
    ===================================== */

    const footerYear = document.querySelector(".footer-bottom span");

    if (footerYear) {

        footerYear.textContent =
            `© ${new Date().getFullYear()} Gayatri Herbal Beauty Parlour`;

    }


    /* =====================================
       CLEAN LINKS
    ===================================== */

    document.querySelectorAll('a[href="#"]').forEach(link => {

        link.addEventListener("click", event => {
            event.preventDefault();
        });

    });


    /* =====================================
       IMAGE LOADING
    ===================================== */

    document.querySelectorAll("img").forEach(image => {

        if (!image.hasAttribute("decoding")) {
            image.setAttribute("decoding", "async");
        }

    });

    /* =====================================
       LIVE 3D PARTICLES + MOUSE PARALLAX
    ===================================== */

    const hero = document.querySelector(".hero");
    const heroVisual = document.querySelector(".hero-visual");
    const heroFrame = document.querySelector(".hero-image-frame");
    const heroOverlay = document.querySelector(".hero-overlay");

    if (hero && !prefersReducedMotion) {

        // Create floating golden particles
        const particleLayer = document.createElement("div");
        particleLayer.className = "hero-particle-layer";
        particleLayer.setAttribute("aria-hidden", "true");

        hero.prepend(particleLayer);

        for (let i = 0; i < 22; i++) {

            const particle = document.createElement("span");

            particle.className = "gold-particle";

            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;

            particle.style.setProperty(
                "--particle-size",
                `${2 + Math.random() * 3}px`
            );

            particle.style.setProperty(
                "--particle-speed",
                `${7 + Math.random() * 8}s`
            );

            particle.style.setProperty(
                "--particle-delay",
                `${Math.random() * -12}s`
            );

            particle.style.setProperty(
                "--particle-drift",
                `${-35 + Math.random() * 70}px`
            );

            particleLayer.appendChild(particle);
        }


        // Interactive desktop 3D tilt
        const canTilt = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches;

        if (heroVisual && heroFrame && canTilt) {

            let frameTicking = false;
            let pointerX = 0;
            let pointerY = 0;

            heroVisual.addEventListener("pointermove", event => {

                const rect = heroVisual.getBoundingClientRect();

                pointerX = (event.clientX - rect.left) / rect.width;
                pointerY = (event.clientY - rect.top) / rect.height;

                if (!frameTicking) {

                    window.requestAnimationFrame(() => {

                        const rotateY = (pointerX - 0.5) * 12;
                        const rotateX = (0.5 - pointerY) * 10;

                        heroFrame.style.setProperty(
                            "--tilt-x",
                            `${rotateX}deg`
                        );

                        heroFrame.style.setProperty(
                            "--tilt-y",
                            `${rotateY}deg`
                        );

                        if (heroOverlay) {

                            heroOverlay.style.transform =
                                `translate3d(${(pointerX - 0.5) * -12}px, ${(pointerY - 0.5) * -12}px, 0)`;
                        }

                        frameTicking = false;
                    });

                    frameTicking = true;
                }

            });

            heroVisual.addEventListener("pointerleave", () => {

                heroFrame.style.setProperty("--tilt-x", "0deg");
                heroFrame.style.setProperty("--tilt-y", "0deg");

                if (heroOverlay) {
                    heroOverlay.style.transform = "";
                }

            });
        }
    }

});
