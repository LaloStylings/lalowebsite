import Image from "next/image";
import { cx } from "@/lib/cx";

type LogoProps = {
  /** "dark" (brand green) for light backgrounds; "light" (cream) for dark backgrounds and video. */
  tone?: "dark" | "light";
  className?: string;
  /** Load eagerly (above the fold, e.g. in the header). */
  priority?: boolean;
};

/** Official "Lalo Stylings" wordmark (7.8:1). Size it with a width utility. */
export function Logo({ tone = "dark", className, priority }: LogoProps) {
  return (
    <Image
      src={tone === "dark" ? "/images/brand/logo-dark.svg" : "/images/brand/logo-light.svg"}
      alt="Lalo Stylings"
      width={1494}
      height={192}
      loading={priority ? "eager" : undefined}
      className={cx("h-auto", className)}
    />
  );
}
