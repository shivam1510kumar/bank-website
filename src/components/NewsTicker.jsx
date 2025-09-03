    import "../Css/NewsTicker.css";

    const NewsTicker = () => {
    const bankingNews = [
        { text: "🏦 RBI Repo Rate updated to 6.5%", url: "#" },
        { text: "💳 New Credit Card offers with 5% cashback", url: "#" },
        { text: "📈 Fixed Deposit interest revised to 7.25%", url: "#" },
        { text: "💰 Zero Balance Savings Account available now", url: "#" },
        { text: "⚡ UPI payments will be down on Sunday 2–5 AM", url: "#" },
        { text: "🔐 Secure your account: Enable 2FA in NetBanking", url: "#" },
        { text: "🏠 Home Loan at 8.2% for limited period", url: "#" },
        { text: "📢 Beware of fraud calls: Bank never asks for OTP", url: "#" },
    ];

    const repeatedNews = [...bankingNews, ...bankingNews];

    return (
        <section className="news-ticker-container" aria-label="Banking Updates">
        <div className="news-label">
            Banking Updates
            <span className="live-indicator" aria-hidden="true" />
        </div>
        <div className="ticker-window" role="list">
            <div className="ticker-content" tabIndex={0}>
            {repeatedNews.map((item, index) => (
                <a
                key={index}
                href={item.url}
                className="ticker-item"
                target="_blank"
                rel="noopener noreferrer"
                role="listitem"
                tabIndex={-1}
                aria-label={item.text}
                >
                {item.text}
                <span className="ticker-separator">|</span>
                </a>
            ))}
            </div>
        </div>
        </section>
    );
    };

    export default NewsTicker;
