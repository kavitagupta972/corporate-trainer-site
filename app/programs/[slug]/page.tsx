import React from "react";

export default function ProgramDetailPage({ params }: { params: { slug: string } }) {
  return (
    <section>
      <h1>Program: {params.slug}</h1>
      <p>Details for {params.slug}.</p>
    </section>
  );
}
