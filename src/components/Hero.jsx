    /* Hero.jsx */
    import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import h1 from "../assets/h1.png";
import h2 from "../assets/h2.png";
import "../Css/Hero.css";

    const slides = [
    { id: 1, img: h1, title: "Banking Made Easy", desc: "Experience seamless online banking with secure transactions, anytime, anywhere.", btn: "Get Started" },
    { id: 2, img: h2, title: "Your Trusted Financial Partner", desc: "Grow your wealth with smart investments, loans, and secure deposits.", btn: "Explore Services" },
    ];

    export default function Hero() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => setIndex((prev) => (prev + 1) % slides.length), 50000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="hero-section">
        <AnimatePresence mode="wait">
            <motion.div
            key={slides[index].id}
            className="hero-slide"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.8 }}
            >
            <img src={slides[index].img} alt="hero" className="hero-img" />

            <div className="hero-content">
                <motion.h1
                className="glow-3d-text"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                >
                {slides[index].title}
                </motion.h1>

                <motion.p initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
                {slides[index].desc}
                </motion.p>

                <motion.button className="hero-btn" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.6 }}>
                {slides[index].btn}
                </motion.button>
            </div>
            </motion.div>
        </AnimatePresence>

        <button className="hero-arrow left" onClick={() => setIndex(index === 0 ? slides.length - 1 : index - 1)}>
            <ChevronLeft size={32} />
        </button>
        <button className="hero-arrow right" onClick={() => setIndex((index + 1) % slides.length)}>
            <ChevronRight size={32} />
        </button>

        <div className="hero-dots">
            {slides.map((_, i) => <span key={i} className={`dot ${i === index ? "active" : ""}`} onClick={() => setIndex(i)} />)}
        </div>
        </div>
    );
    }
