import { createClient } from '@sanity/client';
import { toHTML } from '@portabletext/to-html';

export const sanityClient = createClient({
  projectId: 'w3m6cdo3',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
});

export interface MarketlyLink {
  label: string;
  href: string;
}

export interface MarketlyTestimonial {
  name: string;
  quote: string;
  rating?: number;
}

export interface MarketlySite {
  siteKey: string;
  practiceName: string;
  doctorName?: string;
  tagline?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  hours?: string;
  logoUrl?: string;
  heroEyebrow?: string;
  heroHeading?: string;
  heroSubheading?: string;
  heroVideoUrl?: string;
  primaryCtaText?: string;
  primaryCtaUrl?: string;
  secondaryCtaText?: string;
  secondaryCtaUrl?: string;
  welcomeHeading?: string;
  welcomeSubheading?: string;
  welcomeBody?: string;
  welcomeImage?: string;
  featuredServices?: MarketlyLink[];
  testimonials?: MarketlyTestimonial[];
  navLinks?: MarketlyLink[];
  quickLinks?: MarketlyLink[];
  serviceLinks?: MarketlyLink[];
  bookingUrl?: string;
  googleMapsUrl?: string;
  facebookUrl?: string;
  instagramUrl?: string;
}

export interface BlogPost {
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt?: string;
  coverImageUrl?: string;
  body?: unknown[];
}

export const laurenFallback: MarketlySite = {
  siteKey: 'lauren-becker',
  practiceName: 'Lauren Becker DDS, PC',
  doctorName: 'Dr. Lauren Becker',
  tagline: 'General and Cosmetic Dentistry | New York, NY',
  address: '15 West 26th Street, Suite 10R',
  city: 'New York',
  state: 'NY',
  zip: '10010',
  phone: '(929) 284-3944',
  email: 'Office@DoctorLaurenBecker.com',
  hours: 'Mon–Thu: 9AM–6PM\nFri: 9AM–5PM\nSat & Sun: Closed',
  bookingUrl: 'https://doctorlaurenbecker.com/p/dentist-New-York-NY-Book-An-Appointment-p57243.asp',
  logoUrl: '/images/logo.svg',
  googleMapsUrl: 'https://maps.app.goo.gl/aAE4MmkfNGzWYFtSA',
  facebookUrl: 'https://www.facebook.com/LaurenBeckerDDS/',
  instagramUrl: 'https://www.instagram.com/drlaurenbecker/',
  heroEyebrow: 'Lauren Becker DDS, PC',
  heroHeading: 'Your Smile, Our Passion',
  heroSubheading: 'Dentist in New York, NY — Offering restorative, preventive, and cosmetic dental care in a relaxed, comfortable environment.',
  heroVideoUrl: 'https://player.vimeo.com/video/1015782942?autoplay=1&loop=1&autopause=0&background=1&muted=1',
  primaryCtaText: 'Book an Appointment',
  primaryCtaUrl: 'https://doctorlaurenbecker.com/p/dentist-New-York-NY-Book-An-Appointment-p57243.asp',
  secondaryCtaText: 'Call (929) 284-3944',
  secondaryCtaUrl: 'tel:(929) 284-3944',
  welcomeHeading: 'Welcome to Lauren Becker DDS, PC',
  welcomeSubheading: 'Offering You and Your Family Restorative, Preventive, and Cosmetic Dental Care in a Relaxed and Comfortable Environment',
  welcomeBody: 'At Lauren Becker DDS, PC, our patients are like family to us. Our mission is to provide them with the most comfortable experience possible. This is why we have invested in all of the latest and most innovative technology, as well as a brand new state-of-the-art office. We always welcome new patients and would love to have you join our dental family.',
  welcomeImage: '/images/reception.webp',
  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about/' },
    { label: 'Services', href: '/services/' },
    { label: 'Team', href: '/team/lauren-becker/' },
    { label: 'Reviews', href: '/reviews/' },
    { label: 'Specials', href: '/specials/' },
    { label: 'Blog', href: '/blog/' },
    { label: 'Contact', href: '/contact/' },
  ],
  quickLinks: [
    { label: 'About Us', href: '/about/' },
    { label: 'Services', href: '/services/' },
    { label: 'Meet the Team', href: '/team/lauren-becker/' },
    { label: 'Reviews', href: '/reviews/' },
    { label: 'Specials', href: '/specials/' },
    { label: 'Blog', href: '/blog/' },
    { label: 'Contact', href: '/contact/' },
  ],
  serviceLinks: [
    { label: 'Dental Implants', href: '/services/dental-implants/' },
    { label: 'Invisalign', href: '/services/invisalign/' },
    { label: 'Cosmetic Dentistry', href: '/services/cosmetic-dentistry/' },
    { label: 'Preventive Dentistry', href: '/services/preventive-dentistry/' },
    { label: 'Restorative Dentistry', href: '/services/restorative-dentistry/' },
    { label: 'Sedation Dentistry', href: '/services/sedation-dentistry/' },
  ],
  featuredServices: [
    { label: 'Botox for TMJ', href: '/services/botox-tmj/' },
    { label: 'Sedation Dentistry', href: '/services/sedation-dentistry/' },
    { label: 'Dental Implants', href: '/services/dental-implants/' },
    { label: 'Invisalign Clear Aligners', href: '/services/invisalign/' },
  ],
  testimonials: [
    { name: 'Andrea S.', quote: 'The team is communicative, proactive and gentle. I would highly recommend them for anyone in the area.', rating: 5 },
    { name: 'Gemma L.', quote: 'The staff are amazing from the front of the house to the back. Everyone is friendly and considerate.', rating: 5 },
    { name: 'Sabine W.', quote: 'Not many people can say they like their dentist, but I can. Love this office.', rating: 5 },
  ],
};

