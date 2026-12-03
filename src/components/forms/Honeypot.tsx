/** Anti-spam field: invisible to people and skipped by keyboard and screen readers; bots fill it. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="sr-only">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

/** Accessible form-level message (error or success). */
export function FormMessage({ tone, children }: { tone: "error" | "success"; children: React.ReactNode }) {
  return (
    <p role={tone === "error" ? "alert" : "status"} className="text-small font-medium">
      {children}
    </p>
  );
}
