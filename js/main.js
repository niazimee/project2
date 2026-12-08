const tourList = document.querySelector("#tour-list");

// Generate one catalogue card for each tour on the homepage.
function renderTours() {
  tourList.innerHTML = tours.map((tour) => `
    <article class="col-12 md:col-6 lg:col-4 mb-4">
      <div class="card h-100">
        <img
          class="card-img-top"
          src="${tour.image}"
          alt="${tour.imageAlt}"
          loading="lazy"
        >
        <div class="card-body">
          <p>${tour.category} · ${tour.duration} · ${tour.difficulty}</p>
          <h3 class="card-title">${tour.title}</h3>
          <p class="card-text">${tour.description}</p>
          <div class="tour-card-actions">
  <button type="button" data-save-id="${tour.id}" aria-pressed="false">
    Save
  </button>
  <a class="tour-details-button" href="detail.html?id=${encodeURIComponent(tour.id)}">
    Details
  </a>
</div>
      </div>
    </article>
  `).join("");
}

const savedTours = new Set();
const savedCount = document.querySelector("#saved-count");

// Toggle one tour's saved state and update its button and the navbar count.
function toggleSavedTour(event) {
  const button = event.target.closest("button[data-save-id]");

  if (!button) {
    return;
  }

  const tourId = button.dataset.saveId;

  if (savedTours.has(tourId)) {
    savedTours.delete(tourId);
  } else {
    savedTours.add(tourId);
  }

  const isSaved = savedTours.has(tourId);
  button.textContent = isSaved ? "Saved" : "Save";
  button.setAttribute("aria-pressed", String(isSaved));
  savedCount.textContent = `Saved: ${savedTours.size}`;
}

if (tourList) {
  renderTours();
  tourList.addEventListener("click", toggleSavedTour);
}

const themeToggle = document.querySelector("#theme-toggle");

function toggleTheme() {
  const root = document.documentElement;
  const isDark = root.dataset.bsTheme !== "dark";

  root.dataset.bsTheme = isDark ? "dark" : "light";
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

if (themeToggle) {
  themeToggle.addEventListener("click", toggleTheme);
}