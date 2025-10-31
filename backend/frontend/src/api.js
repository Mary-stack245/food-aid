const BASE_URL = 'http://localhost:5000/api/users';

// Fetch all users
export const getUsers = async () => {
  try {
    const res = await fetch(BASE_URL);
    if (!res.ok) {
      console.error('Failed to fetch users');
      return []; // return empty array on error
    }
    const data = await res.json();
    return data || []; // ensure we return an array
  } catch (err) {
    console.error('Error fetching users:', err);
    return []; // return empty array if fetch fails
  }
};

// Create a new user
export const createUser = async (user) => {
  try {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    });

    if (!res.ok) {
      console.error('Failed to create user');
      return null;
    }

    const data = await res.json();
    return data;
  } catch (err) {
    console.error('Error creating user:', err);
    return null;
  }
};
