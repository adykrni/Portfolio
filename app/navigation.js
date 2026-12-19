'use client';

import { useEffect, useState } from 'react';

function ExternalIcon() {
  return <svg className="external-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M12.25 7.58333V11.0833C12.25 11.3928 12.1271 11.6895 11.9083 11.9083C11.6895 12.1271 11.3928 12.25 11.0833 12.25H2.91667C2.60725 12.25 2.3105 12.1271 2.09171 11.9083C1.87292 11.6895 1.75 11.3928 1.75 11.0833V2.91667C1.75 2.60725 1.87292 2.3105 2.09171 2.09171C2.3105 1.87292 2.60725 1.75 2.91667 1.75H6.41667" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/><path d="M12.25 1.75L7 7M8.75 1.75H12.25V5.25" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export default function Navigation() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY;
    let anchorY = lastY;
    let direction = 0;
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      const nextDirection = Math.sign(y - lastY);
      if (nextDirection && nextDirection !== direction) { direction = nextDirection; anchorY = lastY; }
      if (y < 80) setHidden(false);
      else if (Math.abs(y - anchorY) >= 8) {
        setHidden(direction > 0);
        anchorY = y;
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <nav className={`nav${hidden ? ' nav-hidden' : ''}`} aria-label="Main navigation"><a className="nav-work" href="/#work">Work</a><a className="nav-about" href="/#about">About</a><a className="nav-resume" href="/resume">Resume</a><a className="nav-email" href="mailto:adityakulkarni1894@gmail.com">Email <ExternalIcon /></a><a className="nav-linkedin" href="https://www.linkedin.com/in/adityakulkarni181194/" target="_blank" rel="noopener noreferrer">LinkedIn <ExternalIcon /></a></nav>;
}
