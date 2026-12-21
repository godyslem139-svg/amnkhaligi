import { MetadataRoute } from "next";
import { siteUrl } from "@/lib/structured-data";
import { client } from "@/sanity/lib/client";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteUrl;

  const routes = [
    "",
    "/about",
    "/portfolio",
    "/blog",
    "/contact",
    "/offers",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const services = [
    "/services/water-leak-detection",
    "/services/restoration-and-construction",
    "/services/sewage-clearing",
    "/services/roof-insulation",
    "/services/pest-control",
    "/services/ac-washing",
    "/services/tank-cleaning",
    "/services/carpet-and-majlis-cleaning",
    "/services/oven-cleaning",
    "/water-pressure-and-pipes",
    "/plumber-number-near-my-location",
    "/tank-cleaning-epoxy-stages",
  ].map((slug) => ({
    url: `${baseUrl}${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  let posts: MetadataRoute.Sitemap = [];
  try {
    const data: { slug: string; updatedAt?: string }[] = await client.fetch(
      `*[_type == "post" && defined(slug.current)]{ "slug": slug.current, "updatedAt": _updatedAt }`,
    );
    posts = data.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt ? new Date(post.updatedAt) : new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));
  } catch {
    // If Sanity is unreachable, still serve the static pages.
  }

  return [...routes, ...services, ...posts];
}
