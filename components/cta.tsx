"use client";

import { Button } from "./ui/button";
import Link from "next/link";

export default function CTA() {
  return (
    <div className="showcase-gradient-light relative mx-auto flex min-h-[80vh] w-full max-w-full items-center justify-center sm:min-h-[100vh]">
      <div className="mt-12 flex max-w-3xl flex-col items-center px-6 text-center lg:max-w-[1049px]">
        <p className="text-4xl font-semibold text-foreground lg:text-6xl">
          Make Your Next Project Today.
        </p>

        <p className="mt-1 text-2xl font-medium text-muted-foreground lg:mt-4 lg:text-[32px] lg:font-semibold">
          Try Cortex for free.
        </p>

        <div className="mt-6 flex flex-col p-4 lg:mt-10">
          <Button className="bg-foreground px-20 py-[22px] text-sm font-semibold hover:bg-ink-soft sm:text-base">
            <Link href="/pricing">Download</Link>
          </Button>

          <a
            href="/docs#contributors"
            className="mt-1 text-foreground underline decoration-black/50 underline-offset-1 hover:decoration-black/20"
          >
            Interested in contributing?
          </a>
        </div>
      </div>
    </div>
  );
}
