import "./Footer.css";
import logo from "../../assets/IMAGE (1).svg"
import logos from "../../assets/Frame (13).svg"

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-col">
                    <div className="logo">
                        <img src={logo} alt="" />
                    </div>
                </div>

                <div className="footer-col">
                    <h4>Pages</h4>
                    <ul>
                        <li>Home</li>
                        <li>About</li>
                        <li>Blog</li>
                        <li>Agents</li>
                        <li>Contact</li>
                        <li>FAQs</li>
                        <li>Properties</li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4>CMS Pages</h4>
                    <ul>
                        <li>Property</li>
                        <li>Property Single</li>
                        <li>Blog Categories</li>
                        <li>Blog Single</li>
                        <li>Agent Single</li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4>Utility Pages</h4>
                    <ul>
                        <li>Style Guide</li>
                        <li>Changelog</li>
                        <li>Licenses</li>
                        <li>404</li>
                        <li>Password</li>
                        <li>Search</li>
                    </ul>
                </div>

                <div className="footer-col-subscribe">
                    <h4>Subscribe</h4>
                    <p>
                        Join our newsletter to stay up to date on features and <br /> releases.
                    </p>
                    <div className="subscribe">
                        <input type="email" placeholder="Enter your email" />
                        <button>Subscribe</button>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© Realco by Minimal Square.</p>
                <div className="logos-img">
                    <img src={logos} alt="" />
                </div>
            </div>
        </footer>
    );
};

export default Footer;
