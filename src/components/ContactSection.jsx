    import { motion } from "framer-motion";
import { useState } from "react";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import "../Css/ContactSection.css";

    const ContactSection = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        location: "",
        expertise: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Data Submitted:", formData);
    };

    return (
        <section className="contact-section">
        {/* LEFT SIDE */}
        <motion.div
            className="contact-left"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
        >
            <h2>
            <span className="blue-text">Connect </span>
            with Our <br /> Next-Gen{" "}
            <span className="blue-text">Experts</span>
            </h2>
            <p>
            Transform your ideas into reality with our dynamic team of innovators
            and creators.
            </p>

            <div className="contact-info">
            <p><FaPhoneAlt /> 713.953.5200</p>
            <p><FaEnvelope /> lja@lja.com</p>
            <p><FaMapMarkerAlt /> Global Locations</p>
            </div>

            <motion.div
            className="team-box"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
            >
            <h4>Want to Join Our Future-Ready Team?</h4>
            <a href="/" className="job-board-btn">🚀 VISIT OUR JOB BOARD</a>
            </motion.div>
        </motion.div>

        {/* RIGHT SIDE FORM */}
        <motion.div
            className="contact-right"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            whileHover={{ rotateY: 5, rotateX: 2 }}
        >
            <form onSubmit={handleSubmit}>
            <div className="form-row">
                <div className="input-group">
                <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                <label>Full Name</label>
                </div>
                <div className="input-group">
                <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                <label>Email Address</label>
                </div>
            </div>

            <div className="form-row">
                <div className="input-group">
                <input type="text" name="phone" value={formData.phone} onChange={handleChange} />
                <label>Phone Number</label>
                </div>
                <div className="input-group">
                <input type="text" name="location" value={formData.location} onChange={handleChange} />
                <label>Location</label>
                </div>
            </div>

            <div className="input-group">
                <select name="expertise" value={formData.expertise} onChange={handleChange}>
                <option value="">Select Expertise</option>
                <option value="engineering">Engineering</option>
                <option value="design">Design</option>
                <option value="ai">Artificial Intelligence</option>
                </select>
                <label>Expertise</label>
            </div>

            <div className="input-group">
                <textarea name="message" value={formData.message} onChange={handleChange} required />
                <label>Tell Us About Your Project</label>
            </div>

            <motion.button
                type="submit"
                className="submit-btn"
                whileHover={{ scale: 1.08, boxShadow: "0 0 20px #0076ffaa" }}
                whileTap={{ scale: 0.95 }}
            >
                SUBMIT →
            </motion.button>
            </form>
        </motion.div>
        </section>
    );
    };

    export default ContactSection;
