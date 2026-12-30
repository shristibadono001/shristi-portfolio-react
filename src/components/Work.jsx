import { projects } from '../data/projects';

export default function Work() {
  return (
    <>
<section id="work"><h2>Explore my work</h2><p>A few things I’ve designed, from app interfaces and brand identity to festival campaigns in many languages.</p><div className="grid">
  {projects.map((p) => (
    <article className="card" key={p.title}>
      <div className="shot" hidden={p.image === null}>
        {p.image ? <img src={p.image} alt={p.title}  /> : "Image coming soon"}
      </div>
      <h3>{p.title}</h3>
      <p>{p.text}</p>
      <a href={p.href} style={{ fontWeight: 700 }}>{p.cta}</a>
    </article>
  ))}
</div></section>
    </>
  );
}
