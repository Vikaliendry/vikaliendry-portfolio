import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  codeLines,
  jobs,
  screenshots,
  skills,
  storeLinks,
} from "./data";
import CopyEmail from "./CopyEmail";
import Nav from "./Nav";
import Reveal from "./Reveal";
import Screenshots from "./Screenshots";
import { GitHubIcon, LinkedInIcon } from "./Icons";

export default function Home() {
  return (
    <>
      <Nav />

      <main className="wrap">
        <div className="hero">
          <div className="hgrid">
            <div>
              <span className="pill">
                <span className="dot" />
                Based in Jakarta
              </span>
              <h1>
                Hi, I’m Vikaliendry.
                <br />
                <span className="grad">Frontend Developer.</span>
              </h1>
              <p className="lead">
                Frontend Developer with nearly 3 years of experience building
                web and mobile applications using React.js, Next.js, and React
                Native.
              </p>
              <div>
                <a className="btn b1" href="#projects">
                  See my work →
                </a>
                <a className="btn b2" href="#contact">
                  Get in touch
                </a>
              </div>
            </div>
            <div className="code" aria-hidden="true">
              <div className="dots">
                <i />
                <i />
                <i />
                <span>developer.js</span>
              </div>
              <pre>
                <span className="k">const</span> developer = {"{"}
                {"\n"}
                {codeLines.map(([key, value], i) => (
                  <span key={key}>
                    {"  "}
                    {key}: <span className="s">{value}</span>
                    {i < codeLines.length - 1 ? "," : ""}
                    {"\n"}
                  </span>
                ))}
                {"};"}
              </pre>
            </div>
          </div>
        </div>

        <section id="about">
          <Reveal>
            <div className="eyebrow">About</div>
            <h2>Turning requirements into clean interfaces.</h2>
            <div className="about">
              <div>
                <p>
                  I’m a Frontend Developer at PT Pharos Indonesia, focused on
                  building responsive, user-friendly web and mobile
                  applications. I translate business requirements into practical
                  solutions through reusable components, REST API integration,
                  and real-time features using WebSocket.
                </p>
                <p>
                  I enjoy collaborating with teams to solve technical challenges
                  and deliver meaningful solutions. Currently, I’m expanding my
                  knowledge of TypeScript and backend development as I work
                  toward becoming a Fullstack Developer.
                </p>
              </div>
              <div className="card">
                <h3>Currently</h3>
                <p>
                  <b>Building:</b> web and mobile apps at PT Pharos Indonesia
                </p>
                <p>
                  <b>Learning:</b> TypeScript, Node.js, SQL
                </p>
                <p>
                  <b>Next:</b> personal web and mobile projects
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="skills">
          <Reveal>
            <div className="eyebrow">Skills</div>
            <h2>What I work with.</h2>
            <div className="bento">
              {skills.map((s) => (
                <div className="card" key={s.group}>
                  <h3>{s.group}</h3>
                  {s.items.map((item) => (
                    <span className="chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="projects">
          <Reveal>
            <div className="eyebrow">Projects</div>
            <h2>Selected work.</h2>
            <div className="card feat">
              <span className="tag">LIVE PRODUCT · WEB + MOBILE</span>
              <h3>Century Marketplace</h3>
              <p>
                A multi-platform e-commerce application that allows customers to
                browse and purchase pharmaceutical products across web, Android,
                and iOS. The platform also features real-time doctor
                consultations, enabling customers to communicate directly with
                healthcare professionals.
              </p>

              <Screenshots items={screenshots} />

              <p>
                <b>My role:</b> Frontend Developer responsible for both web
                (Next.js) and mobile (React Native) development. I develop
                features, build responsive interfaces and reusable components,
                integrate REST APIs, and implement real-time communication using
                WebSocket.
              </p>
              <div>
                {["Next.js", "React Native", "WebSocket", "REST APIs"].map(
                  (t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ),
                )}
              </div>
              <div style={{ marginTop: 12 }}>
                {storeLinks.map((l) => (
                  <a
                    className="btn b1"
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {l.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <section id="experience">
          <Reveal>
            <div className="eyebrow">Experience</div>
            <h2>Where I’ve worked.</h2>
            <div className="tl">
              {jobs.map((job) => (
                <div className="job" key={job.period}>
                  <h3>
                    {job.title} <small>· {job.type}</small>
                  </h3>
                  <small>
                    {job.company} · {job.period}
                  </small>
                  <ul>
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <a
              className="btn b2"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              View full experience on LinkedIn ↗
            </a>
          </Reveal>
        </section>

        <section id="education">
          <Reveal>
            <div className="eyebrow">Education</div>
            <h2>Where I studied.</h2>
            <div className="card">
              <b style={{ fontSize: 18 }}>Universitas Tarumanagara</b>
              <div className="muted">
                Bachelor of Information Systems · Aug 2021 – Jan 2025 · GPA 3.89
              </div>
              <p className="muted" style={{ margin: "12px 0 0" }}>
                Focused on information systems, software development, database
                concepts, and technology-driven business solutions.
              </p>
            </div>
          </Reveal>
        </section>

        {/* <section id="approach">
          <Reveal>
            <div className="approach">
              <blockquote className="quote">
                <span className="grad">
                  "Understand the problem. Build the solution. Improve
                  continuously."
                </span>
              </blockquote>
              <p className="muted">
                I build clear, reliable interfaces, and keep refining them as I
                learn.
              </p>
            </div>
          </Reveal>
        </section> */}

        <section id="contact" style={{ paddingTop: 0 }}>
          <Reveal>
            <div className="card cta">
              <h2>Let’s build something together.</h2>
              <p>
                Feel free to reach out to collaborate, share ideas, or just say
                hi.
              </p>
              <div className="icons">
                <a
                  className="icon-btn"
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <LinkedInIcon />
                </a>
                <a
                  className="icon-btn"
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <GitHubIcon />
                </a>
                {EMAIL && <CopyEmail email={EMAIL} />}
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer>© 2026 Vikaliendry Nathayana</footer>
    </>
  );
}
