import Badge from "@/components/Badge";
import CardGrid from "@/components/CardGrid";
import InfoCard from "@/components/InfoCard";
import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
import { guideSections, navSections } from "@/lib/guideData";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <div id="top" />
      <Navbar sections={navSections} />

      <main className="flex-1">
        <section
          id="hero"
          className="relative overflow-hidden border-b border-black/5 bg-nu-cream/60"
        >
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-[-220px] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-nu-red/10 blur-3xl" />
            <div className="absolute -left-24 top-24 h-56 w-56 rounded-full bg-nu-charcoal/5 blur-2xl" />
            <div className="absolute right-[-72px] top-72 h-64 w-64 rounded-full bg-nu-red/10 blur-2xl" />
          </div>

          <div className="relative mx-auto max-w-6xl px-4 py-12 sm:py-16 lg:py-20">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-nu-charcoal sm:text-5xl">
                  A Graduating Senior's Guide to Northeastern
                </h1>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#resources"
                    className="inline-flex h-12 items-center justify-center rounded-full bg-nu-red px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-nu-red/90"
                  >
                    Jump to Resources
                  </a>
                  <a
                    href="#food"
                    className="inline-flex h-12 items-center justify-center rounded-full border border-black/5 bg-nu-cream/70 px-5 text-sm font-semibold text-nu-charcoal transition hover:bg-nu-cream/90"
                  >
                    Find Food Spots
                  </a>
                </div>

              </div>

              <div className="rounded-3xl border border-black/5 bg-nu-cream/70 p-5 shadow-sm backdrop-blur">
                <h2 className="text-lg font-bold text-nu-charcoal">
                  Quick start
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-nu-charcoal/70">
                  Start with <span className="font-semibold">Resources</span>,
                  then skim <span className="font-semibold">Study</span> and{" "}
                  <span className="font-semibold">Getting Around</span>. By the
                  time your first week ends, you'll feel a lot more "I've got
                  this."
                </p>

                <div className="mt-4 space-y-3">
                  <div className="rounded-2xl bg-nu-card/70 p-4">
                    <p className="text-sm font-semibold text-nu-charcoal">
                      Day 1 checklist
                    </p>
                    <p className="mt-1 text-sm text-nu-charcoal/70">
                      Husky ID, Canvas, and "where are my classes?".
                    </p>
                  </div>
                  <div className="rounded-2xl bg-nu-card/70 p-4">
                    <p className="text-sm font-semibold text-nu-charcoal">
                      Week 1 confidence boost
                    </p>
                    <p className="mt-1 text-sm text-nu-charcoal/70">
                      Snell Library + a go-to late-night snack.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {guideSections.map((section) => (
          <Section
            key={section.id}
            id={section.id}
            title={section.label}
            subtitle={section.subtitle}
            badge={section.badge}
          >
            <CardGrid>
              {section.cards.map((card) => (
                <InfoCard
                  key={card.title}
                  title={card.title}
                  description={card.description}
                  href={card.href}
                  tags={card.tags}
                  tip={card.tip}
                />
              ))}
            </CardGrid>
          </Section>
        ))}

        <section className="mt-20 pb-16 sm:pb-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="rounded-2xl border border-nu-red/20 bg-nu-red/7 p-8 shadow-sm transition hover:-translate-y-0.5 hover:bg-nu-red/10 hover:shadow-md">
              <h2 className="text-2xl font-semibold text-nu-red mb-4">
                Who built this?
              </h2>

              <p className="text-lg font-bold text-nu-charcoal">Isabella Iype</p>

              <p className="mt-1 mb-6 text-sm font-medium leading-relaxed text-nu-charcoal/60">
                B.S. Computer Science &amp; English '26
                <br />
                Northeastern University
              </p>

              <div className="space-y-2 text-sm">
                <a
                  href="https://isabellaiype.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-semibold text-nu-charcoal hover:text-nu-red transition"
                >
                  isabellaiype.com
                </a>

                <a
                  href="https://www.linkedin.com/in/isabella-iype-neu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-semibold text-nu-charcoal hover:text-nu-red transition"
                >
                  LinkedIn
                </a>

                <a
                  href="mailto:isabellaiype@gmail.com"
                  className="block font-semibold text-nu-charcoal hover:text-nu-red transition"
                >
                  isabellaiype@gmail.com
                </a>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-nu-charcoal/70 italic">
                why does this site exist? i wanted to build something i wish i
                had my freshman year. i hope it makes college a bit easier!
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
