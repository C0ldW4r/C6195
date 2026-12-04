const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

const fallbackProjects = [
  {
    name: "C6195 Showcase",
    description: "A responsive portfolio and project showcase for the C6195 identity.",
    html_url: "./",
    language: "HTML",
  },
  {
    name: "Open Source",
    description: "Explore code, experiments, and contributions on GitHub.",
    html_url: "https://github.com/C0ldW4r",
    language: "Community",
  },
  {
    name: "Next Build",
    description: "The next idea is always in progress. Follow along for updates.",
    html_url: "https://github.com/C0ldW4r?tab=repositories",
    language: "In progress",
  },
];

function projectCard(project, index) {
  const language = project.language || "Project";
  const description = project.description
    ? project.description
    : "An open-source project available to explore on GitHub.";

  return `
    <a class="project-card" href="${project.html_url}" target="_blank" rel="noreferrer" aria-label="View ${project.name}">
      <div class="project-top">
        <span class="project-number">${String(index + 1).padStart(2, "0")}</span>
        <span class="project-arrow" aria-hidden="true">↗</span>
      </div>
      <h3>${project.name}</h3>
      <p>${description}</p>
      <div class="project-meta"><span>${language}</span></div>
    </a>`;
}

async function loadProjects() {
  const grid = document.getElementById("project-grid");

  try {
    const response = await fetch(
      "https://api.github.com/users/C0ldW4r/repos?sort=updated&per_page=6"
    );
    if (!response.ok) throw new Error("GitHub API unavailable");

    const repos = await response.json();
    const projects = repos
      .filter((repo) => !repo.fork)
      .filter((repo) => repo.name !== "C6195.github.io")
      .slice(0, 3);

    if (projects.length) {
      grid.innerHTML = projects.map(projectCard).join("");
    } else {
      grid.innerHTML = fallbackProjects.map(projectCard).join("");
    }
  } catch {
    grid.innerHTML = fallbackProjects.map(projectCard).join("");
  }
}

loadProjects();
