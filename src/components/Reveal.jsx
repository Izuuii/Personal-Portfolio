import { useEffect, useRef, useState } from 'react';

/** Fades its content up the first time it scrolls into view. */
export default function Reveal({ delay = 0, className = '', children }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); seen.disconnect(); }
    }, { rootMargin: '0px 0px -6% 0px' });
    seen.observe(ref.current);
    return () => seen.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${shown ? 'is-shown' : ''} ${className}`} style={{ '--reveal-delay': `${delay}ms` }}>
      {children}
    </div>
  );
}
