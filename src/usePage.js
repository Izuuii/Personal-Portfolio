import { useCallback, useEffect, useState } from 'react';

const NAME = 'Dan Denver De Leon';
const TITLES = {
  home: `${NAME} | AI-Native Front-End & Full Stack Developer`,
  projects: `Projects | ${NAME}`,
  experience: `Experience | ${NAME}`,
  stack: `Tech Stack | ${NAME}`,
  certifications: `Certifications | ${NAME}`,
};

export const pathOf = (page) => (page === 'home' ? '/' : `/${page}`);

const pageFromUrl = () => {
  const page = window.location.pathname.replace(/^\/|\/$/g, '');
  return page in TITLES && page !== 'home' ? page : 'home';
};

/** The current page, kept in step with the address bar so every page can be linked to. */
export function usePage() {
  const [page, setPage] = useState(pageFromUrl);

  useEffect(() => {
    const onPop = () => setPage(pageFromUrl());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => { document.title = TITLES[page]; }, [page]);

  const goTo = useCallback((next) => {
    if (pathOf(next) !== window.location.pathname) window.history.pushState(null, '', pathOf(next));
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return [page, goTo];
}
