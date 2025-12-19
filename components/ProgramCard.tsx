import React from "react";
import Link from "next/link";
import Card from "./Card";

export default function ProgramCard({ title, slug, excerpt }: { title: string; slug: string; excerpt?: string }) {
  return (
    <Card>
      <h3>{title}</h3>
      {excerpt && <p>{excerpt}</p>}
      <Link href={`/programs/${slug}`}>View program →</Link>
    </Card>
  );
}
