import { motion } from "framer-motion";

function Projects() {
  const projects = [
    {
      title: "Ganga River Water Monitoring",
      tech: ["MERN", "AI/ML", "Chart.js", "Leaflet"],
      desc: "Real-time pollution tracking system with AI-driven trend analysis. Features interactive maps and environmental data visualization.",
      live: "https://ganga-water.onrender.com",
      color: "#3b82f6", // Blue theme
      github: "https://github.com/Prakhya781/ganga-water-frontend",
    },
    {
      title: "Full-Stack Restaurant App",
      tech: ["React", "Node.js", "MongoDB", "JWT"],
      desc: "A secure e-commerce solution with role-based access control, real-time cart updates, and protected API endpoints.",
      live: "https://rf-1-frontend.onrender.com",
      color: "#ec4899", // Pink theme
      github: "https://github.com/Prakhya781/rf",
    },
  ];

  return (
    <section className="section" id="projects">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="section-title-modern"
      >
        Featured Projects
      </motion.h2>

      <div className="projects-grid-modern">
        {projects.map((proj, index) => (
          <motion.div
            key={index}
            className="project-card-v2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ y: -15 }}
          >
            {/* Project Header with Icon Effect */}
            <div
              className="project-icon-box"
              style={{ background: `${proj.color}20` }}
            >
              <span style={{ color: proj.color }}>🚀</span>
            </div>

            <h3 className="project-title-v2">{proj.title}</h3>

            <div className="project-tech-pills">
              {proj.tech.map((t, i) => (
                <span key={i} className="tech-pill">
                  {t}
                </span>
              ))}
            </div>

            <p className="project-desc-v2">{proj.desc}</p>

            <div className="project-links-v2">
              <a
                href={proj.live}
                target="_blank"
                rel="noreferrer"
                className="live-link"
                style={{ background: proj.color }}
              >
                Live Demo
              </a>
              <a
                href={proj.github}
                target="_blank"
                rel="noreferrer"
                className="live-link"
                style={{ background: proj.color }}
              >
                View Code
              </a>
            </div>

            {/* Subtle glow effect in background of card */}
            <div className="card-glow" style={{ background: proj.color }}></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
