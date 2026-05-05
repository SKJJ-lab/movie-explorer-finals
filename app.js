window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("splash").style.display = "none";
    fetchMovies();
  }, 2000);
});

const API_KEY = "3516910d1a856c721b5f3b89da6f3c08";
const BASE = "https://api.themoviedb.org/3";

let currentPage = 1;
let currentMin = 0;
let currentMax = 10;
let currentQuery = "";
let selectedYear = "";
let selectedGenre = "";
let currentSort = "popularity.desc";

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const moviesEl = document.getElementById("movies");
const searchEl = document.getElementById("search");

async function fetchMovies() {
  moviesEl.innerHTML = "Loading...";

  try {
    let url;

    if (currentQuery) {
      url = `${BASE}/search/movie?api_key=${API_KEY}&query=${currentQuery}&page=${currentPage}`;
    } else {
      url = `${BASE}/discover/movie?api_key=${API_KEY}&page=${currentPage}&vote_count.gte=100&sort_by=${currentSort}`;

      if (selectedYear) {
        url += `&primary_release_year=${selectedYear}`;
      }

      if (selectedGenre) {
        url += `&with_genres=${selectedGenre}`;
      }
    }

    const res = await fetch(url);
    const data = await res.json();

    const filtered = data.results.filter(movie => {
      return (
        movie.vote_average >= currentMin &&
        movie.vote_average <= currentMax
      );
    });

    displayMovies(filtered);

    const MAX_PAGES = 500;
    setupPagination(Math.min(data.total_pages, MAX_PAGES));
  } catch (err) {
    moviesEl.innerHTML = "Error loading movies";
    console.error(err);
  }
}

const dropdown = document.getElementById("yearDropdown");
const selected = dropdown.querySelector(".dropdown-selected");
const optionsContainer = dropdown.querySelector(".dropdown-options");

const allOption = document.createElement("div");
allOption.textContent = "All Years";
allOption.dataset.value = "";
optionsContainer.appendChild(allOption);

for (let y = 2026; y >= 1980; y--) {
  const opt = document.createElement("div");
  opt.textContent = y;
  opt.dataset.value = y;
  optionsContainer.appendChild(opt);
}

selected.onclick = () => {
  dropdown.classList.toggle("open");
};

optionsContainer.querySelectorAll("div").forEach(opt => {
  opt.onclick = () => {
    selected.textContent = opt.textContent;
    selectedYear = opt.dataset.value;

    dropdown.classList.remove("open");
    currentPage = 1;
    fetchMovies();
  };
});

document.addEventListener("click", (e) => {
  if (!dropdown.contains(e.target)) {
    dropdown.classList.remove("open");
  }
});

document.getElementById("genreFilter").onchange = (e) => {
  selectedGenre = e.target.value;
  currentPage = 1;
  fetchMovies();
};

document.getElementById("sortSelect").onchange = (e) => {
  currentSort = e.target.value;
  fetchMovies();
};

const genreMap = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western"
};

function displayMovies(movies) {
  moviesEl.innerHTML = "";

  if (!movies || movies.length === 0) {
    moviesEl.innerHTML =
      "<p style='text-align:center; margin-top:20px;'>No results found</p>";
    return;
  }

  movies.forEach(movie => {
    const genres =
      movie.genre_ids
        ?.map(id => genreMap[id])
        .filter(Boolean)
        .slice(0, 2)
        .join(", ") || "N/A";

    const year = movie.release_date
      ? movie.release_date.split("-")[0]
      : "N/A";

    const isFav = favorites.some(f => f.id === movie.id);

    const div = document.createElement("div");
    div.classList.add("movie");

    div.innerHTML = `
      <div class="movie-img">
        <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}">
        <span class="fav" onclick="toggleFav(${movie.id})">
          ${isFav ? "❤️" : "🤍"}
        </span>
        <span class="rating">⭐ ${movie.vote_average.toFixed(1)}</span>
      </div>

      <div class="movie-info">
        <h3>${movie.title}</h3>
        <p class="meta">${year} • ${genres}</p>
        <p class="overview">
          ${movie.overview ? movie.overview : "No description available."}
        </p>
        <button onclick="openTrailer(${movie.id})">▶ Watch Trailer</button>
      </div>
    `;

    moviesEl.appendChild(div);
  });
}

