import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

export default function Register() {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [err,setErr]=useState("");
  const { register } = useAuth();
  const nav = useNavigate();

  const handle = async e => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setErr("Invalid email");
    if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password)) return setErr("Weak password");

    try {
      await register(email,password);
      nav("/");
    } catch (err) {
      setErr(err.response?.data?.message || "Register failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form className="card w-full max-w-md p-6 shadow" onSubmit={handle}>
        <h2 className="text-2xl font-bold mb-4">Register</h2>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="input input-bordered w-full mb-3" />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="input input-bordered w-full mb-3" />
        <p className="text-red-500">{err}</p>
        <button className="btn btn-primary mt-3 w-full" type="submit">Register</button>
      </form>
    </div>
  );
}
