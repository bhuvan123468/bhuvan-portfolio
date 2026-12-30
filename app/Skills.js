import { FaJava, FaReact, FaNodeJs, FaGitAlt, FaDocker } from "react-icons/fa";
import { SiMysql, SiHibernate } from "react-icons/si";
import { FiCpu, FiLayers } from "react-icons/fi";

const groups = [
  [FaJava, "Languages", "Java, Python, JavaScript, TypeScript, C, PHP"],
  [FaReact, "Frontend", "React, Next.js, HTML, CSS"],
  [FaNodeJs, "Backend", "Spring Boot, Node.js, Express.js, REST APIs"],
  [SiHibernate, "Java web development", "JSP, JavaBeans, Hibernate"],
  [SiMysql, "Databases", "MySQL, MongoDB, PostgreSQL"],
  [FaDocker, "Cloud & DevOps", "AWS, Azure, Docker, Linux"],
  [FiCpu, "AI & machine learning", "NLP, sentiment analysis, AI summarization"],
  [FaGitAlt, "Developer tools", "Git, GitHub, Postman, VS Code"],
  [FiLayers, "Fundamentals", "DSA, OOP, DBMS, operating systems, computer networks"]
];

export default function Skills() {
  return <section id="skills">
    <h2>Skills<span>.</span></h2>
    <div className="skills-grid">
      {groups.map(([Icon, title, items]) => (
        <div key={title}>
          <h3><Icon aria-hidden="true" />{title}</h3>
          <p>{items}</p>
        </div>
      ))}
    </div>
  </section>;
}
