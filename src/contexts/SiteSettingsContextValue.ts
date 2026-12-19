import { createContext } from "react";
import { defaultSiteSettings, type SiteSettings } from "../services/fetcher.ts";

export interface SiteSettingsState {
    data: SiteSettings;
    loading: boolean;
    error: boolean;
}

export const SiteSettingsContext = createContext<SiteSettingsState>({
    data: defaultSiteSettings,
    loading: false,
    error: false,
});