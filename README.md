# Nimma Sai Krishna Reddy — Personal Portfolio

Production-quality developer portfolio built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and an **Express + Nodemailer** contact API.

## Features

- **Hero & Identity**: Animated role typing effect, AI engineering core visual, downloadable resume PDF (`public/Nimma_Sai_Krishna_Reddy_Resume.pdf`), and social links.
- **Technical Skills**: Categorized skill cards with icons and subtle hover states.
- **Featured Projects**: Detailed project cards with custom thumbnails, problem/solution snapshots, key highlights, modal detail view, editable GitHub URLs, and conditional Live Demo links.
- **Experience, Education & Research**: IStudio Java Programming Internship card, vertical education timeline, and iSES 2026 accepted research paper showcase.
- **Certifications**: 6-card gallery with preview images, official PDF links, and verified credential IDs.
- **Contact Form**: Client and server-side validation connected to `/api/contact` (or `VITE_FORMSPREE_ENDPOINT`), with honest delivery status and direct `mailto:` fallback.

## Getting Started

```bash
npm install
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3001`

## Customization

- **Content & Links**: Edit `src/data/portfolioData.ts` to update project GitHub URLs, live demo URLs, or certification verification links.
- **Real Email Delivery**: Copy `.env.example` to `.env` and fill in `SMTP_USER` and `SMTP_PASS` (or set `VITE_FORMSPREE_ENDPOINT` for static hosting).

## Production Build

```bash
npm run build
```
