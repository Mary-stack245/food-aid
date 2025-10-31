import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { createUser } from "../api/users";

function UsersForm({ onUserCreated }) {
  const { token } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      alert("You are not logged in!");
      return;
    }

    const newUser = { name, email, role, password: "default123" };
    const created = await createUser(newUser, token);

    if (created) {
      alert("User created successfully!");
      setName("");
      setEmail("");
      setRole("");

      // Notify parent to refresh the list
      if (onUserCreated) onUserCreated();
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" required />
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" type="email" required />
      <input value={role} onChange={e => setRole(e.target.value)} placeholder="Role" required />
      <button type="submit">Add User</button>
    </form>
  );
}

export default UsersForm;
