import Link from "next/link";
import { notFound } from "next/navigation";
import { PrismicRichText } from "@prismicio/react";
import { ButtonPreview } from "@/components/buttons/preview-buttons";
import { CodeBlock } from "@/components/site/code-block";
import {
  buttonTitle,
  codeText,
  fieldText,
  getButtonByUID,
  getButtons,
} from "@/lib/prismic-buttons";

export async function generateStaticParams() {
  const buttons = await getButtons();

  return buttons.map((button) => ({ uid: button.uid }));
}

export async function generateMetadata({ params }) {
  const { uid } = await params;
  const button = await getButtonByUID(uid);

  if (!button) {
    return {
      title: "Button not found - click",
    };
  }

  const title = buttonTitle(button);
  const description = fieldText(button.data.meta_description, button.data.summary);

  return {
    title: `${title} - click`,
    description,
  };
}

export default async function ButtonDetailPage({ params }) {
  const { uid } = await params;
  const button = await getButtonByUID(uid);

  if (!button) notFound();

  const title = buttonTitle(button);
  const summary = fieldText(button.data.summary);
  const componentKey = fieldText(button.data.preview_component_key);
  const componentCode = codeText(button.data.component_code);
  const usageCode = codeText(button.data.usage_code);
  const gsapCode = codeText(button.data.gsap_code);
  const tags = button.data.tags || [];
  const props = button.data.props || [];

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
      <Link
        href="/"
        className="mb-10 inline-flex text-sm font-medium text-muted transition-colors hover:text-coal"
      >
        Back to gallery
      </Link>

      <section className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(360px,0.55fr)] lg:items-start">
        <div>
          <div className="mb-4 flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <span
                key={`${tag.label}-${index}`}
                className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted"
              >
                #{tag.label}
              </span>
            ))}
          </div>
          <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-coal sm:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-muted">
            {summary}
          </p>
        </div>

        <aside className="sticky top-24 rounded-lg border border-line bg-surface p-6">
          <div className="flex min-h-64 items-center justify-center rounded-md border border-line bg-paper p-8">
            <ButtonPreview
              componentKey={componentKey}
              componentCode={componentCode}
              gsapCode={gsapCode}
              usageCode={usageCode}
              label={title}
            />
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-muted">Difficulty</dt>
              <dd className="mt-1 font-medium text-coal">
                {button.data.difficulty || "beginner"}
              </dd>
            </div>
            <div>
              <dt className="text-muted">Status</dt>
              <dd className="mt-1 font-medium text-coal">
                {button.data.status || "free"}
              </dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="mt-16 grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            Docs
          </p>
        </div>
        <div>
          <CodeBlock title="Component" code={componentCode} />
          <CodeBlock title="Usage" code={usageCode} />
          <CodeBlock title="GSAP" code={gsapCode} />

          {props.length > 0 && (
            <section className="border-t border-line py-7">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-muted">
                Props
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead className="border-b border-line text-muted">
                    <tr>
                      <th className="py-3 pr-4 font-medium">Name</th>
                      <th className="py-3 pr-4 font-medium">Type</th>
                      <th className="py-3 pr-4 font-medium">Default</th>
                      <th className="py-3 pr-4 font-medium">Required</th>
                      <th className="py-3 font-medium">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {props.map((prop, index) => (
                      <tr key={`${prop.name}-${index}`} className="border-b border-line">
                        <td className="py-4 pr-4 font-mono text-xs text-coal">
                          {prop.name}
                        </td>
                        <td className="py-4 pr-4 font-mono text-xs text-muted">
                          {prop.type}
                        </td>
                        <td className="py-4 pr-4 font-mono text-xs text-muted">
                          {prop.default_value || "-"}
                        </td>
                        <td className="py-4 pr-4 text-muted">
                          {prop.required ? "Yes" : "No"}
                        </td>
                        <td className="py-4 text-muted">{prop.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {button.data.accessibility_notes && (
            <section className="prose-click border-t border-line py-7">
              <h2>Accessibility</h2>
              <PrismicRichText field={button.data.accessibility_notes} />
            </section>
          )}
        </div>
      </section>
    </main>
  );
}
