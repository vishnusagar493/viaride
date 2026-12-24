/**
 * Home Page  –  VIAROAD
 * Complete rewrite — clean, no slider, video hero only.
 *
 * Sections:
 *  1. VIDEO HERO        – full-viewport autoplay video + cycling text
 *  2. SERVICE CARD      – Car with Driver (only service shown here)
 *  3. WHAT MAKES US UNIQUE – seat amenities + owner image
 *  4. WHY CHOOSE US     – 6 feature cards
 *  5. HOW IT WORKS      – 4-step process
 *  6. FLEET PREVIEW     – live from API
 *  7. STATS             – animated counters (rides starts at 20)
 *  8. REVIEWS           – auto-advancing testimonials
 *  9. OWNER SECTION     – founder intro
 * 10. CTA BANNER        – final call to action
 */

import React, { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'
import VehicleCard from '../../components/VehicleCard/VehicleCard'
import ownerAndSeat from '../../assets/images/owner-and-seat.jpg'
import './Home.css'

/* ─── Cycling hero text (3 variants, swap every 6s) ─── */
const HERO_TEXTS = [
  {
    eyebrow: 'Premium Car Service · Mumbai',
    headline: 'Book Your Ride.',
    sub: 'Travel Without Limits.',
    desc: 'Professional drivers. AC sedans. Luxury backseat amenities you will not find anywhere else in India.',
  },
  {
    eyebrow: 'Your Journey. Our Responsibility.',
    headline: 'Comfort Built',
    sub: 'Into Every Ride.',
    desc: 'Book library, seat massager, women safety kit and feedback diary — premium features in every car.',
  },
  {
    eyebrow: 'Safe · Reliable · Professional',
    headline: 'Safety is Our',
    sub: 'First Promise.',
    desc: 'Verified drivers, GPS-tracked trips, 24/7 support. Your safety is never an afterthought at VIAROAD.',
  },
]

/* ─── Unique seat amenities ─── */
const AMENITIES = [
  { icon: '📚', title: 'In-Car Book Library',      desc: 'Curated books right in the backseat — Atomic Habits, Psychology of Money and more.' },
  { icon: '💆', title: 'Passenger Seat Massager',  desc: 'Built-in backseat massager. Even long drives leave you refreshed, not tired.' },
  { icon: '📝', title: 'Feedback & Complaint Diary', desc: 'Write your experience right inside the car. We read every note and act on it.' },
  { icon: '🛡️', title: 'Women Safety Box',         desc: 'A dedicated safety kit in every car. Because safety is never optional.' },
  { icon: '☕', title: 'Snacks & Coffee Corner',    desc: 'Grab a Kopikot or a quick snack from the in-car corner on longer trips.' },
  { icon: '🎵', title: 'Music & AUX / USB Port',   desc: 'Connect your phone via AUX or USB and play your playlist throughout the journey.' },
]

/* ─── Star renderer ─── */
const Stars = ({ n }) => (
  <div className="stars" aria-label={`${n} of 5`}>
    {[1, 2, 3, 4, 5].map(i => (
      <svg key={i} className={i <= n ? 'star-on' : 'star-off'} width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ))}
  </div>
)

/* ─── Intersection observer hook ─── */
const useInView = (threshold = 0.12) => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

/* ─── Animated counter ─── */
const Counter = ({ end, suffix = '' }) => {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView(0.3)
  useEffect(() => {
    if (!inView) return
    const target = parseInt(String(end))
    if (!target) return
    let current = 0
    const step = Math.max(1, Math.ceil(target / 60))
    const timer = setInterval(() => {
      current += step
      if (current >= target) { setCount(target); clearInterval(timer) }
      else setCount(current)
    }, 25)
    return () => clearInterval(timer)
  }, [inView, end])
  return <span ref={ref}>{count}{suffix}</span>
}

/* ═══════════════════════════════════════════════════
   VIDEO PLAYLIST COMPONENT
   ═══════════════════════════════════════════════════
   Uses YouTube embed in the background — most reliable
   cross-browser approach. No CDN CORS issues ever.
   
   3 YouTube videos in sequence:
     1. Luxury car driving on road at night (exterior)
     2. Premium car interior — dashboard & leather seats
     3. Passenger comfort & safety inside luxury cabin
   
   Each plays for ~15s then switches to the next.
   YouTube iframe has controls/UI hidden via API params.
*/

/* YouTube video IDs — free-to-use car footage */
const YT_CLIPS = [
  {
    id: 'EngW7tLk6R8',         /* Luxury car night drive — exterior */
    poster: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&q=80&auto=format&fit=crop',
    label: 'Luxury car driving on road',
    duration: 15000,
  },
  {
    id: 'PkdvVHiOvOA',         /* Car interior — premium dashboard */
    poster: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80&auto=format&fit=crop',
    label: 'Premium car interior',
    duration: 12000,
  },
  {
    id: '1O5T9Jbq1pA',         /* Car comfort — passenger luxury cabin */
    poster: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1600&q=80&auto=format&fit=crop',
    label: 'Passenger comfort and safety',
    duration: 13000,
  },
]

function VideoPlaylist() {
  const [clipIdx, setClipIdx] = useState(0)
  const iframeRef = useRef(null)

  /* Auto-advance clips based on duration */
  useEffect(() => {
    const clip = YT_CLIPS[clipIdx]
    const timer = setTimeout(() => {
      setClipIdx(i => (i + 1) % YT_CLIPS.length)
    }, clip.duration)
    return () => clearTimeout(timer)
  }, [clipIdx])

  const clip = YT_CLIPS[clipIdx]

  /*
    YouTube embed params:
      autoplay=1       — start playing immediately
      mute=1           — required for autoplay in browsers
      controls=0       — hide all controls
      loop=1           — loop the video
      playlist=ID      — required for loop to work
      showinfo=0       — hide video title
      rel=0            — no related videos
      iv_load_policy=3 — no annotations
      modestbranding=1 — minimal YouTube branding
      start=3          — skip YouTube intro logo (3s in)
  */
  const ytSrc = `https://www.youtube.com/embed/${clip.id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${clip.id}&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&playsinline=1&start=3&enablejsapi=0`

  return (
    <div className="hero-video-wrap" key={clipIdx}>
      {/* Poster image shown while iframe loads */}
      <div
        className="hero-video-poster"
        style={{ backgroundImage: `url(${clip.poster})` }}
        aria-hidden="true"
      />
      {/* YouTube iframe fills the viewport */}
      <iframe
        ref={iframeRef}
        className="hero-video-iframe"
        src={ytSrc}
        title={clip.label}
        frameBorder="0"
        allow="autoplay; encrypted-media"
        allowFullScreen={false}
        aria-hidden="true"
      />
    </div>
  )
}

/* ═══════════════════════════════════════════════════
   HOME COMPONENT
   ═══════════════════════════════════════════════════ */
export default function Home() {
  /* Video hero text cycling */
  const [heroIdx, setHeroIdx]   = useState(0)
  const [heroAnim, setHeroAnim] = useState(true)

  /* Data */
  const [vehicles, setVehicles]       = useState([])
  const [reviews, setReviews]         = useState([
    { id: 1, name: 'Rahul Mehta',  rating: 5, text: 'The book library in the backseat is genius! Read half of Atomic Habits on the way to Pune. Best cab service ever.', service: 'Car with Driver' },
    { id: 2, name: 'Priya Sharma', rating: 5, text: 'Professional driver, spotless car, on-time pickup. The massage chair was the cherry on top. VIAROAD is my go-to now.', service: 'Car with Driver' },
    { id: 3, name: 'Amit Kumar',   rating: 4, text: 'Quick city ride, very affordable. The rider was polite. As a solo woman the safety box gave me so much confidence.', service: 'Car with Driver' },
    { id: 4, name: 'Meera Singh',  rating: 5, text: 'VIAROAD genuinely cares about passengers. The feedback diary proves it — they actually read and respond to every note.', service: 'Car with Driver' },
  ])
  const [reviewIdx, setReviewIdx]     = useState(0)
  const [ridesCompleted, setRides]    = useState(20)

  /* Scroll-reveal refs */
  const [svcRef,   svcVis]   = useInView()
  const [uniqRef,  uniqVis]  = useInView()
  const [whyRef,   whyVis]   = useInView()
  const [howRef,   howVis]   = useInView()
  const [statsRef, statsVis] = useInView()
  const [ownerRef, ownerVis] = useInView()

  /* Cycle hero text every 6s */
  useEffect(() => {
    const t = setInterval(() => {
      setHeroAnim(false)
      setTimeout(() => { setHeroIdx(i => (i + 1) % HERO_TEXTS.length); setHeroAnim(true) }, 400)
    }, 6000)
    return () => clearInterval(t)
  }, [])

  /* Cycle reviews every 5s */
  useEffect(() => {
    const t = setInterval(() => setReviewIdx(i => (i + 1) % reviews.length), 5000)
    return () => clearInterval(t)
  }, [reviews.length])

  /* Fetch live data */
  useEffect(() => {
    api.get('/vehicles?category=car_with_driver&available=true')
      .then(r => setVehicles(r.data.data.vehicles || []))
      .catch(() => {})

    api.get('/reviews')
      .then(r => { if (r.data.data.reviews?.length) setReviews(r.data.data.reviews) })
      .catch(() => {})

    /* Live rides count = seed 20 + real completed from DB */
    api.get('/admin/dashboard/stats')
      .then(r => setRides(20 + parseInt(r.data?.data?.stats?.completed_bookings || 0)))
      .catch(() => setRides(20))
  }, [])

  const heroText = HERO_TEXTS[heroIdx]

  return (
    <div className="home-page">

      {/* ════════════════════════════════════════════════
          SECTION 1 — VIDEO HERO
          Shows a looping sequence of:
            - Car driving through city roads at dusk
            - Premium car interior / dashboard view
            - Luxury passenger comfort shots
          
          We use a custom JS playlist: when each video ends,
          the next one starts. This creates the "tour" effect
          the user requested — road → interior → safety/comfort.

          VIDEO SOURCES (all free-to-use, CDN-hosted MP4):
            1. luxury-car-road.mp4   – exterior driving shot
            2. car-interior.mp4      – interior / dashboard
            3. car-comfort.mp4       – passenger comfort / safety

          Fallback: if any video fails, the poster image shows
          and we gracefully skip to the next source.
         ════════════════════════════════════════════════ */}
      <section className="hero-video-section" aria-label="VIAROAD hero">

        {/* Video playlist — switches between 3 clips automatically */}
        <VideoPlaylist />

        {/* Strong gradient overlay — left dark for text, right lighter */}
        <div className="hero-video-overlay" aria-hidden="true" />

        {/* Text content */}
        <div className="container hero-video-content">
          <div
            className={`hero-text-block ${heroAnim ? 'htext-in' : 'htext-out'}`}
            key={heroIdx}
          >
            <span className="hero-eyebrow-tag">
              <span className="het-line" aria-hidden="true" />
              {heroText.eyebrow}
            </span>
            <h1 className="hero-video-title">
              {heroText.headline}<br />
              <span className="hero-video-gold">{heroText.sub}</span>
            </h1>
            <p className="hero-video-desc">{heroText.desc}</p>

            <div className="hero-video-actions">
              <Link to="/book" className="hvid-btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                Book a Car Now
              </Link>
              <Link to="/services" className="hvid-btn-ghost">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                </svg>
                Our Services
              </Link>
              <a href="tel:9867998094" className="hvid-btn-call">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.38 2 2 0 0 1 3.62 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.77-.77a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Call Now
              </a>
            </div>
          </div>

          {/* Stats strip */}
          <div className="hero-stats-bar">
            {[
              { n: '500+', l: 'Happy Customers' },
              { n: '24/7', l: 'Support'          },
              { n: '100%', l: 'Safe Rides'       },
              { n: '20+',  l: 'Rides Done'       },
            ].map(s => (
              <div className="hstat" key={s.l}>
                <strong>{s.n}</strong>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Text cycle dots */}
        <div className="hero-text-dots" role="tablist">
          {HERO_TEXTS.map((_, i) => (
            <button
              key={i}
              className={`htdot ${i === heroIdx ? 'htdot-on' : ''}`}
              onClick={() => { setHeroAnim(false); setTimeout(() => { setHeroIdx(i); setHeroAnim(true) }, 300) }}
              role="tab"
              aria-selected={i === heroIdx}
              aria-label={`Hero text ${i + 1}`}
            />
          ))}
        </div>

        {/* Scroll hint */}
        <div className="hero-scroll-hint" aria-hidden="true">
          <div className="scroll-mouse"><div className="scroll-wheel" /></div>
          <span>Scroll</span>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          SECTION 2 — SERVICE CARD (Car with Driver only)
         ════════════════════════════════════════════════ */}
      <section className="hp-section" id="services">
        <div className="container">
          <div className="hp-section-head">
            <span className="hp-eyebrow">What We Offer</span>
            <h2 className="hp-title">Our Service</h2>
            <p className="hp-subtitle">
              Premium car with driver — the only service designed around your complete comfort.
            </p>
          </div>

          <div ref={svcRef} className={`svc-single-wrap reveal-up ${svcVis ? 'in-view' : ''}`}>
            <div className="svc-single-card">
              <div className="svc-single-img-col">
                <img
                  src="https://images.unsplash.com/photo-1549924231-f129b911e442?w=800&q=80&auto=format&fit=crop"
                  alt="VIAROAD Car with Driver service"
                  className="svc-single-img"
                  loading="lazy"
                />
                <div className="svc-single-img-overlay" />
                <span className="svc-single-badge">Premium Service</span>
              </div>

              <div className="svc-single-body">
                <span className="svc-single-icon">🚗</span>
                <h3 className="svc-single-title">Car with Driver</h3>
                <p className="svc-single-desc">
                  Book a clean, air-conditioned car with a verified, professional driver.
                  Perfect for airport transfers, corporate travel, outstation trips and family
                  journeys. Our drivers are trained for safety, punctuality and hospitality.
                </p>

                <ul className="svc-single-features">
                  {[
                    '❄️  AC Sedan / SUV',
                    '👨‍✈️  Verified Professional Driver',
                    '🗺️  City & Outstation Rides',
                    '✈️  Airport Pick-up & Drop',
                    '📅  Book Up to 90 Days Ahead',
                    '💳  UPI QR or Cash Payment',
                    '📚  In-Car Book Library',
                    '💆  Passenger Seat Massager',
                  ].map(f => (
                    <li key={f}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="svc-single-actions">
                  <Link to="/book" className="svc-primary-btn">
                    Book a Car Now →
                  </Link>
                  <a href="tel:9867998094" className="svc-call-btn">
                    📞 Call 9867998094
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          SECTION 3 — WHAT MAKES US UNIQUE
         ════════════════════════════════════════════════ */}
      <section className="hp-section hp-section-dark" id="unique">
        <div className="container">
          <div className="hp-section-head hp-head-light">
            <span className="hp-eyebrow hp-eyebrow-gold">Premium Experience</span>
            <h2 className="hp-title hp-title-white">What Makes Us Unique</h2>
            <p className="hp-subtitle hp-subtitle-light">
              We don't just drive you — we give you an experience. Every VIAROAD car comes
              with these luxury amenities as standard, at no extra cost.
            </p>
          </div>

          <div
            ref={uniqRef}
            className={`unique-layout reveal-up ${uniqVis ? 'in-view' : ''}`}
          >
            {/* Seat image */}
            <div className="unique-img-col">
              <div className="unique-img-frame">
                <img
                  src={ownerAndSeat}
                  alt="VIAROAD premium backseat amenities — book library, massager, feedback diary, safety box"
                  className="unique-photo"
                  loading="lazy"
                />
                <div className="unique-photo-shine" />
                <div className="feature-pill pill-1">📚 Book Library</div>
                <div className="feature-pill pill-2">💆 Seat Massager</div>
                <div className="feature-pill pill-3">📝 Feedback Diary</div>
                <div className="feature-pill pill-4">🛡️ Safety Box</div>
              </div>
            </div>

            {/* Feature list */}
            <div className="unique-features-col">
              {AMENITIES.map((f, i) => (
                <div
                  className={`ufeat-card reveal-up ${uniqVis ? 'in-view' : ''}`}
                  key={f.title}
                  style={{ transitionDelay: `${0.08 + i * 0.07}s` }}
                >
                  <span className="ufeat-icon">{f.icon}</span>
                  <div className="ufeat-text">
                    <h4>{f.title}</h4>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <blockquote className="unique-quote">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="#c9a84c" opacity="0.6">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <p>Every detail is designed with <strong>you</strong> in mind. Because you deserve more than just a ride.</p>
            <cite>— Sunol Durai, Founder · VIAROAD</cite>
          </blockquote>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          SECTION 4 — WHY CHOOSE US
         ════════════════════════════════════════════════ */}
      <section className="hp-section hp-section-grey">
        <div className="container">
          <div className="hp-section-head">
            <span className="hp-eyebrow">Why VIAROAD</span>
            <h2 className="hp-title">Why Customers Choose Us</h2>
            <p className="hp-subtitle">We've thought about every detail so you don't have to.</p>
          </div>

          <div className="why-grid" ref={whyRef}>
            {[
              { icon: '🛡️', t: 'Safety First',          d: 'Verified drivers, women safety kit, 24/7 support. Your safety is our highest priority.' },
              { icon: '📚', t: 'In-Car Book Library',    d: 'Curated books right in the backseat. Turn every journey into a learning experience.' },
              { icon: '💆', t: 'Passenger Massager',     d: 'Built-in seat massager for backseat passengers. Even long drives feel comfortable.' },
              { icon: '💰', t: 'Transparent Pricing',    d: 'No hidden charges. See your full fare before you confirm. Zero surprises.' },
              { icon: '📝', t: 'Feedback Diary',         d: 'Write your experience right inside the car. We read every note and improve.' },
              { icon: '⚡', t: '2-Minute Booking',       d: 'Select pickup, choose time, pay via UPI or cash. Done in under 2 minutes.' },
            ].map((w, i) => (
              <div
                className={`why-card reveal-up ${whyVis ? 'in-view' : ''}`}
                key={w.t}
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <span className="why-icon">{w.icon}</span>
                <h4>{w.t}</h4>
                <p>{w.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          SECTION 5 — HOW IT WORKS
         ════════════════════════════════════════════════ */}
      <section className="hp-section">
        <div className="container">
          <div className="hp-section-head">
            <span className="hp-eyebrow">Simple Process</span>
            <h2 className="hp-title">How It Works</h2>
            <p className="hp-subtitle">Four easy steps to your next comfortable journey.</p>
          </div>

          <div className="how-grid" ref={howRef}>
            {[
              { n: '1', t: 'Create Account', d: 'Sign up free with your name, email and mobile. Takes less than 60 seconds.' },
              { n: '2', t: 'Fill Details',   d: 'Enter pickup location, destination, date and time.' },
              { n: '3', t: 'Pay',            d: 'Scan our UPI QR code and pay online, or choose cash on arrival.' },
              { n: '4', t: 'Ride & Enjoy',   d: 'Admin confirms, driver arrives on time. Sit back and enjoy the experience!' },
            ].map((s, i) => (
              <div
                className={`how-step reveal-up ${howVis ? 'in-view' : ''}`}
                key={s.n}
                style={{ transitionDelay: `${i * 0.12}s` }}
              >
                <div className="how-num">{s.n}</div>
                {i < 3 && <div className="how-connector" aria-hidden="true" />}
                <h4 className="how-title">{s.t}</h4>
                <p className="how-desc">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          SECTION 6 — FLEET PREVIEW
         ════════════════════════════════════════════════ */}
      {vehicles.length > 0 && (
        <section className="hp-section hp-section-grey">
          <div className="container">
            <div className="hp-section-head">
              <span className="hp-eyebrow">Available Now</span>
              <h2 className="hp-title">Our Fleet</h2>
              <p className="hp-subtitle">All verified, well-maintained and ready for your next journey.</p>
            </div>
            <div className="fleet-row">
              {vehicles.slice(0, 3).map(v => <VehicleCard key={v.id} vehicle={v} />)}
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════
          SECTION 7 — STATS
          Rides Completed = seed 20 + real DB count
         ════════════════════════════════════════════════ */}
      <section className="stats-section" ref={statsRef}>
        <div className="container">
          <div className="stats-row">
            {[
              { n: 500,          s: '+', l: 'Happy Customers',   e: '😊' },
              { n: ridesCompleted, s: '+', l: 'Rides Completed',  e: '🚗' },
              { n: 99,           s: '%', l: 'Satisfaction Rate', e: '💯' },
              { n: 3,            s: '',  l: 'Premium Services',  e: '⭐' },
            ].map(x => (
              <div
                className={`stat-box reveal-up ${statsVis ? 'in-view' : ''}`}
                key={x.l}
              >
                <span className="stat-emoji">{x.e}</span>
                <div className="stat-num">
                  {statsVis ? <Counter end={x.n} suffix={x.s} /> : `0${x.s}`}
                </div>
                <div className="stat-label">{x.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          SECTION 8 — OWNER
         ════════════════════════════════════════════════ */}
      <section className="hp-section" ref={ownerRef}>
        <div className="container">
          <div className={`owner-layout reveal-up ${ownerVis ? 'in-view' : ''}`}>

            <div className="owner-photo-col">
              <div className="owner-photo-frame">
                <img
                  src={ownerAndSeat}
                  alt="Sunol Durai — Founder & CEO of VIAROAD"
                  className="owner-photo"
                  loading="lazy"
                />
                <div className="owner-photo-card">
                  <strong>Sunol Durai</strong>
                  <span>Founder & CEO</span>
                </div>
              </div>
            </div>

            <div className="owner-text-col">
              <span className="hp-eyebrow">Meet the Founder</span>
              <h2 className="hp-title" style={{ textAlign: 'left' }}>The Man Behind VIAROAD</h2>
              <div className="owner-rule" />
              <p className="owner-para">
                VIAROAD was born from a personal experience of uncomfortable, unsafe and soulless
                cab rides. I wanted to change that. Every book in our library, every feature in
                our backseat comes from one belief:
              </p>
              <div className="owner-belief">
                "Every passenger deserves to feel safe, comfortable and respected."
              </div>
              <p className="owner-para">
                Our cars don't just transport you — they give you an experience. The book library,
                the massager, the feedback diary, the women's safety kit — these aren't extras.
                They are our standard.
              </p>

              <div className="owner-stats-row">
                <div className="ostat"><strong>500+</strong><span>Customers</span></div>
                <div className="ostat"><strong>1</strong><span>Service</span></div>
                <div className="ostat"><strong>100%</strong><span>Safe Rides</span></div>
              </div>

              <a href="tel:9867998094" className="owner-cta-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.38 2 2 0 0 1 3.62 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.77-.77a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Speak to Sunol: 9867998094
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          SECTION 9 — REVIEWS
         ════════════════════════════════════════════════ */}
      <section className="hp-section hp-section-grey">
        <div className="container">
          <div className="hp-section-head">
            <span className="hp-eyebrow">Real Feedback</span>
            <h2 className="hp-title">What Our Customers Say</h2>
            <p className="hp-subtitle">Honest words from people who've ridden with VIAROAD.</p>
          </div>

          <div className="reviews-track">
            {reviews.map((r, i) => (
              <div
                key={r.id || i}
                className={`review-card ${i === reviewIdx ? 'rcard-active' : ''}`}
                aria-hidden={i !== reviewIdx}
              >
                <div className="rcard-top">
                  <div className="rcard-avatar">{(r.name || r.customer_name || 'C').charAt(0)}</div>
                  <div>
                    <div className="rcard-name">{r.name || r.customer_name}</div>
                    <div className="rcard-service">{r.service || r.service_type?.replace(/_/g, ' ')}</div>
                  </div>
                  <Stars n={r.rating} />
                </div>
                <p className="rcard-text">"{r.text || r.comment}"</p>
              </div>
            ))}
          </div>

          <div className="review-dots">
            {reviews.map((_, i) => (
              <button
                key={i}
                className={`rdot ${i === reviewIdx ? 'rdot-on' : ''}`}
                onClick={() => setReviewIdx(i)}
                aria-label={`Review ${i + 1}`}
              />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <Link to="/reviews" className="outline-btn">View All Reviews →</Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          SECTION 10 — FINAL CTA
         ════════════════════════════════════════════════ */}
      <section className="cta-section">
        <div className="cta-bg-img" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400&q=60&auto=format&fit=crop"
            alt=""
            loading="lazy"
          />
          <div className="cta-overlay" />
        </div>
        <div className="container cta-content">
          <h2 className="cta-title">Ready for Your Next Journey?</h2>
          <p className="cta-desc">Book in minutes. Experience the luxury you deserve.</p>
          <div className="cta-btns">
            <Link to="/book" className="cta-primary-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              Book a Ride Now
            </Link>
            <Link to="/services" className="cta-ghost-btn">Explore Services</Link>
          </div>
        </div>
      </section>

    </div>
  )
}
