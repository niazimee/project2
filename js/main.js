const tourList = document.querySelector("#tour-list");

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

const detailTitle = document.querySelector("#detail-title");

// Load the tour selected on the homepage, or use the first tour by default.
function showTourDetails() {
  const tourId = new URLSearchParams(window.location.search).get("id");
  const tour = tours.find((item) => item.id === tourId) ?? tours[0];
  const detailImage = document.querySelector("#detail-image");

  detailTitle.textContent = tour.title;
  document.querySelector("#detail-description").textContent = tour.description;
  document.querySelector("#detail-category").textContent = tour.category;
  document.querySelector("#detail-duration").textContent = tour.duration;
  document.querySelector("#detail-difficulty").textContent = tour.difficulty;

  detailImage.src = tour.image;
  detailImage.alt = tour.imageAlt;
  detailImage.hidden = false;
}

if (detailTitle) {
  showTourDetails();
}

const readMoreToggle = document.querySelector("#read-more-toggle");
const overviewMore = document.querySelector("#tour-overview-more");

// Show or hide the extra overview text and update the button label.
function toggleOverview() {
  const showMore = overviewMore.hidden;

  overviewMore.hidden = !showMore;
  readMoreToggle.textContent = showMore ? "Show less" : "Read more";
  readMoreToggle.setAttribute("aria-expanded", String(showMore));
}

if (readMoreToggle && overviewMore) {
  readMoreToggle.addEventListener("click", toggleOverview);
}