import { motion } from "framer-motion";

function Internship() {
  const experiences = [
    {
      company: "YugaYatra Retail OPC Pvt. Ltd.",
      role: "Software Engineer Intern",
      duration: "Feb 2026 – Present",
      isCurrent: true,
      desc: "Developing AI-powered web applications and managing digital commerce ecosystems using modern development tools.",
      points: [
        "Building and optimizing websites/apps using **Cursor AI** and **Firebase Studio** for rapid, intelligent development.",
        "Integrating **AI Technologies** to enhance user experience and automate digital content creation.",
        "Managing real-time projects and handling seller portals on **Amazon and Flipkart** for retail optimization.",
        "Collaborating on live freelance projects via **Upwork**, contributing to full-cycle product delivery.",
      ],
      tech: [
        "Cursor AI",
        "Firebase",
        "AI Integration",
        "Google Workspace",
        "E-commerce",
      ],
    },
    {
      company: "Bluestock Fintech",
      role: "Full Stack Developer Intern",
      duration: "June 2025 – July 2025",
      isCurrent: false,
      desc: "Contributed to the development of a fintech platform, focusing on IPO management modules.",
      points: [
        "Optimized **IPO module** performance using efficient MongoDB indexing.",
        "Developed 15+ **REST APIs** using Node.js to handle financial data.",
        "Built interactive dashboards in **React.js** with real-time analytics.",
      ],
      tech: ["React.js", "Node.js", "MongoDB", "Express", "REST API"],
    },
  ];

  return (
    <section className="section" id="internship">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="section-title-modern"
      >
        Work Experience
      </motion.h2>

      <div
        className="internship-container"
        style={{ display: "flex", flexDirection: "column", gap: "40px" }}
      >
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="intern-glass-card"
            initial={{ opacity: 0, x: exp.isCurrent ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              borderLeft: exp.isCurrent
                ? "4px solid #10b981"
                : "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div className="intern-header">
              <div>
                <h3 className="company-name">
                  {exp.isCurrent && <span className="pulse-dot"></span>}
                  {exp.company}
                </h3>
                <p className="intern-role">{exp.role}</p>
              </div>
              <div className="intern-date">
                <span
                  style={{
                    color: exp.isCurrent ? "#10b981" : "inherit",
                    fontWeight: exp.isCurrent ? "bold" : "normal",
                  }}
                >
                  {exp.duration}
                </span>
              </div>
            </div>

            <div className="intern-body">
              <p className="intern-desc">{exp.desc}</p>
              <ul className="intern-list">
                {exp.points.map((point, i) => (
                  <li
                    key={i}
                    dangerouslySetInnerHTML={{
                      __html: point.replace(
                        /\*\*(.*?)\*\*/g,
                        "<strong>$1</strong>",
                      ),
                    }}
                  ></li>
                ))}
              </ul>

              <div className="tech-tag-container">
                {exp.tech.map((t, i) => (
                  <span key={i} className="tech-tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Internship;
