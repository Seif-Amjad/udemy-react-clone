import React from 'react'
export default function Trusted(){
  const logos = ['/images/volkswagen_logo.svg','/images/samsung_logo.svg','/images/cisco_logo.svg','/images/vimeo_logo_resized-2.svg','/images/ericsson_logo.svg']
  return (
    <section className="trusted-section">
      <div className="trusted-inner">
        <p className="muted center">Trusted by thousands of companies and millions of learners</p>
        <div className="logo-row">
          {logos.map((l,i)=>(<img src={l} key={i} className="company-logo" alt="logo" />))}
        </div>
      </div>
    </section>
  )
}
