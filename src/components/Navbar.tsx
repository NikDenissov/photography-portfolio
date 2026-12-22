import "../styles/global.css";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { useSiteSettings } from "../hooks/useSiteSettings.ts";

export function Navbar() {
    const { data } = useSiteSettings();

    return (
        <nav>
            <Link to="/" className = "nav-item">{data.site_name}</Link>
            <div className = "nav-column">
                <Link to="/projects" className = "nav-item">projects</Link>
                <Link to="/info" className = "nav-item">info</Link>
            </div>
        </nav>
    );
}