function setupPagination(total) {
  const pag = document.getElementById("pagination");
  pag.innerHTML = "";

  const prev = document.createElement("button");
  prev.innerText = "← Prev";
  prev.disabled = currentPage === 1;
  prev.onclick = () => {
    currentPage--;
    fetchMovies();
  };
  pag.appendChild(prev);

  let start = Math.max(1, currentPage - 2);
  let end = Math.min(total, currentPage + 2);

  if (start > 1) {
    addPageButton(1, pag);

    if (start > 2) {
      const dots = document.createElement("span");
      dots.innerText = "...";
      pag.appendChild(dots);
    }
  }

  for (let i = start; i <= end; i++) {
    addPageButton(i, pag);
  }

  if (end < total) {
    if (end < total - 1) {
      const dots = document.createElement("span");
      dots.innerText = "...";
      pag.appendChild(dots);
    }

    addPageButton(total, pag);
  }

  const next = document.createElement("button");
  next.innerText = "Next →";
  next.disabled = currentPage === total;
  next.onclick = () => {
    currentPage++;
    fetchMovies();
  };
  pag.appendChild(next);
}

function addPageButton(page, container) {
  const btn = document.createElement("button");
  btn.innerText = page;

  if (page === currentPage) {
    btn.style.background = "#e50914";
    btn.style.color = "white";
  }

  btn.onclick = () => {
    currentPage = page;
    fetchMovies();
  };

  container.appendChild(btn);
}

searchEl.addEventListener("keyup", e => {
  if (e.key === "Enter") {
    currentQuery = e.target.value;
    currentPage = 1;
    fetchMovies();
  }
});

document.querySelectorAll(".filter-group button").forEach(btn => {
  btn.onclick = () => {
    document.querySelector(".filter-group .active")?.classList.remove("active");
    btn.classList.add("active");

    currentMin = Number(btn.dataset.min);
    currentMax = Number(btn.dataset.max);

    currentPage = 1;
    fetchMovies();
  };
});

function toggleFav(id) {
  const movieCard = document
    .querySelector(`[onclick="toggleFav(${id})"]`)
    .closest(".movie");

  if (favorites.find(f => f.id === id)) {
    favorites = favorites.filter(f => f.id !== id);
  } else {
    favorites.push({
      id,
      title: movieCard.querySelector("h3").innerText,
      rating: movieCard.querySelector(".rating").innerText,
      meta: movieCard.querySelector(".meta").innerText,
      img: movieCard.querySelector("img").src
    });
  }

  localStorage.setItem("favorites", JSON.stringify(favorites));

  updateFavoritesUI();

  const heart = movieCard.querySelector(".fav");
  heart.innerText = favorites.some(f => f.id === id) ? "❤️" : "🤍";
}

function updateFavoritesUI() {
  const list = document.getElementById("favoritesList");
  list.innerHTML = "";

  favorites.forEach(f => {
    const div = document.createElement("div");

    div.innerHTML = `
      <div class="fav-item">
        <img src="${f.img}">
        <div class="fav-info">
          <p>${f.title}</p>
          <small>${f.rating} • ${f.meta}</small>
        </div>
        <button onclick="removeFav(${f.id})">✖</button>
      </div>
    `;

    list.appendChild(div);
  });

  document.getElementById("panelFavCount").innerText = favorites.length;
}

function removeFav(id) {
  favorites = favorites.filter(f => f.id !== id);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  updateFavoritesUI();
  fetchMovies();
}

document.getElementById("clearFav").onclick = () => {
  favorites = [];
  localStorage.setItem("favorites", JSON.stringify(favorites));
  updateFavoritesUI();
  fetchMovies();
};

document.getElementById("favBtn").onclick = () => {
  document.getElementById("favoritesPanel").classList.toggle("hidden");
  updateFavoritesUI();
};

async function openTrailer(id) {
  const res = await fetch(`${BASE}/movie/${id}/videos?api_key=${API_KEY}`);
  const data = await res.json();

  const trailer = data.results.find(v => v.type === "Trailer");

  if (trailer) {
    document.getElementById("modal").classList.remove("hidden");
    document.getElementById("trailer").src =
      `https://www.youtube.com/embed/${trailer.key}`;
  }
}

document.getElementById("closeModal").onclick = () => {
  document.getElementById("modal").classList.add("hidden");
};

window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("closeFav").onclick = () => {
    document.getElementById("favoritesPanel").classList.add("hidden");
  };
});