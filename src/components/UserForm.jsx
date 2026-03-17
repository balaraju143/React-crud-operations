import React, { useState, useEffect } from "react";

const UserForm = ({ addUser, updateUser, editUser }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // FIXED useEffect (SAFE)
  useEffect(() => {
    if (editUser) {
      setName(editUser?.name || "");
      setEmail(editUser?.email || "");
    }
  }, [editUser]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email) {
      alert("Please fill all fields");
      return;
    }

    const userData = {
      id: editUser ? editUser.id : Date.now(),
      name,
      email,
    };

    if (editUser) {
      updateUser(userData);
    } else {
      addUser(userData);
    }

    setName("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">
        {editUser ? "Update" : "Add"}
      </button>
    </form>
  );
};

export default UserForm;