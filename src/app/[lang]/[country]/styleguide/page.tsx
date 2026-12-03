import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Button,
  Container,
  Divider,
  Eyebrow,
  Heading,
  Section,
  type ButtonVariant,
  type HeadingSize,
  type SectionTone,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

const colors = [
  { name: "brand", hex: "#10271E", swatch: "bg-brand", use: "Color de marca: botones primarios, títulos, fondos de sección destacada." },
  { name: "ink", hex: "#1E1E1C", swatch: "bg-ink", use: "Texto principal." },
  { name: "ink-muted", hex: "ink al 62%", swatch: "bg-ink-muted", use: "Texto secundario sobre blanco o cream. Nunca sobre brand." },
  { name: "cream", hex: "#FAF7F2", swatch: "bg-cream", use: "Fondos alternos y texto sobre brand." },
  { name: "white", hex: "#FFFFFF", swatch: "bg-white", use: "Fondo base." },
  { name: "taupe", hex: "#A18C79", swatch: "bg-taupe", use: "Acento fino: foco, detalles, hover sutil. Como texto, solo sobre brand." },
  { name: "line", hex: "#E3DED7", swatch: "bg-line", use: "Bordes y divisores decorativos." },
];

const contrast = [
  { pair: "ink sobre white / cream", ratio: "16.7 / 15.6", result: "AA y AAA" },
  { pair: "ink-muted sobre white / cream", ratio: "4.68 / 4.62", result: "AA para texto" },
  { pair: "brand sobre white / cream", ratio: "15.8 / 14.8", result: "AA y AAA" },
  { pair: "cream / white sobre brand", ratio: "14.8 / 15.8", result: "AA y AAA" },
  { pair: "taupe sobre brand", ratio: "4.92", result: "AA para texto" },
  { pair: "taupe sobre white / cream", ratio: "3.21 / 3.00", result: "Solo elementos no textuales (foco, detalles)" },
  { pair: "line sobre white / cream", ratio: "1.34 / 1.25", result: "Solo divisores decorativos" },
];

const typeScale: { size: HeadingSize; label: string; spec: string }[] = [
  { size: "display", label: "Display", spec: "72px / 0.95 · móvil 44px · Cormorant Unicase 300" },
  { size: "h1", label: "H1", spec: "56px / 1.05 · móvil 36px · Cormorant Unicase 300" },
  { size: "h2", label: "H2", spec: "40px / 1.1 · móvil 30px · Cormorant Unicase 300" },
  { size: "h3", label: "H3", spec: "28px / 1.2 · móvil 24px · Cormorant Unicase 400" },
  { size: "h4", label: "H4", spec: "20px / 1.3 · Cormorant Unicase 400" },
];

const variants: { variant: ButtonVariant; label: string }[] = [
  { variant: "primary", label: "Primary" },
  { variant: "secondary", label: "Secondary" },
  { variant: "on-image", label: "On image" },
  { variant: "link", label: "Link" },
];

const tones: SectionTone[] = ["white", "cream", "brand"];

function Block({ title, eyebrow, children, tone = "white" }: { title: string; eyebrow: string; children: ReactNode; tone?: SectionTone }) {
  return (
    <Section tone={tone}>
      <Container>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading level={2} className="mt-4">
          {title}
        </Heading>
        <Divider className="mt-8 mb-12" />
        {children}
      </Container>
    </Section>
  );
}

function Spec({ children }: { children: ReactNode }) {
  return <p className="text-small text-ink-muted in-data-[tone=brand]:text-cream">{children}</p>;
}

