import img_0d6f3b37 from '../assets/img_0d6f3b37.jpg';
import img_4e5d7949 from '../assets/img_4e5d7949.jpg';

export default function Spendly({ active }) {
  return (
    <>
<article id="spendly" className={active ? "on" : ""}>
<p style={{paddingTop: "28px"}}><a href="#work">← Back to my work</a></p>
<h1>Spendly</h1>
<p>Spendly is a personal finance management app that helps users track expenses, manage subscriptions, and achieve financial goals through real-time insights and visual analytics. The app focuses on clarity, control, and consistency in money management.</p>
<h2>Problem statement</h2>
<p>Young adults and early professionals struggle with managing finances because:</p>
<img className="cs" tabIndex={0} alt="Spendly cover: take control of your finance, with app screens" src={img_0d6f3b37} />
<h2>Why managing money feels hard</h2><ol><li>They don’t clearly understand where their money goes</li><li>Subscriptions silently drain money every month</li><li>Existing finance apps feel complex or overwhelming</li><li>Financial data is shown, but not explained</li></ol>
<p><b>Result:</b> Users react after overspending instead of preventing it. This is the real problem.</p>
<h2>Solution</h2>
<p>Spendly simplifies money management by:</p><ol><li>Automatically categorizing expenses</li><li>Tracking subscriptions</li><li>Visualizing spending patterns</li><li>Savings goals</li></ol>
<h2>Design approach</h2><ol><li>Dark UI to reduce eye strain and enhance data contrast</li><li>Minimal layouts to avoid information overload</li><li>Bold accent colors to highlight key actions and insights</li></ol>
<img className="cs" tabIndex={0} alt="Twelve Spendly app screens, from onboarding to goals, subscriptions, AI coach and settings" src={img_4e5d7949} />
<p><a href="#work">← Back to my work</a></p></article>
    </>
  );
}
