import "./ContactPage.css";
import { useSiteSettings } from "../contexts/SiteSettingsContext";

export function ContactPage() {
    const svgAssets = import.meta.glob('../assets/*.svg', { eager: true, query: "?url", import: "default" });
    const iconInstagram = svgAssets[`../assets/icon-instagram.svg`];
    const iconEmail = svgAssets[`../assets/icon-email.svg`];
    const { data, loading, error } = useSiteSettings();

    if (loading) return <p>Loading information...</p>;
    if (error) return <p>Failed to load contact details.</p>;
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
