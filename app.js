const titles = [
  { title: "Neon Horizon", type: "Movie", year: 2026, rating: 8.8, description: "A pilot crosses a glowing frontier to find a lost signal.", colors: ["#fb7185", "#312e81"] },
  { title: "Paper Cities", type: "Series", year: 2025, rating: 8.4, description: "Architects uncover secrets hidden beneath a changing city.", colors: ["#38bdf8", "#1e3a8a"] },
  { title: "The Quiet Orbit", type: "Movie", year: 2024, rating: 9.1, description: "An isolated observer makes a discovery beyond the moon.", colors: ["#c084fc", "#312e81"] },
  { title: "Beyond the Valley", type: "Series", year: 2026, rating: 8.7, description: "Two siblings follow a map into a world of impossible weather.", colors: ["#34d399", "#164e63"] },
  { title: "Red Current", type: "Movie", year: 2025, rating: 7.9, description: "A documentary crew follows a river through the storm season.", colors: ["#fb923c", "#7f1d1d"] },
  { title: "Parallel Days", type: "Series", year: 2024, rating: 8.2, description: "Every sunrise opens a different doorway in a small town.", colors: ["#60a5fa", "#581c87"] },
  { title: "After the Summit", type: "Movie", year: 2026, rating: 8.5, description: "A rescue team races to send one final message.", colors: ["#facc15", "#7c2d12"] },
  { title: "Future Tides", type: "Series", year: 2025, rating: 8.9, description: "Ocean engineers protect a floating community.", colors: ["#22d3ee", "#0f766e"] }
];

const grid = document.querySelector("#title-grid");
const template = document.querySelector("#title-template");
const searchInput = document.querySelector("#search-input");
let activeFilter = "All";

function renderTitles() {
  const query = searchInput.value.trim().toLowerCase();
  const matches = titles.filter((item) => {
    const matchesFilter = activeFilter === "All" || item.type === activeFilter;
    return matchesFilter && item.title.toLowerCase().includes(query);
  });

  grid.replaceChildren();

  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No titles found.";
    grid.append(empty);
    return;
  }

  for (const item of matches) {
    const card = template.content.cloneNode(true);
    const poster = card.querySelector(".poster");
    poster.style.setProperty("--poster-a", item.colors[0]);
    poster.style.setProperty("--poster-b", item.colors[1]);
    card.querySelector(".rating").textContent = `★ ${item.rating}`;
    card.querySelector(".card-meta").textContent = `${item.type} · ${item.year}`;
    card.querySelector("h3").textContent = item.title;
    card.querySelector(".card-description").textContent = item.description;
    grid.append(card);
  }
}

document.querySelectorAll(".nav-link").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderTitles();
  });
});

searchInput.addEventListener("input", renderTitles);

document.querySelector("#browse-button").addEventListener("click", () => {
  document.querySelector("#catalog").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#theme-button").addEventListener("click", () => {
  document.body.classList.toggle("light");
});

renderTitles();
