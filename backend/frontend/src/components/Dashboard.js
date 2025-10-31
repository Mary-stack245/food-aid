import { useContext, useEffect, useState, useCallback } from "react";
import { AuthContext } from "../context/AuthContext";
import { getUsers, createUser } from "../api/users";

function Dashboard() {
  const { user, token, logout } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // ✅ Fetch users when admin logs in
  const fetchUsers = useCallback(async () => {
    if (!token) return;
    try {
      const data = await getUsers(token);
      setUsers(data || []);
    } catch (err) {
      console.error("Failed to load users:", err);
      setMessage("Error fetching users.");
    }
  }, [token]);

  useEffect(() => {
    if (token && user?.role === "admin") {
      fetchUsers();
    }
  }, [token, user, fetchUsers]);

  // ✅ Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !role) {
      return setMessage("All fields are required.");
    }
    if (!token) {
      return setMessage("You must be logged in to add users.");
    }

    try {
      setLoading(true);
      const newUser = { name, email, role, password: "default123" };
      const created = await createUser(newUser, token);

      if (created) {
        setMessage("✅ User created successfully!");
        setName("");
        setEmail("");
        setRole("");
        await fetchUsers(); // Refresh the list
      } else {
        setMessage("⚠️ Failed to create user.");
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Error creating user.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <p>Please login to access the dashboard.</p>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Dashboard</h1>
      <p>
        Welcome, <strong>{user.name}</strong> ({user.role})
      </p>

      {user.role === "admin" && (
        <div style={{ marginTop: "30px" }}>
          <h2>Add New User</h2>
          <form
            onSubmit={handleSubmit}
            style={{
              marginBottom: "20px",
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Role (admin, donor, volunteer)"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? "Adding..." : "Add User"}
            </button>
          </form>

          {message && (
            <p
              style={{
                color:
                  message.includes("✅")
                    ? "green"
                    : message.includes("❌")
                    ? "red"
                    : "orange",
              }}
            >
              {message}
            </p>
          )}

          <h2 style={{ marginTop: "20px" }}>All Users</h2>
          {users.length > 0 ? (
            <ul>
              {users.map((u) => (
                <li key={u._id}>
                  {u.name} - {u.email} - {u.role}
                </li>
              ))}
            </ul>
          ) : (
            <p>No users found.</p>
          )}
        </div>
      )}

      <button
        onClick={logout}
        style={{
          marginTop: "30px",
          padding: "8px 15px",
          backgroundColor: "#ff4444",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
