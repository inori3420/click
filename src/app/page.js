import { AnimatedShell } from "@/components/site/animated-shell";
import { ButtonCard } from "@/components/site/button-card";
import { getButtons } from "@/lib/prismic-buttons";

export default async function Home() {
  const buttons = await getButtons();

  return (
    <main>
      <AnimatedShell>
        <section className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl content-between px-5 py-12 sm:px-8 lg:py-16">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(320px,0.55fr)] lg:items-end">
            <div>
              <p
                className="mb-5 text-sm font-medium uppercase tracking-[0.22em] text-muted"
                data-enter
              >
                React / Tailwind / GSAP
              </p>
              <h1
                className="max-w-4xl text-[clamp(4rem,16vw,13rem)] font-semibold leading-[0.82] tracking-normal text-coal"
                data-enter
              >
                click
              </h1>
            </div>
            <div className="max-w-md lg:pb-5" data-enter>
              <p className="text-xl leading-8 text-coal">
                Button interactions for designers and frontend engineers who
                want the component, the motion, and the docs in one place.
              </p>
              <p className="mt-5 text-sm leading-6 text-muted">
                Published from Prismic. Rendered with trusted local React
                previews.
              </p>
            </div>
          </div>
          <div
            className="mt-16 flex items-center justify-between border-t border-line pt-5 text-sm text-muted"
            data-enter
          >
            <span>{buttons.length} button studies</span>
            <span>Static MVP</span>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
          <div className="mb-7 flex items-end justify-between gap-5">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
                Gallery
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-coal">
                Curated buttons
              </h2>
            </div>
            <p className="hidden max-w-sm text-right text-sm leading-6 text-muted sm:block">
              Hover the preview, open the docs, copy the component.
            </p>
          </div>
          {buttons.length > 0 ? (
            <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {buttons.map((button) => (
                <ButtonCard key={button.id} button={button} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-line bg-surface p-8 text-muted">
              No published button documents found in Prismic yet. Create and
              publish a document using the Button custom type.
            </div>
          )}
        </section>
      </AnimatedShell>
    </main>
  );
}
