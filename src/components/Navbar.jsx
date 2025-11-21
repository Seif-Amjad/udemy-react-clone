import React from 'react'
export default function Navbar(){
  return (
    <header className="navbar">
      <div className="nav-inner">
        <div className="nav-left">
          <div className="brand">Udemy</div>
          <button className="explore">Explore</button>
        </div>
        <div className="nav-center">
          <input className="search" placeholder="Search for anything" aria-label="Search" />
        </div>
        <div className="nav-right">
          <nav className="nav-links">
            <a>Plans & Pricing</a>
            <a>Udemy Business</a>
            <a>Teach on Udemy</a>
          </nav>
          <div className="auth">
            <button className="btn-outline">Log in</button>
            <button className="btn-primary">Sign up</button>
          </div>
        </div>
      </div>
    </header>
  )
}
