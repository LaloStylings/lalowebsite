import type { ReactNode } from "react";
import { Heading } from "@/components/ui";
import { cx } from "@/lib/cx";
import { parsePolicyHtml, type PolicyNode } from "@/lib/policyHtml";

const linkClass =
  "underline decoration-1 underline-offset-4 transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";

function render(nodes: PolicyNode[]): ReactNode[] {
  return nodes.map((node, i) => {
    switch (node.type) {
      case "text":
        return node.text;
      case "br":
        return <br key={i} />;
      case "hr":
        return <hr key={i} className="border-line" />;
      case "p":
        return <p key={i}>{render(node.children)}</p>;
      case "h3":
        return (
          <Heading key={i} level={3} size="h4" className="pt-4">
            {render(node.children)}
          </Heading>
        );
      case "h4":
        return (
          <h4 key={i} className="pt-2 text-button font-medium uppercase tracking-button text-ink">
            {render(node.children)}
          </h4>
        );
      case "ul":
      case "ol":
        return (
          <node.type key={i} className={cx("space-y-2 pl-6", node.type === "ul" ? "list-disc" : "list-decimal")}>
            {render(node.children)}
          </node.type>
        );
      case "li":
        return <li key={i}>{render(node.children)}</li>;
      case "strong":
        return (
          <strong key={i} className="font-medium text-ink">
            {render(node.children)}
          </strong>
        );
      case "em":
        return <em key={i}>{render(node.children)}</em>;
      case "a": {
        if (!node.href) return <span key={i}>{render(node.children)}</span>;
        const external = /^https?:/i.test(node.href);
        return (
          <a key={i} href={node.href} className={linkClass} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {render(node.children)}
          </a>
        );
      }
    }
  });
}

/**
 * A Shopify policy on /legals: its title and its HTML body, sanitized (see parsePolicyHtml) and
 * drawn with the site's text styles instead of the editor's inline styles.
 */
export function PolicyBody({ title, html, className }: { title: string; html: string; className?: string }) {
  return (
    <div className={cx("space-y-4 break-words", className)}>
      <Heading level={2} size="h3">
        {title}
      </Heading>
      {render(parsePolicyHtml(html))}
    </div>
  );
}
