
/* ==================================
   SKILLTRACK - MAIN JAVASCRIPT
================================== */

// Get all navigation buttons and pages
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

// Page title information
const pageDetails = {
    dashboard: {
        title: "Dashboard",
        subtitle: "Welcome back! Here's your learning overview."
    },
    attendance: {
        title: "Attendance",
        subtitle: "Track your attendance across all subjects."
    },
    schedule: {
        title: "Class Schedule",
        subtitle: "Stay updated with your weekly timetable."
    },
    tasks: {
        title: "Assignments & Tasks",
        subtitle: "Manage your assignments and deadlines."
    },
    certificates: {
        title: "Certificates",
        subtitle: "Keep your achievements organized."
    },
    projects: {
        title: "Projects",
        subtitle: "Showcase your work and technical skills."
    }
};

// Switch between pages
function showPage(pageId) {
    const targetPage = document.getElementById(pageId);

    // Do nothing if the requested page doesn't exist
    if (!targetPage || !targetPage.classList.contains("page")) {
        return;
    }

    // Hide all pages
    pages.forEach((page) => {
        page.classList.remove("active");
    });

    // Show selected page
    targetPage.classList.add("active");

    // Update active sidebar link
    navLinks.forEach((link) => {
        const isActive = link.dataset.page === pageId;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    // Update header title and subtitle
    const titleElement = document.getElementById("page-title");
    const subtitleElement = document.getElementById("page-subtitle");
    const details = pageDetails[pageId];

    if (details && titleElement) {
        titleElement.textContent = details.title;
    }

    if (details && subtitleElement) {
        subtitleElement.textContent = details.subtitle;
    }

    // Update browser tab title
    document.title = `${details ? details.title : "Dashboard"} | SkillTrack`;
}

// Handle sidebar clicks
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        const pageId = link.dataset.page;

        if (pageId) {
            showPage(pageId);
        }
    });
});

// Optional: support browser back and forward buttons
window.addEventListener("hashchange", () => {
    const pageId = window.location.hash.slice(1);

    if (pageId) {
        showPage(pageId);
    }
});

// Open a page directly if its hash is in the URL
const initialPage = window.location.hash.slice(1);

if (initialPage && document.getElementById(initialPage)) {
    showPage(initialPage);
}

// Update footer year if a footer year element exists
const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
