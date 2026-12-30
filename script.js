/* =========================================================
   ARPIT DAS — PORTFOLIO JAVASCRIPT
   ========================================================= */

/* 1. SKILLS DATA */
const skills = [
    { icon: "☕", name: "Java", description: "Primary programming language" },
    { icon: "📱", name: "Android", description: "Java + Android Studio" },
    { icon: "🌐", name: "HTML", description: "Web structure" },
    { icon: "🎨", name: "CSS", description: "Web styling" },
    { icon: "⚡", name: "JavaScript", description: "Interactive websites" },
    { icon: "🐍", name: "Python", description: "Programming & data analytics" },
    { icon: "🗄️", name: "SQL", description: "Databases & queries" }
];

const skillsGrid = document.getElementById("skillsGrid");
skills.forEach(skill => {
    skillsGrid.innerHTML += `
        <div class="skill-card reveal">
            <div class="skill-icon">${skill.icon}</div>
            <h3>${skill.name}</h3>
            <p>${skill.description}</p>
        </div>
    `;
});

/* 2. PROJECT DATA */
const projects = [
    {
        title: "SpendWise",
        category: ["android", "java"],
        description:
            "An Android expense-tracking application built with Java to help users log, organize, and monitor their daily spending.",
        tags: ["Java", "Android Studio", "Mobile App"],
        link: "https://github.com/arpitdas204-lab/SpendWise",
        linkText: "View on GitHub ↗"
    },
    {
        title: "FocusTask",
        category: ["android", "java"],
        description:
            "A productivity-focused Android application built while mastering practical mobile app development and clean UI workflows.",
        tags: ["Java", "Android", "UI"],
        link: "https://github.com/arpitdas204-lab/FocusTask",
        linkText: "View on GitHub ↗"
    },
    {
        title: "Smart Agriculture Dashboard",
        category: ["web"],
        description:
            "A real-time web monitoring dashboard using Firebase Realtime Database and Chart.js to visualize soil moisture, temperature, humidity, and light data with irrigation alerts.",
        tags: ["JavaScript", "Firebase", "Chart.js"],
        link: "#contact",
        linkText: "Ask me about it ↗"
    },
    {
        title: "Personal Portfolio",
        category: ["web"],
        description:
            "A responsive glassmorphism portfolio website built with HTML, CSS, and JavaScript featuring theme switching, project filtering, and ambient animations.",
        tags: ["HTML", "CSS", "JavaScript"],
        link: "https://github.com/arpitdas204-lab",
        linkText: "Explore GitHub ↗"
    }
];

/* 3. DISPLAY PROJECTS */
const projectsGrid = document.getElementById("projectsGrid");

function displayProjects(filter = "all") {
    projectsGrid.innerHTML = "";

    const filteredProjects = filter === "all"
        ? projects
        : projects.filter(project => project.category.includes(filter));

    filteredProjects.forEach((project, index) => {
        const isExternal = project.link.startsWith("http");
        const targetAttr = isExternal ? `target="_blank" rel="noopener noreferrer"` : "";

        projectsGrid.innerHTML += `
            <article class="project-card">
                <div class="project-number">
                    ${String(index + 1).padStart(2, "0")}
                </div>

                <h3>${project.title}</h3>
                <p>${project.description}</p>

                <div class="tags">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
                </div>

                <a href="${project.link}" ${targetAttr} class="project-link">
                    ${project.linkText}
                </a>
            </article>
        `;
    });
}

displayProjects();

/* 4. PROJECT FILTER */
const filterButtons = document.querySelectorAll(".filter-btn");
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        displayProjects(button.dataset.filter);
    });
});

/* 5. TYPING ANIMATION */
const phrases = [
    "digital experiences.",
    "Android apps.",
    "web projects.",
    "creative ideas."
];

const typingText = document.getElementById("typingText");
let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;

function typingAnimation() {
    const currentPhrase = phrases[phraseIndex];

    if (!deleting) {
        characterIndex++;
        typingText.textContent = currentPhrase.substring(0, characterIndex);

        if (characterIndex === currentPhrase.length) {
            deleting = true;
            setTimeout(typingAnimation, 1200);
            return;
        }
    } else {
        characterIndex--;
        typingText.textContent = currentPhrase.substring(0, characterIndex);

        if (characterIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
        }
    }

    setTimeout(typingAnimation, deleting ? 45 : 80);
}

typingAnimation();

/* 6. SCROLL REVEAL */
const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    },
    { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

/* 7. ACTIVE NAVIGATION */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 200) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});

/* 8. DARK / LIGHT MODE */
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    themeToggle.textContent = isLight ? "☾" : "☀";
    localStorage.setItem("theme", isLight ? "light" : "dark");
});

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    themeToggle.textContent = "☾";
}

/* 9. MOBILE MENU */
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
});

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
    });
});

/* 10. CONTACT FORM */
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    formMessage.textContent = `Thanks, ${name}! Your message form is working.`;
    contactForm.reset();
});

/* 11. CURRENT YEAR */
document.getElementById("year").textContent = new Date().getFullYear();

/* 12. MOUSE GLOW EFFECT */
document.addEventListener("mousemove", event => {
    const x = event.clientX - 160;
    const y = event.clientY - 160;
    document.documentElement.style.setProperty("--mouse-x", `${x}px`);
    document.documentElement.style.setProperty("--mouse-y", `${y}px`);
});