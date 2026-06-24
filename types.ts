export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface Project extends CosmicObject {
  type: 'projects';
  metadata: {
    title?: string;
    description?: string;
    featured_image?: CosmicImage;
    gallery?: CosmicImage[];
    project_url?: string;
    category?: string;
  };
}

export interface About extends CosmicObject {
  type: 'about';
  metadata: {
    name?: string;
    bio?: string;
    headshot?: CosmicImage;
    skills?: string[];
    cta_label?: string;
    cta_url?: string;
  };
}

export interface SocialLinks {
  twitter?: string;
  instagram?: string;
  linkedin?: string;
  github?: string;
  [key: string]: string | undefined;
}

export interface Contact extends CosmicObject {
  type: 'contact';
  metadata: {
    email?: string;
    phone?: string;
    location?: string;
    featured_link?: string;
    social_links?: SocialLinks;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}