import Link from "next/link"
import {
  ArrowRight,
  Sparkles,
  FileText,
  Shield,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Calendar,
  ClipboardList,
  Star,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

// ─── Navigation ───────────────────────────────────────────────────────────────
function Nav() {
  return (
    <nav className="sticky top-0 z-50 flex h-14 items-center border-b border-border/50 bg-background/80 px-6 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-lg bg-primary">
            <Sparkles className="size-4 text-primary-foreground" />
          </div>
          <span className="text-sm font-bold tracking-tight">ContractIQ</span>
        </Link>

        <div className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <Link href="#features" className="transition-colors hover:text-foreground">
            Features
          </Link>
          <Link href="#how-it-works" className="transition-colors hover:text-foreground">
            How it works
          </Link>
          <Link href="#pricing" className="transition-colors hover:text-foreground">
            Pricing
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" render={<Link href="/login" />}>
            Sign in
          </Button>
          <Button size="sm" render={<Link href="/signup" />}>
            Get started free
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </nav>
  )
}

// ─── Mock dashboard preview ────────────────────────────────────────────────────
function MockAnalysis() {
  return (
    <div className="p-6 text-left">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
          <FileText className="size-5 text-primary" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">
            NHS Framework Agreement — IT Services 2024
          </p>
          <div className="flex items-center gap-2">
            <Badge variant="default" className="text-[10px]">
              Complete
            </Badge>
            <span className="text-xs text-muted-foreground">Analysed in 28s</span>
          </div>
        </div>
        <div className="ml-auto text-right">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">84</div>
          <div className="text-[10px] text-muted-foreground">Score</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="rounded-lg border border-border bg-destructive/5 p-2.5">
          <div className="flex items-center gap-1.5 text-destructive">
            <AlertTriangle className="size-3" />
            <span className="font-semibold">3 Risks</span>
          </div>
          <p className="mt-1 text-muted-foreground">GDPR compliance required</p>
        </div>
        <div className="rounded-lg border border-border bg-primary/5 p-2.5">
          <div className="flex items-center gap-1.5 text-primary">
            <Calendar className="size-3" />
            <span className="font-semibold">2 Deadlines</span>
          </div>
          <p className="mt-1 text-muted-foreground">Submission: 31 Jan 2025</p>
        </div>
        <div className="rounded-lg border border-border bg-muted/50 p-2.5">
          <div className="flex items-center gap-1.5 text-foreground">
            <ClipboardList className="size-3" />
            <span className="font-semibold">8 Actions</span>
          </div>
          <p className="mt-1 text-muted-foreground">Register on Jaggaer portal</p>
        </div>
      </div>
    </div>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute top-0 left-1/2 h-px w-full -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-24 text-center md:py-32">
        <Badge variant="secondary" className="mb-6 gap-1.5">
          <Sparkles className="size-3 text-primary" />
          AI-powered contract intelligence
        </Badge>

        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
          Understand any contract or tender{" "}
          <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            in seconds
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          ContractIQ uses AI to extract key intelligence from procurement documents, tenders, and
          contracts — giving you risks, deadlines, requirements, and action checklists instantly.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button size="lg" className="gap-2 px-6" render={<Link href="/signup" />}>
            Analyse your first contract free
            <ArrowRight className="size-4" />
          </Button>
          <Button size="lg" variant="outline" className="gap-2 px-6" render={<Link href="/login" />}>
            Sign in
          </Button>
        </div>

        <p className="mt-4 text-xs text-muted-foreground">
          No credit card required · 10 free analyses · Cancel anytime
        </p>

        {/* Mock UI */}
        <div className="mx-auto mt-16 max-w-3xl">
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-primary/5">
            <div className="flex items-center gap-1.5 border-b border-border bg-muted/50 px-4 py-2.5">
              <div className="size-3 rounded-full bg-red-400/70" />
              <div className="size-3 rounded-full bg-yellow-400/70" />
              <div className="size-3 rounded-full bg-green-400/70" />
              <div className="ml-3 flex-1 rounded-md bg-background px-3 py-1 text-left text-xs text-muted-foreground">
                contractiq.app/contracts/abc123
              </div>
            </div>
            <MockAnalysis />
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Stats ────────────────────────────────────────────────────────────────────
const statsItems = [
  { value: "< 60s", label: "Average analysis time", icon: Zap },
  { value: "10+", label: "Document types supported", icon: FileText },
  { value: "100%", label: "Secure & private storage", icon: Shield },
  { value: "SME-first", label: "Designed for small businesses", icon: Users },
]

function Stats() {
  return (
    <section className="border-y border-border bg-muted/30 py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {statsItems.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="flex flex-col items-center gap-2 text-center">
                <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="size-5 text-primary" />
                </div>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─── Features ─────────────────────────────────────────────────────────────────
const features = [
  {
    icon: Zap,
    title: "Instant AI analysis",
    description:
      "Upload a PDF and receive a full structured analysis in under 60 seconds. No manual reading required.",
  },
  {
    icon: AlertTriangle,
    title: "Risk identification",
    description:
      "AI identifies contractual risks, penalties, and compliance obligations — graded by severity.",
  },
  {
    icon: Calendar,
    title: "Deadline extraction",
    description:
      "Never miss a submission date. ContractIQ surfaces all critical dates and milestones automatically.",
  },
  {
    icon: ClipboardList,
    title: "Action checklists",
    description:
      "Get a prioritised checklist of everything you need to do to qualify and submit a winning bid.",
  },
  {
    icon: Shield,
    title: "Compliance mapping",
    description:
      "Understand mandatory requirements, certifications, and qualification criteria at a glance.",
  },
  {
    icon: Star,
    title: "Opportunity scoring",
    description:
      "An AI-generated score tells you how attractive and winnable an opportunity is before you invest time.",
  },
]

function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-12 text-center">
        <Badge variant="secondary" className="mb-4">
          Features
        </Badge>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">
          Everything you need to win more contracts
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          ContractIQ turns complex procurement documents into clear, actionable intelligence — in
          seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon
          return (
            <Card
              key={feature.title}
              className="group transition-all hover:shadow-md hover:ring-primary/20"
            >
              <CardContent className="pt-5">
                <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/20 transition-colors group-hover:bg-primary/20">
                  <Icon className="size-4 text-primary" />
                </div>
                <h3 className="text-sm font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </section>
  )
}

// ─── How it works ─────────────────────────────────────────────────────────────
const steps = [
  {
    number: "01",
    title: "Upload your document",
    description:
      "Drag and drop your PDF — a tender, contract, RFP, or framework agreement. Up to 10MB.",
  },
  {
    number: "02",
    title: "AI extracts intelligence",
    description:
      "Our AI reads the entire document and structures it into clear sections with risks, deadlines, and requirements.",
  },
  {
    number: "03",
    title: "Act on the insights",
    description:
      "Review risks, track deadlines, complete your checklist, and bid with confidence.",
  },
]

function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-border bg-muted/30 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <Badge variant="secondary" className="mb-4">
            How it works
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            From document to intelligence in 3 steps
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col items-center text-center">
              <div className="flex size-12 items-center justify-center rounded-full border-2 border-primary/30 bg-primary/10 text-lg font-bold text-primary">
                {step.number}
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Pricing ──────────────────────────────────────────────────────────────────
const plans = [
  {
    name: "Free",
    price: "£0",
    period: "forever",
    description: "Perfect for trying ContractIQ",
    features: [
      "10 contract analyses",
      "PDF upload up to 10MB",
      "Full AI analysis",
      "Deadline & risk extraction",
      "Action checklists",
    ],
    cta: "Get started free",
    href: "/signup",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "£29",
    period: "per month",
    description: "For consultants and procurement teams",
    features: [
      "Unlimited contract analyses",
      "PDF upload up to 50MB",
      "Priority AI processing",
      "Opportunity scoring",
      "Export to PDF & Word",
      "Email deadline alerts",
    ],
    cta: "Start Pro trial",
    href: "/signup?plan=pro",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "contact us",
    description: "For teams and organisations",
    features: [
      "Everything in Pro",
      "Team workspaces",
      "API access",
      "Custom integrations",
      "SSO & SAML",
      "Dedicated support",
    ],
    cta: "Contact sales",
    href: "mailto:hello@contractiq.app",
    highlighted: false,
  },
]

function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-12 text-center">
        <Badge variant="secondary" className="mb-4">
          Pricing
        </Badge>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">
          Simple, transparent pricing
        </h2>
        <p className="mt-4 text-muted-foreground">Start free. Upgrade when you need more.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={
              plan.highlighted
                ? "border-primary/50 ring-1 ring-primary/30 shadow-lg shadow-primary/10"
                : ""
            }
          >
            <CardContent className="flex flex-col gap-4 pt-6">
              <div>
                {plan.highlighted && (
                  <Badge className="mb-2 text-[10px]">Most popular</Badge>
                )}
                <h3 className="text-base font-semibold text-foreground">{plan.name}</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-sm text-muted-foreground">/{plan.period}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <ul className="flex flex-col gap-2">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="size-4 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.highlighted ? "default" : "outline"}
                className="mt-auto w-full"
                render={<Link href={plan.href} />}
              >
                {plan.cta}
                <ArrowRight className="size-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

// ─── CTA ──────────────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section className="border-t border-border bg-muted/30 py-24">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 flex justify-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-primary">
              <Sparkles className="size-7 text-primary-foreground" />
            </div>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Ready to win more contracts?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
            Join procurement professionals and SMEs using ContractIQ to understand complex
            documents faster and bid with confidence.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button size="lg" className="gap-2 px-8" render={<Link href="/signup" />}>
              Start for free
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex size-6 items-center justify-center rounded-md bg-primary">
              <Sparkles className="size-3.5 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold">ContractIQ</span>
          </div>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <Link href="/privacy" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-foreground">
              Terms
            </Link>
            <Link href="mailto:hello@contractiq.app" className="hover:text-foreground">
              Contact
            </Link>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} ContractIQ. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

// ─── Page export ──────────────────────────────────────────────────────────────
export default function LandingPage() {
  return (
    <>
      <Nav />
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <Pricing />
      <CTA />
      <Footer />
    </>
  )
}
