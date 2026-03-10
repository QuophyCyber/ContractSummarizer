# ContractSummarizer

An AI-powered contract analysis platform that helps individuals and teams extract key insights from legal documents in seconds. Upload a PDF contract and ContractSummarizer delivers a structured summary of parties, obligations, key dates, risks, and critical clauses — no legal expertise required.

---

## Features

- **AI-Powered Analysis** — Leverages the Anthropic Claude API to identify parties, extract key dates, surface obligations, flag risks, and summarize critical clauses from any contract PDF.
- **Secure Document Upload** — Drag-and-drop PDF uploads with file-size validation and encrypted cloud storage via Supabase Storage.
- **Instant Structured Summaries** — Receive clean, human-readable analysis within seconds of upload.
- **Contract Dashboard** — Manage all analyzed contracts from a centralized, searchable dashboard.
- **Authentication** — Email/password and Google OAuth sign-in powered by Supabase Auth.
- **Usage-Based Plans** — Free, Pro, and Enterprise tiers with configurable per-user upload limits.
- **Dark Mode** — Full dark/light theme toggle with persistent user preference.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| Auth & Database | Supabase (Auth, PostgreSQL, Storage) |
| AI | Anthropic Claude API |
| PDF Parsing | pdf-parse |
| Deployment | Vercel |

---

## Getting Started

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project
- An [Anthropic](https://console.anthropic.com) API key

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/QuophyCyber/ContractSummarizer.git
cd ContractSummarizer
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
ANTHROPIC_API_KEY=your_anthropic_api_key
```

**4. Apply the database migration**

In your Supabase dashboard, navigate to **SQL Editor** and run the contents of:

```
supabase/migrations/001_initial.sql
```

This creates the `profiles`, `contracts`, and `analyses` tables and enables Row Level Security.

**5. Start the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
src/
├── app/
│   ├── (auth)/              # Login and signup pages
│   ├── (dashboard)/         # Protected dashboard routes
│   │   ├── dashboard/       # Overview page with usage stats
│   │   ├── contracts/       # Contract list and detail views
│   │   └── upload/          # PDF upload interface
│   ├── api/
│   │   ├── analyze/         # POST — trigger AI analysis
│   │   ├── contracts/       # GET/DELETE — contract CRUD
│   │   └── upload/          # POST — handle file uploads
│   └── auth/callback/       # Supabase OAuth callback handler
├── components/
│   ├── auth/                # GoogleButton, auth form elements
│   ├── contracts/           # AnalysisResult display component
│   ├── dashboard/           # StatsCard and metrics widgets
│   ├── layout/              # Header, Sidebar, ThemeProvider
│   ├── ui/                  # shadcn/ui primitive components
│   └── upload/              # DropzoneUploader component
├── hooks/
│   ├── useAuth.ts           # Session and user state
│   └── useContracts.ts      # Contract fetching and mutations
├── lib/
│   ├── ai/
│   │   ├── analyze.ts       # Claude API integration
│   │   └── prompts.ts       # Structured extraction prompts
│   ├── pdf/
│   │   └── parser.ts        # PDF-to-text extraction
│   └── supabase/
│       ├── client.ts        # Browser-side Supabase client
│       └── server.ts        # Server-side Supabase client
└── types/
    ├── analysis.ts          # AI analysis result types
    ├── api.ts               # API request/response types
    └── database.ts          # Supabase table row types
```

---

## Database Schema

Three core tables power the application:

| Table | Purpose |
|---|---|
| `profiles` | Extends `auth.users` — stores display name, avatar, plan tier, and upload usage/limits |
| `contracts` | Stores uploaded contract metadata — title, file path, file size, processing status |
| `analyses` | Stores AI-generated analysis results — parties, summary, obligations, risks, clauses |

Row Level Security (RLS) is enabled on all tables. Users can only read and write their own rows.

A Postgres trigger (`on_auth_user_created`) automatically provisions a profile record whenever a new user signs up.

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL (public) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anon key (public) |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Supabase service role key (server-only, never expose) |
| `ANTHROPIC_API_KEY` | Yes | Anthropic API key for Claude (server-only) |

---

## Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run start     # Start production server
npm run lint      # Run ESLint
```

---

## Contributing

Pull requests are welcome. For significant changes, please open an issue first to discuss the proposed change and its scope.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes
4. Push to your fork and open a pull request

---

## License

[MIT](https://choosealicense.com/licenses/mit/)
