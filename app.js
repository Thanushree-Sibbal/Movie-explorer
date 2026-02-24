let defaultval = "Avengers";
const API_KEY = "ff0df501";

// Load default movies
window.onload = () => {
    getmovie();
};

document.getElementById("searchbtn").addEventListener("click", findmovie);

// Search function
function findmovie() {
    const input = document.getElementById("searchhere");
    const msg = document.getElementById("msg");

    if (input.value.trim() === "") {
        msg.innerText = "Please enter a movie name";
        return;
    }

    defaultval = input.value.trim();
    msg.innerText = "Loading...";
    getmovie();
}

// Fetch movies list
async function getmovie() {
    const res = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(defaultval)}&apikey=${API_KEY}`
    );
    const movies = await res.json();

    const container = document.getElementById("moviedetails");
    const msg = document.getElementById("msg");
    container.innerHTML = "";

    if (movies.Response === "False") {
        msg.innerText = movies.Error;
        return;
    }

    msg.innerText = "";

    movies.Search.forEach(movie => {
        container.innerHTML += `
            <div class="moviecard" onclick="openModal('${movie.imdbID}')">
                <img src="${
                    movie.Poster !== "N/A"
                        ? movie.Poster
                        : "https://via.placeholder.com/300x450?text=No+Image"
                }" class="poster">
                <div class="overlay">
                    <h3>${movie.Title}</h3>
                    <p>${movie.Year}</p>
                </div>
            </div>
        `;
    });
}

// Modal logic (always shows details on click)
async function openModal(imdbID) {
    const modal = document.getElementById("movieModal");
    modal.style.display = "flex";

    const res = await fetch(
        `https://www.omdbapi.com/?i=${imdbID}&apikey=${API_KEY}`
    );
    const movie = await res.json();

    document.getElementById("modalPoster").src =
        movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450?text=No+Image";

    document.getElementById("modalTitle").innerText = movie.Title;
    document.getElementById("modalMeta").innerText =
        `${movie.Year} • ${movie.Runtime} • ${movie.Rated}`;
    document.getElementById("modalPlot").innerText = movie.Plot;
    document.getElementById("modalCast").innerText = movie.Actors;
    document.getElementById("modalGenre").innerText = movie.Genre;
    document.getElementById("modalRating").innerText = movie.imdbRating;
}

// Close modal
document.getElementById("closeModal").onclick = () =>
    document.getElementById("movieModal").style.display = "none";

window.onclick = (e) => {
    if (e.target.id === "movieModal")
        document.getElementById("movieModal").style.display = "none";
};