import { getLegacyUnverifiedTotal } from "@/lib/catalogue";

export const APK_DOWNLOAD_URL = "/apk/PassVerse.apk";
export const DOWNLOAD_PAGE_URL = "/download";

/**
 * Where every "install / download the app" CTA should point.
 * PassVerse ships as a direct APK (not on Google Play yet), so send users to
 * the install guide — NOT a Play Store listing. Change this in one place if
 * the app is later published to Play.
 */
export const APP_INSTALL_URL = DOWNLOAD_PAGE_URL;

/** Support & community */
export const SUPPORT_EMAIL = "support@passverse.com.ng";
export const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/CUAh29GLrOXHvUnp2vgc85";
// TODO: replace with a dedicated 1:1 support line if you get one. Until then,
// "support" points at the real community group instead of a dead wa.me number.
export const SUPPORT_WHATSAPP_URL = WHATSAPP_GROUP_URL;

/**
 * ── Canonical brand facts ─────────────────────────────────────────────────
 * Single source of truth. Every page should read these instead of hardcoding,
 * so numbers can never drift out of sync again.
 */
/**
 * @deprecated M2.1: derives from the centralized catalogue's legacy bridge
 * (lib/catalogue.ts) so values stay identical until the M2.13 accuracy
 * sweep swaps them for verified counts. New code must use catalogue
 * verified-count helpers, which render nothing while counts are unverified.
 */
export const QUESTION_COUNT = getLegacyUnverifiedTotal();
export const QUESTION_COUNT_DISPLAY = QUESTION_COUNT.toLocaleString("en-NG");
// NOTE (Phase 1A marketing-integrity correction, Dec 2026): there is no
// verified active-student count in the repository, so no student count is
// published anywhere on the site. Do not reintroduce a figure here until it
// is verified against product analytics.
export const ARCHIVE_RANGE = "2001–2025";
export const EXAM_LIST = "JAMB, WAEC, NECO, GCE and Post-UTME";
