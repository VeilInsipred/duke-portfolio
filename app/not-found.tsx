import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="subpage flex min-h-[78svh] items-center">
      <div className="container-x">
        <div className="glass mx-auto max-w-2xl p-7 text-center sm:p-10">
          <span className="eyebrow">Error 404</span>
          <h1 className="section-title mt-3">
            <span className="text-gradient">Page not found</span>
          </h1>
          <div className="mx-auto mt-6 max-w-lg rounded-2xl border border-white/85 bg-white/65 p-4 text-left font-mono text-[0.78rem] leading-relaxed shadow-[var(--shadow-soft)]">
            <div>
              <span className="text-[#14846a]">$</span> kubectl get page
              --all-namespaces
            </div>
            <div className="mt-1 text-[#b03a6c]">
              Error from server (NotFound): the requested page does not exist
            </div>
            <div className="mt-1 text-[var(--muted)]">
              hint: check the URL or head back to the homepage
            </div>
          </div>
          <Link href="/" className="btn btn-primary mt-7">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
