
/* ==================================
   SKILLTRACK - CERTIFICATES
   AND PROJECTS
================================== */

// Sample certificates
let certificates = [
    {
        id: 1,
        name: "Python Programming",
        issuer: "Spoken Tutorial, IIT Bombay",
        date: "2026-08-15",
        link: ""
    },
    {
        id: 2,
        name: "Introduction to Large Language Models",
        issuer: "IBM SkillsBuild",
        date: "2026-09-10",
        link: ""
    }
];

// Sample projects
let projects = [
    {
        id: 1,
        name: "Student To-Do List",
        description: "A simple application to manage daily tasks.",
        tech: "Python",
        github: ""
    },
    {
        id: 2,
        name: "SkillTrack",
        description: "A student dashboard for managing college activities.",
        tech: "HTML, CSS, JavaScript",
        github: ""
    }
];

// Get certificate form elements
const certificateForm = document.getElementById("certificate-form");
const addCertificateButton = document.getElementById("add-certificate-btn");
const certificateNameInput = document.getElementById("certificate-name");
const certificateIssuerInput = document.getElementById("certificate-issuer");
const certificateDateInput = document.getElementById("certificate-date");
const certificateLinkInput = document.getElementById("certificate-link");
const certificateList = document.getElementById("certificate-list");

// Get project form elements
const projectForm = document.getElementById("project-form");
const addProjectButton = document.getElementById("add-project-btn");
const projectNameInput = document.getElementById("project-name");
const projectDescriptionInput = document.getElementById("project-description");
const projectTechInput = document.getElementById("project-tech");
const projectGithubInput = document.getElementById("project-github");
const projectList = document.getElementById("project-list");

// Show and hide forms
if (addCertificateButton && certificateForm) {
    addCertificateButton.addEventListener("click", () => {
        certificateForm.classList.toggle("hidden");
    });
}

if (addProjectButton && projectForm) {
    addProjectButton.addEventListener("click", () => {
        projectForm.classList.toggle("hidden");
    });
}

// Escape text before inserting user-entered values into HTML
function escapePortfolioText(value) {
    const element = document.createElement("span");
    element.textContent = value ?? "";
    return element.innerHTML;
}

// Render certificates
function renderCertificates() {
    if (!certificateList) return;

    certificateList.innerHTML = "";

    if (certificates.length === 0) {
        certificateList.innerHTML =
            `<p class="empty-state">No certificates added yet.</p>`;
    }

    certificates.forEach((certificate) => {
        const card = document.createElement("div");
        card.className = "certificate-card";

        const safeName = escapePortfolioText(certificate.name);
        const safeIssuer = escapePortfolioText(certificate.issuer);
        const safeDate = escapePortfolioText(certificate.date);

        let linkHTML = "";

        // Only allow web links
        try {
            const url = new URL(certificate.link);

            if (url.protocol === "https:" || url.protocol === "http:") {
                linkHTML = `
                    <a href="${escapePortfolioText(url.href)}"
                       target="_blank"
                       rel="noopener noreferrer">
                        View Certificate
                    </a>
                `;
            }
        } catch (error) {
            // Leave the link out if the URL is invalid or empty
        }

        card.innerHTML = `
            <h3>${safeName}</h3>
            <p>Issued by: ${safeIssuer || "Not specified"}</p>
            <p>Date: ${safeDate || "Not specified"}</p>
            ${linkHTML}
            <button class="btn-danger"
                    data-action="delete-certificate"
                    data-id="${certificate.id}">
                Delete
            </button>
        `;

        certificateList.appendChild(card);
    });

    updateCertificateStats();
}

// Add certificate
if (certificateForm) {
    certificateForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = certificateNameInput.value.trim();
        const issuer = certificateIssuerInput.value.trim();
        const date = certificateDateInput.value;
        const link = certificateLinkInput.value.trim();

        if (!name || !issuer) {
            alert("Please enter the certificate name and issuer.");
            return;
        }

        certificates.push({
            id: Date.now(),
            name,
            issuer,
            date,
            link
        });

        renderCertificates();
        certificateForm.reset();
        certificateForm.classList.add("hidden");
    });
}

// Delete certificate
if (certificateList) {
    certificateList.addEventListener("click", (event) => {
        const button = event.target.closest(
            '[data-action="delete-certificate"]'
        );

        if (!button) return;

        const id = Number(button.dataset.id);

        certificates = certificates.filter(
            (certificate) => certificate.id !== id
        );

        renderCertificates();
    });
}

// Update certificate count
function updateCertificateStats() {
    const certificateStat = document.getElementById("certificates-stat");

    if (certificateStat) {
        certificateStat.textContent = certificates.length;
    }
}

// Render projects
function renderProjects() {
    if (!projectList) return;

    projectList.innerHTML = "";

    if (projects.length === 0) {
        projectList.innerHTML =
            `<p class="empty-state">No projects added yet.</p>`;
    }

    projects.forEach((project) => {
        const card = document.createElement("div");
        card.className = "project-card";

        const safeName = escapePortfolioText(project.name);
        const safeDescription = escapePortfolioText(project.description);
        const safeTech = escapePortfolioText(project.tech);

        let githubHTML = "";

        try {
            const url = new URL(project.github);

            if (url.protocol === "https:" || url.protocol === "http:") {
                githubHTML = `
                    <a href="${escapePortfolioText(url.href)}"
                       target="_blank"
                       rel="noopener noreferrer">
                        View on GitHub
                    </a>
                `;
            }
        } catch (error) {
            // Leave the link out if the URL is invalid or empty
        }

        card.innerHTML = `
            <h3>${safeName}</h3>
            <p>${safeDescription}</p>
            <p><strong>Technologies:</strong> ${safeTech || "Not specified"}</p>
            ${githubHTML}
            <button class="btn-danger"
                    data-action="delete-project"
                    data-id="${project.id}">
                Delete
            </button>
        `;

        projectList.appendChild(card);
    });
}

// Add project
if (projectForm) {
    projectForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = projectNameInput.value.trim();
        const description = projectDescriptionInput.value.trim();
        const tech = projectTechInput.value.trim();
        const github = projectGithubInput.value.trim();

        if (!name) {
            alert("Please enter a project name.");
            return;
        }

        projects.push({
            id: Date.now(),
            name,
            description,
            tech,
            github
        });

        renderProjects();
        projectForm.reset();
        projectForm.classList.add("hidden");
    });
}

// Delete project
if (projectList) {
    projectList.addEventListener("click", (event) => {
        const button = event.target.closest(
            '[data-action="delete-project"]'
        );

        if (!button) return;

        const id = Number(button.dataset.id);

        projects = projects.filter((project) => project.id !== id);

        renderProjects();
    });
}

// Load initial content
renderCertificates();
renderProjects();

