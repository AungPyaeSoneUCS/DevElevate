import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Map,
  MessagesSquare,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { getRoadmaps, getPublicStats } from "@/lib/queries";
import { getSetting } from "@/lib/settings";

export const dynamic = "force-dynamic";

const features = [
  {
    icon: Map,
    title: "Role-based roadmaps",
    description: "Follow a clear path from fundamentals to job-ready skills, stage by stage.",
  },
  {
    icon: BookOpen,
    title: "Focused notes",
    description: "Concise, practical notes on the topics that actually matter for your role.",
  },
  {
    icon: GraduationCap,
    title: "Knowledge checks",
    description: "Short quizzes with instant scoring and explanations to make learning stick.",
  },
  {
    icon: MessagesSquare,
    title: "Real conversations",
    description: "Ask questions, share what you learned and help other learners move forward.",
  },
  {
    icon: Target,
    title: "Career guidance",
    description: "Interview and resume fundamentals presented without the fluff.",
  },
  {
    icon: TrendingUp,
    title: "Visible progress",
    description: "Track quiz attempts and see how your knowledge grows over time.",
  },
];

export default function LandingPage() {
  const name = getSetting("site_name", "DevElevate");
  const tagline = getSetting("site_tagline", "Learn. Build. Get hired.");
  const stats = getPublicStats();
  const roadmaps = getRoadmaps().slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="text-lg font-bold tracking-tight text-slate-900">{name}</span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="hover:text-brand-600">Features</a>
            <a href="#paths" className="hover:text-brand-600">Learning paths</a>
            <a href="#community" className="hover:text-brand-600">Community</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/login" className="btn-ghost text-sm">Sign in</Link>
            <Link href="/register" className="btn-primary text-sm">
              Get started <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-brand-50/80 via-white to-white">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -left-32 top-32 h-72 w-72 rounded-full bg-sky-200/30 blur-3xl" />
          <div className="relative mx-auto max-w-6xl px-5 py-20 text-center sm:px-8 sm:py-28">
            <span className="badge-brand mx-auto mb-6">
              <Sparkles className="h-3.5 w-3.5" /> Your focused learning workspace
            </span>
            <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-6xl">
              Learn smarter. Build faster.{" "}
              <span className="bg-gradient-to-r from-brand-600 to-sky-500 bg-clip-text text-transparent">
                Get hired.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              {name} brings roadmaps, practical notes, quick quizzes and a helpful community
              into one calm workspace — so you always know what to learn next.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/register" className="btn-primary px-6 py-3 text-base">
                Start learning free <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/learn" className="btn-secondary px-6 py-3 text-base">
                Explore learning paths
              </Link>
            </div>

            <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { value: stats.roadmaps, label: "Learning paths" },
                { value: stats.notes, label: "Practical notes" },
                { value: stats.quizzes, label: "Quizzes" },
                { value: stats.members, label: "Learners" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-5 shadow-card">
                  <p className="text-2xl font-bold text-slate-900">{item.value}</p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">Why {name}</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">Everything you need, nothing you don&apos;t</h2>
            <p className="muted mx-auto mt-3 max-w-xl">
              A deliberately small set of tools that work together, designed to keep you moving.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="card p-6 transition-transform hover:-translate-y-1">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-slate-900">{feature.title}</h3>
                  <p className="muted mt-2">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section id="paths" className="border-y border-slate-100 bg-slate-50/70">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">Learning paths</p>
                <h2 className="mt-3 text-3xl font-bold text-slate-900">A plan for where you&apos;re going</h2>
              </div>
              <Link href="/learn" className="btn-secondary">
                See all paths <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {roadmaps.map((roadmap) => (
                <Link key={roadmap.id} href={`/learn/${roadmap.slug}`} className="card group p-6 hover:border-brand-300">
                  <span className="badge-brand">{roadmap.target_role}</span>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{roadmap.title}</h3>
                  <p className="muted mt-2">{roadmap.description}</p>
                  <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
                    <span>{roadmap.stages.length} stages · {roadmap.level}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="community" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="overflow-hidden rounded-3xl bg-brand-700 px-6 py-14 text-center shadow-xl sm:px-12">
            <h2 className="text-3xl font-bold text-white">Learning is better together</h2>
            <p className="mx-auto mt-4 max-w-xl text-brand-100">
              Ask a question, answer someone else&apos;s, and turn what you know into something useful.
            </p>
            <Link href="/register" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand-700 hover:bg-brand-50">
              Join the community <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} {name}. {tagline}</p>
          <div className="flex items-center gap-5">
            <Link href="/login" className="hover:text-brand-600">Sign in</Link>
            <Link href="/learn" className="hover:text-brand-600">Paths</Link>
            <Link href="/community" className="hover:text-brand-600">Community</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
