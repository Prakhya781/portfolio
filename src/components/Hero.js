import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section
      className="section"
      id="home"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        background: "#0f172a", // Dark Deep Blue background
        padding: "0 10%",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Ambient Glows */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          right: "10%",
          width: "300px",
          height: "300px",
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)",
          zIndex: 0,
        }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "60px",
          width: "100%",
          zIndex: 1,
        }}
      >
        {/* LEFT SIDE: Typography & Info */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ width: "55%" }}
        >
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              fontSize: "22px",
              color: "#8b5cf6",
              letterSpacing: "2px",
              marginBottom: "10px",
            }}
          >
            WELCOME TO MY WORLD
          </motion.h2>

          <h1
            style={{
              fontSize: "68px",
              fontWeight: "800",
              lineHeight: "1.1",
              color: "#fff",
            }}
          >
            Hi, I'm <br />
            <span
              style={{
                background: "linear-gradient(90deg, #ec4899, #8b5cf6, #3b82f6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundSize: "200% auto",
                animation: "gradient-move 4s linear infinite",
              }}
            >
              Prakhya Garg
            </span>
          </h1>

          <p
            style={{
              marginTop: "25px",
              fontSize: "20px",
              color: "#94a3b8",
              maxWidth: "550px",
              lineHeight: "1.6",
            }}
          >
            B.Tech Computer Science student at Banasthali Vidyapith. Crafting
            high-performance{" "}
            <span style={{ color: "#fff" }}>Full-Stack applications</span>
            with a touch of AI and modern UI/UX.
          </p>

          <div style={{ display: "flex", gap: "20px", marginTop: "40px" }}>
            <motion.a
              href="#projects"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 25px rgba(139, 92, 246, 0.5)",
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: "16px 40px",
                background: "linear-gradient(90deg, #8b5cf6, #ec4899)",
                color: "#fff",
                borderRadius: "50px",
                textDecoration: "none",
                fontWeight: "700",
                fontSize: "18px",
                transition: "0.3s",
              }}
            >
              View My Work
            </motion.a>
          </div>
        </motion.div>

        {/* RIGHT SIDE: Animated Image Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{
            width: "45%",
            display: "flex",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* Decorative Glow Ring around image */}
          <div
            style={{
              position: "absolute",
              width: "105%",
              height: "105%",
              borderRadius: "40px",
              border: "2px solid rgba(236, 72, 153, 0.3)",
              zIndex: -1,
              animation: "pulse 3s infinite",
            }}
          />

          <motion.img
            src={profile}
            alt="Prakhya Garg"
            whileHover={{ rotate: -2, scale: 1.02 }}
            style={{
              width: "100%",
              maxWidth: "420px",
              height: "auto", // Height auto karne se photo puri dikhegi
              maxHeight: "75vh", // Ye ensure karega ki photo screen se bahar na jaye
              objectFit: "contain", // "cover" ki jagah "contain" use karein agar photo puri dikhani hai
              borderRadius: "30px",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              boxShadow: "0 25px 50px -12px rgba(251, 242, 242, 0.5)",
              background: "rgba(255, 255, 255, 0.05)",
              backdropFilter: "blur(10px)",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
