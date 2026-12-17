'use client';

import { useRef, useState } from 'react';

const pastProjects = [
  { name: 'myAudi app', description: 'Shipped dashboard and management features to improve the connected vehicle experience for Audi owners via the myAudi app.', linkLabel: 'myAudi app', href: 'https://www.audi.co.uk/en/owners/audi-connect/my-audi/' },
  { name: 'Audi - Alpha DS', description: 'Refactored the design system to ship the new visual language for Audi’s web and app product teams.', linkLabel: 'Audi website', href: 'https://www.audi.de/de/' },
  { name: 'Adidas CLICK', description: 'Redesigned the Athlete management dashboard by improving the buying experience for the athlete managers.' },
  { name: 'KLM Holidays', description: 'Shipped a 0→1 design system for KLM holidays resulting in faster development cycles for product teams.' },
];

function ExternalIcon() {
  return <svg className="past-external-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M12.25 7.58333V11.0833C12.25 11.3928 12.1271 11.6895 11.9083 11.9083C11.6895 12.1271 11.3928 12.25 11.0833 12.25H2.91667C2.60725 12.25 2.3105 12.1271 2.09171 11.9083C1.87292 11.6895 1.75 11.3928 1.75 11.0833V2.91667C1.75 2.60725 1.87292 2.3105 2.09171 2.09171C2.3105 1.87292 2.60725 1.75 2.91667 1.75H6.41667" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/><path d="M12.25 1.75L7 7M8.75 1.75H12.25V5.25" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export default function PastProjects() {
  const [open, setOpen] = useState(true);
  const panelRef = useRef(null);
  const innerRef = useRef(null);
  const frameRef = useRef(null);

  function toggle() {
    const panel = panelRef.current;
    const next = !open;
    if (!panel || !innerRef.current) return;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      panel.style.height = next ? 'auto' : '0px';
      setOpen(next);
      return;
    }
    panel.style.height = panel.getBoundingClientRect().height + 'px';
    void panel.offsetHeight;
    setOpen(next);
    frameRef.current = requestAnimationFrame(() => {
      panel.style.height = (next ? innerRef.current.scrollHeight : 0) + 'px';
      frameRef.current = null;
    });
  }

  function finish(event) {
    if (event.target === panelRef.current && event.propertyName === 'height' && open) {
      panelRef.current.style.height = 'auto';
    }
  }

  return <section className="past" aria-label="Past projects">
    <button type="button" className="past-button" aria-expanded={open} aria-controls="past-projects-panel" onClick={toggle}>
      <span className="past-dot" aria-hidden="true" />See past projects <span className={`past-toggle${open ? ' is-open' : ''}`} aria-hidden="true">+</span>
    </button>
    <div id="past-projects-panel" ref={panelRef} className={`past-panel${open ? ' is-open' : ''}`} inert={!open} onTransitionEnd={finish}>
      <div className="past-panel-inner" ref={innerRef}><div className="past-list">{pastProjects.map(({name, description, linkLabel, href}) => <article className="past-project" key={name}><h2>{name}</h2><p>{description}</p>{href && <a className="past-link-placeholder" href={href} target="_blank" rel="noopener noreferrer">{linkLabel} <ExternalIcon /></a>}</article>)}</div></div>
    </div>
  </section>;
}
