import { useState } from 'react';
import {
  SiCss,
  SiExpress,
  SiJavascript,
  SiMongodb,
  SiMongoose,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiReactrouter,
  SiVercel,
  SiVite,
} from 'react-icons/si';
import { FaClock, FaDatabase, FaExchangeAlt, FaKey, FaLock } from 'react-icons/fa';
import './ProjectCard.css';

const techIcons = {
  'Node.js': { Icon: SiNodedotjs, color: '#5fa04e' },
  Express: { Icon: SiExpress, color: '#111827' },
  MongoDB: { Icon: SiMongodb, color: '#47a248' },
  Mongoose: { Icon: SiMongoose, color: '#880000' },
  JWT: { Icon: FaKey, color: '#d63aff' },
  bcrypt: { Icon: FaLock, color: '#475569' },
  'Server-Sent Events': { Icon: FaExchangeAlt, color: '#0f766e' },
  Vercel: { Icon: SiVercel, color: '#111827' },
  'Vercel Cron': { Icon: FaClock, color: '#111827' },
  Postman: { Icon: SiPostman, color: '#ff6c37' },
  React: { Icon: SiReact, color: '#087ea4' },
  JavaScript: { Icon: SiJavascript, color: '#b7791f' },
  CSS: { Icon: SiCss, color: '#1572b6' },
  Vite: { Icon: SiVite, color: '#646cff' },
  'Fetch API': { Icon: FaExchangeAlt, color: '#0f766e' },
  PokeAPI: { Icon: FaDatabase, color: '#dc2626' },
  'React Router': { Icon: SiReactrouter, color: '#ca4245' },
  localStorage: { Icon: FaDatabase, color: '#334155' },
};

const ProjectCard = ({
  title,
  problem,
  contribution,
  techStack,
  githubUrl,
  githubLabel = 'GitHub',
  repoLinks = [],
  demoUrl,
  demoLabel = 'Live Demo',
  eyebrow,
  summary,
  highlights,
  screenshots = [],
  featured = false,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeScreenshot, setActiveScreenshot] = useState(0);

  return (
    <>
      <article className={`project-card${featured ? ' project-card-featured' : ''}`}>
        <div className="project-card-header">
          <div>
            {eyebrow ? <p className="project-card-eyebrow">{eyebrow}</p> : null}
            <h3>{title}</h3>
          </div>
          <div className="project-links">
            {githubUrl ? (
              <a className="project-link project-link-code" href={githubUrl} target="_blank" rel="noopener noreferrer">
                {githubLabel}
              </a>
            ) : null}
            {repoLinks.map((link) => (
              <a className="project-link project-link-code" key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
            {demoUrl ? (
              <a className="project-link project-link-demo" href={demoUrl} target="_blank" rel="noopener noreferrer">
                {demoLabel}
              </a>
            ) : (
              <span className="project-link-muted">Demo coming soon</span>
            )}
          </div>
        </div>

        <div className={`project-card-details${isExpanded ? ' is-expanded' : ''}`}>
          {summary ? <p className="project-card-summary">{summary}</p> : null}

          <p>
            <strong>Problem:</strong> {problem}
          </p>
          <p>
            <strong>What I built:</strong> {contribution}
          </p>

          {highlights?.length ? (
            <ul className="project-highlights">
              {highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          ) : null}
        </div>

        <button
          type="button"
          className="show-more-button"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? 'Read Less' : 'Read More'}
        </button>

        <div className="project-tech">
          {techStack.map((tech) => {
            const icon = techIcons[tech];

            if (!icon) {
              return (
                <span key={tech} className="project-tech-pill">
                  {tech}
                </span>
              );
            }

            const { Icon, color } = icon;

            return (
              <span
                key={tech}
                className="project-tech-pill project-tech-icon"
                style={{ '--tech-color': color }}
                title={tech}
                aria-label={tech}
              >
                <Icon aria-hidden="true" />
              </span>
            );
          })}
        </div>
        
        {screenshots.length > 0 ? (
          <div className="project-screenshots">
            <img
              src={screenshots[activeScreenshot].src}
              alt={screenshots[activeScreenshot].alt}
              className="project-screenshot-main"
            />
            {screenshots.length > 1 ? (
              <div className="project-screenshot-thumbs">
                {screenshots.map((s, i) => (
                  <button
                    key={s.src}
                    type="button"
                    className={`project-screenshot-thumb${i === activeScreenshot ? ' is-active' : ''}`}
                    onClick={() => setActiveScreenshot(i)}
                  >
                    <img src={s.src} alt={s.alt} />
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </article>
    </>
  );
};

export default ProjectCard;
