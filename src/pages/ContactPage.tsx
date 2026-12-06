import "./ContactPage.css";
import { getSiteSettings } from "../services/fetcher.ts";
import { useEffect, useState } from "react";

interface SiteSettings {
    contacts_description: string;
    contacts_instagram: string;
    contacts_email: string;
}

export function ContactPage() {
    const defaultSettings = {
        contacts_description: "Have a project in mind? I'd love to hear from you.",
        contacts_instagram: "https://www.instagram.com/",
        contacts_email: "hello@example.com"
    };
    const svgAssets = import.meta.glob('../assets/*.svg', { eager: true, query: "?url", import: "default" });
    const iconInstagram = svgAssets[`../assets/icon-instagram.svg`];
    const iconEmail = svgAssets[`../assets/icon-email.svg`];
    const [data, setData] = useState<SiteSettings>(defaultSettings);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadSiteSettings() {
            setLoading(true);
            setError(null);

            try {
                const settings = await getSiteSettings();
                setData(settings);
            } catch {
                setError("Failed to load contacts details.");
            } finally {
                setLoading(false);
            }
        }

        loadSiteSettings();
    }, []);

    if (loading) return <p>Loading information...</p>;
    if (error) return <p>{error}</p>;
    if (!data) return <p>No contact information available.</p>;

    return (
        <>
            <p>{data.contacts_description}</p>
            <a href={data.contacts_instagram} target="_blank" rel="noopener noreferrer">
                <img src={iconInstagram} alt="Instagram profile"></img>
            </a>
            <a href={`mailto:${data.contacts_email}`}>
                <img src={iconEmail} alt="Email"></img>
            </a>
        </>
    )
}