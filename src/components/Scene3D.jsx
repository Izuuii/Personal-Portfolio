import { useEffect, useRef, useState } from 'react';

/**
 * Loads a Three.js scene shortly before it scrolls into view.
 * `fallback` stays on screen until the scene is ready, and for good if WebGL is unavailable.
 */
export default function Scene3D({ load, options, apiRef, fallback = null, className = '', ...rest }) {
  const host = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let gone = false;
    let api = null;
    const near = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      try {
        const { default: mount } = await load();
        if (gone) return;
        api = await mount(host.current, options);
        if (gone) { api.dispose(); return; }
        if (apiRef) apiRef.current = api;
        setReady(true);
      } catch (error) {
        console.warn('3D scene unavailable, showing the fallback.', error);
      }
    }, { rootMargin: '300px' });
    near.observe(host.current);
    return () => {
      gone = true;
      near.disconnect();
      api?.dispose();
      if (apiRef) apiRef.current = null;
      setReady(false);
    };
    // The scene is mounted once; its options never change while it is on screen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={className} {...rest}>
      <div ref={host} className="absolute inset-0" aria-hidden="true" />
      {!ready && fallback}
    </div>
  );
}
