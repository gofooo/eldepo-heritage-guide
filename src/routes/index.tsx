import { createFileRoute } from "@tanstack/react-router";

import { Site } from "@/components/site/Site";

const title = "ელ დეპო — ქართული რესტორანი ქუთაისში, ღიაა 24/7";
const description =
  "ელ დეპო — ტრადიციული ქართული რესტორანი ქუთაისში, გრიშაშვილის ქ. 10. ხინკალი, ხაჭაპური, ლობიო ქოთანში, ლუდი და ღვინო. ღიაა 24 საათი, ყოველდღე.";

// No og:image here: the hero photo is a relative asset URL, so hosting supplies the preview.
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { menu?: string } => {
    const menu = search["menu"];
    return typeof menu === "string" ? { menu } : {};
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "restaurant" },
      { property: "og:locale", content: "ka_GE" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "alternate", hrefLang: "ka", href: "/" },
      { rel: "alternate", hrefLang: "en", href: "/en" },
    ],
  }),
  component: Index,
});

function Index() {
  const { menu } = Route.useSearch();
  return <Site lang="ka" menu={menu} />;
}
