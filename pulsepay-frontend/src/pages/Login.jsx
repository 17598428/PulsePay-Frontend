import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

export default function Login(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [err,setErr]=useState("");
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();

  const handle = async (e) => {
    e.preventDefault();
    try {
      await login(email,password);
      const from = loc.state?.from?.pathname || "/";
      nav(from, { replace: true });
    } catch (err) {
      setErr(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form className="card w-full max-w-md p-6" onSubmit={handle}>
        <h2 className="text-2xl mb-4">Login</h2>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="input input-bordered w-full mb-3" />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="input input-bordered w-full mb-3" />
        <p className="text-red-500">{err}</p>
        <button className="btn btn-primary w-full">Login</button>
      </form>
    </div>
  );
}
