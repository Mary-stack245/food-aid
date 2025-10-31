// Use environment variable for backend API
const BASE_URL = process.env.REACT_APP_API_URL + "/auth";

export const registerUser = async (user) => {
  try {
    const res = await fetch(`${BASE_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
};

export const loginUser = async (credentials) => {
  try {
    const res = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
};
