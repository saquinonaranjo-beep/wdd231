export async function getCourses() {
    try {
        const response = await fetch("data/courses.json");

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const courses = await response.json();

        return courses;

    } catch (error) {
        console.error("Error loading courses:", error);
        return null;
    }
}