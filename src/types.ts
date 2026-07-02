export interface ServiceItem {
  title: string;
  items: string[];
  description: string;
  iconName: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  bannerDescription: string;
  highlights: string[];
}

export interface ProjectItem {
  title: string;
  slug: string;
  category: string; // 'Obras Civiles' | 'Obras Civiles Hospitalarias' | 'Obras Eléctricas' | 'Mantenimiento'
  date: string; // e.g. 'Octubre 2025' or '2025'
  client: string; // e.g. 'Christus Sinergia Salud' or 'Solla S.A.'
  location: string; // e.g. 'Cali, Valle del Cauca'
  status: 'Completado' | 'En Ejecución';
  summary: string;
  placeholderImageDescription: string;
  challenge: string;
  solution: string;
  impact: string;
  scopePoints: string[];
  partnersUsed: string[];
  area?: string; // e.g. '450 m²'
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface ContactPerson {
  name: string;
  role: string;
  phone: string;
  email: string;
  region: string;
}

export type PageType =
  | 'inicio'
  | 'nosotros'
  | 'historia'
  | 'mision-vision'
  | 'valores'
  | 'servicios'
  | 'servicios/obras-civiles'
  | 'servicios/obras-civiles-hospitalarias'
  | 'servicios/obras-electricas'
  | 'servicios/mantenimiento'
  | 'faq'
  | 'proyectos'
  | 'contacto'
  | 'politica-privacidad'
  | 'politica-datos'
  | 'mapa-sitio'
  | 'gracias';
