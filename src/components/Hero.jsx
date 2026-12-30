import { useEffect, useRef, useState } from 'react';
import { useHeroEffects } from '../hooks/useHeroEffects';
import img_239ad3ff from '../assets/img_239ad3ff.jpg';
import img_577b4472 from '../assets/img_577b4472.jpg';

export default function Hero() {
  const [night, setNight] = useState(false);
  const canvasRef = useRef(null);
  const dayRef = useRef(null);
  const moonRef = useRef(null);
  useHeroEffects(canvasRef, dayRef, moonRef);

  useEffect(() => {
    document.documentElement.classList.toggle('night', night);
  }, [night]);

  return (
<header className="hero" id="home">
<img ref={dayRef} className="art" src={img_577b4472} alt="A girl with a laptop under a tree, with a rabbit and a squirrel, overlooking a hill town and the snowy Himalayas at sunset" /><img ref={moonRef} className="art moon" src={img_239ad3ff} alt="" />
<canvas ref={canvasRef} id="fx" aria-hidden="true" />

<button id="mode" onClick={() => setNight((n) => !n)}>
  {night ? "Switch to day" : "Switch to night"}
</button>
<div className="hi"><h1>Hi, I’m Shristi. I design things people feel.</h1></div>
</header>
  );
}
