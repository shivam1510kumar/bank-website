    import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "../Css/ServicesSection.css";

    const features = [
    { icon: "🔒", text: "AI Fraud Detection & Biometric Security" },
    { icon: "💳", text: "Virtual Cards & One-Tap Payments" },
    { icon: "🌍", text: "Global Remittances with Zero Fees" },
    { icon: "📊", text: "Smart Expense Tracking with AI Insights" },
    { icon: "📱", text: "Voice Banking & Chatbot Support" },
    { icon: "💰", text: "Instant Loans & Credit Approvals" },
    { icon: "🏦", text: "Crypto & Digital Asset Integration" },
    { icon: "⚡", text: "Lightning-Fast UPI & QR Payments" },
    { icon: "🤝", text: "Personal AI Financial Advisor" },
    { icon: "☁️", text: "Cloud-Synced Digital Passbook" },
    ];

    const FeatureList = () => {
    const [index, setIndex] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(4);

    // Responsive items per page
    useEffect(() => {
        const handleResize = () => {
        if (window.innerWidth < 640) setItemsPerPage(1);
        else if (window.innerWidth < 1024) setItemsPerPage(2);
        else setItemsPerPage(4);
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const nextSlide = () => {
        setIndex((prev) => (prev + itemsPerPage) % features.length);
    };

    const prevSlide = () => {
        setIndex((prev) =>
        prev - itemsPerPage < 0
            ? features.length - itemsPerPage
            : prev - itemsPerPage
        );
    };

    // Auto slide
    useEffect(() => {
        const interval = setInterval(nextSlide, 6000);
        return () => clearInterval(interval);
    }, [itemsPerPage]);

    const currentFeatures = features.slice(index, index + itemsPerPage);
    if (currentFeatures.length < itemsPerPage) {
        currentFeatures.push(
        ...features.slice(0, itemsPerPage - currentFeatures.length)
        );
    }

    return (
        <div className="container">
        {/* Left Section */}
        <div className="left-panel">
            <div className="header">
            <h2 className="main-title">Next-Gen Features</h2>
            <h3 className="sub-title">Smart Banking Experience</h3>
            </div>

            <AnimatePresence mode="wait">
            <motion.ul
                className="features"
                key={index}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ duration: 0.6 }}
            >
                {currentFeatures.map((feature, i) => (
                <li key={i} className="feature-item">
                    <div className="icon-circle">
                    <span className="icon">{feature.icon}</span>
                    </div>
                    <p className="feature-text">{feature.text}</p>
                </li>
                ))}
            </motion.ul>
            </AnimatePresence>

            {/* Controls */}
            <div className="carousel-controls">
            <button className="round-btn" onClick={prevSlide}>
                <FaArrowLeft />
            </button>
            <button className="round-btn" onClick={nextSlide}>
                <FaArrowRight />
            </button>
            </div>

            {/* Progress Dots */}
            <div className="dots">
            {Array.from({ length: Math.ceil(features.length / itemsPerPage) }).map(
                (_, i) => (
                <span
                    key={i}
                    className={`dot ${
                    i === Math.floor(index / itemsPerPage) ? "active" : ""
                    }`}
                />
                )
            )}
            </div>
        </div>

        {/* Right Section */}
        <div className="right-panel">
            <AnimatePresence mode="wait">
            <motion.div
                key={index}
                className="overlay-features"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.6 }}
            >
                {currentFeatures.map((feature, i) => (
                <motion.div
                    key={i}
                    className="overlay-item"
                    whileHover={{
                    scale: 1.07,
                    boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
                    }}
                >
                    <span className="overlay-icon">{feature.icon}</span>
                    <span className="overlay-text">{feature.text}</span>
                </motion.div>
                ))}
            </motion.div>
            </AnimatePresence>
        </div>
        </div>
    );
    };

    export default FeatureList;
