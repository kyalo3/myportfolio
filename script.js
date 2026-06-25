const yearElement = document.getElementById("year");
const featuredProjectsContainer = document.getElementById("featured-projects");
const repositoryGrid = document.getElementById("repo-grid");
const repositorySummary = document.getElementById("repo-summary");
const repoSearch = document.getElementById("repo-search");
const filterButtons = document.querySelectorAll(".repo-filter");
const navLinks = document.querySelectorAll('.topbar-links a[href^="#"]');
const sections = document.querySelectorAll("main section[id]:not(#repositories)");

const categoryLabels = {
  impact: "Impact",
  backend: "Backend",
  "open-source": "Open Source",
  foundations: "Foundations",
  debugging: "Debugging",
  profile: "Profile",
};

const categoryNotes = {
  impact: "Project work focused on sustainability, civic tech, and practical product delivery.",
  backend: "Backend services, APIs, and data-driven applications.",
  "open-source": "Open-source practice, contribution work, and developer tooling.",
  foundations: "ALX and curriculum-based foundations across programming, systems, and web development.",
  debugging: "Problem-solving exercises, algorithms, and code repair practice.",
  profile: "Profile configuration and GitHub presentation.",
};

const featuredProjects = [
  {
    name: "430",
    url: "https://github.com/kyalo3/430",
    summary: "Full-stack monorepo with frontend and backend pieces for the 430 project.",
    tech: ["React", "Vite", "Tailwind", "FastAPI", "MongoDB"],
  },
  {
    name: "430_backend",
    url: "https://github.com/kyalo3/430_backend",
    summary: "Standalone FastAPI REST API with auth, validation, and clean data contracts.",
    tech: ["FastAPI", "Pydantic", "JWT"],
  },
  {
    name: "AllInFarm",
    url: "https://github.com/kyalo3/AllInFarm",
    summary: "Community platform for African farmers with a live demo and full-stack delivery.",
    tech: ["React", "Vite", "Tailwind", "Django"],
  },
  {
    name: "django-recall-server",
    url: "https://github.com/kyalo3/django-recall-server",
    summary: "Civic tech API for constituent verification and representative accountability.",
    tech: ["Django REST Framework", "PostgreSQL", "Docker"],
  },
  {
    name: "sample_fast_api",
    url: "https://github.com/kyalo3/sample_fast_api",
    summary: "FastAPI CRUD service with auto-generated docs and validation.",
    tech: ["Python", "FastAPI", "Swagger"],
  },
  {
    name: "food_donation_app",
    url: "https://github.com/kyalo3/food_donation_app",
    summary: "Database architecture for a food donation platform with six core collections.",
    tech: ["HTML", "MongoDB", "Schema Design"],
  },
];

