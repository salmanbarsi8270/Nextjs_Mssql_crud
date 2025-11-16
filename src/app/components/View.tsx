"use client";

import React, { useEffect, useState } from "react";
import Message from "./Message";

interface User { id: number; name: string; email: string;}

const View = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editForm, setEditForm] = useState({ name: "", email: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [search, setSearch] = useState("");

  async function loadUsers() {
    try {
      setIsLoading(true);
      const res = await fetch("/api/users");
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
      showMessage("error", "Failed to load users");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDelete(userId: number) {
    if (!confirm("Are you sure you want to delete this user?")) return;

    try {
      const res = await fetch(`/api/users/${userId}`, { method: "DELETE",});

      const data = await res.json();

      if (res.ok) {
        setUsers(users.filter(user => user.id !== userId));
        showMessage("success", "User deleted successfully");
      } else {
        showMessage("error", data.error || "Failed to delete user");
      }
    } catch (error) {
      console.error("Error deleting user:", error);
      showMessage("error", "Network error while deleting user");
    }
  }

  function handleEdit(user: User) {
    setEditingUser(user);
    setEditForm({ name: user.name, email: user.email });
  }

  function cancelEdit() {
    setEditingUser(null);
    setEditForm({ name: "", email: "" });
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!editingUser) return;

    try {
      const res = await fetch(`/api/users/${editingUser.id}`, { method: "PUT", headers: { "Content-Type": "application/json", }, body: JSON.stringify(editForm),});

      const data = await res.json();

      if (res.ok) {
        setUsers(users.map(user => user.id === editingUser.id ? data.user : user));
        setEditingUser(null);
        setEditForm({ name: "", email: "" });
        showMessage("success", "User updated successfully");
      } else {
        showMessage("error", data.error || "Failed to update user");
      }
    } catch (error) {
      console.error("Error updating user:", error);
      showMessage("error", "Network error while updating user");
    }
  }

  function showMessage(type: string, text: string) {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 3000);
  }

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div>
      {/* Main Container */}
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8  max-w-md shadow-2xl w-[100vh] h-[60%]">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">View All Users</h2>
          <p className="text-slate-300 text-sm">Update and delete users in the database</p>
        </div>

        <Message message={message}  editingUser={editingUser} handleUpdate={handleUpdate} editForm={editForm} setEditForm={setEditForm} cancelEdit={cancelEdit} 
        handleEdit={handleEdit} isLoading={isLoading} users={users} handleDelete={handleDelete} loadUsers={loadUsers} search={search} setSearch={setSearch} />
        
      </div>
    </div>
  );
};

export default View;