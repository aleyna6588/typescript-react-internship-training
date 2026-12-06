
import { useState } from "react";
import "./App.css";

interface User {
  id: number;
  name: string;
  role: string;
  email: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      name: "Aleyna",
      role: "Software Intern",
      email: "aleyna@example.com",
    },
    {
      id: 2,
      name: "Alex",
      role: "Developer",
      email: "alex@example.com",
    },
  ]);

  const addUser = (): void => {
    const newUser: User = {
      id: Date.now(),
      name: "New User",
      role: "Intern",
      email: "newuser@example.com",
    };

    setUsers((previousUsers) => [...previousUsers, newUser]);
  };

  const removeUser = (id: number): void => {
    setUsers((previousUsers) =>
      previousUsers.filter((user) => user.id !== id)
    );
  };

  return (
    <main className="container">
      <h1>User Management Dashboard</h1>
      <p>React + TypeScript Practical Project</p>

      <button onClick={addUser}>Add User</button>

      <section className="user-list">
        {users.map((user) => (
          <article className="user-card" key={user.id}>
            <h2>{user.name}</h2>
            <p>{user.role}</p>
            <p>{user.email}</p>
            <button onClick={() => removeUser(user.id)}>
              Remove User
            </button>
          </article>
        ))}
      </section>

      <p>Total Users: {users.length}</p>
    </main>
  );
}

export default App;
