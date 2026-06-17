import { AnimatedShell } from "@/components/site/animated-shell";
import { ButtonCard } from "@/components/site/button-card";
import { buttonTitle, getButtons } from "@/lib/prismic-buttons";

export default async function Home({ searchParams }) {
  const buttons = await getButtons();
  const queryParam = (await searchParams)?.q;
  const query = Array.isArray(queryParam) ? queryParam[0] : queryParam || "";
  const normalizedQuery = query.trim().toLowerCase();
  const visibleButtons = normalizedQuery
    ? buttons.filter((button) =>
        buttonTitle(button).toLowerCase().includes(normalizedQuery),
      )
    : buttons;

  return (
    <main className="bg-paper">
      <AnimatedShell>
        <section className="mx-auto flex max-w-[1280px] flex-col items-center justify-center px-5 pb-20 pt-40 text-center sm:px-8">
          <h1
            className="text-[clamp(2.75rem,5vw,3.5rem)] font-semibold leading-[1.12] tracking-normal text-coal"
            data-enter
          >
            Welcome to the Gallery
          </h1>
          <p
            className="mt-1.5 max-w-2xl text-xl font-medium leading-[1.25] tracking-normal text-coal sm:text-2xl"
            data-enter
          >
            Your go to library for creative button components
          </p>
        </section>

        <section className="mx-auto flex max-w-[1280px] flex-wrap justify-center gap-[30px] px-5 pb-20">
          {visibleButtons.length > 0 ? (
            <>
              {visibleButtons.map((button) => (
                <ButtonCard key={button.id} button={button} />
              ))}
            </>
          ) : (
            <div className="w-full max-w-xl rounded-[18px] border border-line bg-surface p-8 text-center text-muted">
              {buttons.length > 0
                ? `No buttons found for "${query}".`
                : "No published button documents found in Prismic yet. Create and publish a document using the Button custom type."}
            </div>
          )}
        </section>
      </AnimatedShell>
    </main>
  );
}
