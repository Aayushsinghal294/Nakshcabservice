import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

/* assets */
import ind22 from "../assets/ind22.jpg";
import i11 from "../assets/i11.png";
import i22 from "../assets/i22.png";
import i33 from "../assets/i33.png";
import i44 from "../assets/i44.png";
import star from "../assets/star.png";
import swift from "../assets/swift.png";
import ertiga from "../assets/ertiga.png";
import Etios from "../assets/Etios.png";
import innova from "../assets/innova.png";
import tavera from "../assets/tavera.png";
import tempotravel from "../assets/tempotravel.png";
import custo from "../assets/custom11.png";
import crysta from "../assets/crysta.png";
import toofan from "../assets/toofan.png";
import taxibg from '../assets/viiw.png';
import star1 from "../assets/star.png";
import ujjain from "../assets/ujjain.png";
import bhopal from "../assets/bhopal.png";
import maheshwar from "../assets/maheshwar.png";
import mandav from "../assets/mandav.png";
import omkareshwar from "../assets/omkareshwar.png";

const FAQItem = ({ q, a, open, onToggle }) => (
  <div className={`faq-item ${open ? "open" : ""}`}>
    <button className="faq-q" onClick={onToggle} aria-expanded={open}>
      <span>{q}</span>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </button>
    {open && <div className="faq-a">{a}</div>}
  </div>
);

