'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Menu, Phone, ShieldCheck, Wallet, Zap, X } from 'lucide-react';
import Image from 'next/image';

const phone = '+998 95 808 45 25';


function DriverApplicationForm() {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [car, setCar] = useState("");
  const [year, setYear] = useState("");
  const [color, setColor] = useState("");
const [plate, setPlate] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("Yuborilmoqda...");

    try {
      const response = await fetch("/api/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone: phoneNumber,
          car,
          year,
          color,
          plate,
          message,
        }),
      });

      if (!response.ok) throw new Error("Xatolik");

      setStatus("Arizangiz yuborildi! Tez orada bog‘lanamiz.");
      setName("");
      setPhoneNumber("");
      setCar("");
      setYear("");
      setColor("");
      setPlate("");
      setMessage("");
    } catch {
      setStatus("Yuborishda xatolik. Qayta urinib ko‘ring.");
    }
  }

  return (
    <form
  onSubmit={handleSubmit}
  style={{
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: 16,
    width: "100%",
    maxWidth: 460,
  }}
>
      <input
  className="form-input"
  required
  placeholder="Ism familiya"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>
      <input
  className="form-input"
  required
  type="tel"
  placeholder="Telefon raqam"
  value={phoneNumber}
  onFocus={() => {
    if (!phoneNumber) setPhoneNumber("+998 ");
  }}
  onChange={(e) => {
    const value = e.target.value;
    setPhoneNumber(
      value.startsWith("+998")
        ? value
        : "+998 " + value.replace(/^\+?998\s*/, "")
    );
  }}
/>
      <input
  className="form-input"
  placeholder="Avtomobil modeli"
  value={car}
  onChange={(e) => setCar(e.target.value)}
/>
      <input
  className="form-input"
  placeholder="Ishlab chiqarilgan yili"
  value={year}
  onChange={(e) => setYear(e.target.value)}
/>

<input
  className="form-input"
  placeholder="Rangi"
  value={color}
  onChange={(e) => setColor(e.target.value)}
/>

<input
  className="form-input"
  placeholder="Davlat raqami"
  value={plate}
  onChange={(e) => setPlate(e.target.value)}
/>

<textarea
  className="form-input form-textarea"
  placeholder="Qo‘shimcha izoh"
  value={message}
  onChange={(e) => setMessage(e.target.value)}
/>
      <button className="form-submit" type="submit">
  Ariza yuborish
</button>
      {status && <p>{status}</p>}
    </form>
  );
}


