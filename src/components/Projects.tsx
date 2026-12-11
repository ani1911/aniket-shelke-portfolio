import {
  ArrowUpRight, Bell, ChevronDown, Database, GitBranch, Github,
  LockKeyhole, Monitor, Server, Smartphone,
} from 'lucide-react'
import { profile, projects } from '../data/portfolio'
import type { Project } from '../data/portfolio'
import { asset } from '../utils/assets'
import SkillSyncWalkthrough from './SkillSyncWalkthrough'
import { ExternalLink, Tags } from './ui'

function PetApiDiagram() {
  return (
    <div
      className="project-visual api-visual"
      role="img"
      aria-label="Web and mobile apps share an Express API. MongoDB stores pet care records and Firebase sends push reminders."
    >
      <div className="api-diagram" aria-hidden="true">
        <div className="api-nodes">
          <div className="api-node"><Monitor size={17} /><strong>Web app</strong></div>
          <div className="api-node"><Smartphone size={17} /><strong>Mobile app</strong></div>
        </div>
        <div className="api-connector api-connector-in" />
        <div className="api-node api-core">
          <Server size={21} />
          <div><strong>Shared REST API</strong><small>Node.js · Express</small></div>
        </div>
        <div className="api-connector api-connector-out" />
        <div className="api-nodes">
          <div className="api-node"><Database size={17} /><div><strong>MongoDB</strong><small>Care records</small></div></div>
          <div className="api-node"><Bell size={17} /><div><strong>Firebase</strong><small>Push reminders</small></div></div>
        </div>
      </div>
    </div>
  )
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      {project.demo && (
        <ExternalLink className="project-demo" href={project.demo} label={`${project.name} live demo`}>
          Live demo <ArrowUpRight size={15} aria-hidden="true" />
        </ExternalLink>
      )}
      {project.repositories?.map(repo => (
        <ExternalLink key={repo.url} className="text-link" href={repo.url} label={`${project.name} ${repo.label.toLowerCase()}`}>
          {repo.label} <ArrowUpRight size={14} aria-hidden="true" />
        </ExternalLink>
      ))}
      {project.privateRepository && (
        <p className="private-repo"><LockKeyhole size={15} aria-hidden="true" /> Private repository</p>
      )}
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const { visual } = project

  return (
    <article id={project.id} className={project.featured ? 'project-card project-feature reveal' : 'project-card project-preview reveal'}>
      <div className="project-overview">
        <div className="project-content">
          <p className="project-category">{project.category}</p>
          <h3>{project.name}</h3>
          {project.role && <p className="project-role">{project.role}</p>}
          <p className="project-description">{project.description}</p>
          <Tags values={project.stack} />
          <ProjectLinks project={project} />
        </div>
        {visual === 'pet-api' && <PetApiDiagram />}
        {visual && visual !== 'pet-api' && (
          <div className="project-visual project-screenshot">
            <div className="project-window">
              <div className="window-bar" aria-hidden="true"><i /><i /><i /></div>
              <img
                src={asset(`media/${visual.file}`)}
                loading="lazy"
                decoding="async"
                width={visual.width}
                height={visual.height}
                alt={visual.alt}
              />
            </div>
          </div>
        )}
      </div>
      {project.features && (
        <section className="project-product" aria-labelledby={`${project.id}-features`}>
          <h4 id={`${project.id}-features`}>{project.features.heading}</h4>
          <ul className="project-feature-list">
            {project.features.items.map(feature => (
              <li key={feature.name}>
                <strong>{feature.name}</strong>
                <p>{feature.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      {project.notes && (
        <details className="project-details">
          <summary>Backend decisions <ChevronDown size={17} aria-hidden="true" /></summary>
          <dl>
            {project.notes.map(note => (
              <div key={note.name}>
                <dt>{note.name}</dt>
                <dd>{note.description}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}
      {project.id === 'skillsync' && (
        <details className="project-details project-walkthrough">
          <summary>
            <span><GitBranch size={16} aria-hidden="true" /> Inside SkillSync</span>
            <ChevronDown size={17} aria-hidden="true" />
          </summary>
          <SkillSyncWalkthrough />
        </details>
      )}
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section shell" aria-labelledby="projects-title">
      <span id="work" className="anchor-alias" aria-hidden="true" />
      <div className="section-header reveal">
        <h2 id="projects-title">Selected projects</h2>
        <ExternalLink className="text-link" href={profile.github}>
          <Github size={17} aria-hidden="true" /> All repositories <ArrowUpRight size={15} aria-hidden="true" />
        </ExternalLink>
      </div>
      <div className="project-features">
        {projects.filter(project => project.featured).map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
      <div className="project-previews">
        {projects.filter(project => !project.featured && project.visual).map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
      <div className="project-index">
        {projects.filter(project => !project.featured && !project.visual).map(project => (
          <article id={project.id} className="project-row" key={project.id}>
            <div>
              <p className="project-category">{project.category}</p>
              <h3>{project.name}</h3>
            </div>
            <div>
              <p className="project-description">{project.description}</p>
              <Tags values={project.stack} />
            </div>
            <ProjectLinks project={project} />
          </article>
        ))}
      </div>
    </section>
  )
}

