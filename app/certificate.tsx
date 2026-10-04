import { ArrowUpRight, Award, Eye, FileText } from "lucide-react";

const certificate = {
  title: "Networking Basic",
  description:
    "A foundational networking credential covering the essentials of modern computer networks.",
  href: "/certificate/Networking%20Basic.pdf",
};

export default function Certificate() {
  return (
    <div className="flex h-full min-h-0 w-full flex-col gap-8 text-left">
      <div className="flex shrink-0 flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-violet-500">
          Credentials
        </p>
        <h1 className="text-2xl font-bold uppercase tracking-widest">
          Certificates
        </h1>
        <p className="text-sm text-foreground/60">
          A selection of courses and credentials I&apos;ve earned.
        </p>
      </div>

      <div className="grid min-h-0 flex-1 gap-6 overflow-y-auto pr-1 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:overflow-hidden">
        <article className="flex min-h-0 flex-col justify-between rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-6 sm:p-8">
          <div>
            <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-500">
              <Award className="h-6 w-6" aria-hidden="true" />
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground/50">
              Certificate of completion
            </p>
            <h2 className="mt-3 font-maven-pro text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {certificate.title}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/65">
              {certificate.description}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={certificate.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              View full certificate
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <span className="inline-flex items-center gap-2 rounded-full border border-foreground/10 px-4 py-2.5 text-sm text-foreground/60">
              <FileText className="h-4 w-4" aria-hidden="true" />
              PDF document
            </span>
          </div>
        </article>

        <div className="group relative min-h-[20rem] overflow-hidden rounded-2xl border border-foreground/10 bg-muted shadow-2xl shadow-violet-500/5 lg:min-h-0">
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-violet-500/70 to-transparent" />
          <iframe
            title={`${certificate.title} certificate preview`}
            src={`${certificate.href}#view=FitH`}
            className="h-full min-h-[20rem] w-full bg-white lg:min-h-0"
          >

          </iframe>
          <a href={certificate.href} target="_blank" rel="noopener noreferrer">
              Open the {certificate.title} certificate.
            </a>
        </div>
      </div>
    </div>
  );
}
