"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminSections, sectionForPath } from "@/lib/admin-navigation";
export function Nav() {
  const path = usePathname();
  const section = sectionForPath(path);
  const entries = [
    { href: "/", icon: "◫", title: "Overview", active: path === "/" },
    ...adminSections.map((item) => ({
      href: `/sections/${item.slug}`,
      icon: item.icon,
      title: item.title,
      active: section?.slug === item.slug,
    })),
  ];
  return (
    <nav aria-label="Admin navigation">
      {entries.map(({ href, icon, title, active }) => (
        <Link
          key={href}
          href={href}
          className={active ? "nav-item active" : "nav-item"}
          aria-current={
            active ? (path === href ? "page" : "location") : undefined
          }
        >
          <span>{icon}</span>
          {title}
          <span className="nav-arrow">↗</span>
        </Link>
      ))}
    </nav>
  );
}

export function SectionNavigation() {
  const path = usePathname();
  const section = sectionForPath(path);
  if (!section || path === `/sections/${section.slug}`) return null;
  return (
    <nav className="section-navigation" aria-label="Section pages">
      <Link className="section-back" href={`/sections/${section.slug}`}>
        ← {section.title}
      </Link>
      <div className="section-page-links">
        {section.pages.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            aria-current={
              path === page.href
                ? "page"
                : path.startsWith(`${page.href}/`)
                  ? "location"
                  : undefined
            }
          >
            {page.title}
          </Link>
        ))}
      </div>
    </nav>
  );
}
