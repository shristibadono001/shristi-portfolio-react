import { useEffect, useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Beyond from './components/Beyond';
import Contact from './components/Contact';
import Zoom from './components/Zoom';
import Campaign from './components/Campaign';
import Marketing from './components/Marketing';
import Spendly from './components/Spendly';
import Edge from './components/Edge';
import Stories from './components/Stories';
import Resume from './components/Resume';

const PAGES = ["campaign", "marketing", "spendly", "edge", "stories", "resume"];
const getHash = () => window.location.hash.slice(1);

export default function App() {
  const [page, setPage] = useState(getHash);
  const [zoomed, setZoomed] = useState(null);
  const isCase = PAGES.includes(page);

  useEffect(() => {
    const onHash = () => setPage(getHash());
    const onKey = (e) => e.key === 'Escape' && setZoomed(null);
    window.addEventListener('hashchange', onHash);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('case', isCase);
    setZoomed(null);
    if (isCase) window.scrollTo(0, 0);
    else if (page) document.getElementById(page)?.scrollIntoView();
  }, [page, isCase]);

  const openImage = (e) => {
    if (e.target.classList.contains('cs')) setZoomed({ src: e.target.src, alt: e.target.alt });
  };

  return (
    <>
      <Nav />
      <Hero />
      <main onClick={openImage} onKeyDown={(e) => e.key === 'Enter' && openImage(e)}>
        <About />
        <Work />
        <Beyond />
        <Contact />
        <Campaign active={page === 'campaign'} />
        <Marketing active={page === 'marketing'} />
        <Spendly active={page === 'spendly'} />
        <Edge active={page === 'edge'} />
        <Stories active={page === 'stories'} />
        <Resume active={page === 'resume'} />
      </main>
      <Zoom image={zoomed} onClose={() => setZoomed(null)} />
    </>
  );
}
