import { footerSections, socialMediaLinks } from "@/utils/constants";
import Link from "next/link";
import ThemeSwitcher from "./theme-switcher";

export default function Footer() {
  return (
    <footer className="cx-footer">
      <div className="cx-container">
        <div className="cx-footer__grid">
          {footerSections.map(({ title, links }) => (
            <div key={title}>
              <h5 className="cx-footer__heading">{title}</h5>
              <ul className="cx-footer__list">
                {links.map(({ text, href, target = "_self" }) => (
                  <li key={`${title}-${text}`}>
                    <Link
                      href={href}
                      target={target}
                      className="cx-footer__link"
                    >
                      {text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h5 className="cx-footer__heading">Open Source</h5>
            <ul className="cx-footer__list">
              <li>
                <a
                  href="https://github.com/Frankenstein-Labs/Cortex-"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cx-footer__link"
                >
                  Cortex Website
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Frankenstein-Labs/cortex-code"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cx-footer__link"
                >
                  Cortex Editor
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Frankenstein-Labs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cx-footer__link"
                >
                  Frankenstein-Labs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="cx-footer__heading">Connect</h5>
            <ul className="cx-footer__list">
              {socialMediaLinks.map(({ link }) => (
                <li key={link}>
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cx-footer__link"
                  >
                    GitHub
                  </a>
                </li>
              ))}
              <li>
                <Link href="/pricing" className="cx-footer__link">
                  Download
                </Link>
              </li>
              <li>
                <Link href="/docs" className="cx-footer__link">
                  Docs
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="cx-footer__bottom">
          <div className="cx-footer__legal">
            <span>&copy; {new Date().getFullYear()} Frankenstein-Labs</span>
            <span aria-hidden="true">·</span>
            <span>Cortex Open Source AI Code Editor</span>
          </div>
          <div className="cx-footer__controls">
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </footer>
  );
}
