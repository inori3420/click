import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="text-xl font-semibold tracking-tight text-coal">
          click
        </Link>
        <nav className="flex items-center gap-5 text-sm font-medium text-muted">
          <Link className="transition-colors hover:text-coal" href="/">
            Buttons
          </Link>
          <a
            className="transition-colors hover:text-coal"
            href="https://prismic.io/dashboard"
            target="_blank"
            rel="noreferrer"
          >
            Prismic
          </a>
        </nav>
      </div>
    </header>
  );
}
