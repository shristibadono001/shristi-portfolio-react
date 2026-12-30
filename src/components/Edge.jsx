import img_3c7c039c from '../assets/img_3c7c039c.jpg';
import img_706b7268 from '../assets/img_706b7268.jpg';
import img_8d10818f from '../assets/img_8d10818f.jpg';
import img_9d9e3c79 from '../assets/img_9d9e3c79.jpg';
import img_e719eec6 from '../assets/img_e719eec6.jpg';

export default function Edge({ active }) {
  return (
    <>
<article id="edge" className={active ? "on" : ""}>
<p style={{paddingTop: "28px"}}><a href="#work">← Back to my work</a></p>
<h1>Edge Studio</h1>
<p>Edge Studio is a cutting-edge design tool that empowers creators to bring their visions to life with ease and precision.</p>
<h2>Landing page</h2>
<img className="cs" tabIndex={0} alt="Edge Studio landing page: own the edge, keep the vibe" src={img_9d9e3c79} />
<h2>Wireframe and mockup</h2>
<img className="cs" tabIndex={0} alt="Collections page shown on a laptop" src={img_706b7268} />
<img className="cs" tabIndex={0} alt="Our Story page shown on a laptop" src={img_e719eec6} />
<h2>Logo</h2>
<img className="cs" tabIndex={0} alt="Edge Studio logo" src={img_3c7c039c} />
<h2>Color palette</h2>
<img className="cs" tabIndex={0} alt="Colour palette: primary F96464, background D9D9D9, strokes F51414, text 020202, icon BAB9B9" src={img_8d10818f} />
<p><a href="#work">← Back to my work</a></p></article>
    </>
  );
}
