import React from "react";
import "./Footer.css"

function Footer() {
    return (
        <footer className="footer mb-0 p-3">
            <p className="footer-text text-black">
                © {new Date().getFullYear()} DigiKala. All rights reserved.
            </p>
        </footer>
    );
}

export default Footer;