export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [daily, setDaily] = useState(300000);
  const [days, setDays] = useState(26);
  const monthly = useMemo(() => daily * days, [daily, days]);
  const money = (n: number) => new Intl.NumberFormat('uz-UZ').format(n) + " so'm";

  return (
    <main>
      <header className="header"><a className="brand" href="#top" aria-label="TAXI HALOL bosh sahifa">
  <Image
  src="/logo.png"
  alt="TAXI HALOL"
  width={150}
  height={60}
  priority
  className="logo-image"
  style={{ objectFit: "contain" }}
/>
</a>
        <nav className={mobileOpen ? 'nav nav-open' : 'nav'}>
          <a href="#about" onClick={() => setMobileOpen(false)}>Biz haqimizda</a>
          <a href="#benefits" onClick={() => setMobileOpen(false)}>Afzalliklar</a>
          <a href="#calculator" onClick={() => setMobileOpen(false)}>Daromad</a>
          <a href="#join" onClick={() => setMobileOpen(false)}>Haydovchilarga</a>
        </nav>
        <a className="header-phone" href="tel:+998958084525"><Phone size={16}/><span>{phone}</span></a>
        <button className="menu-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menyuni ochish">{mobileOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="hero" id="top">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="eyebrow"><span className="pulse"/> TOSHKENTDA YANGI IMKONIYAT</div>
          <h1>Yo‘lingiz —<br/><em>HALOL</em> daromad sari.</h1>
          <p className="hero-copy">TAXI HALOL taksoparkiga qo‘shiling. Qulay hamkorlik, shaffof shartlar va atigi <strong>1% komissiya.</strong></p>
          <div className="hero-actions"><a className="btn btn-yellow" href="#join">Hamkor bo‘lish <ArrowUpRight size={18}/></a><a className="btn btn-ghost" href="#about">Batafsil ma’lumot</a></div>
          <div className="hero-note"><ShieldCheck size={17}/> Shaffof shartlar. Ishonchli hamkorlik.</div>
        </div>
        <div className="hero-visual" aria-label="TAXI HALOL avtomobili tasviri">
          <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
          <div className="car-card"><div className="car-topline"><span>PREMIUM HAMKORLIK</span><span className="live-dot"/> <span>ONLINE</span></div>
            <div className="car-art"><div className="car-shadow"/><div className="car-roof"/><div className="car-body"><div className="window front"/><div className="window back"/><div className="door-line"/><div className="car-logo">TAXI <b>HALOL</b></div></div><div className="wheel wheel-a"/><div className="wheel wheel-b"/></div>
            <div className="car-bottom"><span>HAMKORLIK KOMISSIYASI</span><strong>1%</strong></div>
          </div>
          <div className="floating-tag"><Zap size={16} fill="currentColor"/> Qulay ulanish</div>
        </div>
        <div className="hero-bottom"><span>01 / 04</span><span className="hero-line"/><span>ISHONCHLI HAMKORLIK</span></div>
      </section>

      <section className="stats" id="about"><div><span className="stat-icon"><Wallet/></span><strong>1%</strong><span>Hamkorlik komissiyasi</span></div><div><span className="stat-icon"><ShieldCheck/></span><strong>100%</strong><span>Shaffof shartlar</span></div><div><span className="stat-icon"><Zap/></span><strong>Tez</strong><span>Ulanish jarayoni</span></div><div className="stats-copy"><span className="eyebrow dark-eyebrow">BIZNING YONDASHUV</span><h2>Haydovchi —<br/>bizning <em>hamkorimiz.</em></h2><p>Biz haydovchilar bilan uzoq muddatli, o‘zaro manfaatli hamkorlikni qadrlaymiz.</p></div></section>

      <section className="benefits section" id="benefits"><div className="section-head"><div><span className="eyebrow dark-eyebrow">NIMA UCHUN TAXI HALOL?</span><h2>Hamkorlikda <em>yangi daraja.</em></h2></div><p>Haydovchining vaqti va mehnatini qadrlaydigan sodda yondashuv.</p></div><div className="benefit-grid"><article className="benefit-card"><span>01</span><ShieldCheck/><h3>Shaffof shartlar</h3><p>Hamkorlik shartlari oldindan tushunarli va ochiq bayon qilinadi.</p></article><article className="benefit-card"><span>02</span><Wallet/><h3>Atigi 1% komissiya</h3><p>Daromadingizning ko‘proq qismi o‘zingizda qolishiga yordam beramiz.</p></article><article className="benefit-card"><span>03</span><Zap/><h3>Qulay ulanish</h3><p>Arizangizni yuboring — jamoamiz siz bilan bog‘lanadi.</p></article></div></section>

      <section className="calculator section" id="calculator"><div className="calc-copy"><span className="eyebrow">DAROMADINGIZNI HISOBLANG</span><h2>Rejangizni<br/><em>hisoblab ko‘ring.</em></h2><p>Kunlik tushum va ish kunlarini kiriting. Bu taxminiy hisob-kitob bo‘lib, haqiqiy daromad xarajatlar va buyurtmalarga bog‘liq.</p></div><div className="calc-panel"><label>Kunlik tushum <b>{money(daily)}</b></label><input type="range" min="100000" max="1000000" step="25000" value={daily} onChange={e=>setDaily(Number(e.target.value))}/><div className="range-labels"><span>100 ming</span><span>1 mln</span></div><label className="days-label">Oyda ishlaydigan kun <b>{days} kun</b></label><input type="range" min="1" max="31" value={days} onChange={e=>setDays(Number(e.target.value))}/><div className="calc-result"><span>Taxminiy oylik tushum</span><strong>{money(monthly)}</strong><div><span>1% komissiya:</span><b>{money(monthly*.01)}</b></div></div></div></section>

      
<section className="location-section" id="location">
  <div className="location-container">
    <div className="location-card">
      <div className="location-info">
        <span className="location-label">BIZNING MANZIL</span>
        <h2>Yunusobod ofis</h2>
        <p>
          TAXI HALOL jamoasi sizni kutmoqda.
          Biz bilan hamkorlikni boshlash uchun ofisimizga tashrif buyuring.
        </p>
        <div className="location-address">
          <span>📍</span>
          <p>
            Toshkent shahri, Yunusobod tumani, 5-mavze, 3.
            </p>
          </div>
<div className="location-contact">
  <div className="location-contact-item">
    <span>🕒</span>
    <p><strong>Ish vaqti:</strong> Har kuni, 24 soat</p>
  </div>

  <div className="location-contact-item">
    <span>📞</span>
    <p>
      <strong>Telefon:</strong>{" "}
      <a href={`tel:${phone.replace(/\s/g, "")}`}>
        {phone}
      </a>
    </p>
  </div>
</div>

        </div>
        <button
  className="location-link"
  type="button"
  onClick={() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        window.open(
          `https://yandex.uz/maps/?rtext=${lat},${lon}~41.363170,69.274869&rtt=auto`,
          "_blank"
        );
      },
      () => {
        alert("Joylashuvni aniqlashga ruxsat bering.");
      },
      { enableHighAccuracy: true }
    );
  }}
