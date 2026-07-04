# AI CAREER – AI Job Application Assistant

> **Advance your Career** — Upload your resume, paste any job description, and let AI forge a professional, tailored PDF in seconds.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-FF0066?logo=framer)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)

---

## Overview

AI CAREER is a modern, interactive web application that generates a personalized, professionally formatted PDF (cover letter + tailored resume) from a job description and the user's existing resume. Designed with a futuristic "Digital Command Center" aesthetic — deep blue dark theme, glassmorphism panels, and electric blue neon accents.

## Features

- **Smart PDF Generation** — Paste a job description + upload your resume → get a tailored cover letter & resume PDF
- **Demo Authentication** — Login/Sign Up with simulated auth (no real backend needed)
- **Drag & Drop Upload** — Supports PDF and TXT resume files
- **Responsive Design** — Works seamlessly on desktop, tablet, and mobile
- **Animated UI** — Particle backgrounds, 3D tilt cards, scroll-triggered animations
- **Deep Blue Dark Theme** — Midnight navy gradients, glassmorphism, neon accents

## Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) (App Router) | Framework |
| [TypeScript 5](https://www.typescriptlang.org/) | Language |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling |
| [Framer Motion](https://www.framer.com/motion/) | Animations |
| [Lucide React](https://lucide.dev/) | Icons |

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, or bun

### Installation

```bash
# Clone the repository
git clone https://github.com/arif0ai/ai-career.git
cd ai-career

# Install dependencies
npm install
# or: bun install

# Create .env file
cp .env.example .env.local
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
# n8n Webhook URL (required for PDF generation)
# If not set, the app runs in demo mode with a sample PDF
NEXT_PUBLIC_N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/ai-career
```

### Run Locally

```bash
# Development server
npm run dev
# or: bun run dev

# Open http://localhost:3000 in your browser
```

### Lint

```bash
npm run lint
```

## Deploy to Vercel

### Method 1: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/arif0ai/ai-career&env=NEXT_PUBLIC_N8N_WEBHOOK_URL)

### Method 2: Manual Deploy

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Add the environment variable:
   - **Name:** `NEXT_PUBLIC_N8N_WEBHOOK_URL`
   - **Value:** Your n8n webhook URL
4. Click **Deploy**

## Webhook Integration

The app sends a POST request to the configured webhook URL with this payload:

```json
{
  "email": "user@example.com",
  "job_description": "Full job description text...",
  "resume_file_base64": "<base64 encoded file content>",
  "resume_file_format": "pdf"
}
```

### Expected Response Formats

The app supports **two** response formats:

**Format 1: JSON (recommended)**
```json
{
  "pdf_base64": "JVBERi0xLjQK..."
}
```

**Format 2: Raw PDF binary**
- Content-Type: `application/pdf`
- Body: Raw PDF bytes

## Project Structure

```
ai-career/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles & theme
│   │   ├── layout.tsx           # Root layout (fonts, metadata)
│   │   └── page.tsx             # Main entry (view router)
│   ├── components/
│   │   └── ai-career/
│   │       ├── AuthCard.tsx     # Login/Signup form
│   │       ├── Dashboard.tsx    # Main workspace
│   │       ├── Footer.tsx       # Site footer
│   │       ├── Header.tsx       # Navigation header
│   │       ├── HeroAnimation.tsx# SVG hero animation
│   │       ├── HeroSection.tsx  # Landing hero
│   │       ├── HowItWorks.tsx   # 3-step section
│   │       ├── LandingPage.tsx  # Landing page
│   │       ├── Logo.tsx         # AI CAREER logo
│   │       ├── ParticleBackground.tsx # Animated canvas
│   │       └── WhyAiCareer.tsx  # Features section
│   └── contexts/
│       └── AuthContext.tsx      # Demo auth state
├── public/
│   └── logo.svg
├── .env.local                   # Environment variables (create this)
├── .gitignore
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## License

MIT