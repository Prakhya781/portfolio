import { motion } from "framer-motion";

function About() {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.5, ease: "easeOut" },
    }),
  };

  return (
    <section className="section" id="about" style={{ position: "relative" }}>
      {/* Background Decorative Glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "400px",
          background:
            "radial-gradient(circle, rgba(236, 72, 153, 0.05) 0%, transparent 70%)",
          zIndex: -1,
        }}
      />

      <motion.div
        className="glass main-about-card"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title-modern">About Me</h2>

        <div className="about-content">
          <p className="about-text">
            I am a passionate Computer Science undergraduate at
            <span className="highlight-text"> Banasthali Vidyapith </span>
            with a strong interest in Full-Stack Development, AI integration,
            and building scalable web applications.
          </p>

          <p className="about-text secondary">
            I have hands-on experience working with the MERN stack and enjoy
            transforming complex ideas into interactive, user-friendly digital
            solutions. My goal is to continuously innovate and contribute to
            impactful tech-driven projects.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          {[
            { label: "CGPA", value: "8.98", color: "#8b5cf6" },
            { label: "Major Projects", value: "2+", color: "#ec4899" },
            { label: "Internships", value: "2", color: "#3b82f6" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              whileHover={{ y: -10, boxShadow: `0 10px 30px ${stat.color}20` }}
              className="stat-card"
              style={{ borderTop: `4px solid ${stat.color}` }}
            >
              <h3 style={{ color: stat.color }}>{stat.value}</h3>
              <p>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default About;
