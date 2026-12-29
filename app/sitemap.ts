import { MetadataRoute } from "next/types";
import { posts } from "@/lib/blog/postData";
import { getURL } from "@/lib/utils";

const BASE_URL = getURL();

type ChangeFrequency = NonNullable<
  MetadataRoute.Sitemap[number]["changeFrequency"]
>;

type StaticPage = {
  route: string;
  priority: number;
  changeFrequency: ChangeFrequency;
};

const publicPages: StaticPage[] = [
  { route: "/", priority: 1, changeFrequency: "weekly" },
  { route: "/pricing", priority: 0.9, changeFrequency: "weekly" },
  { route: "/docs", priority: 0.9, changeFrequency: "weekly" },
  { route: "/beta", priority: 0.8, changeFrequency: "monthly" },
  { route: "/about", priority: 0.8, changeFrequency: "monthly" },
  { route: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { route: "/faq", priority: 0.7, changeFrequency: "monthly" },
  { route: "/changelog", priority: 0.7, changeFrequency: "weekly" },
  { route: "/pay-as-you-go", priority: 0.6, changeFrequency: "monthly" },
  { route: "/topup", priority: 0.6, changeFrequency: "monthly" },
  { route: "/programs/beta-tester", priority: 0.6, changeFrequency: "monthly" },
  {
    route: "/programs/oss-contributor-benefit",
    priority: 0.6,
    changeFrequency: "monthly",
  },
  { route: "/hackathon", priority: 0.5, changeFrequency: "monthly" },
  {
    route: "/creator-troubleshooting",
    priority: 0.5,
    changeFrequency: "monthly",
  },
  { route: "/troubleshooting", priority: 0.5, changeFrequency: "monthly" },
  { route: "/privacy", priority: 0.4, changeFrequency: "yearly" },
  { route: "/privacy-app", priority: 0.4, changeFrequency: "yearly" },
  { route: "/terms-of-service", priority: 0.4, changeFrequency: "yearly" },
  { route: "/disclaimer", priority: 0.4, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = publicPages.map(
    ({ route, priority, changeFrequency }) => ({
      url: `${BASE_URL}${route}`,
      changeFrequency,
      priority,
    }),
  );

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}${post.url}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...postEntries];
}
