const params = new URLSearchParams(window.location.search);

document.querySelector("#result-program").textContent =
    params.get("program") || "Not provided";

document.querySelector("#result-level").textContent =
    params.get("level") || "Not provided";

document.querySelector("#result-day").textContent =
    params.get("day") || "Not provided";

document.querySelector("#result-time").textContent =
    params.get("time") || "Not provided";

document.querySelector("#result-goal").textContent =
    params.get("goal") || "Not provided";