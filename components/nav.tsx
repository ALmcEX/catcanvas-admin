"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminSections, sectionForPath } from "@/lib/admin-navigation";
export function Nav() {
  const path = usePathname();
  const section = sectionForPath(path);
  return (
    <nav aria-label="Admin navigation">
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
            {item.title}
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
