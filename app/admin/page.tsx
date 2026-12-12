"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
    } else {
      window.location.href = "/admin/dashboard";
    }
  }

  return (
    <main style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      background: "#080d18",
      color: "white",
      fontFamily: "Arial"
    }}>
      <form onSubmit={login} style={{
        width: "340px",
        padding: "35px",
        background: "#151d2d",
        borderRadius: "16px"
      }}>
        <h1>TAXI HALOL</h1>
        <p>Admin panelga kirish</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{width:"100%",padding:"13px",marginBottom:"12px",boxSizing:"border-box"}}
        />

        <input
          type="password"
          placeholder="Parol"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={{width:"100%",padding:"13px",marginBottom:"15px",boxSizing:"border-box"}}
        />

        <button style={{
          width:"100%",
          padding:"14px",
          background:"#16a34a",
          color:"white",
          border:0,
          borderRadius:"8px",
          cursor:"pointer"
        }}>
          Kirish
        </button>

        {error && <p style={{color:"#ff7777"}}>{error}</p>}
      </form>
    </main>
  );
}