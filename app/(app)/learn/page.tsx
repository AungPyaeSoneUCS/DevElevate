import Link from "next/link";
import { ArrowRight, Clock3, Layers3 } from "lucide-react";
import { PageHeader, SectionCard } from "@/components/ui";
import { getRoadmaps } from "@/lib/queries";

export const metadata = { title: "Learning paths" };

export default function LearnPage() {
  const roadmaps = getRoadmaps();

  return (
    <>
      <PageHeader
        eyebrow="Learning hub"
        title="Learning paths"
        description="Structured plans for the role you're working toward. Open a path to see its stages and topics."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {roadmaps.map((roadmap) => (
          <SectionCard key={roadmap.id} className="flex flex-col">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="badge-brand">{roadmap.target_role}</span>
                <h2 className="mt-3 text-lg font-semibold text-slate-900">{roadmap.title}</h2>
                <p className="muted mt-1.5">{roadmap.description}</p>
              </div>
              <span className="badge-slate whitespace-nowrap">{roadmap.level}</span>
            </div>

            <div className="mt-5 flex-1 space-y-2">
              {roadmap.stages.map((stage, index) => (
                <details key={stage.title} className="group rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-slate-800">
                    <span className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-[11px] font-bold text-brand-700">
                        {index + 1}
                      </span>
                      {stage.title}
                    </span>
                    <span className="flex items-center gap-2 text-xs font-normal text-slate-500">
                      <Clock3 className="h-3.5 w-3.5" /> {stage.duration}
                    </span>
                  </summary>
                  <div className="mt-3 flex flex-wrap gap-1.5 pl-8">
                    {stage.topics.map((topic) => (
                      <span key={topic} className="badge-slate">{topic}</span>
                    ))}
                  </div>
                </details>
              ))}
            </div>

            <Link href={`/learn/${roadmap.slug}`} className="btn-secondary mt-5 self-start text-sm">
              View full path <ArrowRight className="h-4 w-4" />
            </Link>
          </SectionCard>
        ))}
      </div>

      <p className="muted mt-6 flex items-center gap-2">
        <Layers3 className="h-4 w-4" /> Each path is a guide, not a race — move at your own pace.
      </p>
    </>
  );
}
