import "./ContactPage.css";
import { useSiteSettings } from "../hooks/useSiteSettings.ts";
import { frontendConfig } from "../services/frontendConfig.ts";

export function ContactPage() {
    const svgAssets = import.meta.glob('../assets/*.svg', { eager: true, query: "?url", import: "default" });
    const iconInstagram = svgAssets[`../assets/icon-instagram.svg`];
    const iconEmail = svgAssets[`../assets/icon-email.svg`];
    const { data, loading, error } = useSiteSettings();

    if (loading) return <p>Loading information...</p>;
    if (error) return <p>Failed to load contact details.</p>;
    if (!data) return <p>No contact information available.</p>;

    return (
        <div className = "info">
            <p>{data.contacts_description}</p>

            {frontendConfig.contacts.displaySocialLinksAsImages ? (
                <div>
                    <a href={data.contacts_instagram} target="_blank" rel="noopener noreferrer">
                        <img src={iconInstagram} alt="Instagram profile"></img>
                    </a>
                    <a href={`mailto:${data.contacts_email}`}>
                        <img src={iconEmail} alt="Email"></img>
                    </a>
                </div>
            ) : (
                <div>
                    <p>
                        <a href={`mailto:${data.contacts_email}`}>
                            {data.contacts_email}
                        </a>
                    </p>
                    <p>
                        <a href={data.contacts_instagram} target="_blank" rel="noopener noreferrer">
                            @{data.contacts_instagram.substring(data.contacts_instagram.lastIndexOf("/") + 1)}
                        </a>
                    </p>
                </div>
            )}
        </div>
    )
}