import { getCourses } from "./data.js";

const courses = await getCourses();

console.log(courses);