import ProjectCard from '../components/ProjectCard.jsx';
import LogIn from '../assets/mini-ats/1. Log in.png';
import Dashboard from '../assets/mini-ats/2. Dashboard.png';
import Jobs from '../assets/mini-ats/3. Jobs.png';
import Candidates from '../assets/mini-ats/4. Candidates.png';
import Pipeline from '../assets/mini-ats/5. Pipeline.png';
import Admin from '../assets/mini-ats/6. Admin.png';

const MiniATS = () => {
  return (
    <ProjectCard
      eyebrow="Full-stack SaaS case study"
      title="Mini ATS"
      summary="A compact applicant tracking system where customers manage jobs, candidates, and a hiring pipeline, and admins can oversee all customer workspaces from a single interface."
      problem="Build a realistic, role-aware hiring tool that covers the full candidate lifecycle — from job creation to pipeline management — with secure data isolation between customers."
      contribution="I designed and built the full stack solo: a React SPA with role-based routing and context-based auth, a Supabase backend with row-level security, Vercel serverless API routes for admin operations and AI-powered CV assessment, and a Kanban pipeline with drag-and-drop stage management."
      highlights={[
        'Role-based access for admin and customer accounts, with admins able to switch between any customer workspace.',
        'Kanban pipeline with drag-and-drop and arrow-button fallback, tracking each candidate-job connection through six hiring stages independently.',
        'AI CV assessment via a Gemini API backend route — returns a match score, summary, strengths, concerns, and hiring recommendation.',
        'Supabase Storage for PDF CV uploads with signed URLs, validated server-side before being passed to the AI layer.',
        'Admin user creation through a protected Vercel API route using the Supabase service role key, keeping sensitive operations off the client.',
      ]}
      techStack={['React', 'Vite', 'React Router', 'Supabase', 'PostgreSQL', 'Supabase Storage', 'Vercel', 'Vercel Serverless Functions', 'Gemini API', 'Vercel Analytics']}
      githubUrl="https://github.com/Samuel6693/min-ATS"
      demoUrl="https://miniats-rho.vercel.app"
      screenshots={[
        { src: LogIn, alt: 'Mini ATS log in view' },
        { src: Dashboard, alt: 'Mini ATS dashboard view' },
        { src: Jobs, alt: 'Mini ATS jobs view' },
        { src: Candidates, alt: 'Mini ATS candidates view' },
        { src: Pipeline, alt: 'Mini ATS pipeline view' },
        { src: Admin, alt: 'Mini ATS admin view' },
      ]}
      featured
    />
  );
};

export default MiniATS;
