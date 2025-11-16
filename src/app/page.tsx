"use client";

import { useState } from "react";
import { userSchema } from "../lib/validation";
import { BookOpenIcon, UsersIcon } from "@heroicons/react/24/outline";
import Create from "./components/Create";
import View from "./components/View";

export default function UserForm() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isCreate, setIsCreate] = useState(true);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Additional validation
    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
      setError("All fields are required");
      setIsLoading(false);
      return;
    }

    const result: any = userSchema.safeParse(form);
    if (!result.success) {
      setError(JSON.parse(result.error.message)[0].message);
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/users", { method: "POST", headers: { "Content-Type": "application/json",}, body: JSON.stringify(form),});
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong");
      }else {
        setForm({ name: "", email: "", password: "" });
        alert("User created successfully!");
        setIsCreate(false);
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col justify-center items-center p-4">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
            {isCreate ? (
              <BookOpenIcon className="w-6 h-6 text-white" />
            ) : (
              <UsersIcon className="w-6 h-6 text-white" />
            )}
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            {isCreate ? "CRUD Operations" : "User Management"}
          </h1>
        </div>
        <p className="text-slate-300 text-sm">
          {isCreate ? "MSSQL Database Management System" : "Manage your database users"}
        </p>
      </div>

      {/* Toggle Switch */}
      <div className="flex flex-row backdrop-blur-lg border border-white/20 rounded-2xl w-full max-w-md shadow-2xl mb-4 overflow-hidden">
        <button onClick={() => setIsCreate(true)} className={`w-[50%] p-3 transition-all duration-200 cursor-pointer ${isCreate ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-inner" : "bg-white/5 text-slate-300 hover:bg-white/10" }`} >
          <h1 className="text-center font-bold font-mono">Create</h1>
        </button>
        <button onClick={() => setIsCreate(false)} className={`w-[50%] p-3 transition-all duration-200 cursor-pointer ${!isCreate ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-inner" : "bg-white/5 text-slate-300 hover:bg-white/10"}`} >
          <h1 className="text-center font-bold font-mono">View</h1>
        </button>
      </div>

      {/* Content */}
      {isCreate ? (
        <Create  handleSubmit={handleSubmit}  error={error}  form={form}  setForm={setForm}  isLoading={isLoading} />
      ) : (
        <View />
      )}

      {/* Database Status */}
      <div className="mt-6 flex items-center text-slate-400 text-sm">
        <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
        Database connected
      </div>
    </div>
  );
}