import { ServiceCategory, Review, ContentIdea, BusinessBenefit } from './types';

// Website Content
export const SALON_INFO = {
  name: "Haarband Friseur",
  address: "Poststraße 42, 69115 Heidelberg",
  phone: "06221 123456",
  email: "termin@haarband-heidelberg.de",
  bookingUrl: "#book-now",
  tagline: "Professionalität trifft Authentizität",
  headline: "Ihr Haar in guten Händen – Handwerk, das zu Ihnen passt.",
  subheadline: "Im Haarband Friseur nehmen wir uns Zeit für Sie. Genießen Sie eine persönliche Atmosphäre, faire Preise und Styling, das Ihre Persönlichkeit unterstreicht."
};

export const SERVICES: ServiceCategory[] = [
  {
    title: "Damen",
    image: "https://images.visavis-friseur.de/2024/02/Mittellange-Haare-im-Sleek-Look.jpg",
    items: [
      { name: "Waschen, Schneiden, Föhnen", price: "ab 48 €", description: "Inkl. Beratung und Pflegeprodukte" },
      { name: "Waschen & Föhnen", price: "ab 32 €" },
      { name: "Ansatzfarbe", price: "ab 45 €" },
      { name: "Balayage / Strähnen", price: "ab 95 €", description: "Individuelle Farbtechnik für natürliche Reflexe" },
    ]
  },
  {
    title: "Herren",
    image: "https://habibicut.de/file/i/0b434a1d50102292.jpg",
    items: [
      { name: "Trockenhaarschnitt", price: "28 €" },
      { name: "Waschen, Schneiden, Styling", price: "35 €", description: "Inkl. Kopfmassage" },
      { name: "Bartpflege", price: "ab 15 €" },
    ]
  }
];

export const REVIEWS: Review[] = [
  {
    author: "Julia Müller",
    rating: 5,
    text: "Endlich ein Friseur, der wirklich zuhört! Ich habe mich vom ersten Moment an wohlgefühlt. Der Schnitt ist perfekt und die Atmosphäre total entspannt.",
    date: "vor 2 Wochen"
  },
  {
    author: "Markus Weber",
    rating: 5,
    text: "Top Handwerk, faire Preise. Hier wird sich noch Zeit genommen. Komme gerne wieder.",
    date: "vor 1 Monat"
  },
  {
    author: "Sarah K.",
    rating: 5,
    text: "Wunderschönes Balayage! Das Team ist super freundlich und authentisch. Keine Massenabfertigung.",
    date: "vor 3 Wochen"
  }
];

// Consultant Strategy Data
export const PHOTO_IDEAS: ContentIdea[] = [
  {
    title: "Das Handwerk im Fokus",
    description: "Nahaufnahme von Händen beim Schneiden oder Färben, Schere im Fokus, unscharfer Hintergrund.",
    reason: "Zeigt Präzision und Leidenschaft für das Handwerk."
  },
  {
    title: "Das 'Willkommen'-Lächeln",
    description: "Portraitaufnahme der Inhaberin/des Teams im Eingangsbereich, freundlich und offen in die Kamera blickend.",
    reason: "Baut sofort Vertrauen und Sympathie auf (Personal Touch)."
  },
  {
    title: "Wohlfühlatmosphäre",
    description: "Weitwinkelaufnahme des Salons mit warmem Licht, aufgeräumt, vielleicht frische Blumen auf dem Tresen.",
    reason: "Beweist Professionalität und Sauberkeit."
  },
  {
    title: "Beratungsmoment",
    description: "Ein Foto über die Schulter (Over-shoulder), das zeigt, wie ein Kunde im Spiegel beraten wird.",
    reason: "Visualisiert den USP: 'Wir nehmen uns Zeit für Sie'."
  },
  {
    title: "Detailverliebtheit",
    description: "Arrangement hochwertiger Pflegeprodukte neben einer Tasse Kaffee oder Zeitschrift.",
    reason: "Subtile Kommunikation von Servicequalität und Genuss."
  }
];

export const BUSINESS_BENEFITS: BusinessBenefit[] = [
  {
    title: "24/7 Terminbuchung = Vollerer Kalender",
    description: "Kunden buchen meistens abends auf dem Sofa, wenn Sie geschlossen haben. Mit der Online-Buchung fangen Sie diese Kunden auf, ohne selbst ans Telefon gehen zu müssen."
  },
  {
    title: "Vertrauen durch Google-Sichtbarkeit",
    description: "Neukunden suchen 'Friseur Heidelberg'. Ohne professionelle Seite und eingebundene Reviews existieren Sie für diese Gruppe nicht. Diese Seite macht Sie zur ersten Wahl."
  },
  {
    title: "Zeitersparnis ca. 5 Std./Woche",
    description: "Weniger Telefonklingeln während der Arbeit, weniger WhatsApp-Chaos. Die Seite beantwortet Fragen zu Preisen und Öffnungszeiten automatisch. Das ist Zeit, in der Sie schneiden und Umsatz machen können."
  },
  {
    title: "Rechtfertigung höherer Preise",
    description: "Ein Premium-Auftritt signalisiert Qualität. Kunden akzeptieren Preisanpassungen viel eher, wenn das digitale Schaufenster Professionalität ausstrahlt."
  }
];