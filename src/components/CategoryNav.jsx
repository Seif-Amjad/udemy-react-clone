import React, { useRef, useState, useEffect } from 'react'
const categories = ['Artificial Intelligence (AI)','Python','Microsoft Excel','AI Agents & Agentic AI','Digital Marketing','Amazon AWS']
export default function CategoryNav(){
  const [active, setActive] = useState(0)
  const containerRef = useRef(null)
  const btnRefs = useRef([])
  useEffect(()=>{
    const keyHandler = (e)=>{
      if(e.key==='ArrowRight') setActive(i=>Math.min(i+1,categories.length-1))
      if(e.key==='ArrowLeft') setActive(i=>Math.max(i-1,0))
    }
    const el = containerRef.current
    el && el.addEventListener('keydown', keyHandler)
    return ()=> el && el.removeEventListener('keydown', keyHandler)
  },[])
  useEffect(()=>{
    const btn = btnRefs.current[active]
    btn && btn.scrollIntoView({behavior:'smooth',inline:'center'})
  },[active])
  return (
    <nav className="category-nav" ref={containerRef} tabIndex={0} aria-label="Categories">
      {categories.map((c,i)=> (
        <div
          key={c}
          role="button"
          ref={el=>btnRefs.current[i]=el}
          className={'category-item'+(i===active ? ' active' : '')}
          onClick={()=>setActive(i)}
        >{c}</div>
      ))}
    </nav>
  )
}
