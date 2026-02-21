import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from "react-icons/fa";

function Contact() {
  const contactLinks = [
    {
      icon: <FaEnvelope />,
      title: "Email",
      value: "prakhyagarg@gmail.com",
      link: "mailto:prakhyagarg@gmail.com",
      color: "#ec4899",
    },
    {
      icon: <FaPhone />,
      title: "Phone",
      value: "+91 9259266735",
      link: "tel:+919259266735",
      color: "#8b5cf6",
    },
    {
      icon: <FaLinkedin />,
      title: "LinkedIn",
      value: "prakhya-garg",
      link: "https://www.linkedin.com/in/prakhya-garg",
      color: "#0077b5",
    },
    {
      icon: <FaGithub />,
      title: "GitHub",
      value: "Prakhya781",
      link: "https://github.com/Prakhya781",
      color: "#ffffff",
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.Subject_From_Name.value;
    const email = e.target.Reply_To_Email.value;
    const message = e.target.Message_Content.value;

    const subject = `Portfolio Contact from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

    window.location.href = `mailto:btbtc23281_prakhya@banasthali.in?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    e.target.reset();
  };

  return (
    <section className="section" id="contact" style={{ padding: "80px 20px" }}>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        style={{
          textAlign: "center",
          fontSize: "40px",
          marginBottom: "60px",
        }}
      >
        Get In Touch
      </motion.h2>

      {/* CONTACT CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "30px",
          marginBottom: "70px",
        }}
      >
        {contactLinks.map((item, index) => (
          <motion.a
            key={index}
            href={item.link}
            target={item.link.startsWith("http") ? "_blank" : "_self"}
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            style={{
              textDecoration: "none",
              background: "#1c1c1b",
              padding: "30px",
              borderRadius: "20px",
              textAlign: "center",
              border: `1px solid ${item.color}40`,
              color: "#fff",
            }}
          >
            <div
              style={{
                fontSize: "28px",
                marginBottom: "15px",
                color: item.color,
              }}
            >
              {item.icon}
            </div>
            <h3 style={{ marginBottom: "8px" }}>{item.title}</h3>
            <p style={{ color: "#aaa" }}>{item.value}</p>
          </motion.a>
        ))}
      </div>

      {/* CONTACT FORM */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            background: "#1c1c1b",
            padding: "40px",
            borderRadius: "20px",
            width: "100%",
            maxWidth: "700px",
            border: "1px solid #2a2a29",
          }}
        >
          <form onSubmit={handleSubmit}>
            <div
              style={{
                display: "flex",
                gap: "20px",
                marginBottom: "20px",
                flexWrap: "wrap",
              }}
            >
              <div style={{ flex: "1 1 250px" }}>
                <label>Name</label>
                <input
                  type="text"
                  name="Subject_From_Name"
                  placeholder="Enter name"
                  required
                  style={inputStyle}
                />
              </div>

              <div style={{ flex: "1 1 250px" }}>
                <label>Email</label>
                <input
                  type="email"
                  name="Reply_To_Email"
                  placeholder="Enter email"
                  required
                  style={inputStyle}
                />
              </div>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label>Message</label>
              <textarea
                name="Message_Content"
                placeholder="Write message..."
                rows="5"
                required
                style={inputStyle}
              ></textarea>
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "30px",
                border: "none",
                background: "#c9c8bf",
                color: "#141413",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "6px",
  borderRadius: "10px",
  border: "1px solid #2a2a29",
  background: "#141413",
  color: "#fff",
  outline: "none",
};

export default Contact;
