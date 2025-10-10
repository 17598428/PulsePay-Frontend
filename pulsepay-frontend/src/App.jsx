import './App.css'

import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AuthProvider } from "./context/AuthProvider";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import CreatePayment from "./pages/CreatePayment";
import MyPayments from "./pages/MyPayments";
import EmployeePortal from "./pages/EmployeePortal";

export default function App(){
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="navbar bg-base-100">
          <div className="flex-1"><Link to="/" className="btn btn-ghost normal-case text-xl">PulsePay</Link></div>
          <div className="flex-none">
            <Link to="/create" className="btn btn-ghost">Create</Link>
            <Link to="/my-payments" className="btn btn-ghost">My Payments</Link>
            <Link to="/employee" className="btn btn-ghost">Employee</Link>
            <Link to="/login" className="btn btn-ghost">Login</Link>
          </div>
        </div>

        <Routes>
          <Route path="/" element={<div className="p-6">Welcome to PulsePay</div>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/create" element={<ProtectedRoute><CreatePayment/></ProtectedRoute>} />
          <Route path="/my-payments" element={<ProtectedRoute><MyPayments/></ProtectedRoute>} />
          <Route path="/employee" element={<ProtectedRoute role="manager"><EmployeePortal/></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
