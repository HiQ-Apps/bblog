import { site } from "../../site.config";

export const SITE_NAME = site.name;
export const SITE_URL = site.url;
export const DEFAULT_DESCRIPTION = site.description;
export const DEFAULT_OG_IMAGE = "/LOGO.png";

export const absoluteUrl = (path = "/") => new URL(path, SITE_URL).toString();
