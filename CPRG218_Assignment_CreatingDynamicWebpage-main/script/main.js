/**
 * To complete this Assignment follow below steps
 * 1.) Go to: OMDB website (https://www.omdbapi.com/)
 * 2.) In top navigation menu select "API Key"
 * 3.) Select Free account type and give your email address.
 * 4.) Go to your mail box and find the mail from OMDB.
 * 5.) You will receive the API Key in your mail along with a link to activate your key. Select the link to activate your key
 * 6.) Update the "myApiKey" variable with the API key from your mail. IMPORTANT: Before uploading your code to Github or Brightspace, delete your key from this file.
 * 7.) There are 3 task in this that you have to complete. Discuss with your instructor to understand the task.
 */

const myApiKey = "daa3d42e";

const BASE_URL = "http://www.omdbapi.com";

document.addEventListener('DOMContentLoaded', addEventHandlers);

/**
 * Gets the value entered in the search bar and pass that value to getMovies function.
 */
function searchHandler() {
    const inputTxt = document.getElementById("searchBar").value;
    console.log(`Text Entered: ${inputTxt}`);
    if (inputTxt != "") {
        clearPreviousResult();
        getMovies(inputTxt);
    }
}

/**
 * Add event handler to search icon and search bar.
 */
function addEventHandlers() {
    document.getElementById("searchIconDiv").addEventListener("click", searchHandler);

    document.getElementById("searchBar").addEventListener("keydown", (event) => {
        if (event.key === 'Enter') {
            searchHandler();
        }
    });
}

/**
 * Remove all the elements from "movieCards" section
 */
function clearPreviousResult() {
    const nodes = document.getElementById("movieCards").childNodes;
    console.log(`clearPreviousResult: ${nodes.length}`);
    for (var i = nodes.length; i >= 0; i--) {
        console.log("deleting node")
        nodes[i]?.remove();
    }
}

/**
 * Creates a new HTML element with optional classes and text content.
 */
function createHtmlElement(elementName, classNames = [], contentText = '') {
    console.log(`CreateHtmlElement: ${elementName}`);
    const htmlElment = document.createElement(elementName);
    classNames.forEach(className => htmlElment.classList.add(className));
    if (contentText && !['img', 'input'].includes(elementName)) {
        htmlElment.textContent = contentText;
    }
    return htmlElment;
}

/**
 * Task 1: Create a movie card using the movie object
 */
function createMovieCard(movie) {
    const card = document.createElement("div");
    card.classList.add("movie-card");

    const img = document.createElement("img");
    img.src = movie.Poster !== "N/A" ? movie.Poster : "assets/images/default-poster.png";
    img.alt = `${movie.Title} Poster`;

    const title = document.createElement("h3");
    title.textContent = movie.Title;

    const year = document.createElement("p");
    year.textContent = `Year: ${movie.Year}`;

    const type = document.createElement("p");
    type.textContent = `Type: ${movie.Type}`;

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(year);
    card.appendChild(type);

    document.getElementById("movieCards").appendChild(card);
}

/**
 * Task 2: Create a view for empty result
 */
function createEmptyView() {
    const message = document.createElement("p");
    message.textContent = "No movies found.";
    message.classList.add("noresult");

    document.getElementById("movieCards").appendChild(message);
}

/**
 * Task 3: Handle filteredMovies display logic
 * Assume filteredMovies is an array of movie objects
 */
function displayFilteredMovies(filteredMovies) {
    if (filteredMovies.length > 0) {
        filteredMovies.forEach(movie => createMovieCard(movie));
    } else {
        createEmptyView();
    }
}
function getMovies(title) {
    fetch(`${BASE_URL}/?apikey=${myApiKey}&s=${encodeURIComponent(title)}`)
        .then(response => response.json())
        .then(data => {
            console.log("API response:", data);
            if (data.Response === "True") {
                displayFilteredMovies(data.Search); // show results
            } else {
                displayFilteredMovies([]); // show empty view
            }
        })
        .catch(err => {
            console.error("Fetch error:", err);
            createEmptyView();
        });
}
