    // ServicesSection.jsx
    import { useEffect, useRef } from "react";
import {
    FaBriefcase,
    FaCar,
    FaGraduationCap,
    FaHome,
    FaPiggyBank,
} from "react-icons/fa";
import "../Css/AccountsSection.css";

    const services = [
    {
        title: "Home Loan",
        icon: <FaHome />,
        points: [
        "Low interest rates",
        "Flexible tenure",
        "Quick approval",
        "Minimal documentation",
        ],
    },
    {
        title: "Business Loan",
        icon: <FaBriefcase />,
        points: [
        "Support for startups",
        "Collateral-free options",
        "Flexible repayment",
        "Quick processing",
        ],
    },
    {
        title: "Gold Loan",
        icon: <FaPiggyBank />,
        points: [
        "Instant disbursal",
        "High loan-to-value",
        "Safe & secure storage",
        "Flexible interest plans",
        ],
    },
    {
        title: "Education Loan",
        icon: <FaGraduationCap />,
        points: [
        "Covers tuition & expenses",
        "Low processing fee",
        "Flexible repayment",
        "Tax benefits",
        ],
    },
    {
        title: "Car Loan",
        icon: <FaCar />,
        points: [
        "Attractive interest rates",
        "Quick disbursal",
        "Flexible EMI options",
        "No hidden charges",
        ],
    },
    ];

    const ServicesSection = () => {
    const scrollRef = useRef(null);

    useEffect(() => {
        const scrollContainer = scrollRef.current;
        let scrollAmount = 0;
        let speed = 0.7;
        let isHovered = false;

        // Auto-scroll
        const scrollStep = () => {
        if (!isHovered) {
            scrollAmount += speed;
            if (scrollAmount >= scrollContainer.scrollWidth / 2) {
            scrollAmount = 0;
            }
            scrollContainer.scrollLeft = scrollAmount;
        }
        requestAnimationFrame(scrollStep);
        };

        // Pause on hover
        const handleMouseEnter = () => (isHovered = true);
        const handleMouseLeave = () => (isHovered = false);

        // Drag-to-scroll
        let isDown = false;
        let startX;
        let scrollLeft;

        const handleMouseDown = (e) => {
        isDown = true;
        scrollContainer.classList.add("dragging");
        startX = e.pageX - scrollContainer.offsetLeft;
        scrollLeft = scrollContainer.scrollLeft;
        };

        const handleMouseLeaveDrag = () => {
        isDown = false;
        scrollContainer.classList.remove("dragging");
        };

        const handleMouseUp = () => {
        isDown = false;
        scrollContainer.classList.remove("dragging");
        };

        const handleMouseMove = (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - scrollContainer.offsetLeft;
        const walk = (x - startX) * 1.5; // drag speed multiplier
        scrollContainer.scrollLeft = scrollLeft - walk;
        };

        scrollContainer.addEventListener("mouseenter", handleMouseEnter);
        scrollContainer.addEventListener("mouseleave", handleMouseLeave);
        scrollContainer.addEventListener("mousedown", handleMouseDown);
        scrollContainer.addEventListener("mouseleave", handleMouseLeaveDrag);
        scrollContainer.addEventListener("mouseup", handleMouseUp);
        scrollContainer.addEventListener("mousemove", handleMouseMove);

        requestAnimationFrame(scrollStep);

        return () => {
        scrollContainer.removeEventListener("mouseenter", handleMouseEnter);
        scrollContainer.removeEventListener("mouseleave", handleMouseLeave);
        scrollContainer.removeEventListener("mousedown", handleMouseDown);
        scrollContainer.removeEventListener("mouseleave", handleMouseLeaveDrag);
        scrollContainer.removeEventListener("mouseup", handleMouseUp);
        scrollContainer.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    return (
        <section className="services-section">
        <h2 className="services-title">
            Accounts for your <span>financial requirements</span>
        </h2>
        <div className="services-carousel" ref={scrollRef}>
            <div className="services-track">
            {[...services, ...services].map((service, idx) => (
                <div className="service-card" key={idx}>
                <div className="icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <ul>
                    {service.points.map((point, i) => (
                    <li key={i}>{point}</li>
                    ))}
                </ul>
                </div>
            ))}
            </div>
        </div>
        </section>
    );
    };

    export default ServicesSection;
