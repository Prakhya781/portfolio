import { motion } from "framer-motion";
import { FaTrophy, FaMedal, FaAward, FaStar } from "react-icons/fa";

function Achievements() {
  const achievements = [
    {
      icon: <FaTrophy />,
      title: "House Captain",
      desc: "Led 500+ students at Nirmala Convent School, Bulandshahr.",
      color: "#FFD700", // Gold
    },
    {
      icon: <FaMedal />,
      title: "Scholar Badge",
      desc: "Top Academic Performer in Class XII – DPS Bulandshahr.",
      color: "#C0C0C0", // Silver
    },
    {
      icon: <FaAward />,
      title: "Academic Excellence",
      desc: "Perfect 10/10 in 6 Papers | 3rd Sem SGPA: 9.44.",
      color: "#8b5cf6", // Purple
    },
    {
      icon: <FaStar />,
      title: "Hackathon Finalist",
      desc: "Competitive participation in Hackverse & Hack With Rajasthan 2025.",
      color: "#ec4899", // Pink
    },
  ];

  return (
    <section className="section" id="achievements">
      <motion.h2
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="section-title-modern"
      >
        Achievements & Recognitions
      </motion.h2>

      <div className="achievements-grid">
        {achievements.map((item, index) => (
          <motion.div
            key={index}
            className="achievement-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: index * 0.1,
              type: "spring",
              stiffness: 100,
            }}
            whileHover={{
              y: -10,
              boxShadow: `0 20px 40px ${item.color}15`,
            }}
          >
            <div
              className="achievement-icon-wrapper"
              style={{ color: item.color }}
            >
              <div
                className="icon-bg-glow"
                style={{ backgroundColor: item.color }}
              ></div>
              {item.icon}
            </div>
            <h3 className="achievement-card-title">{item.title}</h3>
            <p className="achievement-card-desc">{item.desc}</p>

            {/* Subtle bottom line for each card */}
            <div
              className="card-accent-line"
              style={{ background: item.color }}
            ></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Achievements;
