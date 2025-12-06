import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | " + (process.env.NEXT_PUBLIC_SITE_NAME || "STAR NETWORK"),
  description: "Get in touch with STAR NETWORK for internet services and support",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
