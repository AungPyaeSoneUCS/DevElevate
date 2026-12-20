import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
        <Compass className="h-7 w-7" />
      </span>
      <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-brand-600">404</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">Page not found</h1>
      <p className="muted mt-3 max-w-md">The page you were looking for doesn&apos;t exist or has been moved.</p>
      <Link href="/" className="btn-primary mt-7">
        <ArrowLeft className="h-4 w-4" /> Back to home
      </Link>
    </div>
  );
}
