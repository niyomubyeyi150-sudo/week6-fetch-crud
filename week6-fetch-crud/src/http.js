const BASE_URL = "https://jsonplaceholder.typicode.com";

// Reusable request helper
export async function request(url, options = {}) {
  // Send the request to the API
  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  // Check if the request was successful
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  // Handle an empty response
  if (response.status === 204) {
    return null;
  }

  // Convert JSON response into JavaScript data
  return response.json();
}
