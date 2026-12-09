import type { Metadata, Viewport } from "next";
import "@fontsource-variable/noto-serif-display/standard.css";
import "@fontsource/pinyon-script/400.css";
import "@fontsource-variable/jost";
import "@fontsource/manjari/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mahalakshmi Jewellery — Fine gold & diamonds, Kochi",
  description:
    "Hand-crafted gold, certified diamonds and Kerala bridal heritage from Mahalakshmi Jewellery, Kochi.",
};

export const viewport: Viewport = {
  themeColor: "#45101a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
