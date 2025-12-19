import React from "react";
import Link from "next/link";

export default function Header() {
  return (
    <header>
      <nav>
        <Link href="/">Home</Link> | <Link href="/about">About</Link> | <Link href="/programs">Programs</Link> | <Link href="/contact">Contact</Link>
      </nav>
    </header>
  );
}
