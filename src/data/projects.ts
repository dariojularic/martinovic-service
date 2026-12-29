import { categories, type CategoryId } from "./services";

// Real jobs by Krunoslav Martinovic, shown on /referenzen, the homepage and the
// service pages. Photos live in public/images/projekte/<folder>/: every photo has
// a 1600px version and a "-800" thumbnail; docs/projekte-bilder.json maps each
// file back to its original.

export interface ProjectPhoto {
  /** 1600px version, for the big photo on /referenzen and other large slots. */
  src: string;
  /** 800px version, for cards and thumbnails. */
  thumb: string;
  width: number;
  height: number;
  alt: string;
}

export interface ProjectVideo {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Where the job was, from the photos' GPS: "München-Stadtteil", the Landkreis outside
      München, or "München & Umgebung" when unknown. Kept short: one line on the cards. */
  location: string;
  summary: string;
  category: CategoryId;
  /** Main service page, shown as the project's tag. */
  service: { label: string; href: string };
  /** Sub-service pages that list this project under "Projekte aus diesem Bereich". */
  pages: string[];
  /** The first photo is the cover. */
  photos: ProjectPhoto[];
  video?: ProjectVideo;
}

const DIR = "/images/projekte";

/** l = landscape (1600×1200), p = portrait (1200×1600). */
const photo = (path: string, orientation: "l" | "p", alt: string): ProjectPhoto => ({
  src: `${DIR}/${path}.webp`,
  thumb: `${DIR}/${path}-800.webp`,
  width: orientation === "l" ? 1600 : 1200,
  height: orientation === "l" ? 1200 : 1600,
  alt,
});

/** Label and link of a service page, checked against src/data/services.ts. */
const service = (href: string, label?: string) => {
  for (const c of Object.values(categories)) {
    if (c.overviewHref === href) return { label: label ?? c.label, href };
    const sub = c.subServices.find((s) => s.href === href);
    if (sub) return { label: label ?? sub.name, href };
  }
  throw new Error(`Unknown service page "${href}" in src/data/projects.ts`);
};

const KLEIDERSCHRANK = "/moebelmontage/kleiderschrank";
const BETT = "/moebelmontage/bett";
const KOMMODEN = "/moebelmontage/kommoden-regale-sideboards";
const BUERO = "/moebelmontage/bueromoebel";
const ARBEITSPLATTEN = "/kuechenmontage/arbeitsplatten";