const repositoryGroups = [
  {
    category: "profile",
    items: [
      {
        name: "kyalo3",
        url: "https://github.com/kyalo3/kyalo3",
        summary: "GitHub profile configuration and README showcase.",
        tech: ["Profile README"],
      },
    ],
  },
  {
    category: "impact",
    items: [
      { name: "430", url: "https://github.com/kyalo3/430", tech: ["Full-stack", "React", "FastAPI"] },
      { name: "430_backend", url: "https://github.com/kyalo3/430_backend", tech: ["FastAPI", "JWT"] },
      { name: "429", url: "https://github.com/kyalo3/429", tech: ["React", "FastAPI", "MongoDB"] },
      { name: "sas", url: "https://github.com/kyalo3/sas", tech: ["React", "FastAPI", "MongoDB Atlas"] },
      { name: "sustainashare_backend", url: "https://github.com/kyalo3/sustainashare_backend", tech: ["FastAPI"] },
      { name: "food_donation_app", url: "https://github.com/kyalo3/food_donation_app", tech: ["MongoDB", "Data Model"] },
      { name: "Food-Donation-App", url: "https://github.com/kyalo3/Food-Donation-App", tech: ["Python"] },
      { name: "AllInFarmApp", url: "https://github.com/kyalo3/AllInFarmApp", tech: ["CSS"] },
      { name: "AllInFarm", url: "https://github.com/kyalo3/AllInFarm", tech: ["React", "Django"] },
      { name: "hackathon", url: "https://github.com/kyalo3/hackathon", tech: ["Python", "Django"] },
      { name: "django-recall-server", url: "https://github.com/kyalo3/django-recall-server", tech: ["Django REST Framework", "PostgreSQL"] },
      { name: "sample_fast_api", url: "https://github.com/kyalo3/sample_fast_api", tech: ["Python", "FastAPI"] },
      { name: "AI-for-Devs-2", url: "https://github.com/kyalo3/AI-for-Devs-2", tech: ["TypeScript", "Next.js"] },
    ],
  },
  {
    category: "backend",
    items: [
      { name: "rest-api", url: "https://github.com/kyalo3/rest-api", tech: ["Express", "Joi"] },
      { name: "flask-tutorial", url: "https://github.com/kyalo3/flask-tutorial", tech: ["Python", "Flask"] },
      { name: "elev", url: "https://github.com/kyalo3/elev", tech: ["Python"] },
      { name: "database_assignment", url: "https://github.com/kyalo3/database_assignment", tech: ["MySQL"] },
    ],
  },
  {
    category: "open-source",
    items: [
      { name: "skills-introduction-to-github", url: "https://github.com/kyalo3/skills-introduction-to-github", tech: ["GitHub Skills"] },
      { name: "skills-github-pages", url: "https://github.com/kyalo3/skills-github-pages", tech: ["GitHub Pages"] },
      { name: "skills-communicate-using-markdown", url: "https://github.com/kyalo3/skills-communicate-using-markdown", tech: ["Markdown"] },
      { name: "first-contributions", url: "https://github.com/kyalo3/first-contributions", tech: ["Open Source"] },
      { name: "amplify", url: "https://github.com/kyalo3/amplify", tech: ["JavaScript"] },
      { name: "simple-contribution", url: "https://github.com/kyalo3/simple-contribution", tech: ["CSS"] },
      { name: "open-source-practice", url: "https://github.com/kyalo3/open-source-practice", tech: ["Pull Requests"] },
      { name: "starter-workflows", url: "https://github.com/kyalo3/starter-workflows", tech: ["GitHub Actions"] },
      { name: "gemini-cli", url: "https://github.com/kyalo3/gemini-cli", tech: ["TypeScript", "AI"] },
      { name: "what-happens-when", url: "https://github.com/kyalo3/what-happens-when", tech: ["Browser Lifecycle"] },
      { name: "programming-books", url: "https://github.com/kyalo3/programming-books", tech: ["Learning Library"] },
      { name: "subs", url: "https://github.com/kyalo3/subs", tech: ["Python"] },
    ],
  },
  {
    category: "foundations",
    items: [
      { name: "alx-backend", url: "https://github.com/kyalo3/alx-backend", tech: ["C", "Backend Patterns"] },
      { name: "alx-low_level_programming", url: "https://github.com/kyalo3/alx-low_level_programming", tech: ["C"] },
      { name: "alx-system_engineering-devops", url: "https://github.com/kyalo3/alx-system_engineering-devops", tech: ["Python", "DevOps"] },
      { name: "alx-frontend", url: "https://github.com/kyalo3/alx-frontend", tech: ["Frontend"] },
      { name: "alx-frontend-javascript", url: "https://github.com/kyalo3/alx-frontend-javascript", tech: ["Shell", "JavaScript"] },
      { name: "alx-backend-python", url: "https://github.com/kyalo3/alx-backend-python", tech: ["Python"] },
      { name: "alx-backend-javascript", url: "https://github.com/kyalo3/alx-backend-javascript", tech: ["JavaScript"] },
      { name: "alx-backend-user-data", url: "https://github.com/kyalo3/alx-backend-user-data", tech: ["Python"] },
      { name: "alx-backend-storage", url: "https://github.com/kyalo3/alx-backend-storage", tech: ["Python"] },
      { name: "alx-higher_level_programming", url: "https://github.com/kyalo3/alx-higher_level_programming", tech: ["Python"] },
      { name: "alx-interview", url: "https://github.com/kyalo3/alx-interview", tech: ["Python"] },
      { name: "data_structures_and_algorithm", url: "https://github.com/kyalo3/data_structures_and_algorithm", tech: ["Algorithms"] },
      { name: "AirBnB_clone", url: "https://github.com/kyalo3/AirBnB_clone", tech: ["Python"] },
      { name: "AirBnB_clone_v2", url: "https://github.com/kyalo3/AirBnB_clone_v2", tech: ["HTML"] },
      { name: "AirBnB_clone_v3", url: "https://github.com/kyalo3/AirBnB_clone_v3", tech: ["Python"] },
      { name: "AirBnB_clone_v4", url: "https://github.com/kyalo3/AirBnB_clone_v4", tech: ["Python"] },
      { name: "CubeFlyer", url: "https://github.com/kyalo3/CubeFlyer", tech: ["JavaScript"] },
      { name: "30-Days-Of-JavaScript", url: "https://github.com/kyalo3/30-Days-Of-JavaScript", tech: ["JavaScript"] },
      { name: "javascript", url: "https://github.com/kyalo3/javascript", tech: ["Style Guide"] },
      { name: "awesome-devops", url: "https://github.com/kyalo3/awesome-devops", tech: ["DevOps"] },
      { name: "alx-pre_course", url: "https://github.com/kyalo3/alx-pre_course", tech: ["Shell"] },
      { name: "alx-zero_day", url: "https://github.com/kyalo3/alx-zero_day", tech: ["Shell"] },
      { name: "zero_day", url: "https://github.com/kyalo3/zero_day", tech: ["Shell"] },
    ],
  },
  {
    category: "debugging",
    items: [
      { name: "Fix_My_Code_Challenge", url: "https://github.com/kyalo3/Fix_My_Code_Challenge", tech: ["Multi-language"] },
      { name: "0x00-Fix_My_Code_Challenge", url: "https://github.com/kyalo3/0x00-Fix_My_Code_Challenge", tech: ["C"] },
      { name: "0x01-Fix_My_Code_Challenge", url: "https://github.com/kyalo3/0x01-Fix_My_Code_Challenge", tech: ["JavaScript"] },
      { name: "printf", url: "https://github.com/kyalo3/printf", tech: ["C"] },
      { name: "binary_trees", url: "https://github.com/kyalo3/binary_trees", tech: ["C"] },
      { name: "sorting_algorithms", url: "https://github.com/kyalo3/sorting_algorithms", tech: ["C"] },
      { name: "command_line_for_the_win", url: "https://github.com/kyalo3/command_line_for_the_win", tech: ["Shell"] },
      { name: "tests_sol", url: "https://github.com/kyalo3/tests_sol", tech: ["Practice"] },
      { name: "RSA-Factoring-Challenge", url: "https://github.com/kyalo3/RSA-Factoring-Challenge", tech: ["Python"] },
      { name: "monty", url: "https://github.com/kyalo3/monty", tech: ["C"] },
      { name: "simple.shell", url: "https://github.com/kyalo3/simple.shell", tech: ["Shell"] },
      { name: "simple_shell", url: "https://github.com/kyalo3/simple_shell", tech: ["C"] },
    ],
  },
];

