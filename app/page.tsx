import { Suspense } from "react";
import { SelectedWork, WorkSkeleton } from "@/components/selected-work";
import { getStarredPage, resolveGithubUsername } from "@/lib/github";
import { orbitron } from "@/lib/fonts";
import {
  contacts,
  currentYear,
  currentlyBuilding,
  experiences,
  formatAsOf,
  highlights,
  profile,
} from "@/lib/site";

const column = "column";

export default function Home() {
  const username = resolveGithubUsername();

  return (
    <>
      <main>
        <Hero />
        <section id="work" className="mt-28 sm:mt-44" aria-labelledby="work-heading">
          <div className={column}>
            <h2 id="work-heading" className={`${orbitron.className} text-[0.95rem] font-medium uppercase tracking-[0.34em] text-[#161618]`}>
              Selected Work
            </h2>
            <p className="mt-4 text-sm text-[#918484]">
              <a
                href={`https://github.com/${username}?tab=stars`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#161618] underline-offset-4 transition-opacity duration-200 hover:opacity-60"
              >
                <span className="sr-only">, opens GitHub stars in a new tab</span>
              </a>
            </p>
          </div>
          <div className="mt-16 sm:mt-24">
            <Suspense fallback={<WorkSkeleton />}>
              <WorkFeed />
            </Suspense>
          </div>
        </section>

        <div className="rise mt-28 sm:mt-36">
          <Experience />
        </div>
        <div className="rise mt-28 sm:mt-36">
          <Highlights />
        </div>
        <div className="rise mt-24 sm:mt-28">
          <Contacts />
        </div>
      </main>
      <Footer />
    </>
  );
}

async function WorkFeed() {
  const initial = await getStarredPage(1, 6);
  return <SelectedWork initial={initial} />;
}

function Hero() {
  return (
    <header className="pt-20 sm:pt-24">
      <div
        className="mx-auto w-[min(100%-2rem,60rem)]"
        style={{ containerType: "inline-size" }}
      >
        <a
          href="#contact"
          className="inline-flex h-10 items-center rounded-[10px] bg-[#161618] px-3.5 text-[12px] font-medium lowercase tracking-wide text-[#FAFAF7] transition-opacity duration-200 hover:opacity-80"
        >
          {profile.callMe}
        </a>
        <h1 className={`${orbitron.className} mt-5 max-w-full text-[clamp(2.6rem,32cqw,20rem)] font-black leading-[0.78] tracking-[-0.045em] text-[#161618]`}>
          {profile.mark}
        </h1>
      </div>

      <div className={`${column} mt-16 sm:mt-20`}>
        <div className="max-w-[37rem]">
          <p className="text-[17px] font-semibold text-[#161618]">{profile.name}</p>
          <p className="mt-7 max-w-[34rem] text-[16px] leading-[1.7] text-[#918484]">
            {profile.introduction}
          </p>

          <div className="relative mt-11 inline-flex">
            <span
              aria-hidden="true"
              className="absolute left-3 top-0 size-3 -translate-y-1/2 rotate-45 bg-[#161618]"
            />
            <p className="relative rounded-[10px] bg-[#161618] px-5 py-2.5 text-sm font-medium text-[#FAFAF7]">
              {currentlyBuilding.label}
            </p>
          </div>

          <p className="mt-8 flex gap-3 text-[15px] leading-relaxed text-[#918484]">
            <span aria-hidden="true">•</span>
            <span>
              {currentlyBuilding.before}
              <strong className="font-semibold text-[#161618]">
                {currentlyBuilding.emphasis}
              </strong>
              {currentlyBuilding.after}
            </span>
          </p>
        </div>
      </div>
    </header>
  );
}

function Experience() {
  return (
    <section className={column} aria-labelledby="experience-heading">
      <h2 id="experience-heading" className={`${orbitron.className} text-[0.95rem] font-medium uppercase tracking-[0.34em] text-[#161618]`}>
        Experience
      </h2>
      <p className="mt-5 text-sm text-[#161618]">
        {profile.role}
        <span className="text-[#918484]"> · {formatAsOf()}</span>
      </p>

      <div className="mt-16 space-y-14 sm:mt-24 sm:space-y-[4.25rem]">
        {experiences.map((experience) => (
          <article key={`${experience.role}-${experience.company}`}>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <p className="text-[15px] leading-snug">
                <span className="font-semibold text-[#161618]">{experience.role}</span>{" "}
                <span className="ml-2 text-[#918484]">{experience.company}</span>
              </p>
              <p className="shrink-0 text-sm text-[#918484]">{experience.period}</p>
            </div>
            <ul className="mt-5 space-y-2 text-sm leading-6 text-[#918484]">
              {experience.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span aria-hidden="true">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Highlights() {
  return (
    <section className={column} aria-labelledby="highlights-heading">
      <h2 id="highlights-heading" className="text-base font-semibold tracking-tight text-[#161618]">
        Highlights
      </h2>
      <div className="mt-8 grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 gap-y-6 text-[15px] sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-x-10 sm:gap-y-7">
        {highlights.map((highlight) => (
          <div key={highlight.label} className="contents">
            <h3 className="text-[#918484]">{highlight.label}</h3>
            <ul className="space-y-3">
              {highlight.items.map((item) => (
                <li key={item.value}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#161618] underline-offset-4 transition-opacity duration-200 hover:opacity-60"
                    >
                      {item.value}
                      <span className="sr-only">, opens in a new tab</span>
                    </a>
                  ) : (
                    <span className="font-medium text-[#161618]">{item.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contacts() {
  const username = resolveGithubUsername();
  const items = contacts.map((contact) =>
    contact.label === "Github"
      ? {
          ...contact,
          value: username,
          href: `https://github.com/${username}`,
        }
      : contact,
  );

  return (
    <section id="contact" className={column} aria-labelledby="contacts-heading">
      <h2 id="contacts-heading" className="text-base font-semibold tracking-tight text-[#161618]">
        Contacts
      </h2>
      <dl className="mt-8 grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 gap-y-6 text-[15px] sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-x-10 sm:gap-y-7">
        {items.map((contact) => {
          const external = contact.href.startsWith("http");
          return (
            <div key={contact.label} className="contents">
              <dt className="text-[#918484]">{contact.label}</dt>
              <dd className="min-w-0 break-words font-medium text-[#161618]">
                <a
                  href={contact.href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="underline-offset-4 transition-opacity duration-200 hover:opacity-60"
                >
                  {contact.value}
                  {external ? (
                    <span className="sr-only">, opens in a new tab</span>
                  ) : null}
                </a>
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

function Footer() {
  return (
    <footer className={`${column} mt-14 flex flex-wrap items-center gap-x-12 gap-y-2 pb-14 text-[13px] text-[#918484]`}>
      <p>© {currentYear()} {profile.name}. All rights reserved</p>
      <p>{profile.location}</p>
    </footer>
  );
}
