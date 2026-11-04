import "./style.css";
import { api } from "./api.js";

// Get the first 10 posts
const posts = await api.getPosts();

// Display the result
console.log(posts);