import "server-only";
import { cacheLife } from "next/cache";
import { storeDate } from "./site";

/**
 * Today in the studio's time zone (YYYY-MM-DD). Cached for an hour, so cached pages can depend on
 * the date (which gift guides are active) and still change within an hour of midnight.
 */
export async function today(): Promise<string> {
  "use cache";
  cacheLife("hours");
  return storeDate();
}
