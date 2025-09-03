    import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import '../Css/Navbar.css';

    function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
        setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleDropdown = (e) => {
        if (window.innerWidth <= 960) {
        e.preventDefault();
        const parent = e.currentTarget.parentElement;
        parent.classList.toggle('open');
        }
    };

    const handleLinkClick = () => {
        if (window.innerWidth <= 960) {
        setMenuOpen(false);
        document.querySelectorAll('.dropdown.open').forEach(drop => {
            drop.classList.remove('open');
        });
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
        toggleDropdown(e);
        }
    };

    return (
        <header>
        {/* Info Bar */}
        {!scrolled && (
            <div className="info-bar">
            <div className="company-info">
                <span>🏦 Tech Vision</span>
                <span>|</span>
                <span>Helpline : <strong>+91 xxxxxxxxxx</strong></span>
            </div>
            </div>
        )}

        {/* Main Navbar */}
        <div className={`main-navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
            {/* Logo */}
            <div className="logo-area">
            <img src={logo} alt="Bank Logo" />
            </div>

            {/* Hamburger */}
            <div
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            role="button"
            tabIndex={0}
            onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') setMenuOpen(!menuOpen);
            }}
            >
            <div></div>
            <div></div>
            <div></div>
            </div>

            {/* Navigation */}
            <nav className={`nav-links ${menuOpen ? 'mobile-open' : ''}`}>
            <Link to="/" onClick={handleLinkClick}>Home</Link>
            <Link to="/about" onClick={handleLinkClick}>About Us</Link>

            <div className="dropdown">
                <a href="#banking" onClick={toggleDropdown} onKeyDown={handleKeyDown} tabIndex={0}>
                Banking Services
                </a>
                <div className="dropdown-content">
                <a href="#accounts" onClick={handleLinkClick}>Savings Account</a>
                <a href="#current" onClick={handleLinkClick}>Current Account</a>
                <a href="#loans" onClick={handleLinkClick}>Loans</a>
                <a href="#fd" onClick={handleLinkClick}>Fixed Deposit</a>
                <a href="#creditcards" onClick={handleLinkClick}>Credit Cards</a>
                <a href="#netbanking" onClick={handleLinkClick}>Net Banking</a>
                <a href="#insurance" onClick={handleLinkClick}>Insurance</a>
                </div>
            </div>

            <Link to="/contact" onClick={handleLinkClick}>Contact</Link>
            <Link to="/login" className="login-btn" onClick={handleLinkClick}>Login</Link>
            <a href="#apply" className="donate-btn" onClick={handleLinkClick}>Apply Now</a>
            </nav>
        </div>
        </header>
    );
    }

    export default Navbar;
