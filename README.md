# Hemant Kumar Jha — AI Engineer Portfolio

Production-ready, 3D interactive personal portfolio website for **Hemant Kumar Jha (AI Engineer)** built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber**, **Framer Motion**, and **Lucide Icons**.

## Key Features

- **3D Neural Core Hero**: Faceted glass-and-gold Three.js / React Three Fiber neural construct with cursor-illuminated fiber-optic pathways, scroll-driven camera depth transition, and automatic fallback for `prefers-reduced-motion` and WebGL-restricted devices.
- **Interactive 3D Project Node Constellation**:
  - **Multi-University RAG Pipeline and AI Agent System**: 3D data-stream node + glassmorphism drawer featuring a 10-stage architecture flow (`PDF Documents → Document Processing → Chunking → BGE-M3 Embeddings → Qdrant + BM25 → Hybrid Retrieval → RRF → LangGraph → LLM → Grounded Answer`), 3D render, and explicit planned MCP tool exposure notice.
  - **AI Voice Agent Using Cascade Architecture**: 3D acoustic waveform node + `Speech-to-Text (Sarvam AI) → LLM (Gemini) → Text-to-Speech (Sarvam AI)` flow and direct link to the live AWS Amplify deployment.
  - **Upcoming AI & MCP Systems**: Dedicated **Upcoming Projects | Currently Exploring** roadmap clearly labeled as *In Development* or *Planned*, each paired with a 3D concept render.
- **Magnetic Orbit Ring & Skill Icons**: Dual-ring 3D orbital skill visualization synced with filterable skill cards and technology icons across Programming, LLM Engineering, AI Frameworks, RAG Engineering, Backend & Infrastructure, MCP, and ML/DL.
- **Student Mentorship & Freelance Services**: Dedicated sections for student AI mentorship and 8 freelance AI engineering services with 3D visuals (static 3D renders plus viewport-mounted WebGL scenes), an interactive Quick Project Brief builder, and contextual WhatsApp links.
- **Light & Dark Themes + WhatsApp/Email Integration**: Persistent Light/Dark theme toggle, floating WhatsApp button (`https://wa.me/917003445453`), and validated contact form with `%20`-encoded `mailto:` fallback and optional backend endpoint support.

## Local Installation & Running

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```
   *(On Windows PowerShell if `npm.ps1` script execution is restricted, run `npm.cmd run dev` instead.)*

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Typecheck and production build**:
   ```bash
   npm.cmd run typecheck
   npm.cmd run build
   npm.cmd run start
   ```

## Replacing the Profile Photograph

1. Place your photograph inside `public/images/`, for example `public/images/hemant-profile-real.jpg`.
2. Open `src/data/portfolio.ts` and update `PROFILE.profileImage`:
   ```ts
   profileImage: "/images/hemant-profile-real.jpg",
   ```

## Configuring Sitemap Domain & Real Email Delivery (Optional)

1. Copy `.env.example` to `.env.local` and set your live deployed URL for `sitemap.xml`:
   ```env
   NEXT_PUBLIC_SITE_URL=https://your-live-domain.com
   ```
2. By default, submitting the contact form opens the visitor's email client pre-addressed to `hemantjha811@gmail.com` via `mailto:`. To submit silently via an API (e.g., [Formspree](https://formspree.io/) or a custom API route), set:
   ```env
   NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
   ```

## Deployment

### Vercel
1. Push the repository to GitHub (`https://github.com/hemant2745`).
2. Import the repository in [Vercel](https://vercel.com/).
3. Add `NEXT_PUBLIC_SITE_URL` (and optionally `NEXT_PUBLIC_FORMSPREE_ENDPOINT`) in Environment Variables, then deploy.

### AWS Amplify
1. Connect your GitHub repository in **AWS Amplify Hosting**.
2. Amplify automatically detects Next.js (`npm ci && npm run build`).
3. Add `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in Amplify Environment Variables if needed.
