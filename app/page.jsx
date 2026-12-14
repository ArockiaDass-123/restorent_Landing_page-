"use client";

import { useState } from "react";

const dishes = [
  { name: "Smoky Paneer Tikka", category: "Starters", price: "₹320", description: "Char-grilled cottage cheese, mint chutney, pickled onions.", image: "photo-1567188040759-fb8a883dc6d8", tag: "Bestseller" },
  { name: "Hyderabadi Dum Biryani", category: "Mains", price: "₹420", description: "Fragrant basmati, slow-cooked spices, raita on the side.", image: "photo-1563379091339-03246963d96c", tag: "Chef's pick" },
  { name: "Butter Garlic Naan", category: "Sides", price: "₹90", description: "Soft tandoor-baked naan brushed with garlic butter.", image: "photo-1601050690597-df0568f70950", tag: "" },
  { name: "Mango Cheesecake", category: "Desserts", price: "₹240", description: "Silky baked cheesecake, fresh mango, crisp biscuit base.", image: "photo-1533134242443-d4fd215305ad", tag: "Popular" },
  { name: "Crispy Gobi 65", category: "Starters", price: "₹260", description: "South Indian-style cauliflower bites, curry leaves, lime.", image: "photo-1604908176997-125f25cc6f3d", tag: "" },
  { name: "Paneer Makhani", category: "Mains", price: "₹360", description: "Paneer in a slow-simmered tomato and cashew gravy.", image: "photo-1631452180519-c014fe946bc7", tag: "" }
];

