import img_3c41e0ad from '../assets/img_3c41e0ad.jpg';
import img_410ccc7e from '../assets/img_410ccc7e.jpg';
import img_cd6347c2 from '../assets/img_cd6347c2.jpg';
import img_cdc70d53 from '../assets/img_cdc70d53.jpg';

export default function Stories({ active }) {
  return (
    <>
<article id="stories" className={active ? "on" : ""}>
<p style={{paddingTop: "28px"}}><a href="#work">← Back to my work</a></p>
<h1>Visual communication design</h1>
<p>A collection of narrative visuals that use imagery, typography, color, and composition to bring stories to life and communicate their meaning.</p>
<h2>Navratri Fasting Guide</h2>
<p style={{fontWeight: "700", color: "var(--acc)"}}>About the Campaign</p>
<p>Created a visual guide for Sri Mandir to present Navratri fasting traditions in a clear and accessible format. Combined devotional imagery, a burgundy and gold palette, and organized food categories to distinguish what to eat and what to avoid. The layout uses prominent headings and supporting visuals to help readers navigate the information while maintaining the festival’s devotional character.</p>
<img className="cs" tabIndex={0} alt="Navratri fasting leaflet: what to eat and what to avoid" src={img_3c41e0ad} />
<h2>Karna’s Connection to Pitru Paksha through visual storytelling.</h2>
<p>Created visual storytelling content for Sri Mandir exploring Karna’s story and its connection to Pitru Paksha. Paired expressive devotional imagery with carefully arranged text to guide readers through the narrative, its message, and related traditions. Warm colors, consistent typography, and distinct sections connect the storytelling with practical information about honoring ancestors.</p>
<img className="cs" tabIndex={0} alt="Four-panel leaflet telling Karna’s story and Pitru Paksha traditions" src={img_cd6347c2} />
<h2>Durga — Visual Storytelling</h2>
<p style={{fontWeight: "700", color: "var(--acc)"}}>About the Campaign</p>
<p>Designed devotional storytelling content for Sri Mandir depicting Goddess Durga’s battle with Mahishasura. Organized the narrative into numbered panels, combining vivid imagery with concise explanations to establish a clear reading sequence. A cohesive festive palette, decorative details, and consistent text hierarchy support the story’s progression and its themes of courage, strength, and the victory of dharma.</p>
<img className="cs" tabIndex={0} alt="Folded leaflet on the battle between Goddess Durga and Mahishasura" src={img_cdc70d53} />
<h2>Pitru Rituals — Pilgrimage Guide</h2>
<p style={{fontWeight: "700", color: "var(--acc)"}}>About the Campaign</p>
<p>Created an educational visual guide for Sri Mandir highlighting sacred pilgrimage sites associated with Pitru rituals. Organized each location into consistent sections covering its significance, main rituals, and traditional observance periods. Combined location imagery, a warm cream and gold palette, and clear typography to make the cultural information easy to browse across the guide.</p>
<img className="cs" tabIndex={0} alt="Booklet of famous pilgrimage sites for Pitru rituals" src={img_410ccc7e} />
<p style={{fontSize: "14px", color: "var(--mute)"}}>Tap any image to see it larger.</p>
<p><a href="#work">← Back to my work</a></p></article>
    </>
  );
}
