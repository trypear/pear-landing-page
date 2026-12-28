import { footerSections, socialMediaLinks } from "@/utils/constants";
import Link from "next/link";
import CortexLogo from "./ui/CortexLogo";
import { Button } from "./ui/button";

export default function Footer() {
  return (
    <footer className="w-full bg-[#1F1F1F] px-6 py-[64px]">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-5 sm:gap-8">
          {/* Logo and tagline */}
          <div className="col-span-full xl:col-span-2">
            <Link
              className="mb-3 inline-flex items-center gap-2 text-[#edecec]"
              href="/"
              aria-label="Cortex Home"
            >
              <CortexLogo className="h-8 w-8 text-[#edecec]" />
              <span className="text-lg font-semibold tracking-tight">
                Cortex
              </span>
            </Link>
            <p className="mb-2 text-sm text-[#98948a]">Make What Excites.</p>
            <p className="mb-2 text-sm text-[#98948a]">
              Cortex is a project of{" "}
              <a
                className="text-[#edecec] underline underline-offset-4 hover:text-[#f0784f]"
                href="https://github.com/Frankenstein-Labs"
                target="_blank"
                rel="noopener noreferrer"
              >
                Frankenstein-Labs
              </a>
              .
            </p>
            <p className="mb-5 max-w-[36ch] text-sm text-[#98948a]">
              For details about how integrations are built into Cortex, see{" "}
              <Link
                href="/docs"
                className="text-[#edecec] underline underline-offset-4 hover:text-[#f0784f]"
              >
                the documentation
              </Link>
              .
            </p>
            <Button
              asChild
              className="rounded-full bg-[#edecec] px-5 py-2.5 text-sm font-medium text-[#14120b] hover:bg-white-50"
            >
              <Link href="/pricing">Download</Link>
            </Button>
          </div>

          {/* Sections with links */}
          {footerSections.map(({ title, links }, idx) => (
            <div key={idx}>
              <h5 className="text-sm font-medium text-[#edecec]">{title}</h5>
              <ul className="mt-4 space-y-2.5 text-sm text-[#98948a]">
                {links.map(({ text, href, target = "_self" }, idx) => (
                  <li key={idx}>
                    <Link
                      href={href}
                      target={target}
                      className="transition-colors hover:text-[#edecec]"
                    >
                      {text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="my-10 border-b border-white-50/10" />

        <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row-reverse sm:items-center">
          {/* Social media links */}
          <div className="-mr-[3px] flex items-center">
            {socialMediaLinks.map(({ icon: Icon, link }) => (
              <Button
                key={link}
                asChild
                variant="ghost"
                size="icon"
                className="rounded-full hover:bg-white-50/10"
              >
                <Link
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Cortex on GitHub"
                >
                  <Icon className="h-5 w-5 text-[#98948a] hover:text-[#edecec]" />
                </Link>
              </Button>
            ))}
          </div>

          {/* Copyright */}
          <span className="text-sm text-[#98948a]">
            &copy; {new Date().getFullYear()} Cortex by Frankenstein-Labs — All
            rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
