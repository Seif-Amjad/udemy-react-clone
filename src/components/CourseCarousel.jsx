import React, { useRef, useEffect } from 'react'
export default function CourseCarousel({ items }){
  const ref = useRef(null)
  const scrollByCard = (dir)=>{
    const carousel = ref.current
    if(!carousel) return
    const card = carousel.querySelector('.course-card')
    const gap = parseInt(getComputedStyle(carousel).gap) || 20
    const cardW = card.getBoundingClientRect().width + gap
    carousel.scrollBy({left: dir * cardW, behavior: 'smooth'})
  }
  useEffect(()=>{
    const carousel = ref.current
    const update = ()=>{
      const max = carousel.scrollWidth - carousel.clientWidth - 1
      const leftBtn = carousel.parentElement.querySelector('.carousel-arrow.left')
      const rightBtn = carousel.parentElement.querySelector('.carousel-arrow.right')
      if(carousel.scrollLeft<=0) leftBtn.setAttribute('hidden',''); else leftBtn.removeAttribute('hidden')
      if(carousel.scrollLeft>=max) rightBtn.setAttribute('hidden',''); else rightBtn.removeAttribute('hidden')
    }
    update()
    carousel.addEventListener('scroll', update)
    window.addEventListener('resize', update)
    return ()=>{ carousel.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  },[])
  return (
    <section className="courses-section">
      <div className="section-header"><h3>Skills to transform your career and life</h3></div>
      <div className="carousel-wrap">
        <button className="carousel-arrow left" onClick={()=>scrollByCard(-1)} aria-label="Previous">&lt;</button>
        <div className="carousel" ref={ref} tabIndex={0}>
          {items.map(it=> (
            <article className="course-card" key={it.title}>
              <div className="thumb"><img src={it.image} alt={it.title} /></div>
              <div className="info">
                <div className="course-title">{it.title}</div>
                <div className="meta">{it.instructor}</div>
                <div className="price">{it.price}</div>
              </div>
            </article>
          ))}
        </div>
        <button className="carousel-arrow right" onClick={()=>scrollByCard(1)} aria-label="Next">&gt;</button>
      </div>
    </section>
  )
}
