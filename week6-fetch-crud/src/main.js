import "./style.css";
import { api } from "./api.js";

// 1. Store the posts returned by the API.
let posts = [];

// 2. Select HTML elements.
const postsList = document.getElementById("posts-list");
const postsStatus = document.getElementById("posts-status");

// 3. Display posts on the webpage.
function renderPosts() {
  postsList.innerHTML = "";

  posts.forEach((post) => {
    const card = document.createElement("article");

    card.className = "bg-white p-5 rounded-lg shadow-sm border border-gray-200";

    card.innerHTML = `
      <h2 class="text-lg font-bold text-gray-800 mb-3">
        ${post.title}
      </h2>

      <p class="text-gray-600 leading-relaxed">
        ${post.body}
      </p>
    `;

    postsList.appendChild(card);
  });
}

// 4. Fetch posts from the API.
async function loadPosts() {
  try {
    postsStatus.textContent = "Loading posts...";

    posts = await api.getPosts();

    // Check if there are no posts.
    if (posts.length === 0) {
      postsStatus.textContent = "No posts found.";
      return;
    }

    // Display the posts.
    renderPosts();

    // Clear the loading message.
    postsStatus.textContent = "";
  } catch (error) {
    postsStatus.textContent = "Failed to load posts. Please try again.";

    console.error("Error loading posts:", error);
  }
}

// 5. Start loading posts.
loadPosts();
