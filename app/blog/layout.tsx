import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | " + (process.env.NEXT_PUBLIC_SITE_NAME || "STAR NETWORK"),
  description: "Latest news, updates, and tips from STAR NETWORK",
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
