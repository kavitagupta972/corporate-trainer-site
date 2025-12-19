import React from "react";
import ProgramCard from "../../components/ProgramCard";

const samplePrograms = [
  { title: "Leadership Essentials", slug: "leadership-essentials", excerpt: "Build core leadership skills." },
  { title: "Effective Communication", slug: "effective-communication", excerpt: "Improve team communication." },
];

export default function ProgramsPage() {
  return (
    <section>
      <h1>Programs</h1>
      <div>
        {samplePrograms.map((p) => (
          <ProgramCard key={p.slug} title={p.title} slug={p.slug} excerpt={p.excerpt} />
        ))}
      </div>
    </section>
  );
}
