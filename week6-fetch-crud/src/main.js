import "./style.css";
import { api } from "./api.js";

// 1. Store the posts returned by the API.
let posts = [];

// 2. Select HTML elements.
const postsList = document.getElementById("posts-list");
const postsStatus = document.getElementById("posts-status");
const userFilter = document.getElementById("user-filter");
const createPostForm = document.getElementById("create-post-form");
const postTitleInput = document.getElementById("post-title");
const postBodyInput = document.getElementById("post-body");

// 3. Display posts on the webpage.
function renderPosts() {
  // Clear previous posts before displaying new ones.
  postsList.innerHTML = "";

  // Go through each post and create a card.
  posts.forEach((post) => {
   const card = document.createElement("article");

   card.className =
     "bg-white p-6 rounded-2xl border border-[#EAE7F2] shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300";

   card.innerHTML = `
  <div class="flex items-center justify-between mb-5">
    <span class="text-xs font-bold text-[#6255A5] bg-[#EEEAFE] px-3 py-1.5 rounded-full">
      POST #${post.id}
    </span>

    <span class="text-xs text-[#77738E]">
      User ${post.userId}
    </span>
  </div>

  <h2 class="text-lg font-bold text-[#252344] mb-3 capitalize line-clamp-2">
    ${post.title}
  </h2>

  <p class="text-sm text-[#77738E] leading-7 line-clamp-4">
    ${post.body}
  </p>
`;
    // Add the card to the posts container.
    postsList.appendChild(card);
  });
}

// 4. Fetch posts from the API.
async function loadPosts(userId = "all") {
  try {
    // Show loading message.
    postsStatus.textContent = "Loading posts...";

    // Clear previous posts while loading.
    postsList.innerHTML = "";

    // Fetch all posts or filter by the selected user.
    if (userId === "all") {
      posts = await api.getPosts();
    } else {
      posts = await api.getPostsByUser(userId);
    }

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
    // Display error message.
    postsStatus.textContent = "Failed to load posts. Please try again.";

    console.error("Error loading posts:", error);
  }
}

// 5. Listen for changes in the user dropdown.
userFilter.addEventListener("change", (event) => {
  // Get the selected user ID.
  const selectedUser = event.target.value;

  // Load posts belonging to the selected user.
  loadPosts(selectedUser);
});

// 6. Load the first 10 posts when the page opens.
loadPosts();

// CREATE: Add a new post.
createPostForm.addEventListener("submit", async (event) => {
  // Stop the browser from refreshing the page.
  event.preventDefault();

  try {
    // Get the title and body entered by the user.
    const title = postTitleInput.value.trim();
    const body = postBodyInput.value.trim();

    // Check that the fields are not empty.
    if (!title || !body) {
      postsStatus.textContent = "Please fill in all fields.";
      return;
    }

    // Prepare the new post data.
    const newPost = {
      title: title,
      body: body,
      userId:
        userFilter.value === "all" ? 1 : Number(userFilter.value),
    };

    // Show a loading message.
    postsStatus.textContent = "Creating post...";

    // Send the POST request and receive the created post.
    const createdPost = await api.createPost(newPost);
    posts.unshift(createdPost);

    renderPosts();
    createPostForm.reset();
    postsStatus.textContent = "Post created successfully!";

  } catch (error) {
    postsStatus.textContent = "Failed to create post.";

    console.error("Error creating post:", error);
  }
});
