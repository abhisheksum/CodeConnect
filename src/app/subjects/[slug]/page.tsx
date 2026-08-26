import { notFound } from "next/navigation";
import { SUBJECT_BY_SLUG } from "@/lib/subjects/subjects";
import SubjectDetail from "@/components/subjects/SubjectDetail";

export function generateStaticParams() { return Object.keys(SUBJECT_BY_SLUG).map((slug) => ({ slug })); }

export default function SubjectPage({ params }: { params: { slug: string } }) {
  const subject = SUBJECT_BY_SLUG[params.slug];
  if (!subject) notFound();
  return <SubjectDetail subject={subject} />;
}