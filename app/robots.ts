import { MetadataRoute } from "next";
import { getURL } from "@/lib/utils";

const privatePaths = [
  "/api/",
  "/auth/",
  "/dashboard",
  "/private",
  "/pricing/success",
  "/signin",
  "/signup",
  "/reset-password",
  "/update-password",
  "/verification",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: privatePaths,
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: privatePaths,
      },
    ],
    sitemap: `${getURL()}/sitemap.xml`,
  };
}
