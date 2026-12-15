
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabase/client";

type Driver = {
  id: number;
  name: string;
  phone: string;
  car_model: string;
};

export default function DriversPage() {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [car_model, setCar] = useState("");

  useEffect(() => {
  async function loadDrivers() {
    const { data, error } = await supabase
      .from("drivers")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.error("Haydovchilarni yuklashda xato:", error);
      return;
    }

    setDrivers(data || []);
  }

  loadDrivers();
}, []);

  async function addDriver(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !phone.trim()) {
      alert("Ism va telefon raqamini kiriting");
      return;
    }

    const { error } = await supabase
  .from("drivers")
  .insert([
    {
      name: name.trim(),
      phone: phone.trim(),
      car_model: car_model.trim(),
    },
  ]);

if (error) {
  alert("Xatolik: " + error.message);
  return;
}

const { data, error: fetchError } = await supabase
  .from("drivers")
  .select("*")
  .order("id", { ascending: false });

if (fetchError) {
  alert("Ro'yxatni yangilashda xatolik: " + fetchError.message);
  return;
}

setDrivers(data || []);
    setName("");
setPhone("");
setCar("");
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#080d18",
      color: "white",
      padding: "40px",
      fontFamily: "Arial"
    }}>
      <h1>Haydovchilar</h1>
      <p style={{ color: "#94a3b8" }}>
        TAXI HALOL haydovchilar boshqaruvi
      </p>

      <form onSubmit={addDriver} style={{
        background: "#151e2e",
        padding: "24px",
        borderRadius: "14px",
        maxWidth: "500px",
        marginTop: "30px"
      }}>
        <h2>Yangi haydovchi qo‘shish</h2>

        <input
          placeholder="Haydovchi ismi"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Telefon raqami"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Avtomobil modeli"
          value={car_model}
          onChange={(e) => setCar(e.target.value)}
          style={inputStyle}
        />

        <button type="submit" style={{
          width: "100%",
          padding: "14px",
          background: "#eab308",
          color: "#080d18",
          border: 0,
          borderRadius: "8px",
          fontWeight: "bold",
          cursor: "pointer"
        }}>
          Haydovchini qo‘shish
        </button>
      </form>

      <h2 style={{ marginTop: "35px" }}>
        Haydovchilar ro‘yxati ({drivers.length})
      </h2>

      {drivers.map((driver, index) => (
        <div key={index} style={{
          background: "#151e2e",
          padding: "18px",
          borderRadius: "10px",
          marginTop: "12px",
          maxWidth: "500px"
        }}>
          <b>{driver.name}</b>
          <p>{driver.phone}</p>
          {driver.car_model || "Avtomobil ko‘rsatilmagan"}
        </div>
      ))}
    </main>
  );
}

const inputStyle = {
  width: "100%",
  padding: "13px",
  marginBottom: "14px",
  borderRadius: "8px",
  border: "1px solid #334155",
  background: "#080d18",
  color: "white",
  boxSizing: "border-box" as const
};
