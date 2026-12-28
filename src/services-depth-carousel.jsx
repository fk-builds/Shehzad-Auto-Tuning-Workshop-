import {createRoot} from 'react-dom/client';
import {useState} from 'react';
import DepthCarousel from './components/DepthCarousel.jsx';

const root=document.getElementById('satw-services-reel');
const source=[...document.querySelectorAll('.srv-card')];
const services=source.map((card,index)=>({
  title:card.querySelector('.srv-card-title')?.textContent.trim()||`Workshop service ${index+1}`,
  category:card.querySelector('.srv-card-meta span:last-child')?.textContent.trim()||'Workshop service',
  description:card.querySelector('.srv-card-desc')?.textContent.trim()||'',
  points:[...card.querySelectorAll('.srv-card-points li')].map(el=>el.textContent.trim()),
  image:card.querySelector('.srv-card-media img')?.getAttribute('src')||'/imgs/hero.jpg',
  alt:card.querySelector('.srv-card-media img')?.getAttribute('alt')||'',
  bookText:card.querySelector('.srv-card-book')?.textContent.trim()||'Book service',
  bookHref:card.querySelector('.srv-card-book')?.getAttribute('href')||'/book-appointment',
  detailText:card.querySelector('.srv-card-link')?.textContent.trim()||'Details →',
  detailHref:card.querySelector('.srv-card-link')?.getAttribute('href')||'/contact/'
}));
if(root&&services.length){
  function ServicesShowcase(){const [active,setActive]=useState(0);const item=services[active]||services[0];return <div className="services-depth-layout"><div className="services-depth-visual"><DepthCarousel items={services} cardWidth={310} cardHeight={390} radius={18} depth={190} spread={74} tilt={18} tiltDirection="right" perspective={1350} visibleCards={3} falloff={.22} blur={4} duration={720} autoplay autoplayDelay={4200} loop showControls showIndicators onChange={index=>setActive(index)}/></div><article className="services-depth-copy" aria-live="polite"><div className="services-depth-kicker">{item.category}</div><h3>{item.title}</h3><p>{item.description}</p><div className="services-depth-meta">What we check / provide</div><ul>{item.points.map((point,index)=><li key={`${index}-${point}`}>{point}</li>)}</ul><div className="services-depth-actions"><a href={item.bookHref}>{item.bookText} ↗</a><a href={item.detailHref}>{item.detailText}</a></div><p className="services-depth-hint">Swipe, drag, or use the arrows to explore all {services.length} services.</p></article></div>;}
  createRoot(root).render(<ServicesShowcase/>);
}
