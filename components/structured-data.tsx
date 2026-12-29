import {
  getURL,
  SITE_CREATOR,
  SITE_NAME,
  SITE_ORG,
  SITE_ORG_URL,
  SITE_REPO_URL,
} from "@/lib/utils";

type JsonLdData = Record<string, unknown>;

const JsonLd = ({ data }: { data: JsonLdData }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
  />
);

export function OrganizationJsonLd() {
  const siteUrl = getURL();

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: SITE_ORG,
        url: siteUrl,
        description:
          "Frankenstein-Labs builds Cortex, an AI coding platform and open source code editor.",
        founder: { "@type": "Person", name: SITE_CREATOR },
        sameAs: [SITE_ORG_URL, SITE_REPO_URL],
      }}
    />
  );
}

export function WebSiteJsonLd() {
  const siteUrl = getURL();

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: SITE_NAME,
        url: siteUrl,
        inLanguage: "en",
        publisher: { "@id": `${siteUrl}/#organization` },
      }}
    />
  );
}

export function SoftwareApplicationJsonLd() {
  const siteUrl = getURL();

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/#software`,
        name: SITE_NAME,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Windows, macOS, Linux",
        url: siteUrl,
        description:
          "Open source AI code editor published by Frankenstein-Labs that keeps the task, the code and the decisions connected.",
        publisher: { "@id": `${siteUrl}/#organization` },
        sameAs: [SITE_REPO_URL],
      }}
    />
  );
}
