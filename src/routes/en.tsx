import { createFileRoute } from "@tanstack/react-router";

import { Site } from "@/components/site/Site";

const title = "El Depo — Georgian Restaurant in Kutaisi, Open 24/7";
const description =
  "El Depo is a traditional Georgian restaurant at 10 Ioseb Grishashvili St, Kutaisi. Khinkali, khachapuri, lobio in a clay pot, beer and wine. Open 24 hours, every day.";

export const Route = createFileRoute("/en")({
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
      { property: "og:locale", content: "en_GB" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "alternate", hrefLang: "ka", href: "/" },
      { rel: "alternate", hrefLang: "en", href: "/en" },
    ],
  }),
  component: EnglishHome,
});

function EnglishHome() {
  const { menu } = Route.useSearch();
  return <Site lang="en" menu={menu} />;
}
