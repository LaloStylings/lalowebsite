import type { Metadata } from "next";
import { PolicyBody } from "@/components/sections/legals/PolicyBody";
import { RichLines } from "@/components/sections/shared/RichLines";
import { Container, Heading, Section, Tabs } from "@/components/ui";
import { dictionaryFor, getDictionary, getLocale } from "@/i18n/dictionaries";
import { alternates } from "@/i18n/metadata";
import { withFallback } from "@/lib/collections";
import { getShopPolicies, type ShopPolicies } from "@/lib/shopify";
import { pageShopContext } from "@/lib/shopify/context";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { meta } = dictionaryFor(locale);
  return { title: meta.legals.title, description: meta.legals.description, alternates: alternates(locale, "/legals") };
}

const noPolicies: ShopPolicies = { privacy: null, terms: null, shipping: null, returns: null };

/**
 * Terms, privacy, shipping and returns come from the store's policies in Shopify (in the page's
 * language when translated); a policy that is missing or empty keeps the text written here.
 * Repairs is not a Shopify policy and is always written here. Tab ids (#shipping...) never change.
 */
export default async function LegalsPage() {
  // The language and market are read here, outside the cached query, so the generic page shell
  // can be prerendered without them (the query then runs for each /[lang]/[country]).
  const [{ legals }, context] = await Promise.all([getDictionary(), pageShopContext()]);
  const policies = await withFallback(() => getShopPolicies(context), noPolicies, "shop policies");
  return (
    <main id="main">
      <Section flush className="pt-section">
        <Container>
          <Heading level={1}>{legals.title}</Heading>
        </Container>
      </Section>
      <Section flush className="pt-12 pb-section">
        <Container>
          <Tabs
            label={legals.title}
            items={legals.tabs.map((tab) => {
              const policy = tab.id in policies ? policies[tab.id as keyof ShopPolicies] : null;
              return {
                id: tab.id,
                label: tab.title,
                content: policy ? (
                  <PolicyBody title={policy.title} html={policy.body} className="max-w-3xl" />
                ) : (
                  <RichLines paragraphs={tab.paragraphs} className="max-w-3xl" />
                ),
              };
            })}
          />
        </Container>
      </Section>
    </main>
  );
}
