"use client";
import React from "react";
import Link from "next/link";

export default function StickyCTA() {
  return (
    <div style={{ position: "fixed", right: 16, bottom: 16 }}>
      <Link href="/contact">Get in touch</Link>
    </div>
  );
}
