# Jeel Patel — Personal Developer Portfolio (Next.js + Tailwind CSS)

A multi-page, high-contrast personal portfolio built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**.

## Project Structure

```text
jeel-patel-portfolio-nextjs/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout (Fonts, ThemeProvider, ToastProvider, Navbar, Footer)
│   │   ├── globals.css         # Tailwind directives + ambient spotlight & glass surface utilities
│   │   ├── page.tsx            # Overview / Home page (/)
│   │   ├── projects/page.tsx   # Dedicated Projects page (/projects)
│   │   ├── experience/page.tsx # Dedicated Experience timeline page (/experience)
│   │   ├── skills/page.tsx     # Dedicated Technical Skills page (/skills)
│   │   ├── about/page.tsx      # Dedicated About Me page (/about)
│   │   └── contact/page.tsx    # Dedicated Contact page (/contact)
│   ├── components/
│   │   ├── Navbar.tsx          # Sticky floating glass pill navbar + theme toggle + mobile drawer
│   │   ├── Footer.tsx          # Minimal footer with navigation & socials
│   │   ├── ThemeProvider.tsx   # Dark/Light mode context with localStorage persistence
│   │   ├── ToastProvider.tsx   # Non-blocking toast notifications
│   │   ├── ProjectCard.tsx     # Reusable project card with problem/solution, challenge & actions
│   │   ├── ProjectPreview.tsx  # Crisp UI preview headers for project cards
│   │   └── ProjectModal.tsx    # Architecture & case-study modal
│   └── data/
│       └── portfolio.ts        # Single source of truth for Profile, Projects, Experience & Skills
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Updating Your Content Later

Open `src/data/portfolio.ts` — every page, counter, and navigation link reads from this file:
- **Update placeholders:** Replace `[your.email@example.com]`, `photoUrl`, and `PLACEHOLDER:` URLs in `PORTFOLIO_DATA.profile`.
- **Add a project:** Append a new object to `PORTFOLIO_DATA.projects`.
- **Add experience:** Add a new role at the top of `PORTFOLIO_DATA.experience`.
- **Add skills:** Append items to any group in `PORTFOLIO_DATA.skills`.


## Connect Your Contact Form to Google Sheets ("Jeel's Portfolio Sheet")

The Contact form posts to `src/app/api/contact/route.ts`, which forwards `Name`, `Email`, and `Message` directly into `Sheet1` (`A:C`) of your Google Sheet (`1i_sbklOKSexJoKAhgE97xG5ofJe_rCbDS2W_gsqcMAw`).

1. Open **Jeel's Portfolio Sheet** -> **Extensions** -> **Apps Script**.
2. Paste the contents of `google-apps-script/Code.gs` and click **Save**.
3. Click **Deploy** -> **New deployment** -> **Web app** -> set *Execute as* = **Me** and *Who has access* = **Anyone** -> **Deploy**.
4. Copy the Web App URL into `.env.local` (and Vercel Environment Variables):
   ```env
   GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_ID/exec
   ```
