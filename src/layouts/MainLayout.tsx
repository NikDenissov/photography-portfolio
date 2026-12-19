import "../styles/global.css";
import "./MainLayout.css";
import { Outlet, ScrollRestoration } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { SiteSettingsProvider } from "../contexts/SiteSettingsContext";

export function MainLayout() {
    return (
        <SiteSettingsProvider>
            <div className="layout">
                <Navbar />

                <main className="main">
                    <Outlet />
                </main>

                <footer>
                    {/* Footer will be added later */}
                </footer>

                <ScrollRestoration />
            </div>
        </SiteSettingsProvider>
    )
}
