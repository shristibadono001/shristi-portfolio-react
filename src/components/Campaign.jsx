import img_23f57609 from '../assets/img_23f57609.jpg';
import img_90b7407b from '../assets/img_90b7407b.jpg';
import img_a5e1b734 from '../assets/img_a5e1b734.jpg';
import img_c9e53d81 from '../assets/img_c9e53d81.jpg';

export default function Campaign({ active }) {
  return (
    <>
<article id="campaign" className={active ? "on" : ""}>
<p style={{paddingTop: "28px"}}><a href="#work">← Back to my work</a></p>
<h1>Ganesh Chaturthi campaign</h1>
<h2>About the Campaign</h2>
<p>A visual campaign for Sri Mandir, featuring a Ganesh Chaturthi guidebook and a promotional banner. The project brings festive content into a cohesive design, using devotional imagery, warm colours and clear typography to create an inviting reading experience.</p>
<img className="cs" tabIndex={0} alt="Ganesh Chaturthi Puja Guide shown on a laptop, a phone and as a book" src={img_c9e53d81} />
<h2>Celebrating tradition through visual storytelling.</h2>
<p>I designed the guidebook with a focus on readability, visual hierarchy and consistent page layouts. The composition balances imagery and text, helping readers navigate the content while maintaining a festive mood throughout.</p>
<p>The project combines a detailed digital guidebook with a promotional banner, covering important aspects of Ganesh Chaturthi including rituals, puja essentials, traditions and Visarjan.</p>
<img className="cs" tabIndex={0} alt="Guidebook cover and inside spreads" src={img_a5e1b734} />
<p style={{fontSize: "14px", color: "var(--mute)", textAlign: "center"}}>Tap any image to see it larger.</p>
<h2>Inside the guidebook</h2>
<img className="cs" tabIndex={0} alt="Daily puja, puja samagri and back cover pages" src={img_90b7407b} />
<img className="cs" tabIndex={0} alt="Guidebook cover with the opening page and table of contents" src={img_23f57609} />
<p style={{marginTop: "56px", fontWeight: "700", color: "var(--acc)"}}>Design Approach</p>
<h2 style={{marginTop: "0"}}>Traditional emotion. Modern editorial structure.</h2>
<p>I used a warm, devotional and festive visual direction, combining traditional Indian elements with a clean editorial layout.</p>
<p>The visual hierarchy was designed to make dense festival information feel approachable while preserving the cultural character of Ganesh Chaturthi.</p><dl style={{display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: "20px", margin: "40px 0", padding: "24px", background: "var(--card)", borderRadius: "18px"}}>
<div><dt style={{color: "var(--mute)", fontSize: "14px"}}>Role</dt><dd style={{margin: "0", fontWeight: "700"}}>Graphic Designer</dd></div>
<div><dt style={{color: "var(--mute)", fontSize: "14px"}}>Project Type</dt><dd style={{margin: "0", fontWeight: "700"}}>Visual Design</dd></div>
<div><dt style={{color: "var(--mute)", fontSize: "14px"}}>Deliverables</dt><dd style={{margin: "0", fontWeight: "700"}}>Guidebook · Banner</dd></div>
<div><dt style={{color: "var(--mute)", fontSize: "14px"}}>Tools</dt><dd style={{margin: "0", fontWeight: "700"}}>Figma · Photoshop</dd></div></dl>
<p><a href="#work">← Back to my work</a></p></article>
    </>
  );
}
