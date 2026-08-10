# JP Smart Solutions Ltd — Website MVP

A Next.js MVP for the JP Smart Solutions Ltd website concept.

## What is included

- Premium responsive corporate/engineering homepage
- Engineering Services section
- Engineering Academy / course catalogue
- Individual course landing pages
- About page
- Contact/enquiry page
- SEO-ready Resources hub
- Metadata, sitemap and robots configuration
- Data-driven service/course content
- Mobile-first UI
- Clear separation between engineering leads and training leads

## Important MVP notes

This is a demonstration build. It deliberately does not pretend to have a working payment gateway, LMS, CRM or WhatsApp endpoint.

For the paid production version, connect:
1. The verified business WhatsApp number.
2. A real domain.
3. Real course prices, schedules and enrolment links.
4. The approved logo, project photos, training photos and testimonials.
5. A real enquiry form endpoint.
6. Selar links initially, if desired.
7. Later, a first-party checkout/LMS if the business wants to remove third-party course delivery.

## Run in GitHub Codespaces

```bash
npm install
npm run dev
```

Then open the forwarded port shown by Codespaces.

## Build

```bash
npm run build
```

## Content source discipline

Publicly verified facts used as the basis for the MVP include the company's LinkedIn positioning and publicly visible training topics. Claims such as client counts, certifications, project outcomes, course prices and specific credentials should be added only after confirmation from the company.

## Before client presentation

Replace:
- `https://jpsmartsolutions.example` in metadata/sitemap
- Placeholder logo treatment with the official logo
- Contact phone/WhatsApp CTA
- Course prices and current cohort details
- Any placeholder content/photos
