import { useEffect } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { initReveal } from './components/Reveal.jsx';
import { initMotion } from './components/Motion.js';

// Hydrates the pre-rendered page so every interaction works, then starts scroll reveals.
function App({ Page }) {
  useEffect(() => { window.__hydrated = true; initReveal(); initMotion(); }, []);
  return <Page />;
}

export function boot(pages) {
  const Page = pages[window.__PAGE__];
  const root = document.getElementById('root');
  if (Page && root) hydrateRoot(root, <App Page={Page} />);
}
