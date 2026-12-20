import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import { PageHeader } from "@/components/ui";
import { getRoadmapBySlug } from "@/lib/queries";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const roadmap = getRoadmapBySlug(slug);
  return { title: roadmap?.title ?? "Learning path" };
}

export default async function RoadmapDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const roadmap = getRoadmapBySlug(slug);
  if (!roadmap) notFound();

  return (
    <>
      <Link href="/learn" className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-brand-600">
        <ArrowLeft className="h-4 w-4" /> All learning paths
      </Link>

      <PageHeader
        eyebrow={`${roadmap.target_role} · ${roadmap.level}`}
        title={roadmap.title}
        description={roadmap.description}
        action={
          <Link href="/quizzes" className="btn-primary">
            Test your knowledge <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <div className="relative space-y-4 pl-4 sm:pl-6">
        <div className="absolute bottom-6 left-[7px] top-6 w-px bg-brand-100 sm:left-[11px]" />
        {roadmap.stages.map((stage, index) => (
          <div key={stage.title} className="relative">
            <span className="absolute -left-4 top-5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-brand-500 sm:-left-6 sm:h-6 sm:w-6">
              <span className="text-[9px] font-bold text-white sm:text-[10px]">{index + 1}</span>
            </span>
            <div className="card ml-2 p-5 sm:ml-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-semibold text-slate-900">{stage.title}</h2>
                <span className="badge-slate"><Clock3 className="h-3.5 w-3.5" /> {stage.duration}</span>
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {stage.topics.map((topic) => (
                  <div key={topic} className="flex items-start gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    {topic}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