export default function StyleguidePage() {
  return (
    <main>
      <Section tone="brand">
        <Container>
          <Eyebrow>Lalo Stylings · Sistema de diseño</Eyebrow>
          <Heading level={1} size="display" className="mt-6">
            Styleguide
          </Heading>
          <p className="mt-6 max-w-2xl">
            Tokens y componentes base del sitio. Todo lo que se ve aquí sale de los tokens definidos en globals.css.
            Página interna, excluida de buscadores.
          </p>
        </Container>
      </Section>

      <Block eyebrow="Tokens" title="Color">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {colors.map((c) => (
            <li key={c.name}>
              <div className={`h-24 border border-line ${c.swatch}`} />
              <p className="mt-4 font-medium">{c.name}</p>
              <p className="text-small">{c.hex}</p>
              <Spec>{c.use}</Spec>
            </li>
          ))}
        </ul>

        <Heading level={3} size="h4" className="mt-16">
          Contraste (WCAG 2.1)
        </Heading>
        <table className="mt-6 w-full text-left text-small">
          <thead>
            <tr className="border-b border-line">
              <th className="py-3 pr-6 font-medium">Combinación</th>
              <th className="py-3 pr-6 font-medium">Ratio</th>
              <th className="py-3 font-medium">Uso permitido</th>
            </tr>
          </thead>
          <tbody>
            {contrast.map((row) => (
              <tr key={row.pair} className="border-b border-line">
                <td className="py-3 pr-6">{row.pair}</td>
                <td className="py-3 pr-6">{row.ratio}</td>
                <td className="py-3">{row.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Block>

      <Block eyebrow="Tokens" title="Tipografía" tone="cream">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="font-display text-h3 uppercase">Cormorant Unicase</p>
            <Spec>Títulos. Pesos 300 y 400. Siempre en mayúsculas.</Spec>
          </div>
          <div>
            <p className="text-h4 font-medium">Arimo</p>
            <Spec>Todo lo demás. Pesos 400 y 500.</Spec>
          </div>
        </div>

        <ul className="mt-16 space-y-12">
          {typeScale.map((t) => (
            <li key={t.size} className="grid gap-4 md:grid-cols-4 md:items-baseline">
              <div>
                <p className="font-medium">{t.label}</p>
                <Spec>{t.spec}</Spec>
              </div>
              <div className="md:col-span-3">
                <Heading level={3} size={t.size}>
                  Handcrafted in Los Angeles
                </Heading>
              </div>
            </li>
          ))}
          <li className="grid gap-4 md:grid-cols-4 md:items-baseline">
            <div>
              <p className="font-medium">Eyebrow</p>
              <Spec>Arimo 500 · 12px · mayúsculas · tracking 0.18em</Spec>
            </div>
            <div className="md:col-span-3">
              <Eyebrow>Custom fine jewelry</Eyebrow>
            </div>
          </li>
          <li className="grid gap-4 md:grid-cols-4 md:items-baseline">
            <div>
              <p className="font-medium">Body</p>
              <Spec>Arimo 400 · 16px / 1.65</Spec>
            </div>
            <p className="max-w-2xl md:col-span-3">
              Every piece is cast, set and polished by hand in our Los Angeles studio. Bring us a sketch, a photo or
              just a feeling, and we will shape it into a jewel that is yours alone.
            </p>
          </li>
          <li className="grid gap-4 md:grid-cols-4 md:items-baseline">
            <div>
              <p className="font-medium">Small</p>
              <Spec>Arimo 400 · 14px / 1.6</Spec>
            </div>
            <p className="max-w-2xl text-small text-ink-muted md:col-span-3">
              Free consultation, no obligation. Most pieces are ready within two to four weeks.
            </p>
          </li>
        </ul>
      </Block>

      <Block eyebrow="Componente" title="Button">
        <Spec>
          Alto 48px · Arimo 500 13px en mayúsculas · tracking 0.14em · radio 0. Usa la tecla Tab para ver el foco en
          taupe. Dentro de una sección brand, primary y secondary se invierten solos. On image va sobre fotos o
          fondo brand, por eso solo aparece en esa fila.
        </Spec>
        <div className="mt-10 space-y-px">
          {tones.map((tone) => (
            <Section key={tone} tone={tone} flush className="border border-line p-8">
              <p className="mb-6 text-small font-medium uppercase tracking-eyebrow">Fondo {tone}</p>
              <div className="flex flex-wrap items-center gap-6">
                {variants
                  .filter((v) => v.variant !== "on-image" || tone === "brand")
                  .map((v) => (
                    <Button key={v.variant} variant={v.variant} href="/styleguide">
                      {v.label}
                    </Button>
                  ))}
                <Button variant="primary" disabled>
                  Disabled
                </Button>
              </div>
            </Section>
          ))}
        </div>
        <Heading level={3} size="h4" className="mt-12">
          Como enlace o como botón
        </Heading>
        <Spec>Con href se renderiza con next/link (o un a normal si es externo, mailto, tel o ancla). Sin href, es un button.</Spec>
        <div className="mt-6 flex flex-wrap gap-6">
          <Button href="/">Ir al inicio</Button>
          <Button href="tel:+12134313250" variant="secondary">
            Llamar
          </Button>
          <Button type="button" variant="secondary">
            Botón
          </Button>
          <Button href="#tokens-layout" variant="link">
            Ver layout
          </Button>
        </div>
      </Block>

      <Block eyebrow="Componente" title="Section" tone="cream">
        <Spec>
          Aplica el ritmo vertical (80px móvil, 128px escritorio) y el fondo. Heading, Eyebrow, Divider y Button
          adaptan su color al tono.
        </Spec>
      </Block>
      {tones.map((tone) => (
        <Section key={tone} tone={tone}>
          <Container>
            <Eyebrow>Section tone=&quot;{tone}&quot;</Eyebrow>
            <Heading level={3} size="h2" className="mt-4">
              One story. One jewel.
            </Heading>
            <Divider length="short" className="my-8" />
            <p className="max-w-xl">From the first sketch to the final piece, your vision becomes a masterpiece.</p>
            <div className="mt-8 flex flex-wrap gap-6">
              <Button href="/styleguide">Start your design</Button>
              <Button href="/styleguide" variant="secondary">
                Learn more
              </Button>
            </div>
          </Container>
        </Section>
      ))}

      <Block eyebrow="Componente" title="Heading y Eyebrow">
        <Spec>El nivel semántico (h1 a h6) es independiente del tamaño visual.</Spec>
        <div className="mt-8 space-y-6">
          <Heading level={2} size="h4">
            Nivel h2 con tamaño h4
          </Heading>
          <Heading level={4} size="h1">
            Nivel h4 con tamaño h1
          </Heading>
        </div>
      </Block>

      <Block eyebrow="Componente" title="Divider" tone="cream">
        <div className="space-y-10">
          <div>
            <Spec>length=&quot;full&quot;</Spec>
            <Divider className="mt-4" />
          </div>
          <div>
            <Spec>length=&quot;short&quot; (48px)</Spec>
            <Divider length="short" className="mt-4" />
          </div>
          <div>
            <Spec>orientation=&quot;vertical&quot;</Spec>
            <div className="mt-4 flex h-12 items-center gap-6">
              <span>Rings</span>
              <Divider orientation="vertical" />
              <span>Bands</span>
              <Divider orientation="vertical" />
              <span>Necklaces</span>
            </div>
          </div>
        </div>
      </Block>

      <div id="tokens-layout">
        <Block eyebrow="Tokens" title="Layout, radio y movimiento">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <Heading level={3} size="h4">
                Contenedor
              </Heading>
              <Spec>Máximo 1280px · padding lateral 24px en móvil y 40px en escritorio (desde 768px).</Spec>
              <div className="mt-6 flex items-stretch border border-line">
                <div className="w-gutter bg-taupe" />
                <div className="flex-1 bg-cream p-4 text-small">Contenido</div>
                <div className="w-gutter bg-taupe" />
              </div>
            </div>
            <div>
              <Heading level={3} size="h4">
                Ritmo vertical
              </Heading>
              <Spec>Entre secciones: 80px en móvil, 128px en escritorio.</Spec>
              <div className="mt-6 flex items-end gap-6">
                <div className="h-section w-16 bg-brand" />
                <p className="text-small">Altura de section</p>
              </div>
            </div>
            <div>
              <Heading level={3} size="h4">
                Radio
              </Heading>
              <Spec>0 en botones, tarjetas e imágenes. 2px solo en inputs.</Spec>
              <label className="mt-6 block">
                <span className="text-small font-medium">Email</span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 block h-control w-full rounded-input border border-ink-muted bg-white px-4 text-body text-ink transition-colors placeholder:text-ink-muted focus-visible:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
                />
              </label>
              <Spec>El borde de los inputs usa ink-muted (line no alcanza 3:1).</Spec>
            </div>
            <div>
              <Heading level={3} size="h4">
                Movimiento
              </Heading>
              <Spec>Transiciones de 200ms ease-out. Con prefers-reduced-motion activado se desactivan.</Spec>
              <div className="mt-6 flex h-control items-center justify-center border border-line bg-white text-small transition-colors hover:bg-cream">
                Pasa el cursor
              </div>
            </div>
          </div>
        </Block>
      </div>
    </main>
  );
}