const repositories = repositoryGroups.flatMap((group) =>
  group.items.map((item) => ({ ...item, category: group.category }))
);

const searchState = {
  filter: "all",
  query: "",
};

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 })
  : null;

function observeRevealTargets(root = document) {
  if (!revealObserver) {
    return;
  }

  root.querySelectorAll(".reveal:not([data-observed])").forEach((element) => {
    element.dataset.observed = "true";
    revealObserver.observe(element);
  });
}

function categoryLabel(category) {
  return categoryLabels[category] || category;
}

function repoSummary(repo) {
  return repo.summary || categoryNotes[repo.category] || "Public repository.";
}

function projectCardMarkup(project) {
  const techMarkup = project.tech.map((tech) => `<li>${tech}</li>`).join("");

  return `
    <article class="project-card reveal">
      <span class="project-tag">${categoryLabel(project.category || "impact")}</span>
      <h3>${project.name}</h3>
      <p>${project.summary}</p>
      <ul>${techMarkup}</ul>
    </article>
  `;
}

function repoCardMarkup(repo) {
  const techMarkup = (repo.tech || []).slice(0, 3).map((tech) => `<span>${tech}</span>`).join("");

  return `
    <article class="repo-card reveal" data-category="${repo.category}" data-name="${repo.name.toLowerCase()}" data-tech="${(repo.tech || []).join(" ").toLowerCase()}">
      <div class="repo-card-header">
        <div>
          <span class="project-tag">${categoryLabel(repo.category)}</span>
          <h3>${repo.name}</h3>
        </div>
        <a class="repo-link" href="${repo.url}" target="_blank" rel="noreferrer">GitHub</a>
      </div>
      <p class="repo-note">${repoSummary(repo)}</p>
      <div class="repo-badges">
        <span>${categoryLabel(repo.category)}</span>
        ${techMarkup}
      </div>
    </article>
  `;
}

function renderFeaturedProjects() {
  if (!featuredProjectsContainer) {
    return;
  }

  featuredProjectsContainer.innerHTML = featuredProjects.map(projectCardMarkup).join("");
  observeRevealTargets(featuredProjectsContainer);
}

function renderRepositoryGallery() {
  if (!repositoryGrid) {
    return;
  }

  const query = searchState.query.trim().toLowerCase();
  const filteredRepositories = repositories.filter((repo) => {
    const matchesFilter = searchState.filter === "all" || repo.category === searchState.filter;
    const haystack = `${repo.name} ${repo.category} ${(repo.tech || []).join(" ")}`.toLowerCase();
    const matchesQuery = !query || haystack.includes(query);
    return matchesFilter && matchesQuery;
  });

  if (repositorySummary) {
    repositorySummary.textContent = `${filteredRepositories.length} of ${repositories.length} public repositories shown.`;
  }

  repositoryGrid.innerHTML = filteredRepositories.length > 0
    ? filteredRepositories.map(repoCardMarkup).join("")
    : '<div class="repo-empty">No repositories match the current filter. Try a different search term or category.</div>';

  observeRevealTargets(repositoryGrid);
}

function setActiveFilter(filterName) {
  searchState.filter = filterName;

  filterButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === filterName);
  });

  renderRepositoryGallery();
}

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

renderFeaturedProjects();
renderRepositoryGallery();

if (repoSearch) {
  repoSearch.addEventListener("input", (event) => {
    searchState.query = event.target.value;
    renderRepositoryGallery();
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setActiveFilter(button.dataset.filter || "all"));
});

if (navLinks.length > 0 && sections.length > 0 && "IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("is-active", isCurrent);
      });
    });
  }, {
    rootMargin: "-35% 0px -55% 0px",
    threshold: 0.1,
  });

  sections.forEach((section) => sectionObserver.observe(section));
}