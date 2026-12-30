import "../styles/globals.css";
import "../styles/fonts.css";
import SiteLayout from "@/components/common/SiteLayout";
import JsonLd from "@/components/common/JsonLd";
import { siteConfig } from "@/config/site";
import { organizationSchema } from "@/lib/schema";
import { createRootMetadata } from "@/lib/seo";

export default function RootLayout({ children }) {
  return (
    <html lang={siteConfig.language} data-scroll-behavior="smooth">
      <body suppressHydrationWarning>
        <JsonLd data={organizationSchema} />
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}

export const metadata = createRootMetadata();

export const viewport = { themeColor: "#00689f" };
