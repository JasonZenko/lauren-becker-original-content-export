# Lauren Becker DDS, PC — Complete Website Structure

## Source chosen
Lauren Becker DDS, PC was selected as the cleanest Marketly dentist site to export because it already has:
- a modern Astro front end
- a Sanity CMS content layer
- a full legacy page inventory mirrored from the original dental site
- clear service, patient, team, and contact content clusters

## Brand / practice summary
- **Practice name:** Lauren Becker DDS, PC
- **Doctor name:** Dr. Lauren Becker
- **Tagline:** General and Cosmetic Dentistry | New York, NY
- **Address:** 15 West 26th Street, Suite 10R, New York, NY 10010
- **Phone:** (929) 284-3944
- **Email:** Office@DoctorLaurenBecker.com
- **Primary booking URL:** `https://doctorlaurenbecker.com/p/dentist-New-York-NY-Book-An-Appointment-p57243.asp`
- **Google Maps:** `https://maps.app.goo.gl/aAE4MmkfNGzWYFtSA`
- **Facebook:** `https://www.facebook.com/LaurenBeckerDDS/`
- **Instagram:** `https://www.instagram.com/drlaurenbecker/`

## Global site structure

### Primary navigation
1. Home `/`
2. About `/about/`
3. Services `/services/`
4. Team `/team/lauren-becker/` *(intended primary team route; legacy team pages also exist)*
5. Reviews `/reviews/`
6. Specials `/specials/`
7. Blog `/blog/`
8. Contact `/contact/`

### Header utilities
- Click-to-call phone number
- Book Online CTA button
- Desktop nav + mobile menu

### Footer structure
- Practice logo + short brand line
- Quick links
- Service links
- Contact block
  - address
  - phone
  - email
  - opening hours
- Social links
- Copyright line

## Homepage structure `/`

### 1. CMS demo banner
- small top strip showing this is CMS-powered
- site key / environment label

### 2. Hero section
- **Eyebrow:** Lauren Becker DDS, PC
- **Headline:** Your Smile, Our Passion
- **Subheading:** Dentist in New York, NY offering restorative, preventive, and cosmetic dental care in a relaxed, comfortable environment
- **Primary CTA:** Book an Appointment
- **Secondary CTA:** Call (929) 284-3944
- **Media:** looping hero background video

### 3. Featured services block
Current featured cards:
1. Botox for TMJ
2. Sedation Dentistry
3. Dental Implants
4. Invisalign Clear Aligners

### 4. Welcome / about-intro block
- **Heading:** Welcome to Lauren Becker DDS, PC
- **Subheading:** Family-oriented restorative, preventive, and cosmetic care in a relaxed environment
- **Body:** practice philosophy, comfort, modern technology, new patients welcome
- **Image:** reception / office image
- **CTA:** booking prompt

### 5. Testimonials block
Current featured testimonials:
1. Andrea S.
2. Gemma L.
3. Sabine W.

## Blog structure

### Blog index `/blog/`
- intro banner
- blog listing grid
- designed for patient education / treatment explainers / local SEO posts
- empty-state message if no posts exist

### Blog article `/blog/{slug}/`
- back to blog link
- publish date
- article title
- excerpt / intro
- rich text article body

## Modern service pages
These are the cleaner service-facing routes for redesign inspiration.

1. `/services/`
2. `/services/botox-tmj/`
3. `/services/cosmetic-dentistry/`
4. `/services/dental-implants/`
5. `/services/invisalign/`
6. `/services/preventive-dentistry/`
7. `/services/restorative-dentistry/`
8. `/services/sedation-dentistry/`

## Legacy mirrored page inventory
These are the full original-style dental content pages preserved in the build. Useful if you want a deeper IA or want to feed a redesign tool more granular treatment/service content.

### Core / practice pages
- `/p/dentist-New-York-NY-Welcome-p33582.asp` — Welcome / home landing
- `/p/dentist-New-York-NY-Home-p32828.asp` — Home
- `/p/dentist-New-York-NY-About-p33677.asp` — About
- `/p/dentist-New-York-NY-Services-p33668.asp` — Services overview
- `/p/dentist-New-York-NY-Meet-Dr-Becker-p33676.asp` — Meet Dr. Becker
- `/p/dentist-New-York-NY-Meet-Our-Team-p33675.asp` — Meet Our Team
- `/p/dentist-New-York-NY-Tour-Our-Office-p33674.asp` — Tour Our Office
- `/p/dentist-New-York-NY-Contact-p33678.asp` — Contact

### Patient information pages
- `/p/dentist-New-York-NY-Patient-Information-p33672.asp` — Patient Information
- `/p/dentist-New-York-NY-Financial-Insurance-p33670.asp` — Financial & Insurance
- `/p/dentist-New-York-NY-Our-Forms-p33671.asp` — Our Forms
- `/p/dentist-New-York-NY-Book-An-Appointment-p57243.asp` — Book An Appointment
- `/p/dentist-New-York-NY-ADA-Information-p67016.asp` — ADA Information
- `/p/dentist-New-York-NY-Patient-Testimonials-p33669.asp` — Patient Testimonials

