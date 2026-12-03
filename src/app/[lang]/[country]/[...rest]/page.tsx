import { notFound } from "next/navigation";

/** Any URL without a page renders the localized 404 inside the site's root layout. */
export default function CatchAll() {
  notFound();
}
