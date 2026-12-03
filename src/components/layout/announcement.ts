/** localStorage key for the dismissed announcement bar. */
export const ANNOUNCEMENT_KEY = "ls-announcement-dismissed";

/** Inline script run before first paint: hides the bar if it was dismissed (no flash, no layout shift). */
export const announcementScript = `try{if(localStorage.getItem("${ANNOUNCEMENT_KEY}")==="1")document.documentElement.dataset.announcement="hidden"}catch(e){}`;
