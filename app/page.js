import Theme from "./Theme";
import Skills from "./Skills";
const github = "https://github.com/bhuvan123468";
const email = "mailto:bhuvanb10@outlook.com";
const linkedin = "https://linkedin.com/in/bhuvan-b";
const projects = [
  {
    name: "CodeShield IDE", image: "review.png", color: "#bfcff5",
    stack: "Java · Spring Boot · Electron · Ollama",
    text: "I built a Java editor that flags five kinds of security issues. Developers can compare a suggested fix with the original code, check compilation and rescan the saved file.",
    links: [["Desktop", github + "/codeshield-desktop"], ["Backend", github + "/codeshield-engine"]]
  },
  {
    name: "The Bulletin", image: "home.png", color: "#f1d1bb",
    stack: "React · Node.js · MongoDB · NLP",
    text: "A news reader for catching up between classes. Readers can skim a two-sentence summary, check the tone of a story or listen to it in their browser.",
    links: [["Live demo", "https://the-bulletin-bay.vercel.app/"], ["GitHub", github + "/the-bulletin"]]
  },
  {
    name: "Smart Study Planner", image: "dashboard.jpg", color: "#c7dfce",
    stack: "React · Express · MongoDB",
    text: "I built a weekly planner for coursework and revision. Pick a day to see deadlines, start a focus timer, or review notes with flashcards and quizzes. The demo saves progress in your browser.",
    links: [["Live demo", "https://smart-study-planner-nu-lyart.vercel.app/"], ["GitHub", github + "/smart-study-planner"]]
  },
  {
    name: "Pawsome Care", image: "pet.png", color: "#e2d7ef",
    stack: "PHP · MariaDB · JavaScript",
    text: "Pet owners book care and staff manage appointments. The interactive demo lets you try each role with a simulated login. The full PHP app stores bookings in MariaDB.",
    links: [["Interactive demo", "https://pawsome-care-gamma.vercel.app/"], ["GitHub", github + "/petcare"]]
  }
];

function LinkOut({href, children}) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children} <span aria-hidden="true">↗</span></a>;
}

export default function Home() {
  return <main id="top">
    <header>
      <a className="logo" href="#top" aria-label="Bhuvan B home">BB<span>.</span></a>
      <nav><a href="#top">Home</a><a href="#work">Projects</a><a href="#skills">Skills</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
      <div className="actions"><LinkOut href="/resume">Résumé</LinkOut><Theme /></div>
    </header>
    <section className="intro">
      <div>
        <small>Software Developer · MCA Student</small>
        <h1>Bhuvan B<span>.</span></h1>
        <p>I’m a software developer based in Bengaluru, pursuing an MCA in cloud computing at PES University. I build web apps and developer tools, and explore how AI can help people work and learn.</p>
        <a className="available" href="#contact">Open to opportunities</a>
        <div className="links"><a className="button" href="#work">View projects <span>↓</span></a><LinkOut href={github}>GitHub</LinkOut></div>
      </div>
      <figure><img src="/bhuvan.jpg" alt="Bhuvan B by the water" fetchPriority="high"/></figure>
    </section>
    <section id="work">
      <h2>Selected work<span>.</span></h2>
      <div className="grid">{projects.map(project =>
        <article key={project.name}>
          <a className="preview" style={{background:project.color}} href={project.links[0][1]} target="_blank" rel="noopener noreferrer" aria-label={"Open " + project.name}>
            <img src={"/"+project.image} alt={project.name+" interface"} loading="lazy"/>
          </a>
          <h3>{project.name}</h3>
          <small>{project.stack}</small>
          <p>{project.text}</p>
          <div className="links">{project.links.map(([title,url])=><LinkOut key={url} href={url}>{title}</LinkOut>)}</div>
        </article>)}</div>
    </section>
    <Skills />
    <section id="about">
      <h2>About me<span>.</span></h2>
      <div>
        <p>I’m drawn to the part of a project where the interface meets the backend. In CodeShield, that meant making it clear whether a scan result belonged to a proposed edit or the file already on disk.</p>
        <h3>Dyashin TechnoSoft</h3>
        <small>Software development intern · July 2024 · 6 weeks</small>
        <p>I built React components and connected them to Spring Boot REST APIs, working with Git in an Agile team.</p>
        <h3>Education</h3>
        <p>MCA, Cloud Specialization · PES University · Expected 2027<br/>BCA · Surana College · 2025</p>
      </div>
    </section>
    <footer id="contact">
      <h2>Get in touch<span>.</span></h2>
      <a className="email" href={email}>bhuvanb10@outlook.com <span>↗</span></a>
      <div className="links"><LinkOut href={linkedin}>LinkedIn</LinkOut><LinkOut href={github}>GitHub</LinkOut><a href="#top">Back to top ↑</a></div>
    </footer>
  </main>;
}

