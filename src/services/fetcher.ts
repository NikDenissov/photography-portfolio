import { supabase } from "./supabase.ts";

export async function getProjects() {
    const { data, error } = await supabase
        .from("projects")
        .select(`
            id,
            slug,
            title,
            project_images (
                image_url,
                is_cover
            )
        `)
        .order("order", { ascending: true })
        .order("created_at", { ascending: false });

    if (error) {
        throw error;
    }

    return data.map((project) => {
        const cover = project.project_images.find(
            (image) => image.is_cover
        );

        const coverImage = cover
            ? supabase.storage
                .from("photos")
                .getPublicUrl(cover.image_url).data.publicUrl
            : "";

        return {
            id: project.id,
            slug: project.slug,
            title: project.title,
            coverImage: coverImage
        };
    });
}

export async function getProject(project_slug: string) {
    const { data, error } = await supabase
        .from("projects")
        .select(`
            id,
            slug,
            title,
            description,
            project_images (
                image_url,
                order,
                is_hidden
            )
        `)
        .eq("slug", project_slug)
        .order("order", {
            referencedTable: "project_images",
            ascending: true,
        })
        .single();

    if (error) {
        throw error;
    }

    return {
        ...data,
        project_images: data.project_images.filter((image) => image.is_hidden !== true).map((image) => ({
            ...image,
            image_url: supabase.storage
                .from("photos")
                .getPublicUrl(image.image_url).data.publicUrl,
        })),
    };
}

export async function getLandingImages() {
    const { data, error } = await supabase
        .from("landing_images")
        .select(`
            id,
            image_url,
            top,
            left,
            width,
            alt`)
        .order("id", { ascending: true });

    if (error) {
        throw error;
    }

    return data.map((image) => ({
        id: image.id,
        image_url: supabase.storage
            .from("photos")
            .getPublicUrl(image.image_url).data.publicUrl,
        top: image.top,
        left: image.left,
        width: image.width,
        alt: image.alt
    }));
}


export interface SiteSettings {
    site_name: string;
    contacts_description: string;
    contacts_instagram: string;
    contacts_email: string;
}

export const defaultSiteSettings: SiteSettings = {
    site_name: "home",
    contacts_description: "Have a project in mind? I'd love to hear from you.",
    contacts_instagram: "https://www.instagram.com/",
    contacts_email: "hello@example.com",
};

let siteSettingsRequest: Promise<SiteSettings> | undefined;

export function getSiteSettings(): Promise<SiteSettings> {
    if (!siteSettingsRequest) {
        const supabaseConfigured = Boolean(
            import.meta.env.VITE_SUPABASE_URL &&
            import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
        );

        if (!supabaseConfigured) {
            siteSettingsRequest = Promise.resolve(defaultSiteSettings);
            return siteSettingsRequest;
        }

        siteSettingsRequest = Promise.resolve()
            .then(async () => {
                const { data, error } = await supabase
                    .from("site_settings")
                    .select("site_name, contacts_description, contacts_instagram, contacts_email")
                    .single();

                if (error) {
                    throw error;
                }

                return { ...data } as SiteSettings;
            })
            .catch(() => {
                return defaultSiteSettings;
            });
    }

    return siteSettingsRequest;
}
