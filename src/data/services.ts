export type CategoryId = "boden" | "moebel" | "kueche";

export interface SubService {
  slug: string;
  /** Title on the overview cards. */
  name: string;
  /** Text of the link in the "other services" list on sibling pages. */
  linkLabel: string;
  href: string;
  image: string;
  imageAlt: string;
  teaser: string;
}

export interface Step {
  title: string;
  text: string;
}

export interface ServiceCategory {
  /** Category name, e.g. as the eyebrow above a sub-page's title. */
  label: string;
  overviewHref: string;
  overviewLabel: string;
  cardsEyebrow: string;
  cardsHeading: string;
  othersHeading: string;
  stepsHeading: string;
  stepsSubtitle: string;
  steps: Step[];
  ctaTitle: string;
  ctaText: string;
  subServices: SubService[];
}

// Stand-ins until a matching photo exists (see docs/image-credits.json for sources).
const FLOOR_FALLBACK = "/images/bodenverlegung.webp";
const MOEBEL_FALLBACK = "/images/möbelmontage.webp";

export const categories: Record<CategoryId, ServiceCategory> = {
  boden: {
    label: "Bodenverlegung",
    overviewHref: "/bodenverlegung",
    overviewLabel: "Alle Bodenbeläge im Überblick",
    cardsEyebrow: "Bodenbeläge",
    cardsHeading: "Welchen Boden möchten Sie verlegen lassen?",
    othersHeading: "Weitere Bodenbeläge",
    stepsHeading: "So läuft die Bodenverlegung ab",
    stepsSubtitle: "In drei einfachen Schritten zu Ihrem neuen Boden.",
    steps: [
      {
        title: "Anfragen",
        text: "Schreiben Sie mir per WhatsApp, welchen Boden Sie sich wünschen und wie groß der Raum ungefähr ist.",
      },
      {
        title: "Beratung & Angebot",
        text: "Wir besprechen Material, Untergrund und Termin – Sie erhalten ein transparentes Angebot.",
      },
      {
        title: "Verlegung",
        text: "Ich verlege Ihren Boden pünktlich und sauber und hinterlasse den Raum besenrein.",
      },
    ],
    ctaTitle: "Bereit für Ihren neuen Boden?",
    ctaText:
      "Schreiben Sie mir – ich berate Sie gern und erstelle Ihnen ein unverbindliches Angebot.",
    subServices: [
      {
        slug: "parkett",
        name: "Parkett",
        linkLabel: "Parkett verlegen",
        href: "/bodenverlegung/parkett",
        image: "/images/parkett.webp",
        imageAlt: "Parkett verlegen München",
        teaser:
          "Massiv- und Mehrschichtparkett, geklebt oder schwimmend verlegt – als Landhausdiele, Schiffsboden oder Fischgrät.",
      },
      {
        slug: "laminat",
        name: "Laminat",
        linkLabel: "Laminat verlegen",
        href: "/bodenverlegung/laminat",
        image: FLOOR_FALLBACK,
        imageAlt: "Laminat verlegen München",
        teaser:
          "Robust, pflegeleicht und preiswert: Laminat mit Klick-System, schnell und sauber schwimmend verlegt.",
      },
      {
        slug: "vinyl",
        name: "Vinyl",
        linkLabel: "Vinyl verlegen",
        href: "/bodenverlegung/vinyl",
        image: FLOOR_FALLBACK,
        imageAlt: "Vinylboden verlegen München",
        teaser:
          "Wasserfest und leise – Klick- und Klebevinyl für Wohnräume, Küche und Bad.",
      },
      {
        slug: "kork",
        name: "Kork",
        linkLabel: "Kork verlegen",
        href: "/bodenverlegung/kork",
        image: FLOOR_FALLBACK,
        imageAlt: "Korkboden verlegen München",
        teaser:
          "Fußwarm, elastisch und natürlich – Korkboden für ein angenehmes Gehgefühl und weniger Trittschall.",
      },
    ],
  },

  moebel: {
    label: "Möbelmontage",
    overviewHref: "/moebelmontage",
    overviewLabel: "Alle Leistungen zur Möbelmontage",
    cardsEyebrow: "Leistungen",
    cardsHeading: "Welche Möbel sollen aufgebaut werden?",
    othersHeading: "Weitere Leistungen zur Möbelmontage",
    stepsHeading: "So läuft die Möbelmontage ab",
    stepsSubtitle: "In drei einfachen Schritten zu fertig aufgebauten Möbeln.",
    steps: [
      {
        title: "Anfragen",
        text: "Schicken Sie mir per WhatsApp, welche Möbel aufgebaut werden sollen – gern mit Foto oder Link zum Produkt.",
      },
      {
        title: "Angebot & Termin",
        text: "Sie erhalten ein transparentes Angebot und einen Termin, der zu Ihrer Lieferung passt.",
      },
      {
        title: "Montage",
        text: "Ich baue Ihre Möbel stabil und sauber auf und hinterlasse alles aufgeräumt.",
      },
    ],
    ctaTitle: "Keine Lust auf Aufbauanleitungen?",
    ctaText:
      "Schreiben Sie mir, welche Möbel aufgebaut werden sollen – Sie erhalten ein unverbindliches Angebot.",
    subServices: [
      {
        slug: "kleiderschrank",
        name: "Kleiderschränke",
        linkLabel: "Kleiderschrankmontage",
        href: "/moebelmontage/kleiderschrank",
        image: MOEBEL_FALLBACK,
        imageAlt: "Kleiderschrank aufbauen München",
        teaser:
          "Drehtüren- und Schwebetürenschränke, Schranksysteme und begehbare Kleiderschränke – stabil aufgebaut und sicher an der Wand befestigt.",
      },
      {
        slug: "bett",
        name: "Betten",
        linkLabel: "Bettmontage",
        href: "/moebelmontage/bett",
        image: "/images/bett.webp",
        imageAlt: "Bett aufbauen München",
        teaser:
          "Bettgestelle, Boxspringbetten, Hoch- und Etagenbetten – stabil, sicher und ohne Quietschen aufgebaut.",
      },
      {
        slug: "kommoden-regale-sideboards",
        name: "Kommoden, Regale & Sideboards",
        linkLabel: "Kommoden- & Regalmontage",
        href: "/moebelmontage/kommoden-regale-sideboards",
        image: "/images/kommoden-regale-sideboards.webp",
        imageAlt: "Kommode und Regal aufbauen München",
        teaser:
          "Kommoden, Bücherregale, Sideboards, TV-Möbel und Wandregale – sauber aufgebaut und kippsicher befestigt.",
      },
      {
        slug: "bueromoebel",
        name: "Büromöbel",
        linkLabel: "Büromöbelmontage",
        href: "/moebelmontage/bueromoebel",
        image: "/images/bueromoebel.webp",
        imageAlt: "Büromöbel aufbauen München",
        teaser:
          "Schreibtische, höhenverstellbare Tische, Büroschränke und komplette Arbeitsplätze – für Homeoffice und Büro.",
      },
      {
        slug: "ikea",
        name: "IKEA-Möbel",
        linkLabel: "IKEA-Möbelmontage",
        href: "/moebelmontage/ikea",
        image: "/images/ikea-moebel.webp",
        imageAlt: "IKEA-Möbel aufbauen München",
        teaser:
          "PAX, MALM, KALLAX, BESTÅ und mehr – IKEA-Möbel schnell und sauber aufgebaut.",
      },
      {
        slug: "umzug",
        name: "Möbelabbau & Umzug",
        linkLabel: "Möbelabbau & Umzug",
        href: "/moebelmontage/umzug",
        image: "/images/moebel-umzug.webp",
        imageAlt: "Möbel abbauen und aufbauen beim Umzug München",
        teaser:
          "Möbel vor dem Umzug fachgerecht abbauen und in der neuen Wohnung wieder aufbauen.",
      },
    ],
  },

  kueche: {
    label: "Küchenmontage",
    overviewHref: "/kuechenmontage",
    overviewLabel: "Alle Leistungen zur Küchenmontage",
    cardsEyebrow: "Leistungen",
    cardsHeading: "Rund um Ihre Küche",
    othersHeading: "Weitere Leistungen zur Küchenmontage",
    stepsHeading: "So läuft Ihre Küchenmontage ab",
    stepsSubtitle: "In drei Schritten zur fertig montierten Küche.",
    steps: [
      {
        title: "Anfragen",
        text: "Schicken Sie mir Ihren Küchenplan oder ein paar Fotos per WhatsApp.",
      },
      {
        title: "Angebot & Termin",
        text: "Sie erhalten ein transparentes Angebot, und ich plane den Montagetag passend zu Ihrer Lieferung.",
      },
      {
        title: "Montage",
        text: "Ich baue Ihre Küche millimetergenau auf und hinterlasse alles sauber.",
      },
    ],
    ctaTitle: "Bereit für Ihre neue Küche?",
    ctaText:
      "Schicken Sie mir Ihren Küchenplan – ich erstelle Ihnen ein unverbindliches Angebot.",
    subServices: [
      {
        slug: "ikea-kueche",
        name: "IKEA-Küchen",
        linkLabel: "IKEA-Küchenmontage",
        href: "/kuechenmontage/ikea-kueche",
        image: "/images/ikea-kueche.webp",
        imageAlt: "Hände montieren mit dem Schraubendreher einen Beschlag an einem weißen Küchenschrank",
        teaser:
          "METOD-Küchen vom ersten Korpus bis zur Arbeitsplatte – millimetergenau aufgebaut.",
      },
      {
        slug: "kuechenabbau-umzug",
        name: "Küchenabbau & Umzug",
        linkLabel: "Küchenabbau & Umzug",
        href: "/kuechenmontage/kuechenabbau-umzug",
        image: "/images/kuechenabbau-umzug.webp",
        imageAlt: "Umzugskartons und verpackte Sachen in einer Küche",
        teaser:
          "Küche fachgerecht abbauen und in der neuen Wohnung passend wieder aufbauen.",
      },
      {
        slug: "arbeitsplatten",
        name: "Arbeitsplatten",
        linkLabel: "Arbeitsplattenmontage",
        href: "/kuechenmontage/arbeitsplatten",
        image: "/images/arbeitsplatten.webp",
        imageAlt: "Mit der Stichsäge wird der Ausschnitt für die Spüle in eine Arbeitsplatte gesägt",
        teaser:
          "Arbeitsplatten zuschneiden und montieren – mit exakten Ausschnitten für Spüle und Kochfeld.",
      },
    ],
  },
};
