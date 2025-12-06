import type { Metadata } from "next";
import connectDB from "./mongo";
import Settings from "@/models/Settings";

export async function getSEOMetadata(
  pageKey: string,
  defaultTitle: string,
  defaultDescription: string
): Promise<Metadata> {
  try {
    await connectDB();
    const settings = await Settings.find({
      key: { $in: [`meta_${pageKey}_title`, `meta_${pageKey}_description`, "meta_default_og_image"] },
    });

    const settingsObj: Record<string, string> = {};
    settings.forEach((s) => {
      settingsObj[s.key] = s.value;
    });

    const title =
      settingsObj[`meta_${pageKey}_title`] ||
      `${defaultTitle} | ${process.env.NEXT_PUBLIC_SITE_NAME || "STAR NETWORK"}`;
    const description =
      settingsObj[`meta_${pageKey}_description`] || defaultDescription;
    const ogImage =
      settingsObj["meta_default_og_image"] ||
      `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/star-logo.png`;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        images: [ogImage],
        type: "website",
      },
    };
  } catch (error) {
    console.error("Error fetching SEO metadata:", error);
    return {
      title: `${defaultTitle} | ${process.env.NEXT_PUBLIC_SITE_NAME || "STAR NETWORK"}`,
      description: defaultDescription,
    };
  }
}

