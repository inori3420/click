"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import {
  RiCommandLine,
  RiFolder6Line,
  RiSearchLine,
  RiSunLine,
} from "@remixicon/react";

export function Navbar() {
  const inputRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [, startTransition] = useTransition();

  useEffect(() => {
    function syncQuery() {
      setQuery(new URLSearchParams(window.location.search).get("q") || "");
    }

    syncQuery();
    window.addEventListener("popstate", syncQuery);

    return () => window.removeEventListener("popstate", syncQuery);
  }, [pathname]);

  useEffect(() => {
    function handleShortcut(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    }

    window.addEventListener("keydown", handleShortcut);

    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  function updateSearch(nextQuery) {
    setQuery(nextQuery);

    const trimmedQuery = nextQuery.trim();
    const params = new URLSearchParams(window.location.search);
    const nextPathname = pathname === "/" ? pathname : "/";

    if (trimmedQuery) {
      params.set("q", trimmedQuery);
    } else {
      params.delete("q");
    }

    const queryString = params.toString();
    const href = queryString ? `${nextPathname}?${queryString}` : nextPathname;

    startTransition(() => {
      router.replace(href, { scroll: false });
    });
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between p-5">
      <nav className="flex min-w-0 items-center justify-between rounded-lg bg-surface p-4 shadow-[0_1px_0_rgba(28,25,23,0.03)] sm:min-w-[300px]">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            aria-label="click home"
            className="flex size-[38px] items-center justify-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Image src="/Logo.svg" alt="click logo" width={32} height={32} />
          </Link>
          <Link
            href="/"
            aria-label="button gallery"
            className="flex size-[38px] items-center justify-center rounded-md bg-paper text-coal outline-none transition-colors hover:bg-surface-muted focus-visible:ring-2 focus-visible:ring-accent"
          >
            <RiFolder6Line size={20} />
          </Link>
        </div>
        <Link
          href="/"
          aria-label="toggle theme"
          className="ml-8 flex size-10 items-center justify-center rounded-full bg-surface-muted p-px outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="flex size-[38px] items-center justify-center rounded-full bg-paper text-coal transition-colors hover:bg-line">
            <RiSunLine size={14} />
          </span>
        </Link>
      </nav>
      <form
        className="hidden min-w-[200px] items-center gap-2.5 rounded-full bg-surface-muted py-2 pl-3 pr-4 text-xs text-muted transition-colors focus-within:bg-line focus-within:ring-2 focus-within:ring-accent hover:bg-line sm:flex"
        role="search"
        onSubmit={(event) => event.preventDefault()}
      >
        <RiSearchLine size={20} className="text-coal" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => updateSearch(event.target.value)}
          className="min-w-0 flex-1 bg-transparent text-xs text-coal outline-none placeholder:text-muted"
          aria-label="Search button gallery"
          placeholder="Search"
        />
        <span className="flex items-center gap-1 rounded-sm bg-surface px-1.5 py-1 font-medium text-coal">
          <RiCommandLine size={12} />
          K
        </span>
      </form>
    </header>
  );
}
