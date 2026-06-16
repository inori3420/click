import Link from "next/link";

export function SiteHeader() {
  return (
    <header>
      <div>
        <nav className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex h-16 items-center justify-between">
              <Link
                href="/"
                className="text-sm font-medium uppercase tracking-[0.2em] text-muted"
              >
                click
              </Link>
              <div className="flex items-center gap-5">
                <a
                  href="/about"
                  className="text-sm font-medium text-muted transition-colors hover:text-coal"
                >
                  About
                </a>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
