import { createClient as baseCreateClient } from "@prismicio/client";
import { enableAutoPreviews } from "@prismicio/next";
import prismicConfig from "../prismic.config.json";

export const repositoryName =
  process.env.NEXT_PUBLIC_PRISMIC_REPOSITORY_NAME ||
  process.env.PRISMIC_REPOSITORY_NAME ||
  prismicConfig.repositoryName;

export const isPrismicConfigured =
  Boolean(process.env.NEXT_PUBLIC_PRISMIC_REPOSITORY_NAME) ||
  Boolean(process.env.PRISMIC_REPOSITORY_NAME);

export function createClient(config = {}) {
  const client = baseCreateClient(repositoryName, {
    routes: prismicConfig.routes,
    fetchOptions: {
      next: { tags: ["prismic"] },
      cache: "force-cache",
    },
    ...config,
  });

  enableAutoPreviews({ client });

  return client;
}
