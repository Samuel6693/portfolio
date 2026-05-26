import ProjectCard from '../components/ProjectCard.jsx';

const Webshop = () => {
  return (
    <ProjectCard
      title="Sole Search"
      eyebrow="Featured backend collaboration"
      summary="A deployed sneaker drop webshop developed across two student teams, where our backend group delivered the API powering the customer-facing store."
      problem="Support time-limited sneaker drops with upcoming releases, wishlists, live product availability, secure ordering, and stock-aware sold-out states."
      contribution="I worked in the backend group building the Express and MongoDB API, with JWT authentication, product and order flows, wishlist support, stock validation, admin-protected routes, and live updates through Server-Sent Events. We coordinated with the frontend team through standups, shared planning, and API documentation."
      highlights={[
        'Built and deployed a REST API with Node.js, Express, MongoDB, and Mongoose.',
        'Implemented authentication, wishlists, orders, stock validation, and protected admin flows.',
        'Added Server-Sent Events for live drop and stock updates in the storefront.',
        'Collaborated with a separate frontend team through standups and API documentation.',
      ]}
      techStack={['Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'bcrypt', 'Server-Sent Events', 'Vercel', 'Vercel Cron', 'Postman']}
      githubUrl="https://github.com/Samuel6693/webbshop-2026-be"
      githubLabel="Backend Repo"
      repoLinks={[
        {
          href: 'https://github.com/BassamR14/webbshop-2026-fe',
          label: 'Frontend Repo',
        },
      ]}
      featured
    />
  );
};

export default Webshop;
