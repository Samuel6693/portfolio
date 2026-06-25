import profilePic from '../assets/My profile picture.png';
import {
  SiCss,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGithubcopilot,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiReactrouter,
  SiTrello,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVitest,
  SiDotenv,
} from 'react-icons/si';
import { FaDatabase, FaExchangeAlt, FaLock, FaServer, FaShieldAlt } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';

const skills = [
  { label: 'React', Icon: SiReact, color: '#087ea4' },
  { label: 'React Router', Icon: SiReactrouter, color: '#ca4245' },
  { label: 'TypeScript', Icon: SiTypescript, color: '#3178c6' },
  { label: 'JavaScript', Icon: SiJavascript, color: '#b7791f' },
  { label: 'Vite', Icon: SiVite, color: '#646cff' },
  { label: 'HTML5', Icon: SiHtml5, color: '#e34f26' },
  { label: 'CSS3', Icon: SiCss, color: '#1572b6' },
  { label: 'Node.js', Icon: SiNodedotjs, color: '#5fa04e' },
  { label: 'Express', Icon: SiExpress, color: '#111827' },
  { label: 'REST APIs', Icon: FaExchangeAlt, color: '#0f766e' },
  { label: 'JWT', Icon: SiJsonwebtokens, color: '#d63aff' },
  { label: 'bcrypt', Icon: FaLock, color: '#475569' },
  { label: 'CORS', Icon: FaShieldAlt, color: '#2563eb' },
  { label: 'dotenv', Icon: SiDotenv, color: '#ecd53f' },
  { label: 'MongoDB', Icon: SiMongodb, color: '#47a248' },
  { label: 'Mongoose', Icon: SiMongoose, color: '#880000' },
  { label: 'PostgreSQL', Icon: SiPostgresql, color: '#4169e1' },
  { label: 'MySQL', Icon: SiMysql, color: '#4479a1' },
  { label: 'SQL', Icon: FaDatabase, color: '#334155' },
  { label: 'NoSQL', Icon: FaServer, color: '#16a34a' },
  { label: 'Git', Icon: SiGit, color: '#f05032' },
  { label: 'GitHub', Icon: SiGithub, color: '#181717' },
  { label: 'GitHub Actions', Icon: SiGithubactions, color: '#2088ff' },
  { label: 'Vercel', Icon: SiVercel, color: '#000000' },
  { label: 'VS Code', Icon: VscVscode, color: '#007acc' },
  { label: 'Figma', Icon: SiFigma, color: '#a259ff' },
  { label: 'Postman', Icon: SiPostman, color: '#ff6c37' },
  { label: 'Trello', Icon: SiTrello, color: '#0052cc' },
  { label: 'Vitest', Icon: SiVitest, color: '#6e9f18' },
  { label: 'ChatGPT', Icon: SiOpenai, color: '#10a37f' },
  { label: 'Google Gemini', Icon: SiGooglegemini, color: '#4285f4' },
  { label: 'GitHub Copilot', Icon: SiGithubcopilot, color: '#181717' },
];

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-intro">
        <div className="hero-intro-text">
          <p className="hero-kicker">Samuel Soumi - Fullstack Developer Student</p>
          <h1>Building fullstack web applications with thoughtful interfaces and reliable backend APIs.</h1>
          <p className="hero-lead">
            I am looking for a LIA placement or junior developer role where I can contribute
            to real products, learn from experienced developers, and grow as a fullstack
            developer.
          </p>
        </div>
        <div className="hero-intro-photo">
          <img src={profilePic} alt="Samuel Soumi" className="hero-profile-pic" />
        </div>
      </div>

      <div className="hero-status-row">
        <div className="hero-status-card">
          <span className="hero-status-dot" aria-hidden="true"></span>
          <div>
            <span className="hero-status-label">LIA Availability</span>
            <strong>Available for LIA</strong>
            <span className="hero-status-meta">STATUS: ONLINE</span>
            <span className="hero-status-message">Internships and junior roles.</span>
          </div>
        </div>

        <div className="hero-status-card hero-status-card-off">
          <span className="hero-status-dot hero-status-dot-off" aria-hidden="true"></span>
          <div>
            <span className="hero-status-label">Comfort Zone</span>
            <strong>Removed from production</strong>
            <span className="hero-status-meta">STATUS: 404</span>
            <span className="hero-status-message hero-status-message-default">No fallback configured.</span>
            <span className="hero-status-message hero-status-message-hover">Learning in progress.</span>
          </div>
        </div>

        <div className="hero-status-card hero-status-card-learning">
          <span className="hero-status-dot hero-status-dot-learning" aria-hidden="true"></span>
          <div>
            <span className="hero-status-label">Learning Mode</span>
            <strong>Active daily</strong>
            <span className="hero-status-meta">STATUS: ACTIVE</span>
            <span className="hero-status-message">Building, testing, improving.</span>
          </div>
        </div>
      </div>

      <div id="skills" className="hero-skill-groups">
        <div className="hero-tags">
          {skills.map(({ label, Icon, color }) => (
            <span key={label} style={{ '--tag-color': color }}>
              {Icon ? <Icon aria-hidden="true" /> : null}
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
