export const adminSections = [
  {
    slug: "community",
    title: "Community",
    icon: "♧",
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
    slug: "prompt-studio",
    title: "Prompt Studio",
    icon: "↳",
    description:
      "Explore deployed workflows, prompt templates and reference examples.",
    pages: [
      {
        href: "/prompt-chains",
        title: "Prompt chains",
        description:
          "View deployed chains, their steps and full prompt templates.",
      },
      {
        href: "/prompt-chain-steps",
        title: "Chain steps",
        description: "Browse individual operations and their model references.",
      },
      {
        href: "/prompt-chain-mix",
        title: "Chain mix",
        description: "Control chain availability and allocation.",
      },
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
    ],
  },
  {
    slug: "activity",
    title: "Activity",
    icon: "↗",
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
    icon: "⌘",
    description: "Configure model catalogs, providers and signup access.",
    pages: [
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
