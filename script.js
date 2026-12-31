
const hero = document.querySelector(".hero");
const parallaxElements = document.querySelectorAll("[data-speed]");

if (hero) {
    function moveParallax(x, y) {
        const rect = hero.getBoundingClientRect();

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const offsetX = centerX - x;
        const offsetY = centerY - y;

        parallaxElements.forEach(element => {
            const speed = Number(element.dataset.speed) || 1;

            element.style.setProperty(
                "--move-x",
                `${offsetX / speed}px`
            );

            element.style.setProperty(
                "--move-y",
                `${offsetY / speed}px`
            );
        });
    }

    // Untuk laptop
    hero.addEventListener("mousemove", event => {
        const rect = hero.getBoundingClientRect();

        moveParallax(
            event.clientX - rect.left,
            event.clientY - rect.top
        );
    });

    // Untuk HP
    hero.addEventListener("touchmove", event => {
        const touch = event.touches[0];
        const rect = hero.getBoundingClientRect();

        moveParallax(
            touch.clientX - rect.left,
            touch.clientY - rect.top
        );
    }, { passive: true });

    // Reset posisi
    function resetParallax() {
        parallaxElements.forEach(element => {
            element.style.setProperty("--move-x", "0px");
            element.style.setProperty("--move-y", "0px");
        });
    }

    hero.addEventListener("mouseleave", resetParallax);
    hero.addEventListener("touchend", resetParallax);
}


// =========================================
// SCROLL REVEAL ANIMATION
// =========================================

const revealElements = document.querySelectorAll(
    ".about, .skills, .projects, .contact, .project-card, .stat-card"
);

revealElements.forEach(function(element) {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
    function(entries, observer) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(function(element) {
    revealObserver.observe(element);
});


// ========================================
// RESPONSIVE HAMBURGER MENU
// ========================================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        const isOpen = navMenu.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// ========================================
// DYNAMIC COPYRIGHT YEAR
// ========================================

const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// ========================================
// SCROLL PROGRESS BAR
// ========================================

const progressBar = document.getElementById("scroll-progress");

if (progressBar) {

    window.addEventListener("scroll", () => {

        const scrollHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollHeight > 0
            ? (window.scrollY / scrollHeight) * 100
            : 0;

        progressBar.style.width = progress + "%";

    });

}



// =========================================
// ACTIVE NAVBAR ON SCROLL
// =========================================

const sections = document.querySelectorAll(
    "section[id]"
);

const navLinks = document.querySelectorAll(
    ".nav-menu a"
);

const navObserver = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navLinks.forEach(function(link) {

                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") === `#${currentId}`
                    ) {
                        link.classList.add("active");
                    }

                });

            }

        });

    },
    {
        rootMargin: "-35% 0px -55% 0px"
    }
);

sections.forEach(function(section) {
    navObserver.observe(section);
});



// =========================================
// COUNTER ANIMATION
// =========================================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(
    function(entries, observer) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                const counter = entry.target;
                const target = Number(counter.dataset.target) || 0;

                let current = 0;

                const duration = 1500;
                const increment = target / (duration / 16);

                function updateCounter() {

                    current += increment;

                    if (current < target) {

                        counter.textContent = Math.ceil(current);
                        requestAnimationFrame(updateCounter);

                    } else {

                        counter.textContent = target;

                    }

                }

                updateCounter();

                observer.unobserve(counter);

            }

        });

    },
    {
        threshold: 0.5
    }
);

counters.forEach(function(counter) {
    counterObserver.observe(counter);
});


// =========================================
// CUSTOM CURSOR GLOW MOVEMENT
// =========================================

const cursorGlow = document.querySelector(".cursor-glow");

if (cursorGlow) {

    window.addEventListener("mousemove", function(event) {

        cursorGlow.style.left = `${event.clientX}px`;
        cursorGlow.style.top = `${event.clientY}px`;

    });

}



// ========================================
// ANIMATED BACKGROUND PARTICLES
// ========================================

const canvas = document.getElementById("particles-canvas");
const ctx = canvas?.getContext("2d");

if (canvas && ctx) {

    let particles = [];
    let animationId;

    // RESIZE CANVAS
    function resizeCanvas() {

        const dpr = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createParticles();

    }


    // CREATE PARTICLES
    function createParticles() {

        const particleCount = Math.min(
            Math.floor(window.innerWidth / 7),
            160
        );

        particles = [];

        for (let i = 0; i < particleCount; i++) {

            particles.push({

                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,

                size: Math.random() * 1.8 + 1.5,

                speedX: (Math.random() - 0.5) * 0.6,
                speedY: (Math.random() - 0.5) * 0.6,

                opacity: Math.random() * 0.3 + 0.7

            });

        }

    }


    // ANIMATE PARTICLES
    function animateParticles() {

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

        particles.forEach(particle => {

            // MOVEMENT
            particle.x += particle.speedX;
            particle.y += particle.speedY;

            // SCREEN BOUNDARY
            if (particle.x < 0) {
                particle.x = window.innerWidth;
            }

            if (particle.x > window.innerWidth) {
                particle.x = 0;
            }

            if (particle.y < 0) {
                particle.y = window.innerHeight;
            }

            if (particle.y > window.innerHeight) {
                particle.y = 0;
            }

            // DRAW PARTICLE
            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            // NEON GLOW
            ctx.shadowBlur = 18;
            ctx.shadowColor = "#00ff88";

            ctx.fillStyle =
                `rgba(0, 255, 136, ${particle.opacity})`;

            ctx.fill();

            // BRIGHT CORE
            ctx.shadowBlur = 0;

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.size * 0.45,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = "#caffdf";
            ctx.fill();

        });

        // CONTINUOUS ANIMATION
        animationId = requestAnimationFrame(animateParticles);

    }


    // INITIALIZE
    resizeCanvas();
    animateParticles();

    window.addEventListener("resize", resizeCanvas);


    // PAUSE WHEN TAB IS HIDDEN
    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {

            cancelAnimationFrame(animationId);

        } else {

            cancelAnimationFrame(animationId);
            animateParticles();

        }

    });

}


// =========================================
// 3D TILT PROJECT CARDS
// =========================================

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(function(card) {

    card.addEventListener("mousemove", function(event) {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;

        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-5px)
        `;

    });

    card.addEventListener("mouseleave", function() {

        card.style.transform = "";

    });

});


// =========================================
// PROJECT CARD MOUSE GLOW
// =========================================

projectCards.forEach(function(card) {

    card.addEventListener("mousemove", function(event) {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

    });

    card.addEventListener("mouseleave", function() {

        card.style.setProperty("--mouse-x", "50%");
        card.style.setProperty("--mouse-y", "50%");

    });

});


// =========================================
// PERFORMANCE OPTIMIZATION
// =========================================

// Kurangi animasi ketika tab tidak aktif

document.addEventListener("visibilitychange", function() {

    if (document.hidden) {
        document.body.classList.add("page-hidden");
    } else {
        document.body.classList.remove("page-hidden");
    }

});
