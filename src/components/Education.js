import { motion } from "framer-motion";
import banasthaliLogo from "../assets/BV.png";
import dpsLogo from "../assets/DPS.png";
import nirmalaLogo from "../assets/NCS.png";

function Education() {
  const educationData = [
    {
      logo: banasthaliLogo,
      title: "Banasthali Vidyapith",
      sub: "B.Tech CSE — CGPA: 8.98",
      year: "2023 – 2027 | Jaipur, Rajasthan",
      color: "#ec4899", // Pink
    },
    {
      logo: dpsLogo,
      title: "DPS Bulandshahr",
      sub: "Class XII — 94.4%",
      year: "2021 - 2023",
      color: "#8b5cf6", // Purple
    },
    {
      logo: nirmalaLogo,
      title: "Nirmala Convent School",
      sub: "Class X — 96.4%",
      year: "2019 - 2021",
      color: "#3b82f6", // Blue
    },
  ];

  return (
    <section className="section" id="education">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="section-title-modern"
      >
        My Journey
      </motion.h2>

      <div className="timeline-container">
        {/* The Glow Line */}
        <div className="timeline-line"></div>

        {educationData.map((edu, index) => (
          <motion.div
            key={index}
            className={`education-card-new ${index % 2 === 0 ? "left" : "right"}`}
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            {/* Timeline Dot */}
            <div
              className="timeline-dot"
              style={{ backgroundColor: edu.color }}
            ></div>

            <div
              className="edu-glass-card"
              style={{ borderLeft: `5px solid ${edu.color}` }}
            >
              <div className="edu-header">
                <img src={edu.logo} alt={edu.title} className="edu-logo" />
                <div className="edu-info">
                  <h3>{edu.title}</h3>
                  <span
                    className="edu-badge"
                    style={{
                      backgroundColor: `${edu.color}20`,
                      color: edu.color,
                    }}
                  >
                    {edu.sub}
                  </span>
                  <p className="edu-year">{edu.year}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Education;