export const projects: Project[] = [
  {
    slug: "u-kueche-holzarbeitsplatte",
    title: "U-Küche mit Holzarbeitsplatte",
    location: "Landkreis Erding",
    summary:
      "Weiße U-Küche mit durchgehender Holzarbeitsplatte und Hochschrank: Schränke ausgerichtet, Arbeitsplatte eingepasst, Fronten und Auszüge eingestellt.",
    category: "kueche",
    service: service("/kuechenmontage"),
    pages: [ARBEITSPLATTEN],
    photos: [
      photo("u-kueche-holzarbeitsplatte/u-kueche-holzarbeitsplatte", "l", "Weiße U-Küche mit Holzarbeitsplatte"),
      photo("u-kueche-holzarbeitsplatte/u-kueche-gesamtansicht", "p", "U-Küche mit Holzarbeitsplatte und Hochschrank"),
      photo("u-kueche-holzarbeitsplatte/u-kueche-unterschraenke-offen", "p", "U-Küche mit geöffneten Unterschränken und Auszügen"),
    ],
  },
  {
    slug: "tv-wohnwand",
    title: "TV-Wohnwand mit Vitrinen",
    location: "Landkreis Freising",
    summary:
      "Hängende Wohnwand mit zwei Glasvitrinen und Lowboard – sicher an der Wand befestigt und exakt in Waage ausgerichtet.",
    category: "moebel",
    service: service(KOMMODEN),
    pages: [KOMMODEN],
    photos: [
      photo("tv-wohnwand/tv-wohnwand-weiss", "l", "Weiße Wohnwand mit Vitrinen und wandmontiertem Fernseher"),
      photo("tv-wohnwand/tv-wohnwand-vitrinen", "l", "TV-Wohnwand mit Glasvitrinen"),
      photo("tv-wohnwand/tv-wohnwand-wohnzimmer", "l", "Wohnzimmer mit montierter TV-Wohnwand"),
      photo("tv-wohnwand/wohnzimmer-uebersicht", "p", "Wohnzimmer mit Sofa und weißer Wohnwand"),
    ],
  },
  {
    slug: "eckkleiderschrank-hochglanz",
    title: "Eckkleiderschrank in Hochglanz",
    location: "München & Umgebung",
    summary:
      "Kleiderschrank über Eck mit Hochglanzfronten: Kleiderstangen, Einlegeböden, Schubladen und ausziehbare Körbe eingebaut, alle Türen exakt eingestellt.",
    category: "moebel",
    service: service(KLEIDERSCHRANK),
    pages: [KLEIDERSCHRANK],
    photos: [
      photo("eckkleiderschrank-hochglanz/eckkleiderschrank-hochglanz-weiss", "l", "Weißer Eckkleiderschrank in Hochglanz auf Fischgrätparkett"),
      photo("eckkleiderschrank-hochglanz/eckkleiderschrank-gesamtansicht", "p", "Eckkleiderschrank mit Hochglanzfronten und offenem Regal"),
      photo("eckkleiderschrank-hochglanz/eckkleiderschrank-schubladen-regal", "p", "Kleiderschrank-Innenausstattung mit Einlegeböden und Schubladen"),
      photo("eckkleiderschrank-hochglanz/eckkleiderschrank-innenausstattung", "p", "Geöffneter Eckkleiderschrank mit Fächern und Schubladen"),
      photo("eckkleiderschrank-hochglanz/eckkleiderschrank-kleiderstange-koerbe", "p", "Kleiderschrank mit Kleiderstange und ausziehbaren Körben"),
    ],
  },
  {
    slug: "pilates-studio",
    title: "Pilates-Studio: Reformer aufgebaut",
    location: "München-Haidhausen",
    summary:
      "Für ein neues Pilates-Studio in München-Haidhausen habe ich die komplette Lieferung Reformer-Geräte ausgepackt, aufgebaut und in Reihen ausgerichtet.",
    category: "moebel",
    service: service(BUERO, "Gewerbe & Büro"),
    pages: [BUERO],
    photos: [
      photo("pilates-studio/pilates-studio-reformer-montage", "l", "Montierte Pilates-Reformer in einem Studio"),
      photo("pilates-studio/pilates-studio-reformer-reihe", "p", "Reihe aufgebauter Pilates-Reformer"),
      photo("pilates-studio/pilates-studio-reformer-gesamt", "p", "Pilates-Studio mit allen montierten Reformer-Geräten"),
      photo("pilates-studio/pilates-reformer-draufsicht", "p", "Pilates-Reformer von oben nach dem Aufbau"),
      photo("pilates-studio/pilates-reformer-detail", "p", "Detail eines montierten Pilates-Reformers"),
    ],
  },
  {
    slug: "arbeitsplatte-steinoptik",
    title: "Arbeitsplatte in Steinoptik mit Granitspüle",
    location: "München-Schwabing",
    summary:
      "Dunkle Arbeitsplatte über Eck montiert, mit exakten Ausschnitten für Kochfeld und Granitspüle und sauberem Anschluss an die Wandfliesen.",
    category: "kueche",
    service: service(ARBEITSPLATTEN),
    pages: [ARBEITSPLATTEN],
    photos: [
      photo("kuechen-arbeitsplatten/kueche-steinoptik-arbeitsplatte-detail", "l", "Dunkle Arbeitsplatte in Steinoptik mit Kochfeld"),
      photo("kuechen-arbeitsplatten/kueche-steinoptik-granitspuele", "l", "Schwarze Granitspüle in Arbeitsplatte in Steinoptik"),
      photo("kuechen-arbeitsplatten/kueche-steinoptik-arbeitsplatte", "p", "Weiße Küche mit dunkler Arbeitsplatte während der Montage"),
    ],
  },
  {
    slug: "kuechenzeile-holzarbeitsplatte",
    title: "Küchenzeile mit Holzarbeitsplatte",
    location: "München-Laim",
    summary:
      "Neue Holzarbeitsplatte für eine kompakte Küchenzeile, mit passgenauen Ausschnitten für Kochfeld und Edelstahlspüle.",
    category: "kueche",
    service: service(ARBEITSPLATTEN),
    pages: [ARBEITSPLATTEN],
    photos: [
      photo("kuechen-arbeitsplatten/kueche-holz-arbeitsplatte-spuele", "l", "Eingesetzte Edelstahlspüle in Holzarbeitsplatte"),
      photo("kuechen-arbeitsplatten/kueche-holz-arbeitsplatte-kochfeld", "l", "Eingesetztes Kochfeld in Holzarbeitsplatte"),
      photo("kuechen-arbeitsplatten/kueche-holz-arbeitsplatte", "p", "Kleine Küche mit Holzarbeitsplatte, Kochfeld und Spüle"),
    ],
  },
  {
    slug: "buecherregal-glastueren",
    title: "Bücherregale mit Glastüren",
    location: "Landkreis Freising",
    summary:
      "Drei Bücherregale mit Glastüren aufgebaut, zu einer Einheit verbunden und ausgerichtet. Im Zeitraffer sehen Sie die Montage von Anfang bis Ende.",
    category: "moebel",
    service: service(KOMMODEN),
    pages: [KOMMODEN],
    photos: [
      photo("buecherregal-glastueren/buecherregal-glastueren", "p", "Drei weiße Bücherregale mit Glastüren, fertig montiert"),
      photo("buecherregal-glastueren/buecherregal-glastueren-seitlich", "p", "Bücherregale mit Glastüren, seitliche Ansicht"),
      photo("buecherregal-glastueren/buecherregal-glastueren-offen", "p", "Bücherregale mit geöffneten Glastüren und Einlegeböden"),
    ],
    video: {
      src: `${DIR}/buecherregal-glastueren/buecherregal-montage-zeitraffer.mp4`,
      poster: `${DIR}/buecherregal-glastueren/buecherregal-montage-zeitraffer-poster.webp`,
      width: 720,
      height: 1280,
      label: "Zeitraffer: Krunoslav Martinovic baut die Bücherregale auf",
    },
  },
  {
    slug: "moebliertes-apartment",
    title: "Möbliertes Apartment komplett eingerichtet",
    location: "München & Umgebung",
    summary:
      "Bett, Kleiderschrank, Sessel, Esstisch mit Stühlen und eine Küchenzeile für ein möbliertes Apartment – alles aufgebaut und bezugsfertig.",
    category: "moebel",
    service: service("/moebelmontage"),
    pages: [BETT],
    photos: [
      photo("moebliertes-apartment/apartment-einrichtung-uebersicht", "l", "Möbliertes Apartment: Sessel, Bett, Esstisch und Küchenzeile komplett montiert"),
      photo("moebliertes-apartment/apartment-bett-kueche-essplatz", "p", "Apartment mit montiertem Bett, Küchenzeile und Esstisch"),
      photo("moebliertes-apartment/apartment-bett-nachttisch", "p", "Aufgebautes Einzelbett mit Nachttisch"),
      photo("moebliertes-apartment/apartment-kuechenzeile", "p", "Montierte Küchenzeile mit Spüle, Hängeschrank und Holzfronten"),
      photo("moebliertes-apartment/apartment-kuechenzeile-offen", "p", "Küchenzeile mit geöffneten Türen und Schublade nach der Montage"),
      photo("moebliertes-apartment/apartment-kuechenzeile-esstisch", "p", "Küchenzeile mit Holzfronten und Esstisch in einem Apartment"),
      photo("moebliertes-apartment/apartment-kleiderschrank", "p", "Weißer dreitüriger Kleiderschrank nach der Montage"),
      photo("moebliertes-apartment/apartment-sessel", "p", "Montierter Sessel mit Holzgestell"),
    ],
  },
  {
    slug: "schlafzimmer-kommode-sideboard",
    title: "Schlafzimmer mit Kleiderschrank, Kommode und Sideboard",
    location: "München & Umgebung",
    summary:
      "Kleiderschrank mit Innenausstattung, eine breite Kommode und ein Sideboard mit Rillenfront – aufgebaut, ausgerichtet und alle Schubladen eingestellt.",
    category: "moebel",
    service: service(KOMMODEN),
    pages: [KOMMODEN, KLEIDERSCHRANK],
    photos: [
      photo("einfamilienhaus-moebel/schlafzimmer-kleiderschrank-kommode", "l", "Schlafzimmer mit montiertem Kleiderschrank und Kommode"),
      photo("einfamilienhaus-moebel/kleiderschrank-innenausstattung", "l", "Kleiderschrank mit Kleiderstangen, Fächern und Drahtkörben"),
      photo("einfamilienhaus-moebel/kommode-weiss", "l", "Weiße Kommode mit sechs Schubladen"),
      photo("einfamilienhaus-moebel/kommode-schubladen-offen", "l", "Weiße Kommode mit geöffneten Schubladen"),
      photo("einfamilienhaus-moebel/sideboard-rillenfront", "p", "Sideboard mit Rillenfront in Taupe"),
      photo("einfamilienhaus-moebel/sideboard-rillenfront-offen", "p", "Sideboard mit geöffneter Tür und Schubladen"),
    ],
  },
  {
    slug: "schwebetuerenschrank",
    title: "Schwebetürenschrank",
    location: "Landkreis Freising",
    summary:
      "Weißer Kleiderschrank mit Schwebetüren: Laufschienen exakt ausgerichtet, damit die Türen sauber und leicht laufen.",
    category: "moebel",
    service: service(KLEIDERSCHRANK),
    pages: [KLEIDERSCHRANK],
    photos: [
      photo("schiebetuerenschrank/schiebetuerenschrank-offen", "p", "Schwebetürenschrank mit geöffneter Tür und Inneneinteilung"),
      photo("schiebetuerenschrank/schiebetuerenschrank-weiss", "p", "Weißer Schwebetürenschrank"),
      photo("schiebetuerenschrank/schiebetuerenschrank-seitlich", "p", "Schwebetürenschrank, seitliche Ansicht"),
    ],
  },
];

export const projectBySlug = (slug: string): Project => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown project "${slug}"`);
  return p;
};

/** Projects listed on a sub-service page, in the order of `projects`. */
export const projectsForPage = (href: string) => projects.filter((p) => p.pages.includes(href));

/** Projects of a whole category, for the overview pages. */
export const projectsForCategory = (id: CategoryId) => projects.filter((p) => p.category === id);
