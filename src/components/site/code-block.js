import { CopyButton } from "@/components/site/copy-button";

const tokenPattern =
  /(\/\/.*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:import|from|export|function|return|const|let|var|if|else|await|async|try|catch|new|class|extends|use client)\b|<\/?[A-Z][A-Za-z0-9.]*|<\/?[a-z][A-Za-z0-9-]*|\b(?:true|false|null|undefined)\b|\b\d+(?:\.\d+)?\b|[{}()[\].,;:]|=>|=)/g;

function tokenClass(token) {
  if (token.startsWith("//")) return "text-[#4f6657]";
  if (/^["'`]/.test(token)) return "text-[#765000]";
  if (/^<\/?[A-Z]/.test(token)) return "text-[#005f73]";
  if (/^<\/?[a-z]/.test(token)) return "text-[#85420f]";
  if (/^(true|false|null|undefined)$/.test(token)) return "text-[#5f3f8f]";
  if (/^\d/.test(token)) return "text-[#3f6616]";
  if (/^(import|from|export|function|return|const|let|var|if|else|await|async|try|catch|new|class|extends|use client)$/.test(token)) {
    return "text-[#9a1c30]";
  }
  if (/^(=>|=|[{}()[\].,;:])$/.test(token)) return "text-[#5b6470]";
  return "text-[#1f2933]";
}

function HighlightedLine({ line }) {
  const parts = [];
  let lastIndex = 0;

  for (const match of line.matchAll(tokenPattern)) {
    if (match.index > lastIndex) {
      parts.push({
        text: line.slice(lastIndex, match.index),
        className: "text-[#1f2933]",
      });
    }

    parts.push({
      text: match[0],
      className: tokenClass(match[0]),
    });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < line.length) {
    parts.push({
      text: line.slice(lastIndex),
      className: "text-[#1f2933]",
    });
  }

  return (
    <>
      {parts.map((part, index) => (
        <span key={`${part.text}-${index}`} className={part.className}>
          {part.text}
        </span>
      ))}
    </>
  );
}

export function CodeBlock({ title, code }) {
  if (!code) return null;

  const lines = code.split("\n");

  return (
    <section className="border-t border-line py-7">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
          {title}
        </h2>
        <CopyButton value={code} />
      </div>
      <div className="overflow-hidden rounded-lg border border-line bg-[#fffaf0] shadow-[0_18px_50px_rgba(20,20,20,0.08)]">
        <pre className="overflow-x-auto p-0 text-sm leading-7">
          <code className="block min-w-max py-5 font-mono">
            {lines.map((line, index) => (
              <span
                key={`${line}-${index}`}
                className="grid grid-cols-[3.5rem_1fr] px-5"
              >
                <span className="select-none pr-5 text-right text-[#6d756f]">
                  {index + 1}
                </span>
                <span className="whitespace-pre pr-5">
                  <HighlightedLine line={line} />
                </span>
              </span>
            ))}
          </code>
        </pre>
      </div>
    </section>
  );
}
