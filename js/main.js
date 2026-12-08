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
          <a href="detail.html?id=${encodeURIComponent(tour.id)}">Details</a>
          <button type="button" data-save-id="${tour.id}" aria-pressed="false">
            Save
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

if (tourList) {
  renderTours();
}