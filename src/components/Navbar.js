import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Education", href: "#education" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        padding: "15px 5%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: scrolled
          ? "rgba(15, 23, 42, 0.98)"
          : "rgba(15, 23, 42, 0.2)",
        backdropFilter: "blur(10px)",
        zIndex: 9999, // Sabse upar rahega
        transition: "0.3s",
      }}
    >
      <h2
        style={{
          margin: 0,
          fontSize: "22px",
          background: "linear-gradient(90deg, #ec4899, #8b5cf6)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontWeight: "bold",
        }}
      >
        Prakhya
      </h2>

      {/* Yahan humne 'nav-links' class ko bypass karke 
          direct styles likhe hain jo hide nahi honge 
      */}
      <div
        style={{
          display: "flex",
          gap: "15px",
          alignItems: "center",
          flexWrap: "nowrap", // Isse links niche nahi girenge
        }}
      >
        {navLinks.map((link, index) => (
          <motion.a
            key={index}
            href={link.href}
            whileHover={{ scale: 1.1, color: "#ec4899" }}
            style={{
              color: "#fff",
              textDecoration: "none",
              fontSize: "15px", // Font thoda chota kiya taaki sab fit ho jayein
              fontWeight: "600",
              whiteSpace: "nowrap",
              paddingRight: "100px",
            }}
          >
            {link.name}
          </motion.a>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
