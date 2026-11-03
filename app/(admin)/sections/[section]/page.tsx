import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeading } from "@/components/ui";
import { adminSections } from "@/lib/admin-navigation";

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section: slug } = await params;
  const section = adminSections.find((item) => item.slug === slug);
  if (!section) notFound();
  return (
    <>
      <PageHeading
        kicker="CATCANVAS / ADMINISTRATION"
        title={section.title}
        description={section.description}
      />
      <div className="section-card-grid">
        {section.pages.map((page) => (
          <Link href={page.href} key={page.href} className="section-card">
            <span className="eyebrow">{section.title}</span>
            <h2>
              {page.title} <span aria-hidden="true">↗</span>
            </h2>
            <p>{page.description}</p>
            <span className="section-card-open">Open page →</span>
          </Link>
        ))}
      </div>
    </>
  );
}