const Home = () => {
  useEffect(() => window.scrollTo(0, 0), []);
  const [faqOpen, setFaqOpen] = useState(null);
  const toggleFaq = (i) => setFaqOpen(prev => (prev === i ? null : i));

  /* enquiry form state */
  const [tripType, setTripType] = useState("round");
  const [name, setName] = useState("");
  const [startCity, setStartCity] = useState("");
  const [destination, setDestination] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [mobile, setMobile] = useState("");
  const enquiryNumber = "918878887711";

   const [pickupMin, setPickupMin] = useState("");
  const [returnMin, setReturnMin] = useState("");
  const pickupRef = useRef(null);
  const returnRef = useRef(null);

  useEffect(() => {
    const today = new Date();
    const iso = today.toISOString().split("T")[0];
    setPickupMin(iso);
    // default return min same as pickup min until pickup chosen
    setReturnMin(iso);
  }, []);

  useEffect(() => {
    // ensure return date cannot be earlier than pickup
    if (pickupDate) {
      setReturnMin(pickupDate);
      if (returnDate && returnDate < pickupDate) setReturnDate(pickupDate);
    } else {
      // fallback to today
      setReturnMin(pickupMin);
    }
  }, [pickupDate, pickupMin, returnDate]);

  /* modal */
  const [showModal, setShowModal] = useState(false);
  const modalRef = useRef(null);
  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);


  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") closeModal(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openPicker = (ref) => {
    if (!ref?.current) return;
    // modern browsers: showPicker(); fallback to focus()
    try {
      if (typeof ref.current.showPicker === "function") ref.current.showPicker();
      else ref.current.focus();
    } catch {
      ref.current.focus();
    }
  };


  const submitEnquiry = (e) => {
    e.preventDefault();
    if (!name.trim() || !startCity.trim() || !destination.trim() || !pickupDate || !mobile.trim()) {
      alert("Please fill required fields: name, start city, destination, pickup date and mobile.");
      return;
    }
    if (tripType === "round" && !returnDate) {
      alert("Please select return date for round trip.");
      return;
    }
    const msgLines = [
      `Naksh Cabs Enquiry:`,
      `Type: ${tripType === "round" ? "Round Trip" : "One Way"}`,
      `Name: ${name}`,
      `From: ${startCity}`,
      `To: ${destination}`,
      `Pickup: ${pickupDate}`,
      ...(tripType === "round" ? [`Return: ${returnDate}`] : []),
      `Mobile: ${mobile}`
    ];
    const message = msgLines.join("\n");
    const waUrl = `https://wa.me/${enquiryNumber}?text=${encodeURIComponent(message)}`;
   window.open(waUrl, "_blank", "noopener,noreferrer");
    closeModal();
  };

  /* testimonials slider (keeps simple auto-advance + swipe) */
  const testimonials = [
    { name: "Rajesh Kumar", role: "Business Traveler", text: "Outstanding service! The driver was punctual, professional, and the car was spotless." },
    { name: "Priya Sharma", role: "Regular Customer", text: "Clean car and friendly driver. Highly recommended — I use Naksh Cabs regularly." },
    { name: "Amit Patel", role: "Airport Commuter", text: "Never missed a flight thanks to Naksh Cabs. Their airport transfer service is reliable." },
    { name: "Sneha Verma", role: "Family", text: "Spacious cars and courteous drivers. Great for family outings." }
  ];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef(0);
  const deltaX = useRef(0);
  const slidesCount = testimonials.length;
  const sliderRef = useRef(null);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex(i => (i + 1) % slidesCount), 5000);
    return () => clearInterval(id);
  }, [paused, slidesCount]);

  const prev = () => setIndex(i => (i - 1 + slidesCount) % slidesCount);
  const next = () => setIndex(i => (i + 1) % slidesCount);
  const goTo = (i) => setIndex(i % slidesCount);

  const onTouchStart = (e) => { startX.current = e.touches[0].clientX; deltaX.current = 0; setPaused(true); };
  const onTouchMove = (e) => { deltaX.current = e.touches[0].clientX - startX.current; };
  const onTouchEnd = () => { if (Math.abs(deltaX.current) > 50) { if (deltaX.current > 0) prev(); else next(); } deltaX.current = 0; setPaused(false); };

  return (
    <main>
      {/* HERO */}
      <section id="hero" className="imgSlider hero-section" aria-label="Hero" style={{ backgroundImage: `url(${ind22})` }}>
        <div className="hero-inner container">
          <div className="hero-text">
            <div className="badge">Premium • Safe • On-time</div>

            <h1>Comfortable, Reliable <span className="highlight">Cab Service</span> in Indore</h1>

            <p className="lead">Naksh Cabs - professional drivers, sanitized cars, transparent pricing and 24/7 support.</p>

            <div className="hero-cta">
              <a href="tel:+918878887711" className="btn-secondary" aria-label="Call now">Call Now</a>
              <button type="button" className="btn btn-secondary" onClick={openModal} aria-haspopup="dialog">Enquire Now</button>
            </div>

            <div className="hero-badges">
              <div className="hero-badge">Airport Transfers</div>
              <div className="hero-badge">Outstation Trips</div>
              <div className="hero-badge">Corporate & Hourly</div>
            </div>
          </div>

         
        </div>
      </section>

      {/* Enquiry Modal */}
      {showModal && (
        <div className="modal-overlay" role="presentation" onClick={(e) => { if (e.target.classList.contains('modal-overlay')) closeModal(); }}>
          <div className="modal" role="dialog" aria-modal="true" aria-label="Enquiry form" ref={modalRef}>
            <button className="modal-close" onClick={closeModal} aria-label="Close enquiry form">✕</button>

            <h3 className="modal-title">Send an enquiry</h3>
            <form className="enquiry-form modal-form" onSubmit={submitEnquiry}>
              <div className="row">
                <label><span>Name*</span><input value={name} onChange={e=>setName(e.target.value)} type="text" placeholder="Your name" required /></label>
                <label><span>Mobile*</span><input value={mobile} onChange={e=>setMobile(e.target.value)} type="tel" placeholder="Mobile number" required /></label>
              </div>

              <div className="row">
                <label><span>Start city*</span><input value={startCity} onChange={e=>setStartCity(e.target.value)} type="text" placeholder="From (city)" required /></label>
                <label><span>Destination*</span><input value={destination} onChange={e=>setDestination(e.target.value)} type="text" placeholder="To (city)" required /></label>
              </div>

              <div className="row">
                <fieldset className="trip-type" aria-label="Trip type">
                  <legend className="sr-only">Trip type</legend>
                  <label><input type="radio" name="trip" value="round" checked={tripType==="round"} onChange={()=>setTripType("round")} /> Round Trip</label>
                  <label><input type="radio" name="trip" value="oneway" checked={tripType==="oneway"} onChange={()=>setTripType("oneway")} /> One Way</label>
                </fieldset>

                <label><span>Pickup date*</span><input value={pickupDate} onChange={e=>setPickupDate(e.target.value)} type="date" required /></label>
              </div>

              <div className="row">
                <label className={tripType==="oneway" ? "disabled" : ""}>
                  <span>Return date {tripType==="round" ? "*" : "(optional)"}</span>
                  <input value={returnDate} onChange={e=>setReturnDate(e.target.value)} type="date" disabled={tripType==="oneway"} required={tripType==="round"} />
                </label>

                <div className="submit-wrap">
                  <button type="submit" className="btn-primary small">Send Enquiry</button>
                  <small className="muted">We will open WhatsApp with your enquiry ready to send.</small>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* WHAT / INTRO */}
      <section id="what" className="container">
        <div className="what-inner">
          <img src={custo} alt="About Naksh Cabs" />
          <div className="what-text">
            <h1>Why choose <span>Us</span></h1>
            <p>We combine professional drivers, well-maintained vehicles and real-time tracking to deliver safe, punctual and comfortable journeys. Transparent fares, cashless payments and 24/7 customer care make travel hassle-free.</p>

            <div className="small-stats">
              <div className="stat"><strong>5,000+</strong><span>Happy customers</span></div>
              <div className="stat"><strong>10,000+</strong><span>Rides completed</span></div>
              <div className="stat"><strong>24/7</strong><span>Support</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="feature" className="container">
        <div className="feature-card"><img src={i11} alt="city rides" /><h6>City Rides</h6><p>Quick, safe and affordable rides within the city.</p></div>
        <div className="feature-card"><img src={i22} alt="outstation" /><h6>Outstation Trips</h6><p>Comfortable long distance travel with experienced drivers.</p></div>
        <div className="feature-card"><img src={i33} alt="airport" /><h6>Airport Transfers</h6><p>Punctual pickups and drops with flight monitoring.</p></div>
        <div className="feature-card"><img src={i44} alt="safety" /><h6>Safety First</h6><p>Sanitized vehicles and verified drivers for your peace of mind.</p></div>
      </section>

      {/* FLEET, FAQ, TESTIMONIALS, CTA etc. (kept unchanged) */}
      {/* FLEET */}
      <section id="product-1" className="container">
        <div id="key1">Choose Your <span>Ride</span></div>
        <div className="pro-container">
          {/* repeated .pro items (kept as in current file) */}
          <div className="pro">
                     <div className="shop1">
                       <img src={swift} alt="" />
                     </div>
                     <div className="des">
                       <span>Ac/NonAc</span>
                       <h5>Swift Dzire (4+1)</h5>
                       <div className="star">
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                       </div>
                       <ul>
                         <li>Pricing: ₹ 11 Per KM</li>
                         <li> 250 Km Per Day</li>
                       </ul>
                       <br />
                       <div className="btn2">
                       <a href="tel:+91-8878887711"><button className='btn3'>Call Now</button></a>  
                         <a href="https://api.whatsapp.com/send?phone=918878887711" target='_blank'>  <button className='btn4'>Whatsapp</button></a>
                       </div>
                     </div>
                   </div>
         
                   <div className="pro">
                     <div className="shop1">
                       <img id="etios" src={Etios} alt="" />
                     </div>
                     <div className="des">
                       <span>Ac/NonAc</span>
                       <h5>Toyota Etios (4+1)</h5>
                       <div className="star">
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                       </div>
                       <ul>
                         <li>Pricing: ₹ 12 Per KM</li>
                         <li> 250 Km Per Day</li>
                       </ul>
                       <br />
                       <div className="btn2">
                       <a href="tel:+91-8878887711"><button className='btn3'>Call Now</button></a>  
                         <a href="https://api.whatsapp.com/send?phone=918878887711" target='_blank'>  <button className='btn4'>Whatsapp</button></a>
                       </div>
                     </div>
                   </div>
                   <div className="pro">
                     <div className="shop1">
                       <img id="ertiga" src={ertiga} alt="" />
                     </div>
                     <div className="des">
                       <span>Ac/NonAc</span>
                       <h5>Maruti Ertiga (6+1)</h5>
                       <div className="star">
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                       </div>
                       <ul>
                         <li>Pricing: ₹ 13 Per KM</li>
                         <li> 250 Km Per Day</li>
                       </ul>
                       <br />
                       <div className="btn2">
                       <a href="tel:+91-8878887711"><button className='btn3'>Call Now</button></a>  
                         <a href="https://api.whatsapp.com/send?phone=918878887711" target='_blank'>  <button className='btn4'>Whatsapp</button></a>
                       </div>
                     </div>
                   </div>
                   <div className="pro">
                     <div className="shop1">
                       <img id="tavera" src={tavera} alt="" />
                     </div>
                     <div className="des">
                       <span>Ac/NonAc</span>
                       <h5>Chevrolet Tavera (8+1)</h5>
                       <div className="star">
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                       </div>
                       <ul>
                         <li>Pricing: ₹ 14 Per KM</li>
                         <li> 250 Km Per Day</li>
                       </ul>
                       <br />
                       <div className="btn2">
                       <a href="tel:+91-8878887711"><button className='btn3'>Call Now</button></a>  
                         <a href="https://api.whatsapp.com/send?phone=918878887711" target='_blank'>  <button className='btn4'>Whatsapp</button></a>
                       </div>
                     </div>
                   </div>
                   <div className="pro">
                     <div className="shop1">
                       <img id="innova" src={innova} alt="" />
                     </div>
                    <div className="des">
                                         <span>Ac/NonAc</span>
                                         <h5>Toyota Innova Hycross (7+1)</h5>
                                         <div className="star">
                                           <img src={star} className="icon" alt="" />
                                           <img src={star} className="icon" alt="" />
                                           <img src={star} className="icon" alt="" />
                                           <img src={star} className="icon" alt="" />
                                           <img src={star} className="icon" alt="" />
                                         </div>
                                         <ul>
                                           <li>Pricing: ₹ 20 Per KM</li>
                                           <li> 250 Km Per Day</li>
                                         </ul>
                                         <br />
                                         <div className="btn2">
                                         <a href="tel:+91-887-888-7711"><button className='btn3'>Call Now</button></a>  
                                           <a href="https://api.whatsapp.com/send?phone=918878887711" target='_blank'>  <button className='btn4'>Whatsapp</button></a>
                                         </div>
                                       </div>
                   </div>
         
                   <div className="pro">
                     <div className="shop1">
                       <img id="toofan" src={toofan} alt="" />
                     </div>
                     <div className="des">
                       <span>Ac/NonAc</span>
                       <h5>Force Toofan (12+1)</h5>
                       <div className="star">
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                       </div>
                       <ul>
                         <li>Pricing: ₹ 15 Per KM</li>
                         <li> 250 Km Per Day</li>
                       </ul>
                       <br />
                       <div className="btn2">
                       <a href="tel:+91-8878887711"><button className='btn3'>Call Now</button></a>  
                         <a href="https://api.whatsapp.com/send?phone=918878887711" target='_blank'>  <button className='btn4'>Whatsapp</button></a>
                       </div>
                     </div>
                   </div>
         
         
                   <div className="pro">
                     <div className="shop1">
                       <img id="crysta" src={crysta} alt="" />
                     </div>
                     <div className="des">
                       <span>Ac/NonAc</span>
                       <h5>Innova Crysta (7+1)</h5>
                       <div className="star">
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                       </div>
                       <ul>
                         <li>Pricing: ₹ 18 Per KM</li>
                         <li> 250 Km Per Day</li>
                       </ul>
                       <br />
                       <div className="btn2">
                       <a href="tel:+91-8878887711"><button className='btn3'>Call Now</button></a>  
                         <a href="https://api.whatsapp.com/send?phone=918878887711" target='_blank'>  <button className='btn4'>Whatsapp</button></a>
                       </div>
                     </div>
                   </div>
         
                   <div className="pro">
                     <div className="shop1">
                       <img src={tempotravel} alt="" />
                     </div>
                     <div className="des">
                       <span>Ac/NonAc</span>
                       <h5>Tempo Traveller (17+1)</h5>
                       <div className="star">
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                       </div>
                       <ul>
                         <li>Pricing: ₹ 24 Per KM</li>
                         <li> 250 Km Per Day</li>
                       </ul>
                       <br />
                       <div className="btn2">
                       <a href="tel:+91-8878887711"><button className='btn3'>Call Now</button></a>  
                         <a href="https://api.whatsapp.com/send?phone=918878887711" target='_blank'>  <button className='btn4'>Whatsapp</button></a>
                       </div>
                     </div>
                   </div>
         
         
                   <div className="pro">
                     <div className="shop1">
                       <img src={tempotravel} alt="" />
                     </div>
                     <div className="des">
                       <span>Ac/NonAc</span>
                       <h5>Tempo Traveller (26+1)</h5>
                       <div className="star">
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                         <img src={star} className="icon" alt="" />
                       </div>
                       <ul>
                         <li>Pricing: ₹ 32 Per KM</li>
                         <li> 250 Km Per Day</li>
                       </ul>
                       <br />
                       <div className="btn2">
                       <a href="tel:+91-8878887711"><button className='btn3'>Call Now</button></a>  
                         <a href="https://api.whatsapp.com/send?phone=918878887711" target='_blank'>  <button className='btn4'>Whatsapp</button></a>
                       </div>
                     </div>
                   </div>   </div>

        <div className="text-center mt-12"><Link to="/rides" className="btn-primary">View All Rides</Link></div>
      </section>

      {/* FAQ */}
      <section id="faq" className="container">
        <div className="section-head text-center"><h2>Frequently asked questions</h2></div>
        <div className="faq-grid">
          <FAQItem q="How can I book a ride?" a="Use the Book Now button, call our number or message us via WhatsApp. Select trip type, pickup/drop and confirm." open={faqOpen===0} onToggle={() => toggleFaq(0)} />
          <FAQItem q="What payment methods do you accept?" a="Cash, UPI, major debit/credit cards and popular wallets (if enabled)." open={faqOpen===1} onToggle={() => toggleFaq(1)} />
          <FAQItem q="Can I schedule an outstation trip?" a="Yes. Choose outstation option, set date/time and we will confirm driver availability." open={faqOpen===2} onToggle={() => toggleFaq(2)} />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="ttt" className="test-head container">
        <div className="text-center"><h2>What our customers say</h2><p className="muted">Trusted by thousands for safe and timely rides.</p></div>

        <div ref={sliderRef} className="test-slider enhanced mt-12"
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
          <button className="test-arrow left" onClick={prev} aria-label="Previous testimonial">‹</button>
          <div className="slides" style={{ transform: `translateX(-${index * 100}%)` }} aria-live="polite">
            {testimonials.map((t, i) => (
              <article className="slide test-card fancy" key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slidesCount}`}>
                <div className="quote-wrap"><svg className="quote-mark" viewBox="0 0 24 24" fill="none"><path d="M7 7h4v6H7zM13 7h4v6h-4z" fill="currentColor"/></svg>
                  <p className="quote-text">“{t.text}”</p></div>
                <div className="review-meta"><div className="avatar" aria-hidden>{t.name.split(" ").map(n => n[0]).slice(0,2).join("")}</div>
                  <div className="meta-text"><div className="name">{t.name}</div><div className="role muted">{t.role}</div><div className="stars" aria-hidden><span>★</span><span>★</span><span>★</span><span>★</span><span>☆</span></div></div></div>
              </article>
            ))}
          </div>
          <button className="test-arrow right" onClick={next} aria-label="Next testimonial">›</button>

          <div className="test-dots" role="tablist" aria-label="Testimonial navigation">
            {testimonials.map((_, i) => (
              <button key={i} className={`dot ${i === index ? 'active' : ''}`} onClick={() => goTo(i)} aria-label={`Go to testimonial ${i + 1}`} role="tab" aria-selected={i === index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="container">
        <div className="cta-strip">
          <div><h3>Ready to go?</h3><p className="muted">Book now or call +91 8878887711 — we are available 24/7.</p></div>
          <div className="cta-actions"><a href="tel:+918878887711" className="btn-secondary">Call Now</a><a href="https://api.whatsapp.com/send?phone=918878887711" className="btn-primary">Book a Ride</a></div>
        </div>
      </section>
    </main>
  );
};

export default Home;