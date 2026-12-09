import siteConfig from "@/site.config";

export default function sitemap() {
  const now = new Date();
  return ["", "/privacy-policy", "/terms-of-use"].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: now,
    changeFrequency: path ? "yearly" : "monthly",
    priority: path ? 0.3 : 1,
  }));
}
