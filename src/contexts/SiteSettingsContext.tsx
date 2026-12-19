import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { defaultSiteSettings, getSiteSettings, type SiteSettings } from "../services/fetcher.ts";

interface SiteSettingsState {
    data: SiteSettings;
    loading: boolean;
    error: boolean;
}

const SiteSettingsContext = createContext<SiteSettingsState>({
    data: defaultSiteSettings,
    loading: false,
    error: false,
});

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

export function useSiteSettings() {
    return useContext(SiteSettingsContext);
}
