import "./LandingPage.css";
import { useEffect, useRef, useState } from "react";
import { getLandingImages } from "../services/fetcher.ts";

type LandingImage = Awaited<ReturnType<typeof getLandingImages>>[number];

export function LandingPage() {
    const [images, setImages] = useState<LandingImage[]>([]);
    const imageCanvas = useRef<HTMLDivElement>(null);
    const [contentHeight, setContentHeight] = useState<number>();

    useEffect(() => {
        const canvas = imageCanvas.current;
        if (!canvas) return;

        const photos = Array.from(canvas.querySelectorAll("img"));
        const measure = () => {
            const bottom = photos.reduce(
                (height, photo) => Math.max(height, photo.offsetTop + photo.offsetHeight),
                canvas.offsetHeight
            );
            setContentHeight(bottom);
        };

        const observer = new ResizeObserver(measure);
        observer.observe(canvas);
        photos.forEach((photo) => {
            observer.observe(photo);
            photo.addEventListener("load", measure);
        });
        measure();

        return () => {
            observer.disconnect();
            photos.forEach((photo) => photo.removeEventListener("load", measure));
        };
    }, [images]);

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
        <div className="landing-images-container" style={{ minHeight: contentHeight }}>
            <div className="landing-image-canvas" ref={imageCanvas}>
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
        </div>
    )
}
