import "server-only";
import { cacheLife } from "next/cache";
import { isGiftsSeason, storeDate } from "./site";

/**
 * Today in the studio's time zone (YYYY-MM-DD). Cached for an hour, so cached pages can depend on
 * the date (the Gifts link, the daily order of /gifts) and still change within an hour of midnight.
 */
export async function today(): Promise<string> {
  "use cache";
  cacheLife("hours");
  return storeDate();
}

/** True while the Christmas Gifts page is open (see GIFTS_SEASON). */
export async function giftsSeasonOpen(): Promise<boolean> {
  "use cache";
  cacheLife("hours");
  return isGiftsSeason();
}
