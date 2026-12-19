import { useEffect, useState, type ReactNode } from "react";
import { defaultSiteSettings, getSiteSettings } from "../services/fetcher.ts";
import { SiteSettingsContext, type SiteSettingsState } from "./SiteSettingsContextValue.ts";

export function SiteSettingsProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<SiteSettingsState>({
        data: defaultSiteSettings,
        loading: true,
        error: false,
    });

    useEffect(() => {
        let active = true;

        getSiteSettings()
            .then((data) => {
                if (active) setState({ data, loading: false, error: false });
            })
            .catch(() => {
                if (active) setState({ data: defaultSiteSettings, loading: false, error: true });
            });

        return () => {
            active = false;
        };
    }, []);

    return (
        <SiteSettingsContext.Provider value={state}>
            {children}
        </SiteSettingsContext.Provider>
    );
}
