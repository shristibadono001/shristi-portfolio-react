import img_025e50bd from '../assets/img_025e50bd.jpg';

export default function Resume({ active }) {
  return (
    <>
<article id="resume" className={active ? "on" : ""}>
<p style={{paddingTop: "28px"}}><a href="#contact">← Back</a></p>
<h1>Resume</h1>
<p><a className="btn dark" href="Shristi-Badoni-Resume.pdf" download>Download PDF ↓</a></p>
<img className="cs" tabIndex={0} alt="Shristi Badoni resume, page 1" src={img_025e50bd} />
<p className="links"><a href="https://linkedin.com/in/shristi-badoni-07747a283" target="_blank" rel="noopener">linkedin.com/in/shristi-badoni-07747a283</a><br /><a href="mailto:shristibadoni01@gmail.com">shristibadoni01@gmail.com</a></p></article>
    </>
  );
}