### Cosmetic / smile pages
- `/p/dentist-New-York-NY-Invisalign-p33648.asp` — Invisalign
- `/p/dentist-New-York-NY-Who-is-a-Candidate-p33650.asp` — Who is a Candidate?
- `/p/dentist-New-York-NY-Teeth-in-one-day-p33651.asp` — Teeth in one day
- `/p/dentist-New-York-NY-All-on-4-Treatment-Concept-p33652.asp` — All-on-4 Treatment Concept
- `/p/dentist-New-York-NY-Cosmetic-Dentistry-p33649.asp` — Cosmetic Dentistry
- `/p/dentist-New-York-NY-Bonding-p33680.asp` — Bonding
- `/p/dentist-New-York-NY-Veneers-p33679.asp` — Veneers
- `/p/dentist-New-York-NY-Whitening-p33681.asp` — Whitening

### Restorative / implant pages
- `/p/dentist-New-York-NY-Dental-Implants-p33653.asp` — Dental Implants
- `/p/dentist-New-York-NY-Bridges-p33656.asp` — Bridges
- `/p/dentist-New-York-NY-Crowns-p33657.asp` — Crowns
- `/p/dentist-New-York-NY-Fillings-p33660.asp` — Fillings
- `/p/dentist-New-York-NY-Inlays-Onlays-p33655.asp` — Inlays & Onlays
- `/p/dentist-New-York-NY-Root-Canals-p33659.asp` — Root Canals
- `/p/dentist-New-York-NY-Restorative-Dentistry-p33661.asp` — Restorative Dentistry
- `/p/dentist-New-York-NY-Biomimetic-Dentistry-p33658.asp` — Biomimetic Dentistry
- `/p/dentist-New-York-NY-CBD-and-Dentistry-p33654.asp` — CBD and Dentistry

### Preventive / diagnostics pages
- `/p/dentist-New-York-NY-Preventive-Dentistry-p33667.asp` — Preventive Dentistry
- `/p/dentist-New-York-NY-Cleanings-p33666.asp` — Cleanings
- `/p/dentist-New-York-NY-Exams-p33665.asp` — Exams
- `/p/dentist-New-York-NY-Oral-Cancer-Screening-p33662.asp` — Oral Cancer Screening
- `/p/dentist-New-York-NY-Periodontal-Care-p33663.asp` — Periodontal Care
- `/p/dentist-New-York-NY-Digital-Radiography-p33664.asp` — Digital Radiography
- `/p/dentist-New-York-NY-Dental-Technology-p33673.asp` — Dental Technology

## Standalone modern routes that currently redirect into legacy mirrors
These exist as cleaner URLs but point into the legacy content set:
- `/about/`
- `/contact/`
- `/reviews/`
- `/specials/`
- `/services/`
- `/services/cosmetic-dentistry/`
- `/services/dental-implants/`
- `/services/invisalign/`
- `/services/preventive-dentistry/`
- `/services/restorative-dentistry/`
- `/team/amy-chen/`
- `/team/frank-hsu/`

## Content model / CMS fields already present
Useful if another tool wants structured editable zones.

### Site-level fields
- siteKey
- practiceName
- doctorName
- tagline
- phone
- email
- address
- city
- state
- zip
- hours
- logoUrl
- bookingUrl
- googleMapsUrl
- facebookUrl
- instagramUrl

### Hero fields
- heroEyebrow
- heroHeading
- heroSubheading
- heroVideoUrl
- primaryCtaText
- primaryCtaUrl
- secondaryCtaText
- secondaryCtaUrl

### Welcome section fields
- welcomeHeading
- welcomeSubheading
- welcomeBody
- welcomeImage

### Structured repeaters
- navLinks[]
- quickLinks[]
- serviceLinks[]
- featuredServices[]
- testimonials[]

### Blog fields
- title
- slug
- excerpt
- publishedAt
- coverImageUrl
- body (rich text)

## Best way to use this for redesign tools
If you want a model to generate alternative layouts quickly, use this document as:
1. **Brand and practice context**
2. **Sitemap / information architecture**
3. **Homepage section order**
4. **Service category breakdown**
5. **Editable CMS field map**

## Suggested design interpretation
If a downstream tool asks for the essence of the site, describe it like this:

> A modern dental practice website for a New York cosmetic and general dentist. Clean, premium, trustworthy, light clinical aesthetic. Clear hero with booking CTA, featured services, welcoming practice intro, testimonials, service landing pages, doctor/team content, patient information, and a CMS-backed blog for SEO and education.
