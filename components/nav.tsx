"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminSections, sectionForPath } from "@/lib/admin-navigation";
export function Nav() {
  const path = usePathname();
  const section = sectionForPath(path);
  return (
    <nav aria-label="Admin navigation">
      <Link
        href="/"
        className={path === "/" ? "nav-item active" : "nav-item"}
        aria-current={path === "/" ? "page" : undefined}
      >
        <span aria-hidden="true">◫</span>Overview
      </Link>
      {adminSections.map((item) => (
        <details
          key={item.slug}
          className="nav-group"
          open={section?.slug === item.slug}
        >
          <summary
            className={
              section?.slug === item.slug ? "nav-item active" : "nav-item"
            }
          >
            <span aria-hidden="true">{item.icon}</span>
            {item.title}
            <span className="nav-chevron" aria-hidden="true">
              ›
            </span>
          </summary>
          <div className="nav-subpages">
            {item.pages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="nav-subpage"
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
        </details>
      ))}
    </nav>
  );
}
