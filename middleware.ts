import createMiddleware from "next-intl/middleware";
import {locales, defaultLocale} from "./src/i18n/locales";

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: "as-needed",
  localeDetection: false
});

export const config = {
  matcher: ["/((?!_next|.*\\..*|api).*)"]
};