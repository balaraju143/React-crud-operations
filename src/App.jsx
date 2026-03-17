import React, { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";
import "./App.css";

const API_URL = "https://jsonplaceholder.typicode.com/users";

function App() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  // GET
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  // ADD
  const addUser = async (user) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });
    const newUser = await res.json();
    setUsers([...users, newUser]);
  };

  // UPDATE
  const updateUser = async (user) => {
    const res = await fetch(`${API_URL}/${user.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });

    const updatedUser = await res.json();

    setUsers(users.map((u) => (u.id === user.id ? updatedUser : u)));
    setEditUser(null);
  };

  // DELETE
  const deleteUser = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div className="app">
      <h1>CRUD Operations</h1>

      <UserForm
        addUser={addUser}
        updateUser={updateUser}
        editUser={editUser}
      />

      <UserTable
        users={users}
        setEditUser={setEditUser}
        deleteUser={deleteUser}
      />
    </div>
  );
}

export default App;