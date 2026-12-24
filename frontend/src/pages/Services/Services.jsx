/**
 * Services Page – VIAROAD
 * ════════════════════════════════════════════
 * Shows ONLY the Car with Driver service (as requested).
 * Bike with Driver and Self-Drive Bike Rental removed from this page.
 *
 * Layout:
 *  1. Page banner
 *  2. Hero service section — full-width with video background
 *  3. What's included — feature grid
 *  4. How it works — 4 steps
 *  5. Luxury amenities — the unique seat features
 *  6. Available fleet — cars only
 *  7. Pricing note + CTA
 */

import React, { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'
import VehicleCard from '../../components/VehicleCard/VehicleCard'
import LoadingSpinner from '../../components/Notification/LoadingSpinner'
import ownerAndSeat from '../../assets/images/owner-and-seat.jpg'
import './Services.css'

/* ── Luxury amenities (unique to VIAROAD) ── */
const AMENITIES = [
  { icon: '📚', title: 'In-Car Book Library',      desc: 'Curated books right in your backseat pocket — Atomic Habits, Psychology of Money and more.' },
  { icon: '💆', title: 'Passenger Seat Massager',  desc: 'Built-in backseat massager so even long drives leave you refreshed, not tired.' },
  { icon: '📝', title: 'Feedback & Complaint Diary', desc: 'Your voice matters. Write your feedback right inside the car and we act on it.' },
  { icon: '🛡️', title: 'Women Safety Box',         desc: 'A dedicated safety kit in every car. Because safety is never optional.' },
  { icon: '☕', title: 'Snacks & Coffee Corner',    desc: 'Grab a Kopikot or a quick snack from the in-car corner on longer trips.' },
  { icon: '🎵', title: 'Music & AUX / USB',         desc: 'Connect your phone via AUX or USB and play your own playlist throughout the journey.' },
]

/* ── Car features ── */
const CAR_FEATURES = [
  { icon: '❄️',  title: 'Air Conditioned',          desc: 'Fully air-conditioned sedan or SUV for a comfortable ride in any weather.' },
  { icon: '👨‍✈️', title: 'Verified Professional Driver', desc: 'Background-checked, trained and courteous drivers on every booking.' },
  { icon: '🗺️',  title: 'City & Outstation Rides',  desc: 'Book for city commutes, airport transfers, outstation trips and corporate travel.' },
  { icon: '📱',  title: 'UPI or Cash Payment',       desc: 'Scan our QR code and pay online, or simply pay cash at the end of your journey.' },
  { icon: '📅',  title: 'Book Up to 90 Days Ahead', desc: 'Plan in advance. Book your ride up to three months before your journey date.' },
  { icon: '⚡',  title: '2-Minute Booking',          desc: 'Enter pickup, destination, pick a time and confirm. Done in under 2 minutes.' },
]

export default function Services() {
  const [vehicles, setVehicles] = useState([])
  const [loading, setLoading]   = useState(true)
  const videoRef                = useRef(null)

  useEffect(() => {
    // Only fetch car with driver vehicles
    api.get('/vehicles?category=car_with_driver&available=true')
      .then(r => setVehicles(r.data.data.vehicles || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="services-page">

      {/* ══════════════════════════════════════
          HERO — VIDEO BACKGROUND
         ══════════════════════════════════════ */}
      <div className="services-hero">
        {/* Autoplay muted video — premium car footage from free CDN */}
        <video
          ref={videoRef}
          className="services-hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&q=60&auto=format&fit=crop"
        >
          {/*
            Free-to-use car interior / exterior driving video.
            Source: Pexels (royalty-free).
            In production replace with your own branded video for best results.
          */}
          <source
            src="https://www.pexels.com/download/video/3571264/"
            type="video/mp4"
          />
          {/* Fallback poster image shown if video can't load */}
        </video>
        <div className="services-hero-overlay" />

        <div className="container services-hero-content">
          <span className="svc-eyebrow">
            <span className="svc-eyebrow-line" />
            Premium Car Service
          </span>
          <h1 className="services-hero-title">
            Car with Driver
          </h1>
          <p className="services-hero-subtitle">
            Comfortable. Professional. Reliable. — Book a verified driver and
            an air-conditioned car for city rides, airport transfers, outstation
            trips and everything in between. With luxury amenities built in.
          </p>
          <div className="services-hero-actions">
            <Link to="/book" className="svc-btn-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
              Book a Car Now
            </Link>
            <a href="tel:9867998094" className="svc-btn-ghost">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.38 2 2 0 0 1 3.62 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.77-.77a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              Call 9867998094
            </a>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          WHAT'S INCLUDED
         ══════════════════════════════════════ */}
      <section className="svc-section">
        <div className="container">
          <div className="svc-section-head">
            <span className="svc-tag">What You Get</span>
            <h2 className="svc-heading">Everything Included in Every Ride</h2>
            <p className="svc-subtext">
              No add-ons. No upsells. Every feature below comes standard
              with every VIAROAD Car with Driver booking.
            </p>
          </div>

          <div className="features-grid">
            {CAR_FEATURES.map((f, i) => (
              <div className="feat-card" key={f.title} style={{ animationDelay: `${i * 0.07}s` }}>
                <span className="feat-icon">{f.icon}</span>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          BOOKING REQUIREMENTS
         ══════════════════════════════════════ */}
      <section className="svc-section svc-section-grey">
        <div className="container">
          <div className="booking-req-layout">

            <div className="booking-req-text">
              <span className="svc-tag">How to Book</span>
              <h2 className="svc-heading">What You Need to Book</h2>
              <p style={{color:'#64748b', lineHeight:'1.8', marginBottom:'28px'}}>
                Booking a car with VIAROAD takes under 2 minutes. Here's
                everything you'll need to provide when placing your booking.
              </p>

              <ul className="booking-req-list">
                {[
                  { icon:'📍', label:'Pickup Location',       note:'Full address or landmark' },
                  { icon:'🏁', label:'Destination',            note:'Where you are going' },
                  { icon:'📅', label:'Journey Date',           note:'Up to 90 days in advance' },
                  { icon:'🕐', label:'Pickup Time',            note:'Select from available slots' },
                  { icon:'👥', label:'Number of Passengers',   note:'Up to 4 passengers' },
                  { icon:'💬', label:'Special Instructions',   note:'Any notes for the driver' },
                  { icon:'💳', label:'Payment Method',         note:'UPI QR code or Cash' },
                ].map(item => (
                  <li key={item.label}>
                    <span className="req-icon">{item.icon}</span>
                    <div>
                      <strong>{item.label}</strong>
                      <span>{item.note}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <Link to="/book" className="svc-btn-primary" style={{marginTop:'28px', display:'inline-flex'}}>
                Book Your Car Now →
              </Link>
            </div>

            <div className="booking-req-visual">
              <div className="booking-steps-card">
                <h4>4 Simple Steps</h4>
                {[
                  { n:'1', t:'Create Account',  d:'Register free in under a minute.' },
                  { n:'2', t:'Fill Details',     d:'Enter pickup, destination and time.' },
                  { n:'3', t:'Pay',              d:'UPI QR code or cash on arrival.' },
                  { n:'4', t:'Ride & Enjoy',     d:'Driver arrives. Sit back and relax.' },
                ].map(s => (
                  <div className="booking-step-row" key={s.n}>
                    <div className="bstep-num">{s.n}</div>
                    <div className="bstep-text">
                      <strong>{s.t}</strong>
                      <span>{s.d}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          LUXURY AMENITIES — THE UNIQUE SECTION
         ══════════════════════════════════════ */}
      <section className="svc-section svc-section-dark">
        <div className="container">
          <div className="svc-section-head">
            <span className="svc-tag svc-tag-gold">What Makes Us Different</span>
            <h2 className="svc-heading svc-heading-white">
              Luxury Amenities in Every Car
            </h2>
            <p className="svc-subtext svc-subtext-light">
              We don't just drive you — we give you an experience.
              These premium features are built into every VIAROAD car, at no extra cost.
            </p>
          </div>

          <div className="amenities-layout">
            {/* Left: photo */}
            <div className="amenities-photo-col">
              <div className="amenities-photo-frame">
                <img
                  src={ownerAndSeat}
                  alt="VIAROAD premium backseat amenities"
                  className="amenities-photo"
                  loading="lazy"
                />
                <div className="amenities-photo-label">
                  <span>📸 Our actual backseat setup</span>
                </div>
              </div>
            </div>

            {/* Right: feature list */}
            <div className="amenities-list-col">
              {AMENITIES.map((a, i) => (
                <div className="amenity-row" key={a.title} style={{ animationDelay: `${i * 0.07}s` }}>
                  <span className="amenity-icon">{a.icon}</span>
                  <div className="amenity-text">
                    <h4>{a.title}</h4>
                    <p>{a.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          AVAILABLE FLEET
         ══════════════════════════════════════ */}
      <section className="svc-section">
        <div className="container">
          <div className="svc-section-head">
            <span className="svc-tag">Ready to Ride</span>
            <h2 className="svc-heading">Our Available Cars</h2>
            <p className="svc-subtext">
              All vehicles are verified, well-maintained and ready for your next journey.
            </p>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : vehicles.length === 0 ? (
            <div className="svc-empty">
              <span>🚗</span>
              <p>No cars available right now. Please contact us directly.</p>
              <a href="tel:9867998094" className="svc-btn-primary">Call 9867998094</a>
            </div>
          ) : (
            <div className="fleet-grid">
              {vehicles.map(v => <VehicleCard key={v.id} vehicle={v} />)}
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════
          PRICING & CTA
         ══════════════════════════════════════ */}
      <section className="svc-section svc-section-grey">
        <div className="container">
          <div className="pricing-cta-box">
            <div className="pricing-cta-text">
              <h3>💰 Transparent Pricing</h3>
              <p>
                All prices are shown upfront — base fare, per-km rate and any
                additional charges — <strong>before you confirm your booking</strong>.
                No hidden costs. No surprises.
              </p>
              <p style={{marginTop:'10px'}}>
                For outstation quotes or special requirements, call us directly at{' '}
                <a href="tel:9867998094"><strong>9867998094</strong></a>.
              </p>
            </div>
            <div className="pricing-cta-action">
              <Link to="/book" className="svc-btn-primary svc-btn-lg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
                Book a Car Now
              </Link>
              <p className="pricing-note">Admin approval required for every booking.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
