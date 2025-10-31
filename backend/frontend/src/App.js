// All imports go at the top
import { useEffect, useState, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthContext } from "./context/AuthContext";
import Dashboard from "./components/Dashboard";
import Login from "./components/Login";
import Register from "./components/Register";
import { getUsers, createUser } from './api/users';

function App() {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');

  // Fetch users if admin
  useEffect(() => {
    if (user?.role === "admin") {
      getUsers().then(data => setUsers(data));
    }
  }, [user]);

  // Handle form submit to create new user
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !role) return;

    const newUser = { name, email, role, password: 'default123' };
    const created = await createUser(newUser);

    if (created) {
      setUsers(prev => [...prev, created]);
      setName(''); setEmail(''); setRole('');
    }
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={user ? <Dashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/" />}
        />
        <Route
          path="/register"
          element={!user ? <Register /> : <Navigate to="/" />}
        />
      </Routes>

      {/* Admin form for adding users */}
      {user?.role === "admin" && (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
          <h2>Add User</h2>
          <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
            <input 
              type="text" 
              placeholder="Name" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              required 
            />
            <input 
              type="email" 
              placeholder="Email" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
            />
            <input 
              type="text" 
              placeholder="Role" 
              value={role} 
              onChange={e => setRole(e.target.value)} 
              required 
            />
            <button type="submit">Add User</button>
          </form>

          <ul>
            {Array.isArray(users) && users.map(u => (
              <li key={u._id}>{u.name} - {u.email} - {u.role}</li>
            ))}
          </ul>
        </div>
      )}
    </Router>
  );
}

export default App;