>
  Marshrut tuzish →
</button>
      
      <div className="location-map">
        

<iframe
  title="TAXI HALOL Yandex Maps"
  src="https://yandex.uz/map-widget/v1/?ll=69.274869%2C41.363170&z=17&pt=69.274869%2C41.363170%2Cpm2rdm"
  width="100%"
  height="280"
  frameBorder="0"
  allowFullScreen
  loading="lazy"
/>


      </div>
     </div>
    </div>
</section>
<section className="location-section">
  <div className="location-container">
    <div className="location-card">
  <div className="location-info">
    <span className="location-label">BIZNING MANZIL</span>
    <h2>Yashnabod ofis</h2>
    <p>
      TAXI HALOL jamoasi sizni kutmoqda.
      Biz bilan hamkorlikni boshlash uchun ofisimizga tashrif buyuring.
    </p>

    <div className="location-address">
      <span>📍</span>
      <p>Toshkent shahri, Parkent ko‘chasi, 6/7.</p>
    </div>

    <div className="location-contact">
      <div className="location-contact-item">
        <span>🕒</span>
        <p><strong>Ish vaqti:</strong> Har kuni, 08:00 - 22:00</p>
      </div>
      <div className="location-contact-item">
        <span>📞</span>
        <p>
          <strong>Telefon:</strong>{" "}
          <a href="tel:+998948704525">+998 94 870 45 25</a>
        </p>
      </div>
    </div>

    <button
      className="location-link"
      type="button"
      onClick={() => {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            
            window.open(
              `https://yandex.uz/maps/?rtext=${lat},${lon}~41.313477,69.329789&rtt=auto`,
              "_blank"
            );
          },
          () => alert("Joylashuvni aniqlashga ruxsat bering."),
          
          { enableHighAccuracy: true }
        );
      }}
    >
      Marshrut tuzish →
    </button>
  </div>

  <div className="location-map">
    <iframe
      title="TAXI HALOL Parkent Maps"
      src="https://yandex.uz/map-widget/v1/?ll=69.329789%2C41.313477&z=17&pt=69.329789%2C41.313477%2Cpm2rdm"
      width="100%"
      height="280"
      frameBorder="0"
      allowFullScreen
      loading="lazy"
    />
     </div>
     </div>
    </div>
</section>
      <section className="join section" id="join"><div><span className="eyebrow dark-eyebrow">BIRINCHI QADAMNI QO‘YING</span><h2>TAXI HALOL bilan<br/><em>yo‘lingizni boshlang.</em></h2><p>Hamkorlik bo‘yicha ma’lumot olish uchun biz bilan bog‘laning.</p><DriverApplicationForm /></div><div className="join-mark"><span>TH</span><b>TAXI HALOL</b><small>ISHONCHLI HAMKOR</small></div></section>

      <footer className="footer"><a className="brand footer-brand" href="#top"><span className="brand-mark">TH</span><span>TAXI <b>HALOL</b><small>ISHONCHLI HAMKOR</small></span></a><span>© {new Date().getFullYear()} TAXI HALOL. Barcha huquqlar himoyalangan.</span><a href={`tel:${phone.replaceAll(' ','')}`}>{phone}</a></footer>
    </main>


  );
}
