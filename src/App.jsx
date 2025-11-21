import React from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import CategoryNav from './components/CategoryNav.jsx'
import CourseCarousel from './components/CourseCarousel.jsx'
import Trusted from './components/Trusted.jsx'
import { courses } from './data/courses.js'

export default function App(){
  return (
    <div className="site-root">
      <Navbar />
      <Hero />

      {/* ⭐ Added text section here */}
      <div className="skills-header container">
        <h2>Learn essential career and life skills</h2>
        <p>
          From critical skills to technical topics, Udemy supports your professional development.
        </p>
      </div>

      <main>
        <section className="container">
          <CategoryNav />
          <CourseCarousel items={courses} />
          <Trusted />
        </section>
      </main>
    </div>
  )
}
