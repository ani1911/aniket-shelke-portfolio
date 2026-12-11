import { ArrowUpRight, FileText } from 'lucide-react'
import { experience } from '../data/portfolio'
import { resumeUrl } from '../utils/assets'
import { ExternalLink, Tags } from './ui'

export default function Experience() {
  return (
    <section id="experience" className="section shell" aria-labelledby="experience-title">
      <div className="section-header reveal">
        <h2 id="experience-title">Experience</h2>
        <a className="text-link" href={resumeUrl} target="_blank" rel="noreferrer">
          <FileText size={16} aria-hidden="true" /> View résumé <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
      <div className="experience-list">
        {experience.map(job => (
          <article id={job.id} className="experience-row reveal" key={job.id}>
            <div className="job-identity">
              <p className="job-date">{job.dates}</p>
              <h3>{job.company}</h3>
              <p className="job-role">{job.role}</p>
            </div>
            <div className="job-details">
              <p className="job-summary">{job.summary}</p>
              <ul className="job-work">
                {job.work.map(item => (
                  <li key={item.name}>
                    <h4>{item.name}</h4>
                    <p>{item.description}</p>
                    {item.scope && (
                      <ul className="job-scope" aria-label="Implementation scope">
                        {item.scope.map(({ value, label }) => (
                          <li key={label}><strong>{value}</strong> {label}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
              <Tags values={job.stack} />
              {job.letter && (
                <ExternalLink className="text-link letter-link" href={job.letter}>
                  <FileText size={16} aria-hidden="true" /> Experience letter <ArrowUpRight size={14} aria-hidden="true" />
                </ExternalLink>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

