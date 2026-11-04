import { request } from "./http.js";

export const api = {
  // GET: Get the first 10 posts
  getPosts() {
    return request("/posts?_limit=10");
  },

  // GET: Filter posts by user
  getPostsByUser(userId) {
    const params = new URLSearchParams({
      userId: userId,
    });

    return request(`/posts?${params}`);
  },

  // POST: Create a new post
  createPost(post) {
    return request("/posts", {
      method: "POST",
      body: JSON.stringify(post),
    });
  },

  // PATCH: Update a post title
  updatePost(id, title) {
    return request(`/posts/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ title }),
    });
  },

  // DELETE: Delete a post
  deletePost(id) {
    return request(`/posts/${id}`, {
      method: "DELETE",
    });
  },
};
