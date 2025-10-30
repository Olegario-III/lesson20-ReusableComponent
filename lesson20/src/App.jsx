import { useState, useEffect } from "react";
import UserCard from "./components/UserCard";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved users
  useEffect(() => {
    const savedUsers = localStorage.getItem("users");
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    }
    setIsLoaded(true);
  }, []);

  // Save users
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("users", JSON.stringify(users));
    }
  }, [users, isLoaded]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name.trim() === "" || form.email.trim() === "") return;
    const newUser = { id: Date.now(), name: form.name, email: form.email };
    setUsers([...users, newUser]);
    setForm({ name: "", email: "" });
  };

  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div className="App">
      <h1>Lesson 20: Component Reuse</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Enter email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <button type="submit">Add User</button>
      </form>

      {users.length === 0 ? (
        <p>No users yet 😴</p>
      ) : (
        <div className="user-list">
          {users.map((u) => (
            <UserCard key={u.id} user={u} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
