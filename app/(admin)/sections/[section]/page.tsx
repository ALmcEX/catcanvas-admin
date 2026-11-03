import { notFound, redirect } from "next/navigation";
import { adminSections } from "@/lib/admin-navigation";

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section: slug } = await params;
  const section = adminSections.find((item) => item.slug === slug);
  if (!section) notFound();
  redirect(section.pages[0].href);
}
