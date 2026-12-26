import "../styles/global.css";
import "./MainLayout.css";
import { Outlet, ScrollRestoration } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { SiteSettingsProvider } from "../contexts/SiteSettingsContext";
import { useSiteSettings } from "../hooks/useSiteSettings";

function Footer() {
    const { data } = useSiteSettings();

    return (
        <footer>
            <p>© {data.site_name}</p>
            <p>{new Date().getFullYear()}</p>
        </footer>
    );
}

export function MainLayout() {
    return (
        <SiteSettingsProvider>
            <div className="layout">
                <Navbar />

                <main className="main">
                    <Outlet />
                </main>

                <Footer />

                <ScrollRestoration />
            </div>
        </SiteSettingsProvider>
    )
}
