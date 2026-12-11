import { community, education } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="section shell" aria-labelledby="about-title">
      <div className="section-header reveal">
        <h2 id="about-title">About me</h2>
      </div>
      <div className="about-grid">
        <section className="about-panel reveal" id="education" aria-labelledby="education-title">
          <h3 id="education-title">Education</h3>
          <ul className="background-list">
            {education.map(item => (
              <li className="background-entry" key={item.name}>
                <div>
                  <h4>{item.name}</h4>
                  <p>{item.school}</p>
                </div>
                <div className="education-result">
                  <strong>{item.result}</strong>
                  <span>{item.date}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section className="about-panel reveal" id="leadership" aria-labelledby="leadership-title">
          <h3 id="leadership-title">Leadership &amp; activities</h3>
          <ul className="background-list">
            {community.map(item => (
              <li className="background-entry" key={item.name}>
                <div>
                  <h4>{item.name}</h4>
                  <p>{item.organization}</p>
                  {item.description && <p className="community-detail">{item.description}</p>}
                </div>
                {item.date && <span className="community-date">{item.date}</span>}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  )
}

