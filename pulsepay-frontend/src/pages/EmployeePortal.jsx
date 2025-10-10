import React, { useEffect, useState } from "react";
import api from "../api/axios";

export default function EmployeePortal(){
  const [payments,setPayments]=useState([]);
  useEffect(()=> {
    api.get("/api/payments/all").then(r=>setPayments(r.data)).catch(()=>{});
  },[]);

  const verify = async (id) => {
    await api.put(`/api/payments/verify/${id}`);
    setPayments(payments.map(p=> p._id===id ? {...p, status:"verified"} : p));
  };

  const submitToSwift = async () => {
    await api.post("/api/payments/submit-to-swift");
    setPayments(payments.map(p=> ({...p, status:"sent"})));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Employee Portal</h2>
      <button className="btn btn-primary mb-4" onClick={submitToSwift}>Submit verified to SWIFT</button>
      <div className="space-y-3">
        {payments.map(p => (
          <div key={p._id} className="card p-3">
            <div><strong>{p.fullName}</strong> — {p.amount} {p.currency}</div>
            <div className="text-sm">Account: {p.accountNumber} — SWIFT: {p.swiftCode}</div>
            <div className="mt-2">
              <span className="badge mr-2">{p.status}</span>
              {p.status === "pending" && <button className="btn btn-sm ml-2" onClick={()=>verify(p._id)}>Verify</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
