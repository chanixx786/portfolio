import { ArrowUpRight, FileText } from "lucide-react";

const certificates = [
  {
    title: "Certificate of Completion",
    description: "A record of completed coursework and continued professional learning.",
    href: "/certificate/Certificate%20of%20Completion.pdf",
  },
  {
    title: "Networking Basic",
    description: "A foundational networking credential covering the essentials of modern computer networks.",
    href: "/certificate/Networking%20Basic.pdf",
  },
];

export default function Certificate() {
  return (
    <div className="flex min-h-[calc(100svh-12rem)] w-full flex-col gap-6 text-left sm:gap-8">
      <header className="flex shrink-0 flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-violet-500">
          Credentials
        </p>
        <h1 className="font-maven text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl">
          Certificate library
        </h1>
        <p className="max-w-xl text-sm leading-6 text-foreground/60">
          A selection of courses and credentials I&apos;ve earned.
        </p>
      </header>

      <div className="grid flex-1 auto-rows-fr grid-cols-1 gap-5 pb-1 sm:grid-cols-2 xl:grid-cols-3">
        {certificates.map((certificate) => (
          <article
            key={certificate.href}
            className="group flex min-h-[22rem] flex-col overflow-hidden rounded-3xl bg-background/70 shadow-sm shadow-black/5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-500/10"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-white">
              <iframe
                title={`${certificate.title} preview`}
                src={`${certificate.href}#view=FitH&toolbar=0&navpanes=0&scrollbar=0`}
                className="pointer-events-none absolute left-0 top-0 h-[calc(100%+1.25rem)] w-[calc(100%+1.25rem)] border-0 bg-white"
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/70 to-transparent" />
            </div>

            <div className="flex flex-1 flex-col p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-500">
                Certificate
              </p>
              <h2 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
                {certificate.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-sm leading-6 text-foreground/60">
                {certificate.description}
              </p>

              <div className="mt-5 flex items-center justify-between gap-3 text-sm">
                <span className="inline-flex items-center gap-2 text-foreground/55">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  PDF document
                </span>
                <a
                  href={certificate.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Open
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
