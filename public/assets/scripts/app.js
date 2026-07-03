const API_KEY = "d1a30552f489eb9dd04668d0bf59ce3f";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w300";

async function fetchMovies(query = "") {
  showMessage("Carregando...");
  try {
    const url = query
      ? `${BASE_URL}/search/movie?api_key=${API_KEY}&language=pt-BR&query=${encodeURIComponent(query)}`
      : `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=pt-BR`;

    const response = await fetch(url);
    const data = await response.json();
    renderMovies(data.results);
  } catch (err) {
    showMessage("Erro ao buscar filmes.");
    console.error(err);
  }
}

function createMovieCard(movie) {
  const card = document.createElement("div");
  card.classList.add("movie-card");

  const poster = movie.poster_path
    ? `${IMG_URL}${movie.poster_path}`
    : "";

  card.innerHTML = `
    <img src="${poster}" alt="${movie.title}">
    <h3>${movie.title}</h3>
    <p>Ano: ${movie.release_date ? movie.release_date.slice(0,4) : "N/A"}</p>
    <p>Nota: ${movie.vote_average}</p>
    <p>${movie.overview ? movie.overview.slice(0, 100) + "..." : ""}</p>
  `;

  return card;
}

function renderMovies(movies) {
  const container = document.getElementById("movie-list");
  container.innerHTML = "";

  if (!movies || movies.length === 0) {
    showMessage("Nenhum filme encontrado.");
    return;
  }

  showMessage("");
  movies.forEach(movie => {
    container.appendChild(createMovieCard(movie));
  });
}

function showMessage(text) {
  document.getElementById("message").textContent = text;
}

function init() {
  fetchMovies();

  document.getElementById("btnSearch").addEventListener("click", () => {
    const query = document.getElementById("search").value;
    fetchMovies(query);
  });
}

init();