export async function getMarketlySite(siteKey: string): Promise<MarketlySite | null> {
  const query = `*[_type == "marketlySite" && siteKey == $siteKey][0]{
    siteKey,
    practiceName,
    doctorName,
    tagline,
    phone,
    email,
    address,
    city,
    state,
    zip,
    hours,
    logoUrl,
    heroEyebrow,
    heroHeading,
    heroSubheading,
    heroVideoUrl,
    primaryCtaText,
    primaryCtaUrl,
    secondaryCtaText,
    secondaryCtaUrl,
    welcomeHeading,
    welcomeSubheading,
    welcomeBody,
    welcomeImage,
    featuredServices[]{label, href},
    testimonials[]{name, quote, rating},
    navLinks[]{label, href},
    quickLinks[]{label, href},
    serviceLinks[]{label, href},
    bookingUrl,
    googleMapsUrl,
    facebookUrl,
    instagramUrl
  }`;

  try {
    return await sanityClient.fetch(query, { siteKey });
  } catch (error) {
    console.warn('Sanity fetch failed, falling back to bundled content:', error);
    return null;
  }
}

export async function getBlogPosts(siteKey: string): Promise<BlogPost[]> {
  const query = `*[_type == "blogPost" && siteKey == $siteKey] | order(publishedAt desc){
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    coverImageUrl
  }`;

  try {
    return await sanityClient.fetch(query, { siteKey });
  } catch (error) {
    console.warn('Sanity blog list fetch failed:', error);
    return [];
  }
}

export async function getBlogPost(siteKey: string, slug: string): Promise<BlogPost | null> {
  const query = `*[_type == "blogPost" && siteKey == $siteKey && slug.current == $slug][0]{
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    coverImageUrl,
    body
  }`;

  try {
    return await sanityClient.fetch(query, { siteKey, slug });
  } catch (error) {
    console.warn('Sanity blog post fetch failed:', error);
    return null;
  }
}

export function renderPortableText(body?: unknown[]): string {
  if (!body?.length) return '';
  return toHTML(body as any);
}
