export default function App() {
  return (
    <div className="site">

      <header className="header">
        <h1>Student Support Hub</h1>
        <p>
          A safe space to learn about the impact of substance use and find support resources.
        </p>
      </header>

      <nav className="nav">
        <a href="#impact">Impact</a>
        <a href="#selfcheck">Self-Check</a>
        <a href="#help">Get Help</a>
        <a href="#feedback">Feedback</a>
      </nav>

      {/* IMPACT */}
      <section id="impact" className="card">
        <h2>Understanding the Impact</h2>

        <h3>Grades</h3>
        <ul>
          <li>Lower test scores</li>
          <li>Missing assignments</li>
          <li>Difficulty focusing</li>
        </ul>

        <h3>Mental Health</h3>
        <ul>
          <li>Anxiety or stress</li>
          <li>Mood changes</li>
          <li>Trouble sleeping</li>
        </ul>

        <h3>Attendance</h3>
        <ul>
          <li>Skipping school</li>
          <li>Falling behind</li>
        </ul>

        <h3>Relationships</h3>
        <ul>
          <li>Conflicts with others</li>
          <li>Loss of trust</li>
        </ul>
      </section>

      {/* SELF CHECK */}
      <section id="selfcheck" className="card">
        <h2>Anonymous Self-Check</h2>
        <p>Rate from 1 (Never) to 5 (Often)</p>

        {[
          "Use substances to cope with stress?",
          "Changes in sleep or energy?",
          "Drop in grades?",
          "Peer pressure?",
          "Concern from others?"
        ].map((q, i) => (
          <div key={i} className="question">
            <p>{q}</p>
            <div className="buttons">
              {[1,2,3,4,5].map(n => (
                <button key={n}>{n}</button>
              ))}
            </div>
          </div>
        ))}

        <p className="note">
          If you're concerned, talking to a trusted adult or counselor can help.
        </p>
      </section>

      {/* HELP */}
      <section id="help" className="card">
        <h2>Get Help</h2>

        <h3>School Support</h3>
        <p>Counselor • Teachers • Wellness Center</p>

        <h3>Hotlines</h3>
        <p>988 Suicide & Crisis Lifeline — Call or Text 988</p>
        <p>SAMHSA — 1-800-662-4357</p>
        <p>Teen Line — 310-855-4673 (Text TEEN to 839863)</p>
        <p>Emergency — 911</p>
      </section>

      {/* FEEDBACK */}
      <section id="feedback" className="card">
        <h2>Feedback</h2>

        <input placeholder="Was this helpful?" />
        <input placeholder="Did you learn something?" />
        <textarea placeholder="What could improve?" />
        <button>Submit</button>
      </section>

      <footer className="footer">
        Student Support Hub © 2026
      </footer>

    </div>
  );
}