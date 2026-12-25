import React, { useMemo, useState } from "react";
import {
  ArrowUpRight, Search, MapPin, BedDouble, Bath, Maximize2, Heart,
  Menu, X, ChevronDown, ArrowRight, Check, Phone, Mail, Instagram,
  Facebook, Linkedin, SlidersHorizontal, Sparkles
} from "lucide-react";

const properties = [
  {
    id: 1, title: "The Palm Residence", area: "New Cairo, Fifth Settlement",
    type: "Villa", price: 18500000, beds: 5, baths: 4, size: 420,
    tag: "Featured", status: "For Sale",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    description: "A calm, light-filled family home with a private garden and generous entertaining spaces."
  },
  {
    id: 2, title: "Cairo Skyline Apartment", area: "New Capital, Downtown",
    type: "Apartment", price: 6200000, beds: 3, baths: 2, size: 185,
    tag: "New Listing", status: "For Sale",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    description: "Contemporary city living with expansive windows and a beautiful skyline outlook."
  },
  {
    id: 3, title: "Sodic West Villa", area: "Sheikh Zayed, West Cairo",
    type: "Villa", price: 14200000, beds: 4, baths: 4, size: 360,
    tag: "Popular", status: "For Sale",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    description: "Modern architecture, landscaped outdoor living and thoughtful family-friendly design."
  },
  {
    id: 4, title: "The Coastal Escape", area: "North Coast, Sidi Abdel Rahman",
    type: "Chalet", price: 8900000, beds: 3, baths: 2, size: 160,
    tag: "Sea View", status: "For Sale",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    description: "A relaxed coastal retreat with airy interiors and effortless access to the beach."
  },
  {
    id: 5, title: "Gardenia Townhouse", area: "6th of October, O West",
    type: "Townhouse", price: 9700000, beds: 4, baths: 3, size: 245,
    tag: "Great Value", status: "For Sale",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85",
    description: "A welcoming townhouse with a private terrace in a connected, green community."
  },
  {
    id: 6, title: "Zamalek Heritage Home", area: "Zamalek, Cairo",
    type: "Apartment", price: 11500000, beds: 3, baths: 3, size: 210,
    tag: "Rare Find", status: "For Sale",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85",
    description: "Elegant proportions and timeless finishes in one of Cairo's most distinctive districts."
  }
];

