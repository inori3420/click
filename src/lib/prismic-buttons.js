import { asText } from "@prismicio/client";
import { createClient, isPrismicConfigured } from "@/prismicio";
import { seedButtons } from "@/data/seed-buttons";

export function fieldText(field, fallback = "") {
  if (!field) return fallback;
  if (typeof field === "string") return field;
  if (Array.isArray(field)) return asText(field) || fallback;
  return fallback;
}

export function codeText(field) {
  if (!field) return "";
  if (typeof field === "string") return field;
  if (Array.isArray(field)) return field.map((block) => block.text).join("\n\n");
  return "";
}

export function buttonTitle(button) {
  return fieldText(button?.data?.name, button?.uid || "Untitled button");
}

export async function getButtons() {
  if (!isPrismicConfigured) return seedButtons;

  try {
    const client = createClient();
    const buttons = await client.getAllByType("button", {
      orderings: [
        { field: "document.first_publication_date", direction: "desc" },
      ],
    });

    return buttons.length ? buttons : seedButtons;
  } catch (error) {
    console.warn("Using seed buttons because Prismic could not be reached.", error);
    return seedButtons;
  }
}

export async function getButtonByUID(uid) {
  if (!isPrismicConfigured) {
    return seedButtons.find((button) => button.uid === uid) || null;
  }

  try {
    const client = createClient();
    return await client.getByUID("button", uid);
  } catch (error) {
    console.warn(`Using seed button for ${uid} because Prismic could not be reached.`, error);
    return seedButtons.find((button) => button.uid === uid) || null;
  }
}
