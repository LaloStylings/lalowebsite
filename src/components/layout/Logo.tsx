import Image from "next/image";
import { cx } from "@/lib/cx";

type LogoProps = {
  /** "dark" for light backgrounds, "light" for brand/dark backgrounds. */
  tone?: "dark" | "light";
  className?: string;
  priority?: boolean;
};

/** LALŌ Stylings logo (2.28:1). Size it with a width utility. */
export function Logo({ tone = "dark", className, priority }: LogoProps) {
  return tone === "dark" ? (
    <Image
      src="/images/brand/logo-compact.svg"
      alt="Lalo Stylings"
      width={1809}
      height={793}
      priority={priority}
      className={cx("h-auto", className)}
    />
  ) : (
    <Image
      src="/images/brand/logo-white.png"
      alt="Lalo Stylings"
      width={1561}
      height={685}
      priority={priority}
      className={cx("h-auto", className)}
    />
  );
}
