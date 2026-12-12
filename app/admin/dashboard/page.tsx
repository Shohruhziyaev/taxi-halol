"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);
export default function DashboardPage() {
    const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.replace("/admin");
      } else {
        setChecking(false);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!session) router.replace("/admin");
      }
    );

    return () => listener.subscription.unsubscribe();
  }, [router]);

  if (checking) {
    return <p style={{ color: "white" }}>Tekshirilmoqda...</p>;
  }
    const cards = [
  ["👨‍✈️", "Haydovchilar", "Haydovchilarni boshqarish", "/admin/drivers"],
  ["🚕", "Avtomobillar", "Avtomobillar ro‘yxati", "/admin/cars"],
  ["💳", "Balans va to‘lovlar", "To‘lovlarni nazorat qilish", "/admin/payments"],
  ["📊", "Hisobotlar", "Daromad va statistika", "/admin/reports"],
  ["💬", "Murojaatlar", "Haydovchilar savollari", "/admin/messages"],
  ["⚙️", "Sozlamalar", "Tizim sozlamalari", "/admin/settings"],
  ];

  return (
    <main style={{
      minHeight: "100vh",
      background: "#080d18",
      color: "white",
      padding: "40px",
      fontFamily: "Arial"
    }}>
      <h1 style={{fontSize: 32}}>TAXI HALOL</h1>
      <p style={{color: "#94a3b8"}}>Boshqaruv paneli</p>

      <h2 style={{marginTop: 40}}>Xush kelibsiz, Admin!</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
        gap: 20,
        marginTop: 30
      }}>
        {cards.map((card, i) => (
          <button key={i} onClick={() => router.push(card[3])} style={{
            background: "#151e2e",
            padding: 25,
            borderRadius: 14,
            border: "1px solid #263449"
          }}>
            <div style={{fontSize: 32}}>{card[0]}</div>
            <h3>{card[1]}</h3>
            <p style={{color: "#94a3b8"}}>{card[2]}</p>
          </button>
        ))}
      </div>
    </main>
  );
}
