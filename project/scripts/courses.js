import { getCourses } from "./data.js";

const container = document.querySelector("#course-container");
const status = document.querySelector("#course-status");
const dialog = document.querySelector("#course-dialog");
const dialogContent = document.querySelector("#dialog-content");
const closeDialog = document.querySelector("#close-dialog");

let favorites = [];

try {
    favorites = JSON.parse(localStorage.getItem("cca-favorites")) || [];
} catch (error) {
    console.error("Error reading favorites:", error);
}

const courses = await getCourses();

function displayCourses(courses) {
    container.innerHTML = "";

    courses.forEach(course => {
        const card = document.createElement("article");

        card.classList.add("program-card");

        const isFavorite = favorites.includes(course.id);

        card.innerHTML = `
            <img src="${course.image}"
                 alt="${course.instrument}"
                 loading="lazy">

            <h3>${course.title}</h3>

            <p><strong>Instrument:</strong> ${course.instrument}</p>

            <p><strong>Level:</strong> ${course.level}</p>

            <p>${course.description}</p>

            <div class="course-actions">
                <button class="btn details-button">
                    View Details
                </button>

                <button class="favorite-button"
                        aria-pressed="${isFavorite}">
                    ${isFavorite ? "★ Saved" : "☆ Save Course"}
                </button>
            </div>
        `;

        const detailsButton = card.querySelector(".details-button");
        const favoriteButton = card.querySelector(".favorite-button");

        detailsButton.addEventListener("click", () => {
            showCourseDetails(course);
        });

        favoriteButton.addEventListener("click", () => {
            toggleFavorite(course.id, favoriteButton);
        });

        container.appendChild(card);
    });
}

function showCourseDetails(course) {
    dialogContent.innerHTML = `
        <h2 id="dialog-title">${course.title}</h2>

        <img src="${course.image}"
             alt="${course.instrument}">

        <p><strong>Instrument:</strong> ${course.instrument}</p>

        <p><strong>Level:</strong> ${course.level}</p>

        <p>${course.description}</p>

        <p>Explore this suggested learning pathway and
            discover opportunities to develop your musical skills.</p>

        <a href="contact.html" class="btn">
            Request a Free Class
        </a>
    `;

    dialog.showModal();
}

closeDialog.addEventListener("click", () => {
    dialog.close();
});

function toggleFavorite(id, button) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(favorite => favorite !== id);
    } else {
        favorites.push(id);
    }

    try {
        localStorage.setItem(
            "cca-favorites",
            JSON.stringify(favorites)
        );
    } catch (error) {
        console.error("Error saving favorites:", error);
        status.textContent = "Favorites could not be saved permanently.";
    }

    const isFavorite = favorites.includes(id);

    button.textContent = isFavorite ? "★ Saved" : "☆ Save Course";

    button.setAttribute("aria-pressed", isFavorite);
}

if (courses) {
    displayCourses(courses);

    status.textContent =
        `${courses.length} learning pathways available.`;
} else {
    status.textContent =
        "Unable to load courses. Please try again later.";
}