const categories = ["All", "Starters", "Mains", "Sides", "Desserts"];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [reservationSent, setReservationSent] = useState(false);
  const visibleDishes = activeCategory === "All" ? dishes : dishes.filter((dish) => dish.category === activeCategory);

  function handleReservation(event) {
    event.preventDefault();
    setReservationSent(true);
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Saffron Table home">
          <span className="brand-symbol">✳</span>
          <span>SAFFRON <em>TABLE</em><small>MODERN INDIAN KITCHEN</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? "✕" : "☰"}</button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our story</a>
          <a href="#menu" onClick={() => setMenuOpen(false)}>Menu</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a className="nav-cta" href="#reservation" onClick={() => setMenuOpen(false)}>Book a table <span>↗</span></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow light"><span /> A LITTLE SPICE, A LOT OF SOUL</div>
          <h1>Good food.<br /><i>Great stories.</i></h1>
          <p>Come hungry. Leave happy. Discover honest Indian flavours with a fresh, modern twist.</p>
          <div className="hero-actions"><a className="button button-gold" href="#menu">Explore our menu <span>↗</span></a><a className="text-link light-link" href="#story">Discover our story <span>→</span></a></div>
          <div className="hero-note"><span className="note-line" /> FRESH INGREDIENTS · LOCAL HEART</div>
        </div>
        <div className="hero-side-note">EST. 2020 <span>✳</span> MADE WITH LOVE</div>
        <a className="scroll-cue" href="#story">SCROLL TO DISCOVER <span>↓</span></a>
      </section>

      <section className="intro section-pad" id="story">
        <div className="intro-image-wrap"><img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=85" alt="Warm restaurant dining room" /><div className="image-stamp">MADE FRESH<br /><b>EVERY DAY</b><span>✳</span></div></div>
        <div className="intro-copy">
          <div className="eyebrow"><span /> THE SAFFRON STORY</div>
          <h2>Rooted in tradition.<br /><i>Made for today.</i></h2>
          <p className="lead">We believe the best meals do more than fill a plate. They bring people together.</p>
          <p>At Saffron Table, familiar Indian favourites meet curious new flavours. Every dish starts with seasonal ingredients, thoughtful cooking and a generous helping of heart.</p>
          <a className="text-link" href="#experience">A little more about us <span>→</span></a>
          <div className="signature"><span>With love,</span><strong>The Saffron team</strong></div>
        </div>
      </section>

      <section className="menu-section section-pad" id="menu">
        <div className="section-heading">
          <div><div className="eyebrow"><span /> FROM OUR KITCHEN</div><h2>A menu worth <i>sharing.</i></h2></div>
          <p>Freshly made, full of flavour, and always better together. Find your new favourite.</p>
        </div>
        <div className="category-tabs">{categories.map((category) => <button key={category} onClick={() => setActiveCategory(category)} className={activeCategory === category ? "category active-category" : "category"}>{category}</button>)}</div>
        <div className="dish-grid">{visibleDishes.map((dish) => <article className="dish-card" key={dish.name}>
          <div className="dish-image"><img src={`https://images.unsplash.com/${dish.image}?auto=format&fit=crop&w=800&q=85`} alt={dish.name} />{dish.tag && <span className="dish-tag">{dish.tag}</span>}<span className="dish-price">{dish.price}</span></div>
          <div className="dish-info"><div><span className="dish-category">{dish.category}</span><h3>{dish.name}</h3></div><p>{dish.description}</p></div>
        </article>)}</div>
        <div className="menu-bottom"><span>GOOD FOOD TAKES TIME. THAT'S WHY WE MAKE IT FRESH.</span><a className="text-link" href="#reservation">Come taste for yourself <span>→</span></a></div>
      </section>

      <section className="experience" id="experience">
        <div className="experience-photo" />
        <div className="experience-copy"><div className="eyebrow light"><span /> MORE THAN JUST A MEAL</div><h2>Make room for<br /><i>good moments.</i></h2><p>Long lunches, spontaneous dinners, and one-more-bite kind of evenings. There's always a place for you at our table.</p><a className="button button-outline" href="#reservation">Plan your visit <span>↗</span></a><div className="experience-detail"><span>01 / 03</span><span>GOOD FOOD · GOOD PEOPLE · GOOD TIMES</span></div></div>
      </section>

      <section className="quote-section section-pad"><div className="quote-mark">“</div><blockquote>Some of the best conversations<br />begin <i>over a shared plate.</i></blockquote><div className="quote-credit"><span /> THE SAFFRON TABLE PHILOSOPHY <span /></div></section>

      <section className="reservation section-pad" id="reservation">
        <div className="reservation-copy"><div className="eyebrow"><span /> YOUR TABLE IS WAITING</div><h2>Let's make it<br /><i>a date.</i></h2><p>Save your seat for a little good food and a lot of good company.</p><div className="contact-detail"><span>✳</span><div><small>CALL US</small><strong>+91 98765 43210</strong></div></div><div className="contact-detail"><span>⌖</span><div><small>FIND US</small><strong>12, Garden Road, Chennai</strong></div></div>
        </div>
        <form className="reservation-form" onSubmit={handleReservation}>
          <h3>Book your table</h3><p>We'd love to have you over.</p>
          <label>Your name<input name="name" placeholder="e.g. Arockia Dass" required /></label>
          <div className="form-row"><label>Date<input name="date" type="date" required /></label><label>Time<select name="time" defaultValue="" required><option value="" disabled>Select time</option><option>12:00 PM</option><option>1:00 PM</option><option>7:00 PM</option><option>8:00 PM</option><option>9:00 PM</option></select></label></div>
          <div className="form-row"><label>Guests<select name="guests" defaultValue="2"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6</option></select></label><label>Phone<input name="phone" type="tel" placeholder="+91" required /></label></div>
          <button className="button button-dark" type="submit">{reservationSent ? "Request received ✓" : "Request a reservation ↗"}</button>
          {reservationSent && <p className="success-message" role="status">Thanks! This demo form has captured your request locally. Connect a backend to receive real bookings.</p>}
          <small className="form-note">For groups of 7 or more, please call us directly.</small>
        </form>
      </section>

      <footer className="footer" id="contact"><div className="footer-top"><a className="brand footer-brand" href="#home"><span className="brand-symbol">✳</span><span>SAFFRON <em>TABLE</em><small>MODERN INDIAN KITCHEN</small></span></a><p>Good food brings us together.<br />See you around the table.</p><a className="back-top" href="#home">BACK TO TOP ↑</a></div><div className="footer-bottom"><span>© 2026 SAFFRON TABLE. MADE WITH LOVE.</span><div><a href="#menu">MENU</a><a href="#reservation">RESERVATIONS</a><a href="#contact">INSTAGRAM ↗</a></div><span>CHENNAI, INDIA</span></div></footer>
    </main>
  );
}
