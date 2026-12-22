import "./LandingPage.css";
import { useEffect, useState } from "react";
import { getLandingImages } from "../services/fetcher.ts";

type LandingImage = Awaited<ReturnType<typeof getLandingImages>>[number];

export function LandingPage() {
    const [images, setImages] = useState<LandingImage[]>([]);

    useEffect(() => {
        let active = true;

        getLandingImages()
            .then((data) => {
                if (active) setImages(data);
            })
            .catch((error: unknown) => {
                console.error("Failed to load landing images.", error);
            });

        return () => {
            active = false;
        };
    }, []);

    return (
        <div className="landing-images-container">
            {images.map((image) => (
                <img
                    key={image.id}
                    src={image.image_url}
                    alt={image.alt}
                    style={{
                        top: `${image.top}%`,
                        left: `${image.left}%`,
                        width: `${image.width}%`,
                    }}
                />
            ))}
        </div>
    )
}