const money = (value) => new Intl.NumberFormat("en-EG", {
  style: "currency", currency: "EGP", maximumFractionDigits: 0
}).format(value);

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All types");
  const [sort, setSort] = useState("Featured");
  const [favorites, setFavorites] = useState([]);
  const [activeProperty, setActiveProperty] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const filtered = useMemo(() => {
    let list = properties.filter((p) => {
      const matchesSearch = `${p.title} ${p.area} ${p.type}`.toLowerCase().includes(search.toLowerCase());
      return matchesSearch && (type === "All types" || p.type === type);
    });
    if (sort === "Price: Low to high") list = [...list].sort((a,b) => a.price-b.price);
    if (sort === "Price: High to low") list = [...list].sort((a,b) => b.price-a.price);
    return list;
  }, [search, type, sort]);

  const toggleFavorite = (id) => setFavorites((old) => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
  const scrollToListings = () => document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="site-shell">
      <div className="topline"><span>Thoughtful spaces. Better living.</span><span>Curated property across Egypt <span className="topline-dot">●</span></span></div>
      <header className="header">
        <a className="brand" href="#home" aria-label="Nestora home"><span className="brand-mark">N</span><span>NESTORA<span className="brand-sub">REAL ESTATE</span></span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#properties" onClick={() => setMenuOpen(false)}>Properties</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About us</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Our services</a>
          <a href="#journal" onClick={() => setMenuOpen(false)}>Journal</a>
        </nav>
        <div className="header-actions">
          <button className="saved-link" onClick={() => { scrollToListings(); setSearch(""); }}><Heart size={16}/> Saved <span>{favorites.length}</span></button>
          <button className="button button-dark header-cta" onClick={() => setContactOpen(true)}>Let's talk <ArrowUpRight size={16}/></button>
          <button className="mobile-menu" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <img className="hero-image" src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=90" alt="Contemporary luxury home surrounded by greenery" />
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <div className="eyebrow eyebrow-light"><span></span> A more considered way to find home</div>
            <h1>Find a place<br/>to <em>belong.</em></h1>
            <p>Exceptional homes, considered advice, and a smoother journey from first viewing to final key.</p>
            <div className="hero-buttons">
              <button className="button button-light" onClick={scrollToListings}>Explore properties <ArrowUpRight size={17}/></button>
              <a className="text-link light-link" href="#about">Discover Nestora <ArrowRight size={16}/></a>
            </div>
          </div>
          <div className="hero-caption"><span>01 / 03</span><span>Architecture that feels like home</span></div>
          <div className="hero-scroll">SCROLL TO EXPLORE <span></span></div>
        </section>

        <section className="search-wrap" aria-label="Property search">
          <div className="search-intro"><span className="mini-label">YOUR NEXT CHAPTER</span><strong>Let's find your place.</strong></div>
          <div className="search-field"><MapPin size={18}/><div><label htmlFor="search">Location or keyword</label><input id="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Try New Cairo, Zayed..." /></div></div>
          <div className="search-field select-field"><SlidersHorizontal size={18}/><div><label htmlFor="type">Property type</label><select id="type" value={type} onChange={e => setType(e.target.value)}><option>All types</option><option>Apartment</option><option>Villa</option><option>Chalet</option><option>Townhouse</option></select></div><ChevronDown size={15}/></div>
          <button className="button button-accent search-button" onClick={scrollToListings}><Search size={17}/> Find a property</button>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="intro-left"><div className="eyebrow"><span></span> WELCOME TO NESTORA</div><h2>Real estate should<br/>feel <em>personal.</em></h2></div>
          <div className="intro-right"><p className="lead">A home is more than an address. It's where your everyday takes shape, where milestones happen, and where your next story begins.</p><p>We bring local knowledge, considered recommendations, and genuine care to every move. Whether you're buying, selling, or investing, we're here to make the process feel clear and human.</p><a className="text-link" href="#services">Get to know us <ArrowRight size={16}/></a></div>
        </section>

        <section className="properties-section section-pad" id="properties">
          <div className="section-heading"><div><div className="eyebrow"><span></span> THE COLLECTION</div><h2>Spaces worth<br/><em>coming home to.</em></h2></div><p>Explore a handpicked collection of homes and investment opportunities in Egypt's most sought-after destinations.</p></div>
          <div className="listing-toolbar"><span className="result-count">{filtered.length} properties <span>curated for you</span></span><label className="sort-control">Sort by <select value={sort} onChange={e => setSort(e.target.value)}><option>Featured</option><option>Price: Low to high</option><option>Price: High to low</option></select><ChevronDown size={14}/></label></div>
          <div className="property-grid">
            {filtered.map((p) => <article className="property-card" key={p.id}>
              <div className="property-photo-wrap">
                <img className="property-photo" src={p.image} alt={`${p.title} property`} loading="lazy"/>
                <span className="property-tag">{p.tag}</span>
                <button className={favorites.includes(p.id) ? "favorite active" : "favorite"} aria-label={favorites.includes(p.id) ? "Remove from saved" : "Save property"} onClick={() => toggleFavorite(p.id)}><Heart size={18} fill={favorites.includes(p.id) ? "currentColor" : "none"}/></button>
                <button className="photo-open" onClick={() => setActiveProperty(p)} aria-label={`View ${p.title}`}><ArrowUpRight size={19}/></button>
              </div>
              <div className="property-info">
                <div className="property-type">{p.type} <span>•</span> {p.status}</div>
                <h3>{p.title}</h3>
                <div className="property-location"><MapPin size={14}/>{p.area}</div>
                <div className="property-meta"><span><BedDouble size={16}/>{p.beds} beds</span><span><Bath size={16}/>{p.baths} baths</span><span><Maximize2 size={15}/>{p.size} m²</span></div>
                <div className="property-bottom"><strong>{money(p.price)}</strong><button onClick={() => setActiveProperty(p)}>View details <ArrowUpRight size={15}/></button></div>
              </div>
            </article>)}
          </div>
          {filtered.length === 0 && <div className="empty-state"><Search size={28}/><h3>No properties found</h3><p>Try a different location or property type.</p><button className="button button-dark" onClick={() => {setSearch("");setType("All types");}}>Clear filters</button></div>}
          <div className="center-action"><button className="button button-outline" onClick={() => {setSearch("");setType("All types");}}>View all properties <ArrowRight size={16}/></button></div>
        </section>

        <section className="statement-section" id="services">
          <div className="statement-image"><img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1300&q=85" alt="Warm modern living room with natural materials" loading="lazy"/></div>
          <div className="statement-content"><div className="eyebrow eyebrow-light"><span></span> THE NESTORA DIFFERENCE</div><h2>Good guidance.<br/><em>Great decisions.</em></h2><p>From the first conversation to the moment you turn the key, our team keeps your goals at the centre of every decision.</p><div className="service-points"><div><span>01</span><section><strong>Local expertise</strong><small>Real insight into the places and communities we know.</small></section></div><div><span>02</span><section><strong>Thoughtful matching</strong><small>Options selected around your priorities, not a checklist.</small></section></div><div><span>03</span><section><strong>Here at every step</strong><small>Clear communication and support throughout your journey.</small></section></div></div><button className="button button-light" onClick={() => setContactOpen(true)}>Meet your property partner <ArrowUpRight size={16}/></button></div>
        </section>

        <section className="stats-section section-pad">
          <div className="stats-heading"><div className="eyebrow"><span></span> BUILT ON TRUST</div><h2>Relationships first.<br/><em>Always.</em></h2></div>
          <div className="stats-grid"><div><strong>12<span>+</span></strong><p>Years of local insight</p></div><div><strong>850<span>+</span></strong><p>Successful journeys</p></div><div><strong>24<span>/7</span></strong><p>Here when you need us</p></div></div>
        </section>

        <section className="journal-section section-pad" id="journal">
          <div className="section-heading journal-heading"><div><div className="eyebrow"><span></span> THE NESTORA JOURNAL</div><h2>Ideas for living<br/><em>well.</em></h2></div><a className="text-link" href="#contact">Explore our insights <ArrowRight size={16}/></a></div>
          <div className="journal-grid">
            <article className="journal-card"><img src="https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=900&q=85" alt="Minimalist interior design" loading="lazy"/><div className="journal-meta">LIVING WELL <span>•</span> 5 MIN READ</div><h3>Small details that make a house feel like home</h3><a href="#contact" className="text-link">Read article <ArrowUpRight size={15}/></a></article>
            <article className="journal-card"><img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85" alt="Modern home exterior" loading="lazy"/><div className="journal-meta">PROPERTY NOTES <span>•</span> 4 MIN READ</div><h3>A thoughtful guide to choosing your next neighbourhood</h3><a href="#contact" className="text-link">Read article <ArrowUpRight size={15}/></a></article>
            <article className="journal-card"><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85" alt="Bright contemporary interior" loading="lazy"/><div className="journal-meta">INVESTMENT <span>•</span> 6 MIN READ</div><h3>What to consider before your first property investment</h3><a href="#contact" className="text-link">Read article <ArrowUpRight size={15}/></a></article>
          </div>
        </section>

        <section className="contact-banner" id="contact"><div className="eyebrow eyebrow-light"><span></span> YOUR NEXT MOVE STARTS HERE</div><h2>Let's make room<br/>for <em>what's next.</em></h2><p>Tell us what home looks like to you. We'll help you find it.</p><button className="button button-light" onClick={() => setContactOpen(true)}>Start a conversation <ArrowUpRight size={16}/></button><div className="banner-decoration">N.</div></section>
      </main>

      <footer className="footer">
        <div className="footer-main"><div className="footer-brand-col"><a className="brand brand-footer" href="#home"><span className="brand-mark">N</span><span>NESTORA<span className="brand-sub">REAL ESTATE</span></span></a><p>Spaces that inspire. Guidance you can trust.</p><div className="socials"><a href="#contact" aria-label="Instagram"><Instagram size={17}/></a><a href="#contact" aria-label="Facebook"><Facebook size={17}/></a><a href="#contact" aria-label="LinkedIn"><Linkedin size={17}/></a></div></div><div className="footer-links"><div><strong>Explore</strong><a href="#properties">Properties</a><a href="#about">About us</a><a href="#services">Our services</a><a href="#journal">Journal</a></div><div><strong>Get in touch</strong><a href="tel:+20200000000"><Phone size={14}/> +20 2 0000 0000</a><a href="mailto:hello@nestora.example"><Mail size={14}/> hello@nestora.example</a><span>New Cairo, Cairo, Egypt</span></div></div></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Nestora Real Estate. All rights reserved.</span><span>Made for finding your place.</span><a href="#home">Back to top ↑</a></div>
      </footer>

      {activeProperty && <div className="modal-backdrop" role="presentation" onClick={() => setActiveProperty(null)}><div className="property-modal" role="dialog" aria-modal="true" aria-label={`${activeProperty.title} details`} onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setActiveProperty(null)} aria-label="Close"><X/></button><img src={activeProperty.image} alt={activeProperty.title}/><div className="modal-body"><div className="property-type">{activeProperty.type} <span>•</span> {activeProperty.status}</div><h2>{activeProperty.title}</h2><p className="property-location"><MapPin size={15}/>{activeProperty.area}</p><strong className="modal-price">{money(activeProperty.price)}</strong><p>{activeProperty.description}</p><div className="property-meta"><span><BedDouble size={16}/>{activeProperty.beds} beds</span><span><Bath size={16}/>{activeProperty.baths} baths</span><span><Maximize2 size={15}/>{activeProperty.size} m²</span></div><button className="button button-dark modal-contact" onClick={() => {setActiveProperty(null);setContactOpen(true);}}>Enquire about this property <ArrowUpRight size={16}/></button></div></div></div>}

      {contactOpen && <div className="modal-backdrop" role="presentation" onClick={() => {setContactOpen(false);setSubmitted(false);}}><div className="contact-modal" role="dialog" aria-modal="true" aria-label="Contact Nestora" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => {setContactOpen(false);setSubmitted(false);}} aria-label="Close"><X/></button>{submitted ? <div className="success-state"><div className="success-icon"><Check/></div><h2>Thank you.</h2><p>Your message has been prepared. Our team will be in touch soon.</p><button className="button button-dark" onClick={() => {setContactOpen(false);setSubmitted(false);}}>Close</button></div> : <><div className="eyebrow"><span></span> LET'S CONNECT</div><h2>Tell us what<br/><em>you're looking for.</em></h2><p>Share a few details and our team will help you take the next step.</p><form onSubmit={e => {e.preventDefault();setSubmitted(true);}}><label>Your name<input required placeholder="Full name"/></label><label>Email address<input type="email" required placeholder="you@example.com"/></label><label>I'm interested in<select defaultValue="Buying a property"><option>Buying a property</option><option>Selling a property</option><option>Renting a property</option><option>Investment advice</option></select></label><label>How can we help?<textarea rows="3" placeholder="Tell us a little about what you have in mind..."/></label><button className="button button-dark form-submit" type="submit">Send enquiry <ArrowUpRight size={16}/></button><small className="form-note">Demo form — connect it to your CRM or email service before launch.</small></form></>}</div></div>}
    </div>
  );
}

export default App;