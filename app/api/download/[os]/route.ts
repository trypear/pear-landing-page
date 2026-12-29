import { NextRequest, NextResponse } from "next/server";

const OWNER = "Frankenstein-Labs";
const REPO = "cortex-code";

type Asset = { name: string; browser_download_url: string };

function pickAsset(assets: Asset[], os: string): Asset | undefined {
  const find = (pred: (name: string) => boolean) =>
    assets.find((a) => pred(a.name.toLowerCase()));

  switch (os) {
    case "windows":
      return (
        find((n) => n.includes("setup") && n.endsWith(".exe")) ||
        find((n) => n.endsWith(".exe")) ||
        find((n) => n.includes("win") && n.endsWith(".zip"))
      );
    case "linux":
      return (
        find((n) => n.endsWith(".appimage")) ||
        find((n) => n.endsWith(".deb")) ||
        find((n) => n.includes("linux") && n.endsWith(".tar.gz"))
      );
    case "mac-arm64":
      return (
        find((n) => n.includes("arm64") && n.endsWith(".dmg")) ||
        find((n) => n.endsWith(".dmg")) ||
        find((n) => n.includes("arm64") && n.endsWith(".zip"))
      );
    case "mac-x64":
      return (
        find((n) => n.includes("x64") && n.endsWith(".dmg")) ||
        find((n) => n.endsWith(".dmg")) ||
        find((n) => n.includes("x64") && n.endsWith(".zip"))
      );
    default:
      return undefined;
  }
}

export async function GET(
  _request: NextRequest,
  { params }: { params: { os: string } },
) {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = "Bearer " + process.env.GITHUB_TOKEN;
    }

    const res = await fetch(
      "https://api.github.com/repos/" + OWNER + "/" + REPO + "/releases/latest",
      { headers, next: { revalidate: 300 } },
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: "No published Cortex release is available yet." },
        { status: 503 },
      );
    }

    const release = await res.json();
    const asset = pickAsset(release.assets ?? [], params.os);
    if (!asset) {
      return NextResponse.json(
        { error: "No " + params.os + " installer in the latest release yet." },
        { status: 503 },
      );
    }

    return NextResponse.redirect(asset.browser_download_url, 302);
  } catch (error) {
    console.error("download resolve error", error);
    return NextResponse.json(
      { error: "Failed to resolve download" },
      { status: 500 },
    );
  }
}
