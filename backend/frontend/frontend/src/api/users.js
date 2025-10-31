// Use environment variable for backend API
const BASE_URL = process.env.REACT_APP_API_URL + "/users";

// Get all users (admin only)
export const getUsers = async (token) => {
  try {
    const res = await fetch(BASE_URL, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
    return [];
  }
};

// Create a user (any logged-in user)
export const createUser = async (user, token) => {
  try {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(user),
    });
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
};
