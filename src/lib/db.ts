import fs from 'fs';
import path from 'path';

const dataFile = path.join(process.cwd(), 'data.json');

export interface SiteSettings {
  siteName: string;
  logoUrl?: string;
  footerText?: string;
  contactEmail?: string;
  contactPhone?: string;
  address?: string;
}

export interface PageBlock {
  id: string;
  pageSlug: string;
  section: string;
  title: string;
  subtitle: string;
  content: string;
  imageUrl: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageUrls?: string[];
  date: string;
}

export interface Event {
  id: string;
  title: string;
  location: string;
  description: string;
  date: string;
  imageUrl?: string;
  imageUrls?: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  author?: string;
  excerpt?: string;
  content: string;
  date: string;
  imageUrl?: string;
  imageUrls?: string[];
}

export interface Testimonial {
  id: string;
  author: string;
  quote: string;
}

export interface GalleryImage {
  id: string;
  imageUrl: string;
}

export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  message: string;
  imageUrl: string;
}

export interface DbSchema {
  settings: {
    siteName: string;
  };
  pageBlocks: PageBlock[];
  services: Service[];
  projects: Project[];
  events: Event[];
  pastEvents?: Event[];
  gallery: GalleryImage[];
  blogPosts: BlogPost[];
  testimonials: Testimonial[];
  leadership?: LeadershipMember[];
  stemStudentLeadership?: LeadershipMember[];
  generalStudentLeadership?: LeadershipMember[];
}

export interface Database {
  settings: SiteSettings;
  pageBlocks: PageBlock[];
  services: Service[];
  projects: Project[];
  events: Event[];
  pastEvents?: Event[];
  gallery: GalleryImage[];
  blogPosts: BlogPost[];
  testimonials: Testimonial[];
  leadership?: LeadershipMember[];
  stemStudentLeadership?: LeadershipMember[];
  generalStudentLeadership?: LeadershipMember[];
}

const defaultData: Database = {
  settings: {
    siteName: 'Kpando Anglican STEM Club',
  },
  pageBlocks: [],
  services: [],
  projects: [],
  events: [],
  pastEvents: [],
  gallery: [],
  blogPosts: [],
  testimonials: [],
  leadership: [],
  stemStudentLeadership: [],
  generalStudentLeadership: []
};

// Module-level in-memory cache to avoid redundant synchronous disk read and parsing operations.
let cachedDb: Database | null = null;

export function getDb(): Database {
  // Return the in-memory cached database if available to prevent expensive synchronous file I/O and JSON parsing
  if (cachedDb) {
    return cachedDb;
  }

  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify(defaultData, null, 2));
    cachedDb = defaultData;
    return defaultData;
  }
  try {
    const raw = fs.readFileSync(dataFile, 'utf-8');
    cachedDb = JSON.parse(raw) as Database;
    return cachedDb;
  } catch {
    cachedDb = defaultData;
    return defaultData;
  }
}

export function saveDb(data: Database) {
  // Update both the in-memory cache and write through to the filesystem
  cachedDb = data;
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}
