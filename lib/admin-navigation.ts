export const adminSections = [
  {
    slug: "community",
    title: "Community",
    description: "Manage the people and content in CatCanvas.",
    pages: [
      {
        href: "/profiles",
        title: "Profiles",
        description:
          "Find members and view account details and email addresses.",
      },
      {
        href: "/media",
        title: "Media library",
        description: "Browse, create and manage community media.",
      },
      {
        href: "/ratings",
        title: "Votes & ratings",
        description: "Review community votes and ratings.",
      },
    ],
  },
  {
    slug: "activity",
    title: "Activity",
    description: "Inspect generation attempts and recorded provider responses.",
    pages: [
      {
        href: "/generation-requests",
        title: "Generation requests",
        description: "Inspect runtime prompts, status, duration and errors.",
      },
      {
        href: "/llm-responses",
        title: "LLM responses",
        description: "View provider outputs and available token usage.",
      },
    ],
  },
  {
    slug: "settings",
    title: "Settings",
    description: "Configure model catalogs, providers and signup access.",
    pages: [
      {
        href: "/terms",
        title: "Terms",
        description: "Maintain glossary definitions and examples.",
      },
      {
        href: "/generation-examples",
        title: "AI examples",
        description: "Manage curated input and output reference examples.",
      },
      {
        href: "/llm-models",
        title: "LLM models",
        description: "Manage model identifiers and supported modalities.",
      },
      {
        href: "/llm-providers",
        title: "LLM providers",
        description: "Manage provider descriptions and official websites.",
      },
      {
        href: "/allowed-signup-domains",
        title: "Signup domains",
        description: "Manage domains permitted for future signups.",
      },
      {
        href: "/whitelisted-emails",
        title: "Whitelisted emails",
        description: "Manage individual email exceptions for future signups.",
      },
    ],
  },
];

export function sectionForPath(path: string) {
  return adminSections.find(
    (section) =>
      path === `/sections/${section.slug}` ||
      section.pages.some(
        (page) => path === page.href || path.startsWith(`${page.href}/`),
      ),
  );
}
