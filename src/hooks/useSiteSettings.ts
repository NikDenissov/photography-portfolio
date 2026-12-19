import { useContext } from "react";
import { SiteSettingsContext } from "../contexts/SiteSettingsContextValue.ts";

export function useSiteSettings() {
    return useContext(SiteSettingsContext);
}
