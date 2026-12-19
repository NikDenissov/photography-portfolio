import "../styles/global.css";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { useSiteSettings } from "../contexts/SiteSettingsContext";

export function Navbar() {
    const { data } = useSiteSettings();

    return (
        <nav>
            <Link to="/" className = "nav-item">{data.site_name}</Link>
            <Link to="/" className = "nav-item">Projects</Link>
            <Link to="/contact" className = "nav-item">Contact</Link>
        </nav>
    );
}
