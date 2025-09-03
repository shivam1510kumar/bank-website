    import { useEffect, useState } from "react";
import {
    FaArrowUp,
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaTwitter,
    FaYoutube,
} from "react-icons/fa";
import "../Css/Footer.css";

    const Footer = () => {
    const [showScroll, setShowScroll] = useState(false);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    useEffect(() => {
        const handleScroll = () => setShowScroll(window.scrollY > 250);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const quickLinks = [
        { name: "About Us", url: "#" },
        { name: "Team", url: "#" },
        { name: "Contact Us", url: "#" },
    ];

    const communityLinks = [
        { name: "Documents", url: "#" },
        { name: "Support ↗", url: "#" },
        { name: "FAQs", url: "#" },
        { name: "Privacy Policy", url: "#" },
        { name: "Terms & Conditions", url: "#" },
    ];

    const socials = [
        { icon: <FaFacebookF />, url: "#" },
        { icon: <FaInstagram />, url: "#" },
        { icon: <FaTwitter />, url: "#" },
        { icon: <FaLinkedinIn />, url: "#" },
        { icon: <FaYoutube />, url: "#" },
    ];

    return (
        <footer className="footer">
        <div className="footer-animation"></div>

        <div className="footer-container">
            {/* About */}
            <div className="footer-about">
            <img
                src="/logo192.png"
                alt="Techvision Logo"
                className="footer-logo"
            />
            <p>
                Welcome to Techvision, your trusted partner in finance. We provide
                solutions for loans, deposits, and savings with innovation and trust.
            </p>
            </div>

            {/* Quick Links */}
            <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
                {quickLinks.map((link, idx) => (
                <li key={idx}>
                    <a href={link.url}>{link.name}</a>
                </li>
                ))}
            </ul>
            </div>

            {/* Community */}
            <div className="footer-links">
            <h3>Community</h3>
            <ul>
                {communityLinks.map((link, idx) => (
                <li key={idx}>
                    <a href={link.url}>{link.name}</a>
                </li>
                ))}
            </ul>
            </div>

            {/* Social */}
            <div className="footer-social">
            <h3>Follow Us</h3>
            <div className="social-icons">
                {socials.map((s, idx) => (
                <a key={idx} href={s.url} target="_blank" rel="noreferrer">
                    {s.icon}
                </a>
                ))}
            </div>
            </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
            <hr />
            <p>© {new Date().getFullYear()} Techvision. All rights reserved.</p>
        </div>

        {/* Scroll to Top */}
        {showScroll && (
            <button className="scroll-top" onClick={scrollToTop}>
            <FaArrowUp />
            </button>
        )}
        </footer>
    );
    };

    export default Footer;
