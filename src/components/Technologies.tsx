import { ArrowRight } from 'lucide-react'
import { toolkit } from '../data/portfolio'
import { asset } from '../utils/assets'

export default function Technologies() {
  return (
    <section id="technologies" className="section shell" aria-labelledby="technologies-title">
      <div className="section-header reveal">
        <h2 id="technologies-title">Technologies</h2>
      </div>
      <div className="technology-stack">
        {toolkit.map(group => (
          <section className="technology-group reveal" key={group.label}>
            <div className="technology-category">
              <h3>{group.label}</h3>
              <ul className="technology-examples">
                {group.examples.map(example => (
                  <li key={example.href}>
                    <a className="text-link" href={example.href}>
                      {example.label} <ArrowRight size={13} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <ul className="technology-tools" aria-label={group.label}>
              {group.tools.map(tool => {
                const logo = asset(`media/technologies/${tool.logo}.svg`)
                return (
                  <li key={tool.name}>
                    <span className="technology-mark" aria-hidden="true">
                      {tool.tint ? (
                        <span
                          className="technology-symbol"
                          style={{ maskImage: `url("${logo}")`, backgroundColor: tool.tint }}
                        />
                      ) : (
                        <img src={logo} width="28" height="28" loading="lazy" alt="" />
                      )}
                    </span>
                    <span>{tool.name}</span>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </section>
  )
}

