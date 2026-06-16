export const metadata = {
  title: "About - click",
  description: "About the click button gallery.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8 lg:py-24">
      <p className="text-sm font-medium uppercase tracking-[0.22em] text-muted">
        About
      </p>
      <h1 className="mt-4 text-5xl font-semibold tracking-tight text-coal sm:text-7xl">
        click is a gallery for buttons that feel built, not borrowed.
      </h1>
      <p className="mt-8 text-xl leading-8 text-muted">
        It collects curated React, Tailwind, and GSAP button patterns with live
        previews, implementation notes, and copyable component code.
      </p>
      <p className="mt-6 text-base leading-7 text-muted">
        The MVP is static-first and Prismic-ready. New docs can be published
        through Prismic, while previews stay mapped to trusted local React
        components.
      </p>
    </main>
  );
}
