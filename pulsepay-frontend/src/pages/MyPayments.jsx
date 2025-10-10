import React, { useEffect, useState } from "react";
import api from "../api/axios";

export default function MyPayments(){
  const [payments, setPayments] = useState([]);
  useEffect(()=> {
    api.get("/api/payments/my-payments").then(r=>setPayments(r.data)).catch(()=>{});
  },[]);
  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">My Payments</h2>
      <div className="space-y-3">
        {payments.map(p => (
          <div key={p._id} className="card p-3">
            <div>{p.question || `${p.amount} ${p.currency}`}</div>
            <div className="text-sm text-muted">Status: {p.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
