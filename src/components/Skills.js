import { motion } from "framer-motion";

function SkillBar({ skill, level, color }) {
  return (
    <div className="skill-item">
      <div className="skill-info">
        <span>{skill}</span>
        <span>{level}</span>
      </div>
      <div className="skill-bar-container">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: level }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="skill-bar-fill-modern"
          style={{
            background: `linear-gradient(90deg, ${color}88, ${color})`,
            boxShadow: `0 0 15px ${color}55`,
          }}
        />
      </div>
    </div>
  );
}

function Skills() {
  const skillsData = [
    { name: "React.js", level: "90%", color: "#61dafb" },
    { name: "Node.js", level: "85%", color: "#68a063" },
    { name: "MongoDB", level: "80%", color: "#47a248" },
    { name: "JavaScript", level: "92%", color: "#f7df1e" },
    { name: "Express.js", level: "82%", color: "#ffffff" },
    { name: "UI/UX Design", level: "75%", color: "#ec4899" },
  ];

  return (
    <section className="section" id="skills">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="section-title-modern"
      >
        Technical Arsenal
      </motion.h2>

      <div className="skills-wrapper">
        <motion.div
          className="skills-glass-container"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="skills-grid">
            {skillsData.map((s, i) => (
              <SkillBar
                key={i}
                skill={s.name}
                level={s.level}
                color={s.color}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
