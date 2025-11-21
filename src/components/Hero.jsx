import React from 'react'
export default function Hero(){
  return (
    <section className="hero-full">
      <div className="hero-inner">
        <div className="promo-box">
          <h1>Learn more, spend less — Black Friday Sale</h1>
          <p className="muted">Sitewide savings on thousands of courses.</p>
          <button className="btn-primary">Learn more</button>
        </div>
        <div className="hero-visual">
          <img src="/images/purpleUdemyPicture.jpg" alt="hero" />
        </div>
      </div>
    </section>
  )
}
