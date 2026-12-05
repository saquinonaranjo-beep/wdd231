import { getCourses } from "./data.js";

const container = document.querySelector("#course-container");
const status = document.querySelector("#course-status");

const courses = await getCourses();

function displayCourses(courses) {
    container.innerHTML = "";

    courses.forEach(course => {
        const card = document.createElement("article");

        card.classList.add("program-card");

        card.innerHTML = `
            <img src="${course.image}"
                 alt="${course.instrument}"
                 loading="lazy">

            <h3>${course.title}</h3>

            <p><strong>Instrument:</strong> ${course.instrument}</p>

            <p><strong>Level:</strong> ${course.level}</p>

            <p>${course.description}</p>
        `;

        container.appendChild(card);
    });
}

if (courses) {
    displayCourses(courses);
    status.textContent = `${courses.length} learning pathways available.`;
} else {
    status.textContent = "Unable to load courses. Please try again later.";
}