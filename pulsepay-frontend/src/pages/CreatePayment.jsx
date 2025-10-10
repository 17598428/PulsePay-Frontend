import React, { useState } from "react";
import api from "../api/axios";

export default function CreatePayment(){
  const [form, setForm] = useState({ fullName:"", accountNumber:"", amount:"", currency:"USD", provider:"SWIFT", recipientAccount:"", swiftCode:"" });
  const [msg,setMsg] = useState("");

  const handle = async e => {
    e.preventDefault();
    // basic client-side whitelist (same as server)
    if(!/^\d{6,20}$/.test(form.accountNumber)) return setMsg("Invalid account number");
    if(!/^(?=.*[A-Za-z])(?=.*\d).{1,}$/.test(form.swiftCode)) return setMsg("Invalid SWIFT");
    try {
      const res = await api.post("/api/payments/create", form);
      setMsg("Payment created");
      setForm({ fullName:"", accountNumber:"", amount:"", currency:"USD", provider:"SWIFT", recipientAccount:"", swiftCode:"" });
    } catch(e) {
      setMsg(e.response?.data?.message || "Error");
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-xl mb-4">Create Payment</h2>
      <form className="space-y-3" onSubmit={handle}>
        <input className="input w-full" value={form.fullName} onChange={e=>setForm({...form, fullName:e.target.value})} placeholder="Full name" />
        <input className="input w-full" value={form.accountNumber} onChange={e=>setForm({...form, accountNumber:e.target.value})} placeholder="Account number" />
        <input className="input w-full" value={form.amount} onChange={e=>setForm({...form, amount:e.target.value})} placeholder="Amount" />
        <select className="select w-full" value={form.currency} onChange={e=>setForm({...form, currency:e.target.value})}>
          <option>USD</option><option>ZAR</option><option>EUR</option>
        </select>
        <input className="input w-full" value={form.recipientAccount} onChange={e=>setForm({...form, recipientAccount:e.target.value})} placeholder="Recipient account" />
        <input className="input w-full" value={form.swiftCode} onChange={e=>setForm({...form, swiftCode:e.target.value})} placeholder="SWIFT code" />
        <button className="btn btn-primary" type="submit">Pay Now</button>
      </form>
      <p className="mt-3 text-sm">{msg}</p>
    </div>
  );
}
